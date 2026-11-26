<?php

namespace App\Support;

class Money
{
    public static function exponent(string $currency): int
    {
        return (int) config('prestiva.currencies.'.$currency, 2);
    }

    public static function format(int $minor, string $currency): string
    {
        $exp = self::exponent($currency);

        return $currency.' '.number_format($minor / (10 ** $exp), $exp);
    }

    /** Standard money shape used in every API response. */
    public static function toArray(?int $minor, ?string $currency = null, ?string $unit = null): ?array
    {
        if ($minor === null) {
            return null;
        }
        $currency = $currency ?: config('prestiva.currency', 'TZS');

        return [
            'amount' => $minor,
            'currency' => $currency,
            'display' => self::format($minor, $currency),
            'unit' => $unit,
        ];
    }
}
