<?php

namespace App\Http\Controllers\Api\Partner;

use App\Enums\PaymentStatus;
use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\BookingItem;
use App\Models\Partner;
use App\Services\BookingService;
use App\Support\Money;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** Partners see only the booking lines that belong to their own business. */
class BookingController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $partner = $this->approvedPartner($request);

        $bookings = Booking::query()
            ->whereHas('items', fn ($q) => $q->where('partner_id', $partner->id))
            ->with([
                'items' => fn ($q) => $q->where('partner_id', $partner->id),
                'user',
                'event',
            ])
            ->latest('id')
            ->paginate(20);

        return response()->json([
            'data' => $bookings->getCollection()->map(fn ($b) => $this->present($b))->values(),
            'meta' => ['current_page' => $bookings->currentPage(), 'last_page' => $bookings->lastPage(), 'total' => $bookings->total()],
        ]);
    }

    public function respond(Request $request, Booking $booking, BookingService $bookings): JsonResponse
    {
        $partner = $this->approvedPartner($request);
        $data = $request->validate([
            'decision' => 'required|in:accept,reject',
            'reason' => 'nullable|string|max:400',
        ]);

        abort_unless(
            $booking->items()->where('partner_id', $partner->id)->exists(),
            403,
            'This booking has no items for your business.'
        );

        $booking = $bookings->partnerRespond($booking, $partner, $data['decision'], $data['reason'] ?? null, $request->user());
        $booking->load([
            'items' => fn ($q) => $q->where('partner_id', $partner->id),
            'user',
            'event',
        ]);

        return response()->json(['data' => $this->present($booking)]);
    }

    public function earnings(Request $request): JsonResponse
    {
        $partner = $this->approvedPartner($request);
        $currency = config('prestiva.currency');

        $items = BookingItem::query()
            ->where('partner_id', $partner->id)
            ->whereHas('booking', fn ($q) => $q->where('payment_status', PaymentStatus::Paid->value))
            ->with('commission')
            ->get();

        $gross = (int) $items->sum('line_total_minor');
        $commission = (int) $items->sum(fn ($i) => $i->commission?->amount_minor ?? 0);

        return response()->json([
            'paid_lines' => $items->count(),
            'gross' => Money::toArray($gross, $currency),
            'prestiva_commission' => Money::toArray($commission, $currency),
            'net_payable_to_you' => Money::toArray($gross - $commission, $currency),
            'commission_rate_percent' => $partner->commission_bps / 100,
        ]);
    }

    private function present(Booking $b): array
    {
        $currency = $b->currency;

        return [
            'id' => $b->id,
            'reference' => $b->reference,
            'status' => $b->status->value,
            'guests' => $b->guests,
            'travel_start' => $b->travel_start?->toDateString(),
            'travel_end' => $b->travel_end?->toDateString(),
            'notes' => $b->notes,
            'event' => $b->event ? ['id' => $b->event->id, 'name' => $b->event->name] : null,
            // Contact details are shared so the partner can serve the guest.
            'customer' => $b->user ? ['name' => $b->user->name, 'email' => $b->user->email, 'phone' => $b->user->phone] : null,
            'my_items' => $b->items->map(fn ($i) => [
                'id' => $i->id,
                'name' => $i->name,
                'quantity' => $i->quantity,
                'unit_price' => Money::toArray($i->unit_price_minor, $currency),
                'line_total' => Money::toArray($i->line_total_minor, $currency),
                'partner_status' => $i->partner_status,
            ])->values(),
            'my_total' => Money::toArray((int) $b->items->sum('line_total_minor'), $currency),
        ];
    }

    private function approvedPartner(Request $request): Partner
    {
        $partner = $request->user()->partner;
        abort_unless($partner && $partner->isApproved(), 403, 'Your partner account is not approved yet.');

        return $partner;
    }
}
