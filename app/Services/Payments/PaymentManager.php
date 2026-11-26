<?php

namespace App\Services\Payments;

use RuntimeException;

class PaymentManager
{
    public function driverName(): string
    {
        return (string) config('prestiva.payments.driver', 'mock');
    }

    public function driver(): PaymentProvider
    {
        return match ($this->driverName()) {
            'mock' => new MockPaymentProvider,
            default => throw new RuntimeException('Payment driver "'.$this->driverName().'" is not implemented yet.'),
        };
    }
}
