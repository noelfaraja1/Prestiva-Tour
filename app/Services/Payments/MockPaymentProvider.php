<?php

namespace App\Services\Payments;

use App\Models\Payment;
use App\Models\PaymentTransaction;

/**
 * Development-only provider. No money moves.
 * The "customer" chooses an outcome through the mock-outcome endpoint; the server then
 * verifies it here exactly as it would verify a real provider callback.
 */
class MockPaymentProvider implements PaymentProvider
{
    public function name(): string
    {
        return 'mock';
    }

    public function initiate(Payment $payment, PaymentTransaction $transaction): array
    {
        return [
            'label' => 'Mock payment, no real money',
            'mode' => 'mock',
            'outcome_endpoint' => '/api/payments/'.$transaction->reference.'/mock-outcome',
            'outcomes' => ['success', 'failure'],
        ];
    }

    public function verify(PaymentTransaction $transaction): string
    {
        return match ($transaction->payload['mock_outcome'] ?? null) {
            'success' => 'paid',
            'failure' => 'failed',
            default => 'pending',
        };
    }
}
