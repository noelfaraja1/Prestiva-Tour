{{-- Site footer: links, contact details and the "we do not sell tickets" notice. --}}
@php($site = config('prestiva.site'))

<footer class="mt-20 border-t border-line bg-surface">
    <div class="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div class="min-w-0 sm:col-span-2 lg:col-span-1">
            <a href="{{ route('home') }}" class="inline-flex items-center gap-2.5 text-brand" aria-label="Prestiva home">
                <x-logo-mark class="h-9 w-auto" />
                <x-logo-word class="h-4 w-auto text-ink" />
            </a>
            <p class="mt-4 max-w-xs text-sm text-muted">{{ $site['tagline'] }}.</p>
            <p class="mt-4 text-sm text-muted">{{ $site['address'] }}<br>{{ $site['email'] }}<br>{{ $site['phone'] }}</p>
        </div>

        <div class="min-w-0">
            <h2 class="text-sm font-bold">Plan</h2>
            <ul class="mt-4 space-y-2 text-sm text-muted">
                <li><a class="hover:text-brand" href="{{ route('events.index') }}">Events</a></li>
                <li><a class="hover:text-brand" href="{{ route('stays.index') }}">Stays</a></li>
                <li><a class="hover:text-brand" href="{{ route('transport.index') }}">Transport</a></li>
                <li><a class="hover:text-brand" href="{{ route('tours.index') }}">Tours</a></li>
                <li><a class="hover:text-brand" href="{{ route('packages.index') }}">Packages</a></li>
            </ul>
        </div>

        <div class="min-w-0">
            <h2 class="text-sm font-bold">Business</h2>
            <ul class="mt-4 space-y-2 text-sm text-muted">
                <li><a class="hover:text-brand" href="{{ route('group-request') }}">Group and corporate travel</a></li>
                <li><a class="hover:text-brand" href="{{ route('contact', ['type' => 'partner']) }}">Become a partner</a></li>
                <li><a class="hover:text-brand" href="{{ route('contact', ['type' => 'sponsor']) }}">Sponsor an event</a></li>
                <li><a class="hover:text-brand" href="{{ route('home') }}#invest">Invest in Prestiva</a></li>
                <li><a class="hover:text-brand" href="{{ route('contact') }}">Contact</a></li>
            </ul>
        </div>

        <div class="min-w-0">
            <h2 class="text-sm font-bold">Good to know</h2>
            <p class="mt-4 text-sm text-muted">Prestiva does not sell event tickets. When tickets are on sale we link to the authorized seller.</p>
            <p class="mt-3 text-sm text-muted">Events marked "unverified" have no confirmed dates or venues yet.</p>
        </div>
    </div>

    <div class="border-t border-line">
        <div class="wrap flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {{ date('Y') }} {{ $site['legal_name'] }}. All rights reserved.</p>
            <p><a class="hover:text-brand" href="{{ route('sitemap') }}">Sitemap</a></p>
        </div>
    </div>
</footer>
