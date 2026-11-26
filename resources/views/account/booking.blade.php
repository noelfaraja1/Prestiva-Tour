{{-- One booking: lines, status history, and the action that is allowed right now (pay / cancel). --}}
@extends('layouts.app')

@section('content')
@php
    use App\Enums\BookingStatus;
    use App\Enums\PaymentStatus;
    $canPay = $booking->status === BookingStatus::AwaitingPayment;
    $canCancel = $booking->payment_status !== PaymentStatus::Paid && ! $booking->status->isClosed();
@endphp

<div class="wrap max-w-3xl py-12">
    <a href="{{ route('account.bookings') }}" class="text-sm text-muted hover:text-brand">← My bookings</a>
    <div class="mt-3 flex flex-wrap items-center justify-between gap-3">
        <h1 class="text-3xl font-extrabold">Booking {{ $booking->reference }}</h1>
        <span class="badge">{{ \Illuminate\Support\Str::headline($booking->status->value) }}</span>
    </div>

    <ul class="mt-8 divide-y divide-line rounded-2xl border border-line">
        @foreach ($booking->items as $line)
            <li class="flex items-center justify-between gap-4 p-4">
                <div>
                    <p class="font-semibold">{{ $line->name }} <span class="text-sm text-muted">× {{ $line->quantity }}</span></p>
                    <p class="text-xs text-muted">Partner: {{ \Illuminate\Support\Str::headline($line->partner_status) }}</p>
                </div>
                <p class="text-sm font-semibold">{{ \App\Support\Money::format($line->line_total_minor, $booking->currency) }}</p>
            </li>
        @endforeach
        <li class="flex items-center justify-between gap-4 bg-surface p-4">
            <span class="font-bold">Total</span>
            <span class="text-lg font-extrabold">{{ \App\Support\Money::format($booking->total_minor, $booking->currency) }}</span>
        </li>
    </ul>

    <div class="mt-6 flex flex-wrap gap-3">
        @if ($canPay)
            <form method="POST" action="{{ route('account.bookings.pay', $booking->id) }}">
                @csrf
                <button type="submit" class="btn btn-primary">Pay now</button>
            </form>
            @if ($booking->payment_deadline)
                <p class="self-center text-sm text-muted">Pay by {{ $booking->payment_deadline->format('j M Y, H:i') }}</p>
            @endif
        @endif

        @if ($canCancel)
            <form method="POST" action="{{ route('account.bookings.cancel', $booking->id) }}">
                @csrf
                <button type="submit" class="btn btn-danger">Cancel booking</button>
            </form>
        @endif
    </div>

    <h2 class="mt-12 text-xl font-bold">History</h2>
    <ol class="mt-4 space-y-3 border-l-2 border-line pl-5">
        @foreach ($booking->history as $entry)
            <li>
                <p class="text-sm font-semibold">{{ \Illuminate\Support\Str::headline($entry->to_status) }}</p>
                <p class="text-xs text-muted">{{ $entry->created_at->format('j M Y, H:i') }}@if ($entry->reason) · {{ $entry->reason }}@endif</p>
            </li>
        @endforeach
    </ol>
</div>
@endsection
