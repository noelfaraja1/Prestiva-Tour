{{--
    Event card used on the home page, the events list and "more events".
    The "View event" button goes to the event's own page:  /events/{slug}
--}}
@props(['event'])

<article class="card-link group flex h-full flex-col">
    <a href="{{ $event->pageUrl() }}" class="relative block aspect-[16/10] overflow-hidden bg-surface" tabindex="-1" aria-hidden="true">
        <x-cover :model="$event" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span class="badge absolute left-3 top-3 bg-bg/90 text-ink backdrop-blur">{{ \Illuminate\Support\Str::headline($event->category) }}</span>
    </a>

    <div class="flex flex-1 flex-col gap-3 p-5">
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            <span>{{ $event->dateLabel() }}</span>
            <span aria-hidden="true">·</span>
            <span>{{ $event->city }}</span>
        </div>

        <h3 class="text-lg font-bold leading-snug">
            <a href="{{ $event->pageUrl() }}" class="hover:text-brand">{{ $event->name }}</a>
        </h3>

        <p class="line-clamp-3 text-sm text-muted">{{ $event->description }}</p>

        <div class="mt-auto flex items-center justify-between gap-3 pt-2">
            @if ($event->verification_status === 'verified')
                <span class="badge badge-ok">Verified</span>
            @else
                <span class="badge badge-warn">Unverified</span>
            @endif

            <a href="{{ $event->pageUrl() }}" class="btn btn-primary" aria-label="View event: {{ $event->name }}">View event</a>
        </div>
    </div>
</article>
