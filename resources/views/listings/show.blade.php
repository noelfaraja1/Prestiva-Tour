{{-- Detail page for a stay, transport option, tour or package. (Events use events/show.) --}}
@extends('layouts.app')

@section('content')
<div class="wrap py-10">
    <nav class="text-sm text-muted" aria-label="Breadcrumb">
        <a class="hover:text-brand" href="{{ route('home') }}">Home</a> /
        <a class="hover:text-brand" href="{{ route($segment.'.index') }}">{{ \Illuminate\Support\Str::headline($segment) }}</a> /
        <span class="text-ink">{{ $item->name }}</span>
    </nav>

    <div class="mt-6 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <div class="min-w-0">
            <div class="aspect-[16/9] overflow-hidden rounded-3xl bg-surface shadow-card">
                <x-cover :model="$item" :eager="true" />
            </div>

            <div class="mt-8">
                <span class="badge">{{ \Illuminate\Support\Str::headline($item->tagValue()) }}</span>
                <h1 class="mt-3 text-3xl font-extrabold sm:text-4xl">{{ $item->name }}</h1>
                <p class="mt-1 text-muted">{{ $item->city }}</p>
                <p class="mt-5 max-w-prose text-muted">{{ $item->description }}</p>
            </div>

            {{-- Package contents --}}
            @if ($item instanceof \App\Models\Package && $item->items->isNotEmpty())
                <h2 class="mt-10 text-xl font-bold">What is included</h2>
                <ul class="mt-4 divide-y divide-line rounded-2xl border border-line">
                    @foreach ($item->items as $line)
                        @if ($line->itemable)
                            <li class="flex items-center justify-between gap-4 p-4">
                                <a class="font-medium hover:text-brand" href="{{ $line->itemable->pageUrl() }}">{{ $line->itemable->name }}</a>
                                <span class="text-sm text-muted">× {{ $line->quantity }}</span>
                            </li>
                        @endif
                    @endforeach
                </ul>
            @endif

            {{-- Room types --}}
            @if ($item instanceof \App\Models\Property && $item->roomTypes->isNotEmpty())
                <h2 class="mt-10 text-xl font-bold">Rooms</h2>
                <ul class="mt-4 divide-y divide-line rounded-2xl border border-line">
                    @foreach ($item->roomTypes as $room)
                        <li class="flex items-center justify-between gap-4 p-4">
                            <span class="font-medium">{{ $room->name }} <span class="text-sm text-muted">· sleeps {{ $room->capacity }}</span></span>
                            <span class="text-sm font-semibold">{{ \App\Support\Money::format($room->price_minor, $item->currency) }}</span>
                        </li>
                    @endforeach
                </ul>
            @endif
        </div>

        <aside class="min-w-0">
            <div class="card sticky top-24 space-y-4 p-6">
                <p class="text-2xl font-extrabold">{{ $item->priceLabel() }}</p>

                @if ($item->price_minor !== null)
                    <form method="POST" action="{{ route('trip.add') }}" class="space-y-3">
                        @csrf
                        <input type="hidden" name="kind" value="{{ $item->getMorphClass() }}">
                        <input type="hidden" name="id" value="{{ $item->id }}">
                        <div>
                            <label for="quantity" class="label">Quantity</label>
                            <input id="quantity" name="quantity" type="number" min="1" max="99" value="1" class="input">
                        </div>
                        <button type="submit" class="btn btn-primary w-full">Add to My Trip</button>
                    </form>
                @else
                    <p class="text-sm text-muted">This one is priced as a custom quote from partner rates.</p>
                    <a href="{{ route('group-request') }}" class="btn btn-primary w-full">Request a quote</a>
                @endif

                <p class="text-xs text-muted">Partners confirm first. You pay only after everything is accepted.</p>
            </div>
        </aside>
    </div>

    {{-- Linked events, packages and places nearby --}}
    @if ($related->isNotEmpty())
        <section class="mt-16">
            <h2 class="text-2xl font-extrabold">Goes well with</h2>
            <div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                @foreach ($related as $other)
                    @if ($other instanceof \App\Models\Event)
                        <x-event-card :event="$other" />
                    @else
                        <x-listing-card :item="$other" />
                    @endif
                @endforeach
            </div>
        </section>
    @endif
</div>
@endsection
