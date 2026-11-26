{{-- List page for events, stays, transport, tours and packages, with filters. --}}
@extends('layouts.app')

@section('content')
<section class="border-b border-line bg-surface">
    <div class="wrap py-12">
        <p class="eyebrow">{{ $section['title'] }}</p>
        <h1 class="mt-2 text-3xl font-extrabold sm:text-4xl">{{ $section['title'] }}</h1>
        <p class="lead mt-3">{{ $section['intro'] }}</p>
    </div>
</section>

<div class="wrap py-10">

    {{-- Event group chips --}}
    @if ($segment === 'events')
        <div class="mb-6 flex flex-wrap gap-2">
            <a href="{{ route('events.index') }}" class="chip {{ empty($filters['group']) ? 'chip-active' : '' }}">All</a>
            @foreach ($groups as $key => $group)
                <a href="{{ route('events.index', ['group' => $key]) }}" class="chip {{ ($filters['group'] ?? null) === $key ? 'chip-active' : '' }}">{{ $group['label'] }}</a>
            @endforeach
        </div>
    @endif

    {{-- Filters --}}
    <form method="GET" action="{{ route($segment.'.index') }}" class="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_12rem_12rem_auto]">
        @if (! empty($filters['group']))
            <input type="hidden" name="group" value="{{ $filters['group'] }}">
        @endif
        <div>
            <label for="q" class="sr-only">Search</label>
            <input id="q" name="q" type="search" value="{{ $filters['q'] ?? '' }}" placeholder="Search {{ strtolower($section['title']) }}" class="input">
        </div>
        <div>
            <label for="city" class="sr-only">City</label>
            <select id="city" name="city" class="input">
                <option value="">Any city</option>
                @foreach ($cities as $city)
                    <option value="{{ $city }}" @selected(($filters['city'] ?? null) === $city)>{{ $city }}</option>
                @endforeach
            </select>
        </div>
        <div>
            <label for="type" class="sr-only">Type</label>
            <select id="type" name="type" class="input">
                <option value="">Any type</option>
                @foreach ($types as $type)
                    <option value="{{ $type }}" @selected(($filters['type'] ?? null) === $type)>{{ \Illuminate\Support\Str::headline($type) }}</option>
                @endforeach
            </select>
        </div>
        <button type="submit" class="btn btn-primary">Filter</button>
    </form>

    {{-- Results --}}
    @if ($items->isEmpty())
        <div class="mt-10 rounded-2xl border border-dashed border-line p-10 text-center">
            <p class="font-semibold">Nothing matches those filters.</p>
            <a href="{{ route($segment.'.index') }}" class="btn btn-ghost mt-4">Clear filters</a>
        </div>
    @else
        <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            @foreach ($items as $item)
                @if ($segment === 'events')
                    <x-event-card :event="$item" />
                @else
                    <x-listing-card :item="$item" />
                @endif
            @endforeach
        </div>

        <div class="mt-10">{{ $items->links() }}</div>
    @endif
</div>
@endsection
