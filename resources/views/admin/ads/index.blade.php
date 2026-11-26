{{-- Adverts and sponsorships. A campaign shows in the app only when it is active, paid and inside its dates. --}}
@extends('layouts.app')

@section('content')
<div class="wrap py-12">
    <h1 class="text-3xl font-extrabold">Ads and sponsorships</h1>
    <div class="mt-6">@include('admin._nav')</div>

    <div class="flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-muted">A campaign shows in the app only when it is active, marked as paid and inside its dates.</p>
        <a href="{{ route('admin.ads.create') }}" class="btn btn-primary">New campaign</a>
    </div>

    <ul class="mt-4 divide-y divide-line rounded-2xl border border-line">
        @forelse ($campaigns as $campaign)
            <li class="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
                <div class="min-w-0">
                    <p class="font-semibold">{{ $campaign->headline }}
                        <span class="badge ml-2">{{ \Illuminate\Support\Str::headline($campaign->status) }}</span>
                        <span class="badge ml-1">{{ \Illuminate\Support\Str::headline($campaign->payment_status) }}</span>
                    </p>
                    <p class="text-sm text-muted">
                        {{ $campaign->advertiser }} · {{ \App\Models\AdCampaign::PLACEMENTS[$campaign->placement] ?? $campaign->placement }}@if ($campaign->event) · {{ $campaign->event->name }}@endif
                    </p>
                    <p class="mt-1 text-sm">
                        {{ \App\Support\Money::format($campaign->price_minor, $campaign->currency) }}
                        · {{ number_format($campaign->impressions) }} {{ \Illuminate\Support\Str::plural('view', $campaign->impressions) }}
                        · {{ number_format($campaign->clicks) }} {{ \Illuminate\Support\Str::plural('tap', $campaign->clicks) }}
                    </p>
                </div>
                <div class="flex items-center gap-2">
                    <a href="{{ route('admin.ads.edit', $campaign->id) }}" class="btn btn-ghost">Edit</a>
                    <form method="POST" action="{{ route('admin.ads.destroy', $campaign->id) }}" onsubmit="return confirm('Delete this campaign?')">
                        @csrf
                        @method('DELETE')
                        <button type="submit" class="btn btn-ghost">Delete</button>
                    </form>
                </div>
            </li>
        @empty
            <li class="p-4 text-sm text-muted">No campaigns yet. Until there are, the app invites businesses to advertise.</li>
        @endforelse
    </ul>
    <div class="mt-6">{{ $campaigns->links() }}</div>
</div>
@endsection
