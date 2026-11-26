{{-- Admin sub-navigation. --}}
<nav class="mb-8 flex flex-wrap gap-2" aria-label="Admin">
    <a href="{{ route('admin.dashboard') }}" class="chip {{ request()->routeIs('admin.dashboard') ? 'chip-active' : '' }}">Overview</a>
    @foreach (['events' => 'Events', 'stays' => 'Stays', 'transport' => 'Transport', 'tours' => 'Tours', 'packages' => 'Packages'] as $segment => $label)
        <a href="{{ route('admin.listings.index', $segment) }}" class="chip {{ request()->route('segment') === $segment ? 'chip-active' : '' }}">{{ $label }}</a>
    @endforeach
    <a href="{{ route('admin.ads.index') }}" class="chip {{ request()->routeIs('admin.ads.*') ? 'chip-active' : '' }}">Ads</a>
    <a href="{{ route('admin.inbox') }}" class="chip {{ request()->routeIs('admin.inbox') ? 'chip-active' : '' }}">Inbox</a>
</nav>
