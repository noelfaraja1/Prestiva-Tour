{{--
    Edit a listing. The "Image source" box is where you paste the real picture:
    a full link (https://...) or a path inside /public (images/events/afcon.jpg).
--}}
@extends('layouts.app')

@section('content')
@php($isEvent = $item instanceof \App\Models\Event)
@php($canFeature = $isEvent || $item instanceof \App\Models\Tour || $item instanceof \App\Models\Package)

<div class="wrap max-w-3xl py-12">
    <a href="{{ route('admin.listings.index', $segment) }}" class="text-sm text-muted hover:text-brand">← Back to list</a>
    <h1 class="mt-2 text-3xl font-extrabold">Edit: {{ $item->name }}</h1>

    <form method="POST" action="{{ route('admin.listings.update', [$segment, $item->id]) }}" class="mt-8 space-y-8">
        @csrf
        @method('PUT')

        {{-- Picture --}}
        <fieldset class="space-y-4 rounded-2xl border border-line p-5">
            <legend class="px-2 text-sm font-bold">Picture</legend>
            <div class="aspect-[16/9] max-w-sm overflow-hidden rounded-xl bg-surface"><x-cover :model="$item" /></div>

            <x-field name="image_url" label="Image source (link or path inside /public)" :value="$item->image_url" placeholder="https://...  or  images/events/my-photo.jpg" />
            <x-field name="image_alt" label="Picture description (for search engines and screen readers)" :value="$item->image_alt" />

            <div>
                <label for="scene" class="label">Illustration shown while there is no picture</label>
                <select id="scene" name="scene" class="input">
                    <option value="">Automatic</option>
                    @foreach ($scenes as $scene)
                        <option value="{{ $scene }}" @selected(old('scene', $item->scene) === $scene)>{{ \Illuminate\Support\Str::headline($scene) }}</option>
                    @endforeach
                </select>
            </div>
        </fieldset>

        {{-- Details --}}
        <fieldset class="space-y-4 rounded-2xl border border-line p-5">
            <legend class="px-2 text-sm font-bold">Details</legend>
            <x-field name="name" label="Name" :value="$item->name" :required="true" />
            <x-field name="city" label="City" :value="$item->city" />
            <div>
                <label for="description" class="label">Description</label>
                <textarea id="description" name="description" rows="4" class="input">{{ old('description', $item->description) }}</textarea>
            </div>
            <div>
                <label for="status" class="label">Status</label>
                <select id="status" name="status" class="input">
                    @foreach ($statuses as $status)
                        <option value="{{ $status }}" @selected(old('status', $item->status) === $status)>{{ \Illuminate\Support\Str::headline($status) }}</option>
                    @endforeach
                </select>
            </div>
            @if ($canFeature)
                <label class="flex items-center gap-2 text-sm"><input type="checkbox" name="is_featured" value="1" @checked(old('is_featured', $item->is_featured))> Show first on the home page</label>
            @endif
        </fieldset>

        {{-- Event-only fields --}}
        @if ($isEvent)
            <fieldset class="space-y-4 rounded-2xl border border-line p-5">
                <legend class="px-2 text-sm font-bold">Event details</legend>
                <x-field name="venue" label="Venue" :value="$item->venue" />
                <div class="grid gap-4 sm:grid-cols-2">
                    <x-field name="starts_at" label="Starts" type="datetime-local" :value="$item->starts_at?->format('Y-m-d\TH:i')" />
                    <x-field name="ends_at" label="Ends" type="datetime-local" :value="$item->ends_at?->format('Y-m-d\TH:i')" />
                </div>
                <div>
                    <label for="verification_status" class="label">Verification</label>
                    <select id="verification_status" name="verification_status" class="input">
                        @foreach (['unverified', 'verified'] as $value)
                            <option value="{{ $value }}" @selected(old('verification_status', $item->verification_status) === $value)>{{ ucfirst($value) }}</option>
                        @endforeach
                    </select>
                </div>
                <x-field name="verification_note" label="Verification note (shown on the event page)" :value="$item->verification_note" />
                <div>
                    <label for="highlights" class="label">Highlights (one per line)</label>
                    <textarea id="highlights" name="highlights" rows="4" class="input">{{ old('highlights', implode("\n", $item->highlights ?? [])) }}</textarea>
                </div>
                <div>
                    <label for="gallery" class="label">Gallery picture sources (one per line)</label>
                    <textarea id="gallery" name="gallery" rows="4" class="input" placeholder="https://...">{{ old('gallery', implode("\n", $item->gallery ?? [])) }}</textarea>
                </div>
            </fieldset>
        @endif

        <button type="submit" class="btn btn-primary">Save changes</button>
    </form>
</div>
@endsection
