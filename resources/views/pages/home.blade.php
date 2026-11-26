{{--
    Home page. Sections, top to bottom:
    hero -> event types -> events -> why Prestiva -> stays and tours -> premium packages
    -> investors -> FAQ.
    Every event card links to its own page (/events/{slug}).
--}}
@extends('layouts.app')

@section('content')

{{-- ============================================================ HERO --}}
<section class="relative isolate overflow-hidden bg-deep text-white">
    <img
        src="{{ \App\Support\Image::configured('hero', 'hero') }}"
        alt="Mount Kilimanjaro rising above the clouds, Tanzania"
        class="absolute inset-0 -z-10 h-full w-full object-cover"
        fetchpriority="high"
        onerror="this.onerror=null;this.src='{{ \App\Support\Image::placeholder('hero') }}'"
    >
    {{-- Dark navy overlay (about 70% behind the text, 60% on the right) so the white headline stays readable. --}}
    <div class="absolute inset-0 -z-10" aria-hidden="true"
         style="background: linear-gradient(90deg, rgb(var(--c-deep) / 0.72) 0%, rgb(var(--c-deep) / 0.66) 55%, rgb(var(--c-deep) / 0.6) 100%)"></div>

    <div class="wrap py-20 sm:py-28 lg:py-36">
        <p class="eyebrow !text-accent">Tanzania · Events · Travel</p>
        <h1 class="mt-4 max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] sm:text-6xl">
            Go to the big event. We plan the rest of the trip.
        </h1>
        <p class="mt-5 max-w-xl text-pretty text-lg text-white/80">
            Football, Miss World, Formula One, marathons and festivals. Find the event, then book the stay,
            the transfer and the tours around it in one place.
        </p>

        {{-- Search --}}
        <form action="{{ route('search') }}" method="GET" class="mt-8 flex max-w-xl flex-col gap-2 sm:flex-row" role="search">
            <label for="hero-q" class="sr-only">Search events, places or stays</label>
            <input id="hero-q" name="q" type="search" minlength="2" placeholder="Try &quot;AFCON&quot;, &quot;Zanzibar&quot; or &quot;marathon&quot;"
                   class="input !border-white/20 !bg-white/10 !text-white placeholder:!text-white/60">
            <button type="submit" class="btn btn-light shrink-0">Search</button>
        </form>

        <div class="mt-6 flex flex-wrap gap-3">
            <a href="{{ route('events.index') }}" class="btn btn-primary">Browse events</a>
            <a href="{{ route('group-request') }}" class="btn btn-outline-light">Plan for a group</a>
        </div>
    </div>
</section>

{{-- ============================================== EVENT TYPES (quick filters) --}}
<section class="border-b border-line bg-surface">
    <div class="wrap flex flex-wrap items-center gap-2 py-5">
        <span class="mr-2 text-sm font-semibold">Find events:</span>
        @foreach ($groups as $key => $group)
            <a class="chip" href="{{ route('events.index', ['group' => $key]) }}">{{ $group['label'] }}</a>
        @endforeach
    </div>
</section>

{{-- ====================================================================== EVENTS --}}
<section id="events" class="section">
    <div class="wrap">
        <div class="flex flex-wrap items-end justify-between gap-4">
            <x-section-heading
                eyebrow="Events"
                title="Hosting and travelling to the events people talk about"
                intro="Open an event to see its details and the stays, transport and tours already linked to it." />
            <a href="{{ route('events.index') }}" class="btn btn-ghost">All events</a>
        </div>

        <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            @foreach ($events as $event)
                <x-event-card :event="$event" />
            @endforeach
        </div>

        <p class="mt-6 text-sm text-muted">
            Prestiva does not sell tickets. Where tickets exist, we link to the authorized seller.
            Events show a verified or unverified label.
        </p>
    </div>
</section>

{{-- ================================================================ WHY PRESTIVA --}}
<section class="section bg-surface">
    <div class="wrap grid items-center gap-10 lg:grid-cols-2">
        <div>
            <x-section-heading
                eyebrow="Why Prestiva"
                title="One trip, not five websites"
                intro="Most visitors juggle hotels, taxis, tours and event pages. We link them, so choosing the event also shapes the rest of the plan." />

            <ul class="mt-8 space-y-4">
                @foreach ([
                    ['Linked by event', 'Each event page lists the stays, transport and tours chosen for it.'],
                    ['My Trip planner', 'Collect everything in one list, see the total, and send it as one request.'],
                    ['Confirmed before you pay', 'Partners confirm first. You pay only after everything is accepted.'],
                    ['Honest about what is confirmed', 'Unverified dates and venues are labelled, never hidden.'],
                ] as [$title, $text])
                    <li class="flex gap-3">
                        <svg class="mt-1 h-5 w-5 shrink-0 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>
                        <div><p class="font-semibold">{{ $title }}</p><p class="text-sm text-muted">{{ $text }}</p></div>
                    </li>
                @endforeach
            </ul>
        </div>

        <div class="relative aspect-[4/3] overflow-hidden rounded-3xl bg-surface shadow-card">
            {{-- Whole picture shown (no cropping), so the logo and its line of text stay visible. --}}
            <img src="{{ \App\Support\Image::configured('why', 'traveller') }}" alt="Prestiva: hotels, safaris and event travel in Tanzania"
                 class="h-full w-full" style="object-fit: contain" loading="lazy"
                 onerror="this.onerror=null;this.src='{{ \App\Support\Image::placeholder('traveller') }}'">
            <p class="absolute left-4 right-4 text-center text-lg font-extrabold text-brand" style="bottom: 1.75rem">
                Save money, save time and get a premium experience
            </p>
        </div>
    </div>
