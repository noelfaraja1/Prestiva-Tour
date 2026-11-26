{{-- Payment screen. With the mock provider, two buttons stand in for the customer's bank or mobile-money app. --}}
@extends('layouts.app')

@section('content')
<div class="wrap max-w-lg py-14">
    <h1 class="text-3xl font-extrabold">Payment</h1>
    <p class="mt-2 text-muted">Booking {{ $booking->reference }}: <strong>{{ \App\Support\Money::format($booking->total_minor, $booking->currency) }}</strong></p>
    <p class="mt-1 text-xs text-muted">Reference {{ $transaction->reference }}</p>

    @if ($mockPayments)
        <div class="mt-8 rounded-2xl border border-accent/40 bg-accent/10 p-5">
            <p class="text-sm font-semibold">Test payment</p>
            <p class="mt-1 text-sm text-muted">No money moves. Choose what the customer does at the payment provider.</p>

            <div class="mt-4 flex flex-wrap gap-3">
                <form method="POST" action="{{ route('account.payments.mock', $transaction->reference) }}">
                    @csrf
                    <input type="hidden" name="outcome" value="success">
                    <button type="submit" class="btn btn-primary">Simulate successful payment</button>
                </form>
                <form method="POST" action="{{ route('account.payments.mock', $transaction->reference) }}">
                    @csrf
                    <input type="hidden" name="outcome" value="failure">
                    <button type="submit" class="btn btn-ghost">Simulate failed payment</button>
                </form>
            </div>
        </div>
    @else
        <p class="mt-8 text-sm text-muted">You will be redirected to the payment provider.</p>
    @endif
</div>
@endsection
