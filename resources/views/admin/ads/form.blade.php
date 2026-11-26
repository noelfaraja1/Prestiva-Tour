{{-- Create or edit an advert or sponsorship. --}}
@extends('layouts.app')

@section('content')
<div class="wrap max-w-3xl py-12">
    <a href="{{ route('admin.ads.index') }}" class="text-sm text-muted hover:text-brand">← Back to list</a>
    <h1 class="mt-2 text-3xl font-extrabold">{{ $campaign->exists ? 'Edit campaign' : 'New campaign' }}</h1>

    <form method="POST" action="{{ $campaign->exists ? route('admin.ads.update', $campaign->id) : route('admin.ads.store') }}" class="mt-8 space-y-8">
        @csrf
        @if ($campaign->exists)
            @method('PUT')
        @endif

        <fieldset class="space-y-4 rounded-2xl border border-line p-5">
            <legend class="px-2 text-sm font-bold">What people see</legend>
            <x-field name="advertiser" label="Advertiser" :value="$campaign->advertiser" :required="true" />
            <x-field name="headline" label="Headline" :value="$campaign->headline" :required="true" />
            <div>
                <label for="body" class="label">Message</label>
                <textarea id="body" name="body" rows="2" maxlength="240" required class="input">{{ old('body', $campaign->body) }}</textarea>
            </div>
            <x-field name="action_label" label="Button text" :value="$campaign->action_label" :required="true" />
            <x-field name="url" label="Button link (must start with https://)" :value="$campaign->url" :required="true" placeholder="https://..." />
        </fieldset>

        <fieldset class="space-y-4 rounded-2xl border border-line p-5">
            <legend class="px-2 text-sm font-bold">Where and when</legend>
            <div>
                <label for="kind" class="label">Type</label>
                <select id="kind" name="kind" class="input">
                    @foreach (['ad' => 'Advert', 'sponsorship' => 'Event sponsorship'] as $value => $label)
                        <option value="{{ $value }}" @selected(old('kind', $campaign->kind) === $value)>{{ $label }}</option>
                    @endforeach
                </select>
            </div>
            <div>
                <label for="placement" class="label">Ad space</label>
                <select id="placement" name="placement" class="input">
                    @foreach ($placements as $value => $label)
                        <option value="{{ $value }}" @selected(old('placement', $campaign->placement) === $value)>{{ $label }}</option>
                    @endforeach
                </select>
            </div>
            <div>
                <label for="event_id" class="label">Only on this event's page (optional)</label>
                <select id="event_id" name="event_id" class="input">
                    <option value="">Every event</option>
                    @foreach ($events as $event)
                        <option value="{{ $event->id }}" @selected((int) old('event_id', $campaign->event_id) === $event->id)>{{ $event->name }}</option>
                    @endforeach
                </select>
            </div>
            <div class="grid gap-4 sm:grid-cols-2">
                <div>
                    <label for="starts_at" class="label">Starts (optional)</label>
                    <input id="starts_at" type="date" name="starts_at" class="input" value="{{ old('starts_at', $campaign->starts_at?->toDateString()) }}">
                </div>
                <div>
                    <label for="ends_at" class="label">Ends (optional)</label>
                    <input id="ends_at" type="date" name="ends_at" class="input" value="{{ old('ends_at', $campaign->ends_at?->toDateString()) }}">
                </div>
            </div>
            <div>
                <label for="status" class="label">Status</label>
                <select id="status" name="status" class="input">
                    @foreach (['active' => 'Active', 'paused' => 'Paused'] as $value => $label)
                        <option value="{{ $value }}" @selected(old('status', $campaign->status) === $value)>{{ $label }}</option>
                    @endforeach
                </select>
            </div>
        </fieldset>

        <fieldset class="space-y-4 rounded-2xl border border-line p-5">
            <legend class="px-2 text-sm font-bold">Billing</legend>
            <div>
                <label for="price_minor" class="label">Price (TZS)</label>
                <input id="price_minor" type="number" min="0" step="1" name="price_minor" required class="input" value="{{ old('price_minor', $campaign->price_minor ?? 0) }}">
            </div>
            <div>
                <label for="payment_status" class="label">Payment</label>
                <select id="payment_status" name="payment_status" class="input">
                    @foreach (['unpaid' => 'Not paid yet', 'paid' => 'Paid'] as $value => $label)
                        <option value="{{ $value }}" @selected(old('payment_status', $campaign->payment_status) === $value)>{{ $label }}</option>
                    @endforeach
                </select>
            </div>
        </fieldset>

        <button type="submit" class="btn btn-primary">Save campaign</button>
    </form>
</div>
@endsection
