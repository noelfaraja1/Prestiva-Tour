{{-- Section heading: small label, big title, optional intro. <x-section-heading eyebrow="Events" title="..." intro="..." /> --}}
@props(['eyebrow' => null, 'title', 'intro' => null])

<div {{ $attributes->merge(['class' => 'max-w-2xl']) }}>
    @if ($eyebrow)
        <p class="eyebrow">{{ $eyebrow }}</p>
    @endif
    <h2 class="h-section">{{ $title }}</h2>
    @if ($intro)
        <p class="lead mt-3">{{ $intro }}</p>
    @endif
</div>
