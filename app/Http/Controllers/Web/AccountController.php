<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\PaymentTransaction;
use App\Services\BookingService;
use App\Services\Payments\PaymentManager;
use App\Services\PaymentService;
use App\Support\Seo;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

/** A signed-in customer's bookings and payments. */
class AccountController extends Controller
{
    public function __construct(
        private BookingService $bookings,
        private PaymentService $payments,
        private PaymentManager $manager,
    ) {}

    public function index(Request $request): View
    {
        return view('account.bookings', [
            'bookings' => Booking::where('user_id', $request->user()->id)->latest()->paginate(10),
            'seo' => Seo::page('My bookings', null, null, 'website', [], false),
        ]);
    }

    public function show(Booking $booking): View
    {
        Gate::authorize('view', $booking);
        $booking->load('items', 'history');

        return view('account.booking', [
            'booking' => $booking,
            'mockPayments' => $this->manager->driverName() === 'mock',
            'seo' => Seo::page("Booking {$booking->reference}", null, null, 'website', [], false),
        ]);
    }

    public function cancel(Request $request, Booking $booking): RedirectResponse
    {
        Gate::authorize('cancel', $booking);
        $this->bookings->cancelByCustomer($booking, $request->user());

        return back()->with('status', 'Booking cancelled.');
    }

    /** Starts a payment and opens the checkout screen. */
    public function pay(Booking $booking): RedirectResponse
    {
        Gate::authorize('pay', $booking);
        $payment = $this->payments->initiate($booking);

        return redirect()->route('account.payments.show', $payment['reference']);
    }

    public function checkout(Request $request, string $reference): View
    {
        $transaction = $this->ownedTransaction($request, $reference);

        return view('account.payment', [
            'transaction' => $transaction,
            'booking' => $transaction->payment->booking,
            'mockPayments' => $this->manager->driverName() === 'mock',
            'seo' => Seo::page('Payment', null, null, 'website', [], false),
        ]);
    }

    /**
     * Mock provider only: stands in for the customer finishing (or abandoning) payment.
     * The server then verifies the result with the provider before anything changes.
     */
    public function mockOutcome(Request $request, string $reference): RedirectResponse
    {
        abort_unless($this->manager->driverName() === 'mock', 404);

        $data = $request->validate(['outcome' => 'required|in:success,failure']);
        $transaction = $this->ownedTransaction($request, $reference);

        $transaction->update(['payload' => array_merge($transaction->payload ?? [], ['mock_outcome' => $data['outcome']])]);
        $transaction = $this->payments->verifyAndApply($reference);

        return redirect()->route('account.bookings.show', $transaction->payment->booking_id)
            ->with('status', $data['outcome'] === 'success' ? 'Payment received.' : 'Payment was not completed.');
    }

    private function ownedTransaction(Request $request, string $reference): PaymentTransaction
    {
        $transaction = PaymentTransaction::with('payment.booking')->where('reference', $reference)->firstOrFail();
        $booking = $transaction->payment->booking;

        abort_unless(
            $booking->user_id === $request->user()->id || $request->user()->hasRole('admin'),
            403,
            'This payment belongs to another account.'
        );

        return $transaction;
    }
}
