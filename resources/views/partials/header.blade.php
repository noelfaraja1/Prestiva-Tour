{{-- Site header: logo, main navigation, My Trip, theme switch and account links. --}}
@php
    $nav = [
        'Events' => route('events.index'),
        'Stays' => route('stays.index'),
        'Transport' => route('transport.index'),
        'Tours' => route('tours.index'),
        'Packages' => route('packages.index'),
    ];
    $tripCount = app(\App\Services\WebTripService::class)->count(request());
@endphp

<header class="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
    <div class="wrap flex h-16 items-center justify-between gap-4">
        <a href="{{ route('home') }}" class="flex items-center gap-2.5 text-brand" aria-label="Prestiva home">
            <x-logo-mark class="h-8 w-auto" />
            <x-logo-word class="hidden h-4 w-auto text-ink sm:block" />
        </a>

        <nav class="hidden items-center gap-1 xl:flex" aria-label="Main">
            @foreach ($nav as $label => $url)
                <a href="{{ $url }}" class="rounded-full px-3.5 py-2 text-sm font-medium text-muted hover:text-brand {{ request()->url() === $url || str_starts_with(request()->url(), $url.'/') ? 'text-brand' : '' }}">{{ $label }}</a>
            @endforeach
            <a href="{{ route('home') }}#invest" class="rounded-full px-3.5 py-2 text-sm font-medium text-muted hover:text-brand">Invest</a>
        </nav>

        <div class="flex items-center gap-2">
            <a href="{{ route('search') }}" class="btn btn-ghost !px-3" aria-label="Search">
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            </a>

            <button type="button" data-theme-toggle class="btn btn-ghost !px-3" aria-pressed="false" aria-label="Switch to dark mode">
                <svg class="h-5 w-5 dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>
                <svg class="hidden h-5 w-5 dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
            </button>

            <a href="{{ route('trip.show') }}" class="btn btn-primary">
                My Trip
                @if ($tripCount > 0)
                    <span class="rounded-full bg-brand-ink/20 px-2 text-xs">{{ $tripCount }}</span>
                @endif
            </a>

            <div class="hidden items-center gap-2 md:flex">
                @auth
                    @if (auth()->user()->hasRole('admin'))
                        <a href="{{ route('admin.dashboard') }}" class="btn btn-ghost">Admin</a>
                    @endif
                    <a href="{{ route('account.bookings') }}" class="btn btn-ghost">Bookings</a>
                    <form method="POST" action="{{ route('logout') }}">
                        @csrf
                        <button type="submit" class="btn btn-ghost">Sign out</button>
                    </form>
                @else
                    <a href="{{ route('login') }}" class="btn btn-ghost">Sign in</a>
                @endauth
            </div>

            <button type="button" data-menu-button class="btn btn-ghost !px-3 xl:hidden" aria-expanded="false" aria-controls="mobile-menu" aria-label="Menu">
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
            </button>
        </div>
    </div>

    {{-- Mobile / tablet drawer --}}
    <div id="mobile-menu" data-menu class="hidden border-t border-line bg-bg xl:hidden">
        <nav class="wrap flex flex-col gap-1 py-4" aria-label="Mobile">
            @foreach ($nav as $label => $url)
                <a href="{{ $url }}" class="rounded-xl px-3 py-3 text-base font-medium hover:bg-surface">{{ $label }}</a>
            @endforeach
            <a href="{{ route('home') }}#invest" class="rounded-xl px-3 py-3 text-base font-medium hover:bg-surface">Invest</a>
            <a href="{{ route('group-request') }}" class="rounded-xl px-3 py-3 text-base font-medium hover:bg-surface">Group travel</a>
            <a href="{{ route('contact') }}" class="rounded-xl px-3 py-3 text-base font-medium hover:bg-surface">Contact</a>
            @auth
                <a href="{{ route('account.bookings') }}" class="rounded-xl px-3 py-3 text-base font-medium hover:bg-surface">My bookings</a>
                @if (auth()->user()->hasRole('admin'))
                    <a href="{{ route('admin.dashboard') }}" class="rounded-xl px-3 py-3 text-base font-medium hover:bg-surface">Admin</a>
                @endif
                <form method="POST" action="{{ route('logout') }}">
                    @csrf
                    <button type="submit" class="w-full rounded-xl px-3 py-3 text-left text-base font-medium hover:bg-surface">Sign out</button>
                </form>
            @else
                <a href="{{ route('login') }}" class="rounded-xl px-3 py-3 text-base font-medium hover:bg-surface">Sign in</a>
            @endauth
        </nav>
    </div>
</header>
