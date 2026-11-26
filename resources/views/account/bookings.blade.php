@extends('layouts.app')

@section('content')
<div class="wrap py-12">
    <h1 class="text-3xl font-extrabold">My bookings</h1>

    @if ($bookings->isEmpty())
        <div class="mt-8 rounded-2xl border border-dashed border-line p-12 text-center">
            <p class="font-semibold">No bookings yet.</p>
            <a href="{{ route('events.index') }}" class="btn btn-primary mt-5">Browse events</a>
        </div>
    @else
        <div class="mt-8 overflow-x-auto rounded-2xl border border-line">
            <table class="w-full min-w-[32rem] text-left text-sm">
                <thead class="bg-surface text-muted">
                    <tr><th class="p-4 font-semibold">Reference</th><th class="p-4 font-semibold">Status</th><th class="p-4 font-semibold">Total</th><th class="p-4"></th></tr>
                </thead>
                <tbody class="divide-y divide-line">
                    @foreach ($bookings as $booking)
                        <tr>
                            <td class="p-4 font-semibold">{{ $booking->reference }}</td>
                            <td class="p-4"><span class="badge">{{ \Illuminate\Support\Str::headline($booking->status->value) }}</span></td>
                            <td class="p-4">{{ \App\Support\Money::format($booking->total_minor, $booking->currency) }}</td>
                            <td class="p-4 text-right"><a class="font-semibold text-brand" href="{{ route('account.bookings.show', $booking->id) }}">Open</a></td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
        <div class="mt-6">{{ $bookings->links() }}</div>
    @endif
</div>
@endsection
