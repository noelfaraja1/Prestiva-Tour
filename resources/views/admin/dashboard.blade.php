{{-- Admin overview: counts, the four finance numbers, and the latest enquiries. --}}
@extends('layouts.app')

@section('content')
<div class="wrap py-12">
    <h1 class="text-3xl font-extrabold">Admin</h1>
    <div class="mt-6">@include('admin._nav')</div>

    <div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        @foreach ($counts as $label => $count)
            <div class="card p-4"><p class="text-sm text-muted">{{ $label }}</p><p class="text-2xl font-extrabold">{{ $count }}</p></div>
        @endforeach
    </div>

    <h2 class="mt-12 text-xl font-bold">Money</h2>
    <p class="text-sm text-muted">Four separate numbers, never added together.</p>
    <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        @foreach ([
            'Gross booking value' => 'gross_booking_value',
            'Cash collected' => 'cash_collected',
            'Supplier payable' => 'supplier_payable',
            'Prestiva revenue' => 'prestiva_revenue',
        ] as $label => $key)
            <div class="card p-5">
                <p class="text-sm text-muted">{{ $label }}</p>
                <p class="mt-1 text-xl font-extrabold">{{ $finance[$key]['display'] }}</p>
            </div>
        @endforeach
    </div>
    <p class="mt-3 text-sm">Prestiva revenue includes {{ $finance['advertising_revenue']['display'] }} from paid advertising and sponsorship.</p>
    @if (! empty($finance['note']))
        <p class="mt-3 text-xs text-muted">{{ $finance['note'] }}</p>
    @endif

    <h2 class="mt-12 text-xl font-bold">Latest enquiries</h2>
    <ul class="mt-4 divide-y divide-line rounded-2xl border border-line">
        @forelse ($inquiries as $inquiry)
            <li class="p-4">
                <p class="font-semibold">{{ $inquiry->name }} <span class="badge ml-2">{{ \Illuminate\Support\Str::headline($inquiry->type) }}</span></p>
                <p class="text-sm text-muted">{{ \Illuminate\Support\Str::limit($inquiry->message, 140) }}</p>
            </li>
        @empty
            <li class="p-4 text-sm text-muted">Nothing yet.</li>
        @endforelse
    </ul>
</div>
@endsection
