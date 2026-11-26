<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PaymentTransaction;
use App\Services\Payments\PaymentManager;
use App\Services\PaymentService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function __construct(private PaymentService $payments, private PaymentManager $manager) {}

    public function show(Request $request, string $reference): JsonResponse
    {
        $tx = $this->ownedTransaction($request, $reference);

        return response()->json($this->payload($tx));
    }

    /**
     * Mock provider only: stands in for the customer finishing (or abandoning) checkout.
     * The server then verifies the outcome with the provider before changing anything.
     */
    public function mockOutcome(Request $request, string $reference): JsonResponse
    {
        abort_unless($this->manager->driverName() === 'mock', 404);

        $data = $request->validate(['outcome' => 'required|in:success,failure']);
        $tx = $this->ownedTransaction($request, $reference);

        $tx->update(['payload' => array_merge($tx->payload ?? [], ['mock_outcome' => $data['outcome']])]);
        $tx = $this->payments->verifyAndApply($reference);

        return response()->json($this->payload($tx->refresh()));
    }

    private function ownedTransaction(Request $request, string $reference): PaymentTransaction
    {
        $tx = PaymentTransaction::query()->with('payment.booking')->where('reference', $reference)->firstOrFail();
        $booking = $tx->payment->booking;

        abort_unless($booking->user_id === $request->user()->id || $request->user()->hasRole('admin'), 403, 'This payment belongs to another account.');

        return $tx;
    }

    private function payload(PaymentTransaction $tx): array
    {
        $tx->load('payment.booking');

        return [
            'reference' => $tx->reference,
            'provider' => $tx->provider,
            'transaction_status' => $tx->status,
            'payment_status' => $tx->payment->status->value,
            'booking' => [
                'reference' => $tx->payment->booking->reference,
                'status' => $tx->payment->booking->status->value,
                'payment_status' => $tx->payment->booking->payment_status->value,
            ],
        ];
    }
}
