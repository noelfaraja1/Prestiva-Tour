<?php

namespace App\Services;

use App\Enums\BookingStatus;
use App\Enums\PaymentStatus;
use App\Models\Booking;
use App\Models\BookingStatusHistory;
use App\Models\Commission;
use App\Models\Event;
use App\Models\Package;
use App\Models\Partner;
use App\Models\Trip;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class BookingService
{
    /** A booking line built from a catalogue listing. */
    public function lineFor(Model $listing, int $quantity): array
    {
        $isPackage = $listing instanceof Package;

        return [
            'bookable' => $listing,
            'name' => $listing->name,
            'unit' => (int) $listing->price_minor,
            'qty' => max(1, $quantity),
            'partner_id' => $isPackage ? null : $listing->partner_id,
            'supplier_cost' => $isPackage ? $listing->supplier_cost_minor : null,
            'currency' => $listing->currency,
        ];
    }

    /** Turn everything in My Trip into one booking request. */
    public function fromTrip(User $user, Trip $trip, array $attrs = []): Booking
    {
        $lines = [];
        $eventId = null;

        foreach ($trip->items()->with('itemable')->get() as $row) {
            $listing = $row->itemable;

            if (! $listing || ! $listing->isVisible()) {
                throw ValidationException::withMessages([
                    'trip' => ['An item in your trip is no longer available. Remove it and try again.'],
                ]);
            }
            if ($listing instanceof Event) {
                $eventId = $eventId ?? $listing->id;

                continue;
            }
            if ($listing->price_minor === null) {
                throw ValidationException::withMessages([
                    'trip' => [$listing->name.' has no listed price. Send a group quote request for it instead.'],
                ]);
            }
            $lines[] = $this->lineFor($listing, $row->quantity);
        }

        if (! $lines) {
            throw ValidationException::withMessages([
                'trip' => ['Add at least one stay, transport, tour or package before requesting a booking.'],
            ]);
        }

        $booking = $this->createFromLines($user, $lines, array_merge($attrs, ['event_id' => $eventId, 'source' => 'trip']));
        $trip->items()->delete();

        return $booking;
    }

    /**
     * @param  array<int, array<string, mixed>>  $lines
     * @param  array<string, mixed>  $attrs
     */
    public function createFromLines(User $user, array $lines, array $attrs = []): Booking
    {
        $currencies = collect($lines)->pluck('currency')->unique();
        if ($currencies->count() > 1) {
            throw ValidationException::withMessages(['trip' => ['Items in different currencies cannot be booked together.']]);
        }
        $currency = (string) ($currencies->first() ?: config('prestiva.currency'));
        $total = collect($lines)->sum(fn ($l) => $l['unit'] * $l['qty']);

        return DB::transaction(function () use ($user, $lines, $attrs, $currency, $total) {
            $booking = Booking::create([
                'reference' => $this->newReference(),
                'user_id' => $user->id,
                'event_id' => $attrs['event_id'] ?? null,
                'status' => BookingStatus::Requested,
                'payment_status' => PaymentStatus::Pending,
                'currency' => $currency,
                'total_minor' => $total,
                'guests' => $attrs['guests'] ?? 1,
                'travel_start' => $attrs['travel_start'] ?? null,
                'travel_end' => $attrs['travel_end'] ?? null,
                'notes' => $attrs['notes'] ?? null,
                'source' => $attrs['source'] ?? 'direct',
            ]);

            foreach ($lines as $line) {
                $bookable = $line['bookable'] ?? null;
                $booking->items()->create([
                    'partner_id' => $line['partner_id'] ?? null,
                    'bookable_type' => $bookable?->getMorphClass(),
                    'bookable_id' => $bookable?->getKey(),
                    'name' => $line['name'],
                    'unit_price_minor' => $line['unit'],
                    'quantity' => $line['qty'],
                    'line_total_minor' => $line['unit'] * $line['qty'],
                    'supplier_cost_minor' => $line['supplier_cost'] ?? null,
                    // Lines without a partner (packages, group quotes) are confirmed by an admin.
                    'partner_status' => ($line['partner_id'] ?? null) ? 'pending' : 'accepted',
                ]);
            }

            $this->log($booking, null, BookingStatus::Requested, $user, 'Request submitted');
            $this->transition($booking, BookingStatus::PartnerReview, null, 'Sent for review');

            return $booking->fresh(['items', 'event']);
        });
    }

    /**
     * The only place a booking's status changes. Enforces the allowed transitions
     * and writes the history row, inside one database transaction.
     */
    public function transition(Booking $booking, BookingStatus $to, ?User $actor = null, ?string $reason = null): Booking
    {
        return DB::transaction(function () use ($booking, $to, $actor, $reason) {
            $locked = Booking::query()->lockForUpdate()->findOrFail($booking->id);
            $from = $locked->status;

            if (! $from->canMoveTo($to)) {
                throw ValidationException::withMessages([
                    'status' => ["A booking cannot move from {$from->value} to {$to->value}."],
                ]);
            }

            $locked->update(['status' => $to]);
            $this->log($locked, $from, $to, $actor, $reason);

            return $locked->refresh();
        });
    }

    /** Partner accepts or rejects the items that belong to their business. */
    public function partnerRespond(Booking $booking, Partner $partner, string $decision, ?string $reason, User $actor): Booking
    {
        return DB::transaction(function () use ($booking, $partner, $decision, $reason, $actor) {
            $booking = Booking::query()->lockForUpdate()->findOrFail($booking->id);

            if ($booking->status !== BookingStatus::PartnerReview) {
                throw ValidationException::withMessages(['status' => ['This booking is not waiting for partner review.']]);
            }

            $booking->items()->where('partner_id', $partner->id)->update([
                'partner_status' => $decision === 'accept' ? 'accepted' : 'rejected',
            ]);

            if ($decision === 'reject') {
                return $this->transition($booking, BookingStatus::Rejected, $actor, $reason ?: 'Rejected by '.$partner->business_name);
            }

            $stillPending = $booking->items()->where('partner_status', 'pending')->exists();
            $needsAdmin = $booking->items()->whereNull('partner_id')->exists();

            if (! $stillPending && ! $needsAdmin) {
                return $this->openForPayment($booking, $actor);
            }

            return $booking->refresh();
        });
    }

    /** Everything is confirmed by suppliers: give the customer a payment window. */
    public function openForPayment(Booking $booking, ?User $actor = null): Booking
    {
        return DB::transaction(function () use ($booking, $actor) {
            $booking = $this->transition($booking, BookingStatus::ConfirmedByPartner, $actor, 'All suppliers confirmed');
            $booking = $this->transition($booking, BookingStatus::AwaitingPayment, null, 'Payment requested');
            $booking->update(['payment_deadline' => now()->addHours((int) config('prestiva.payment_window_hours', 48))]);

            return $booking->refresh();
        });
    }

    /** Customers can cancel before they pay. After payment, an admin issues a refund. */
    public function cancelByCustomer(Booking $booking, User $user): Booking
    {
        if ($booking->payment_status === PaymentStatus::Paid) {
            throw ValidationException::withMessages([
                'status' => ['This booking is already paid. Contact support to request a refund.'],
            ]);
        }

        return $this->transition($booking, BookingStatus::Cancelled, $user, 'Cancelled by customer');
    }

    /** Called after a verified payment. One commission row per partner line. */
    public function accrueCommissions(Booking $booking): void
    {
        foreach ($booking->items()->whereNotNull('partner_id')->with('partner')->get() as $item) {
            $rate = (int) ($item->partner->commission_bps ?? config('prestiva.default_commission_bps'));
            Commission::firstOrCreate(
                ['booking_item_id' => $item->id],
                [
                    'partner_id' => $item->partner_id,
                    'rate_bps' => $rate,
                    'amount_minor' => (int) round($item->line_total_minor * $rate / 10000),
                    'status' => 'accrued',
                ]
            );
        }
    }

    private function log(Booking $booking, ?BookingStatus $from, BookingStatus $to, ?User $actor, ?string $reason): void
    {
        BookingStatusHistory::create([
            'booking_id' => $booking->id,
            'from_status' => $from?->value,
            'to_status' => $to->value,
            'actor_id' => $actor?->id,
            'actor_role' => $actor ? ($actor->roles()->pluck('name')->first() ?: 'user') : 'system',
            'reason' => $reason,
        ]);
    }

    private function newReference(): string
    {
        do {
            $ref = 'PRV-'.strtoupper(Str::random(8));
        } while (Booking::where('reference', $ref)->exists());

        return $ref;
    }
}
