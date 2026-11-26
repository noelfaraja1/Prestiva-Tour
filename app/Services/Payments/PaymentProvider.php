<?php

namespace App\Services\Payments;

use App\Models\Payment;
use App\Models\PaymentTransaction;

/**
 * Every payment provider (M-Pesa, Airtel Money, Mixx by Yas, HaloPesa, card gateway)
 * implements this interface, so a new provider never touches booking code.
 */
interface PaymentProvider
{
    public function name(): string;

    /** Start a payment. Returns what the front end needs to send the customer to checkout. */
    public function initiate(Payment $payment, PaymentTransaction $transaction): array;

    /** Ask the provider (server to server) what really happened. Returns paid | failed | pending. */
    public function verify(PaymentTransaction $transaction): string;
}
