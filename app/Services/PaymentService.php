<?php

namespace App\Services;

use App\Enums\BookingStatus;
use App\Enums\PaymentStatus;
use App\Models\Booking;
use App\Models\Commission;
use App\Models\Payment;
use App\Models\PaymentTransaction;
use App\Models\Refund;
use App\Models\User;
use App\Services\Payments\PaymentManager;
use App\Support\Money;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class PaymentService
{
    public function __construct(
        private PaymentManager $manager,
        private BookingService $bookings,
        private PaymentCurrencies $currencies,
    ) {}

    /** Starts a payment in the given currency (the booking's own by default) at today's rate. */
    public function initiate(Booking $booking, ?string $currency = null): array
    {
        if ($booking->status !== BookingStatus::AwaitingPayment) {
            throw ValidationException::withMessages(['booking' => ['This booking is not waiting for payment.']]);
        }
        if ($booking->payment_deadline && $booking->payment_deadline->isPast()) {
            throw ValidationException::withMessages(['booking' => ['The payment deadline has passed. Contact support.']]);
        }

        $quote = $this->currencies->quote($booking, $currency ?? $booking->currency);
        if ($quote === null) {
            throw ValidationException::withMessages(['currency' => ['This booking cannot be paid in that currency.']]);
        }

        $driver = $this->manager->driver();

        return DB::transaction(function () use ($booking, $driver, $quote) {
            $payment = Payment::create([
                'booking_id' => $booking->id,
                'amount_minor' => $quote['amount_minor'],
                'currency' => $quote['currency'],
                'base_amount_minor' => $booking->total_minor,
                'exchange_rate' => $quote['rate'],
                'status' => PaymentStatus::Pending,
                'provider' => $driver->name(),
            ]);

            $transaction = PaymentTransaction::create([
                'payment_id' => $payment->id,
                'provider' => $driver->name(),
                'reference' => strtoupper($driver->name()).'-'.strtoupper(Str::random(12)),
                'status' => 'pending',
                'payload' => [],
            ]);

            return [
                'reference' => $transaction->reference,
                'provider' => $driver->name(),
                'amount' => Money::toArray($payment->amount_minor, $payment->currency),
                'checkout' => $driver->initiate($payment, $transaction),
            ];
        });
    }

    /**
     * Server-side verification. The front end never decides that a payment succeeded:
     * it only reports what the customer did, and the provider is asked what happened.
     */
    public function verifyAndApply(string $reference): PaymentTransaction
    {
        return DB::transaction(function () use ($reference) {
            $transaction = PaymentTransaction::query()->lockForUpdate()->where('reference', $reference)->firstOrFail();

            if ($transaction->status !== 'pending') {
                return $transaction;
            }

            $payment = $transaction->payment;
            $booking = $payment->booking;
            $result = $this->manager->driver()->verify($transaction);

            if ($result === 'pending') {
                return $transaction;
            }

            if ($result === 'failed') {
                $transaction->update(['status' => 'failed', 'verified_at' => now()]);
                $payment->update(['status' => PaymentStatus::Failed]);

                return $transaction;
            }

            $transaction->update(['status' => 'paid', 'verified_at' => now()]);
            $payment->update(['status' => PaymentStatus::Paid]);
            $booking->update(['payment_status' => PaymentStatus::Paid]);

            $booking = $this->bookings->transition($booking, BookingStatus::Paid, null, 'Payment verified');
            $booking = $this->bookings->transition($booking, BookingStatus::Confirmed, null, 'Confirmed after payment');
            $this->bookings->accrueCommissions($booking);

            return $transaction->refresh();
        });
    }

    /** Full refund of a paid booking. Partial refunds come later. */
    public function refund(Booking $booking, User $admin, string $reason): Refund
    {
        if ($booking->payment_status !== PaymentStatus::Paid) {
            throw ValidationException::withMessages(['booking' => ['Only paid bookings can be refunded.']]);
        }

        return DB::transaction(function () use ($booking, $admin, $reason) {
            $payment = $booking->payments()->where('status', PaymentStatus::Paid->value)->latest('id')->firstOrFail();

            $refund = Refund::create([
                'payment_id' => $payment->id,
                'admin_id' => $admin->id,
                'amount_minor' => $payment->amount_minor,
                'currency' => $payment->currency,
                'base_amount_minor' => $payment->base_amount_minor,
                'reason' => $reason,
            ]);

            $payment->update(['status' => PaymentStatus::Refunded]);
            $booking->update(['payment_status' => PaymentStatus::Refunded]);
            $this->bookings->transition($booking, BookingStatus::Refunded, $admin, $reason);

            Commission::query()
                ->whereIn('booking_item_id', $booking->items()->pluck('id'))
                ->update(['status' => 'reversed']);

            return $refund;
        });
    }
}
