{{--
    Event page:  /events/{slug}
    Opened from every "View event" button. Shows the event, then everything linked to it.
--}}
@extends('layouts.app')

@section('content')

{{-- ============================================================ HEADER IMAGE --}}
<section class="relative isolate overflow-hidden bg-deep text-white">
    <x-cover :model="$event" :eager="true" class="absolute inset-0 -z-10 h-full w-full object-cover opacity-60" />
    <div class="absolute inset-0 -z-10 bg-gradient-to-t from-deep via-deep/60 to-deep/20"></div>

    <div class="wrap pb-12 pt-24 sm:pb-16 sm:pt-32">
        <nav class="text-sm text-white/70" aria-label="Breadcrumb">
            <a class="hover:text-white" href="{{ route('home') }}">Home</a> /
            <a class="hover:text-white" href="{{ route('events.index') }}">Events</a> /
            <span class="text-white">{{ $event->name }}</span>
        </nav>

        <div class="mt-4 flex flex-wrap items-center gap-2">
            <span class="badge bg-white/15 text-white">{{ \Illuminate\Support\Str::headline($event->category) }}</span>
            @if ($event->verification_status === 'verified')
                <span class="badge badge-ok">Verified</span>
            @else
                <span class="badge badge-warn">Unverified</span>
            @endif
        </div>

        <h1 class="mt-4 max-w-3xl text-balance text-4xl font-extrabold sm:text-5xl">{{ $event->name }}</h1>

        <dl class="mt-6 grid max-w-2xl gap-4 text-sm sm:grid-cols-3">
            <div><dt class="text-white/60">When</dt><dd class="font-semibold">{{ $event->dateLabel() }}</dd></div>
            <div><dt class="text-white/60">Where</dt><dd class="font-semibold">{{ $event->venue ?: $event->city }}</dd></div>
            <div><dt class="text-white/60">City</dt><dd class="font-semibold">{{ $event->city }}</dd></div>
        </dl>
    </div>
</section>

{{-- ================================================================= BODY --}}
<div class="wrap grid gap-10 py-12 lg:grid-cols-[1fr_22rem]">

    <div class="min-w-0 space-y-14">

        <section aria-labelledby="about">
            <h2 id="about" class="text-2xl font-extrabold">About this event</h2>
            <p class="mt-3 max-w-prose text-muted">{{ $event->description }}</p>

            @if ($event->verification_note)
                <p class="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm">
                    <strong>Note:</strong> {{ $event->verification_note }}
                </p>
            @endif

            @if (! empty($event->highlights))
                <h3 class="mt-8 text-lg font-bold">What Prestiva can arrange</h3>
                <ul class="mt-3 grid gap-2 sm:grid-cols-2">
                    @foreach ($event->highlights as $point)
                        <li class="flex gap-2 text-sm">
                            <svg class="mt-0.5 h-4 w-4 shrink-0 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>
                            {{ $point }}
                        </li>
                    @endforeach
                </ul>
            @endif
        </section>

        {{-- Extra pictures. Fill them in with the "gallery" list in database/image-links.php or the admin edit screen. --}}
        @if (count($event->galleryUrls()) > 0)
            <section aria-labelledby="gallery">
                <h2 id="gallery" class="text-2xl font-extrabold">Gallery</h2>
                <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    @foreach ($event->galleryUrls() as $picture)
                        <img src="{{ $picture }}" alt="{{ $event->name }} photo {{ $loop->iteration }}" loading="lazy"
                             class="aspect-[4/3] w-full rounded-xl object-cover"
                             onerror="this.closest('img').remove()">
                    @endforeach
                </div>
            </section>
        @endif

        {{-- Tickets: external, authorized sellers only. --}}
        <section aria-labelledby="tickets">
            <h2 id="tickets" class="text-2xl font-extrabold">Tickets</h2>
            <p class="mt-2 text-sm text-muted">Prestiva does not sell tickets. Links below go to the authorized seller.</p>

            @forelse ($event->ticketLinks as $link)
                <a href="{{ $link->url }}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-ghost mt-4">
                    Buy from {{ $link->seller_name }} ↗
                </a>
            @empty
                <p class="mt-4 rounded-xl bg-surface p-4 text-sm text-muted">No authorized ticket seller is listed yet.</p>
            @endforelse
        </section>

        {{-- Everything linked to this event --}}
        @foreach ([
            ['packages', 'Packages for this event', $packages, 'packages.index'],
            ['stays', 'Where to stay', $stays, 'stays.index'],
            ['transport', 'Getting around', $transport, 'transport.index'],
            ['tours', 'Tours to add', $tours, 'tours.index'],
        ] as [$id, $heading, $list, $route])
            @if ($list->isNotEmpty())
                <section aria-labelledby="{{ $id }}">
                    <div class="flex items-end justify-between gap-4">
                        <h2 id="{{ $id }}" class="text-2xl font-extrabold">{{ $heading }}</h2>
                        <a class="text-sm font-semibold text-brand hover:underline" href="{{ route($route) }}">See all</a>
                    </div>
                    <div class="mt-5 grid gap-5 sm:grid-cols-2">
                        @foreach ($list as $item)
                            <x-listing-card :item="$item" />
                        @endforeach
                    </div>
                </section>
            @endif
        @endforeach
    </div>

    {{-- ======================================================== SIDE PANEL --}}
    <aside class="min-w-0">
        <div class="card sticky top-24 space-y-4 p-6">
            <h2 class="text-lg font-bold">Plan your trip</h2>
            <p class="text-sm text-muted">Add the event to My Trip, then pick the stay, transport and tours that go with it.</p>

            <form method="POST" action="{{ route('trip.add') }}">
                @csrf
                <input type="hidden" name="kind" value="event">
                <input type="hidden" name="id" value="{{ $event->id }}">
                <button type="submit" class="btn btn-primary w-full">Add event to My Trip</button>
            </form>

            <a href="{{ route('group-request', ['event' => $event->id]) }}" class="btn btn-ghost w-full">Plan for a group</a>
            <a href="{{ route('contact', ['type' => 'sponsor']) }}" class="btn btn-ghost w-full">Sponsor this event</a>

            <button type="button" class="btn btn-ghost w-full" data-copy="{{ $event->pageUrl() }}">Copy link</button>
        </div>
    </aside>
</div>

{{-- ============================================================ MORE EVENTS --}}
@if ($moreEvents->isNotEmpty())
    <section class="section bg-surface">
        <div class="wrap">
            <x-section-heading title="More events" />
            <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                @foreach ($moreEvents as $other)
                    <x-event-card :event="$other" />
                @endforeach
            </div>
        </div>
    </section>
@endif

@endsection
