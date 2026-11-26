<?php

namespace App\Services;

use App\Models\Booking;
use App\Support\Money;

/**
 * The currencies a customer can pay a booking in. Bookings are priced in TZS.
 * USD is offered only when an exchange rate is set (USD_TZS_RATE in .env).
 */
class PaymentCurrencies
{
    /** @return list<array{currency: string, amount_minor: int, rate: ?int}> */
    public function quotes(Booking $booking): array
    {
        $quotes = [[
            'currency' => $booking->currency,
            'amount_minor' => (int) $booking->total_minor,
            'rate' => null,
        ]];

        $rate = (int) config('prestiva.usd_tzs_rate');
        if ($booking->currency === 'TZS' && $rate > 0) {
            $quotes[] = [
                'currency' => 'USD',
                // In cents, rounded up so a conversion never collects less than the TZS price.
                'amount_minor' => intdiv((int) $booking->total_minor * 100 + $rate - 1, $rate),
                'rate' => $rate,
            ];
        }

        return $quotes;
    }

    /** The quote for one currency, or null if the booking cannot be paid in it. */
    public function quote(Booking $booking, string $currency): ?array
    {
        foreach ($this->quotes($booking) as $quote) {
            if ($quote['currency'] === $currency) {
                return $quote;
            }
        }

        return null;
    }

    /** The API shape of every option for a booking. */
    public function options(Booking $booking): array
    {
        return array_map(fn (array $q) => [
            'currency' => $q['currency'],
            'amount' => Money::toArray($q['amount_minor'], $q['currency']),
            'rate' => $q['rate'],
        ], $this->quotes($booking));
    }
}
