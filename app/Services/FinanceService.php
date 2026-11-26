<?php

namespace App\Services;

use App\Enums\PaymentStatus;
use App\Models\AdCampaign;
use App\Models\BookingItem;
use App\Models\Payment;
use App\Models\Refund;
use App\Support\Money;

/**
 * Keeps four numbers apart, always:
 *   gross booking value  what customers booked (paid, not refunded)
 *   cash collected       what providers actually paid in, minus refunds
 *   supplier payable     what Prestiva owes partners and package suppliers
 *   Prestiva revenue     commissions + package margins
 * Gross value is never presented as profit.
 *
 * Lines with no partner and no known supplier cost (for example custom group quotes)
 * are reported as "unallocated" until an admin records the cost.
 */
class FinanceService
{
    public function summary(): array
    {
        $currency = (string) config('prestiva.currency', 'TZS');

        $items = BookingItem::query()
            ->whereHas('booking', fn ($q) => $q->where('payment_status', PaymentStatus::Paid->value))
            ->with('commission')
            ->get();

        $gross = 0;
        $revenue = 0;
        $payable = 0;
        $unallocated = 0;

        foreach ($items as $item) {
            $line = (int) $item->line_total_minor;
            $gross += $line;

            if ($item->partner_id) {
                $commission = (int) ($item->commission?->amount_minor ?? 0);
                $revenue += $commission;
                $payable += $line - $commission;
            } elseif ($item->supplier_cost_minor !== null) {
                $cost = (int) $item->supplier_cost_minor * (int) $item->quantity;
                $revenue += $line - $cost;
                $payable += $cost;
            } else {
                $unallocated += $line;
            }
        }

        // Payments in another currency count at their value in the booking's currency.
        $collected = (int) Payment::where('status', PaymentStatus::Paid->value)->sum('base_amount_minor');
        $refunds = (int) Refund::sum('base_amount_minor');
        $advertising = (int) AdCampaign::where('payment_status', 'paid')->sum('price_minor');

        return [
            'gross_booking_value' => Money::toArray($gross, $currency),
            'cash_collected' => Money::toArray($collected, $currency),
            'supplier_payable' => Money::toArray($payable, $currency),
            'prestiva_revenue' => Money::toArray($revenue + $advertising, $currency),
            'advertising_revenue' => Money::toArray($advertising, $currency),
            'unallocated' => Money::toArray($unallocated, $currency),
            'refunds' => Money::toArray($refunds, $currency),
            'note' => 'Gross booking value is not profit. Revenue is commissions, package margins and paid advertising. '
                .'Cash collected covers booking payments only, at their TZS value.',
        ];
    }
}