</section>

{{-- ================================================================ DESTINATIONS --}}
<section class="section">
    <div class="wrap">
        <x-section-heading eyebrow="Destinations" title="Where the events and the holidays meet"
            intro="Add a few days before or after the event to see more of Tanzania." />

        <div class="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            @foreach ($destinations as $destination)
                <a href="{{ route('search', ['q' => $destination->name]) }}" class="card-link group relative block aspect-[4/3]">
                    <x-cover :model="$destination" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    <div class="absolute inset-0 bg-gradient-to-t from-deep/80 via-deep/10 to-transparent"></div>
                    <div class="absolute bottom-3 left-4 right-4 text-white">
                        <p class="font-bold">{{ $destination->name }}</p>
                        <p class="text-xs text-white/75">{{ $destination->region }}</p>
                    </div>
                </a>
            @endforeach
        </div>
    </div>
</section>

{{-- ==================================================================== STAYS + TOURS --}}
<section class="section bg-surface">
    <div class="wrap space-y-16">
        <div>
            <div class="flex flex-wrap items-end justify-between gap-4">
                <x-section-heading eyebrow="Stays" title="Places to sleep near the action" />
                <a href="{{ route('stays.index') }}" class="btn btn-ghost">All stays</a>
            </div>
            <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                @foreach ($stays as $stay)
                    <x-listing-card :item="$stay" />
                @endforeach
            </div>
        </div>

        <div>
            <div class="flex flex-wrap items-end justify-between gap-4">
                <x-section-heading eyebrow="Tours" title="Add a safari, a beach day or a city walk" />
                <a href="{{ route('tours.index') }}" class="btn btn-ghost">All tours</a>
            </div>
            <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                @foreach ($tours as $tour)
                    <x-listing-card :item="$tour" />
                @endforeach
            </div>
        </div>
    </div>
</section>

{{-- ============================================================= PREMIUM PACKAGES --}}
<section id="premium" class="section">
    <div class="wrap">
        <div class="flex flex-wrap items-end justify-between gap-4">
            <x-section-heading eyebrow="Premium packages" title="Everything arranged, from arrival to departure"
                intro="Bundles that include the stay, the transfers and the extras. One booking, one price." />
            <a href="{{ route('packages.index') }}" class="btn btn-ghost">All packages</a>
        </div>

        <div class="mt-10 grid gap-6 md:grid-cols-3">
            @foreach ($premium as $package)
                <x-listing-card :item="$package" />
            @endforeach
        </div>

        <p class="mt-6 text-sm text-muted">
            Need something for a whole team?
            <a class="font-semibold text-brand underline-offset-4 hover:underline" href="{{ route('group-request') }}">Send a group request</a>
            and we will prepare a quotation.
        </p>
    </div>
</section>

{{-- =================================================================== INVESTORS --}}
<section id="invest" class="relative isolate overflow-hidden bg-deep py-16 text-white sm:py-24">
    <img src="{{ \App\Support\Image::configured('promo', 'city') }}" alt="" aria-hidden="true"
         class="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" loading="lazy"
         onerror="this.onerror=null;this.src='{{ \App\Support\Image::placeholder('city') }}'">

    <div class="wrap grid gap-10 lg:grid-cols-2">
        <div>
            <p class="eyebrow !text-accent">Investors and sponsors</p>
            <h2 class="mt-2 text-balance text-3xl font-extrabold sm:text-4xl">Help build the event-travel platform for Tanzania</h2>
            <p class="mt-4 max-w-xl text-white/80">
                Prestiva links events with stays, transport and tours, and earns a commission on partner bookings.
                Tell us about your interest and we will send the investor pack.
            </p>
            <ul class="mt-6 space-y-2 text-sm text-white/80">
                <li>• Commission on every partner booking</li>
                <li>• Premium packages and corporate group travel</li>
                <li>• Sponsorship and advertising around events</li>
            </ul>
        </div>

        <form method="POST" action="{{ route('contact.store') }}" class="space-y-4 rounded-2xl bg-bg p-6 text-ink shadow-card">
            @csrf
            <h3 class="text-lg font-bold">Request the investor pack</h3>
            <input type="hidden" name="type" value="investor">
            <x-field name="name" label="Your name" :required="true" autocomplete="name" />
            <x-field name="email" label="Email" type="email" :required="true" autocomplete="email" />
            <x-field name="organization" label="Organization (optional)" autocomplete="organization" />
            <div>
                <label for="message" class="label">How would you like to be involved?</label>
                <textarea id="message" name="message" rows="3" required class="input">{{ old('message') }}</textarea>
                @error('message')<p class="field-error">{{ $message }}</p>@enderror
            </div>
            <button type="submit" class="btn btn-primary w-full">Send request</button>
        </form>
    </div>
</section>

{{-- ======================================================================== FAQ --}}
<section class="section">
    <div class="wrap max-w-3xl">
        <x-section-heading eyebrow="Questions" title="Good to know before you plan" />

        <div class="mt-8 divide-y divide-line rounded-2xl border border-line">
            @foreach ($faq as $item)
                <details class="group p-5">
                    <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                        {{ $item['q'] }}
                        <span class="text-brand transition group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <p class="mt-3 text-sm text-muted">{{ $item['a'] }}</p>
                </details>
            @endforeach
        </div>
    </div>
</section>

@endsection
