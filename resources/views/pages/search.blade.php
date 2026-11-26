{{-- Search results, grouped by section. --}}
@extends('layouts.app')

@section('content')
<div class="wrap py-12">
    <h1 class="text-3xl font-extrabold">Search</h1>

    <form action="{{ route('search') }}" method="GET" class="mt-6 flex max-w-xl gap-2" role="search">
        <label for="q" class="sr-only">Search</label>
        <input id="q" name="q" type="search" value="{{ $term }}" minlength="2" placeholder="Events, places, stays, tours" class="input">
        <button type="submit" class="btn btn-primary">Search</button>
    </form>

    @if ($term !== '' && mb_strlen($term) < 2)
        <p class="mt-8 text-muted">Type at least 2 characters.</p>
    @elseif ($term !== '' && empty($results) && $destinations->isEmpty())
        <p class="mt-8 text-muted">No results for "{{ $term }}". Try a city such as Zanzibar or a type such as marathon.</p>
    @endif

    @foreach ($results as $segment => $items)
        <section class="mt-10">
            <h2 class="text-xl font-bold">{{ \Illuminate\Support\Str::headline($segment) }}</h2>
            <div class="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                @foreach ($items as $item)
                    @if ($item instanceof \App\Models\Event)
                        <x-event-card :event="$item" />
                    @else
                        <x-listing-card :item="$item" />
                    @endif
                @endforeach
            </div>
        </section>
    @endforeach
</div>
@endsection
