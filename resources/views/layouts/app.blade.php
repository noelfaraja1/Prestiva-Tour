{{--
    Main page layout. Every page extends this and fills the "content" section.

    Controllers pass a $seo array (App\Support\Seo::page()) that sets the title, description,
    share picture and structured data. Light mode is the default.
--}}
@php
    $site = config('prestiva.site');
    $seo = $seo ?? \App\Support\Seo::page($site['name']);
    $canonical = url()->current();
@endphp
<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    {{-- Theme and loader flags are set before first paint so the page never flashes. --}}
    <script>
        (function () {
            var root = document.documentElement;
            try {
                if (localStorage.getItem('prestiva-theme') === 'dark') { root.classList.add('dark'); }
                if (sessionStorage.getItem('prestiva-loader-seen')) { root.classList.add('no-loader'); }
            } catch (e) { /* storage blocked: stay in light mode */ }
        })();
    </script>

    <title>{{ $seo['title'] }}</title>
    <meta name="description" content="{{ $seo['description'] }}">
    <meta name="keywords" content="{{ $site['keywords'] }}">
    <meta name="robots" content="{{ $seo['index'] ? 'index, follow, max-image-preview:large' : 'noindex, follow' }}">
    <meta name="theme-color" content="#1f79b5">
    <link rel="canonical" href="{{ $canonical }}">

    {{-- Link previews (WhatsApp, Facebook, LinkedIn, X) --}}
    <meta property="og:site_name" content="{{ $site['name'] }}">
    <meta property="og:type" content="{{ $seo['type'] }}">
    <meta property="og:title" content="{{ $seo['title'] }}">
    <meta property="og:description" content="{{ $seo['description'] }}">
    <meta property="og:url" content="{{ $canonical }}">
    <meta property="og:image" content="{{ $seo['image'] }}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{ $seo['title'] }}">
    <meta name="twitter:description" content="{{ $seo['description'] }}">
    <meta name="twitter:image" content="{{ $seo['image'] }}">

    <link rel="icon" href="{{ asset('favicon.svg') }}" type="image/svg+xml">
    <link rel="apple-touch-icon" href="{{ asset('apple-touch-icon.png') }}">
    <link rel="manifest" href="{{ asset('site.webmanifest') }}">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">
    <link rel="stylesheet" href="{{ asset('css/prestiva.css') }}">

    {{-- Structured data for search engines: the company, plus anything this page adds. --}}
    <script type="application/ld+json">{!! json_encode(\App\Support\Seo::organization(), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
    @foreach ($seo['jsonLd'] as $block)
        <script type="application/ld+json">{!! json_encode($block, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
    @endforeach

    @stack('head')
</head>
<body class="min-h-screen">
    @include('partials.loader')

    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-ink">Skip to content</a>

    @include('partials.header')
    @include('partials.flash')

    <main id="main">
        @yield('content')
    </main>

    @include('partials.footer')

    <script src="{{ asset('js/prestiva.js') }}" defer></script>
    @stack('scripts')
</body>
</html>
