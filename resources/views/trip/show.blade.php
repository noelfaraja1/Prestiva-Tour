{{-- My Trip: everything the visitor has collected, the total, and the button that sends it as a request. --}}
@extends('layouts.app')

@section('content')
<div class="wrap py-12">
    <h1 class="text-3xl font-extrabold sm:text-4xl">My Trip</h1>

    @if ($summary['rows']->isEmpty())
        <div class="mt-8 rounded-2xl border border-dashed border-line p-12 text-center">
            <p class="font-semibold">Your trip is empty.</p>
            <p class="mt-1 text-sm text-muted">Start with an event, then add a stay, transport and a tour.</p>
            <a href="{{ route('events.index') }}" class="btn btn-primary mt-6">Browse events</a>
        </div>
    @else
        <div class="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem]">
            <ul class="min-w-0 space-y-4">
                @foreach ($summary['rows'] as $row)
                    <li class="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                        <div class="h-24 w-full shrink-0 overflow-hidden rounded-xl sm:w-36">
                            <x-cover :model="$row->model" />
                        </div>

                        <div class="min-w-0 flex-1">
                            <a href="{{ $row->model->pageUrl() }}" class="font-bold hover:text-brand">{{ $row->model->name }}</a>
                            <p class="text-sm text-muted">{{ \Illuminate\Support\Str::headline($row->model->listingType()) }} · {{ $row->model->city }}</p>
                            @unless ($row->model instanceof \App\Models\Event)
                                <p class="mt-1 text-sm font-semibold">{{ $row->line_label ?? 'Quote only' }}</p>
                            @endunless
                        </div>

                        <div class="flex items-center gap-2">
                            @unless ($row->model instanceof \App\Models\Event)
                                <form method="POST" action="{{ route('trip.update', $row->id) }}" class="flex items-center gap-2">
                                    @csrf
                                    @method('PATCH')
                                    <label for="qty-{{ $row->id }}" class="sr-only">Quantity</label>
                                    <input id="qty-{{ $row->id }}" name="quantity" type="number" min="1" max="99" value="{{ $row->quantity }}" class="input !w-20">
                                    <button type="submit" class="btn btn-ghost">Update</button>
                                </form>
                            @endunless
                            <form method="POST" action="{{ route('trip.remove', $row->id) }}">
                                @csrf
                                @method('DELETE')
                                <button type="submit" class="btn btn-danger" aria-label="Remove {{ $row->model->name }}">Remove</button>
                            </form>
                        </div>
                    </li>
                @endforeach
            </ul>

            <aside class="min-w-0">
                <div class="card sticky top-24 space-y-4 p-6">
                    <h2 class="text-lg font-bold">Estimated total</h2>
                    <p class="text-3xl font-extrabold">{{ $summary['total_label'] }}</p>

                    @if ($summary['has_quote_only'])
                        <p class="rounded-xl bg-accent/10 p-3 text-sm">
                            Not in the total (quote only): {{ implode(', ', $summary['excluded']) }}.
                            Quote-only items cannot be requested here. Remove them or
                            <a class="font-semibold underline" href="{{ route('group-request') }}">ask for a quote</a>.
                        </p>
                    @endif

                    @auth
                        <form method="POST" action="{{ route('trip.checkout') }}" class="space-y-3">
                            @csrf
                            <div><label for="guests" class="label">Guests</label><input id="guests" name="guests" type="number" min="1" value="{{ old('guests', 1) }}" class="input"></div>
                            <div class="grid grid-cols-2 gap-3">
                                <div><label for="travel_start" class="label">From</label><input id="travel_start" name="travel_start" type="date" value="{{ old('travel_start') }}" class="input"></div>
                                <div><label for="travel_end" class="label">To</label><input id="travel_end" name="travel_end" type="date" value="{{ old('travel_end') }}" class="input"></div>
                            </div>
                            <div><label for="notes" class="label">Notes (optional)</label><textarea id="notes" name="notes" rows="2" class="input">{{ old('notes') }}</textarea></div>
                            <button type="submit" class="btn btn-primary w-full" @disabled($summary['has_quote_only'])>Send trip request</button>
                        </form>
                        <p class="text-xs text-muted">No payment yet. Each partner confirms first, then you pay.</p>
                    @else
                        <a href="{{ route('login') }}" class="btn btn-primary w-full">Sign in to send request</a>
                        <p class="text-center text-sm text-muted">New here? <a class="font-semibold text-brand" href="{{ route('register') }}">Create an account</a>. Your trip is kept.</p>
                    @endauth
                </div>
            </aside>
        </div>

        @if ($summary['suggestions']->isNotEmpty())
            <section class="mt-14">
                <h2 class="text-xl font-extrabold">You might also add</h2>
                <div class="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    @foreach ($summary['suggestions'] as $suggestion)
                        <x-listing-card :item="$suggestion" />
                    @endforeach
                </div>
            </section>
        @endif
    @endif
</div>
@endsection
