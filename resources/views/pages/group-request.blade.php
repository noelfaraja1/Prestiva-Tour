{{-- Group and corporate travel request: dates, party size, optional event. Answered with a quotation. --}}
@extends('layouts.app')

@section('content')
<div class="wrap max-w-2xl py-12">
    <h1 class="text-3xl font-extrabold sm:text-4xl">Group travel request</h1>
    <p class="lead mt-3">Teams, companies, fan clubs and delegations. Tell us the dates and the size, and we prepare a quotation from partner rates.</p>

    <form method="POST" action="{{ route('group-request.store') }}" class="mt-8 space-y-4">
        @csrf
        <div>
            <label for="event_id" class="label">Event (optional)</label>
            <select id="event_id" name="event_id" class="input">
                <option value="">Not tied to an event</option>
                @foreach ($events as $event)
                    <option value="{{ $event->id }}" @selected((string) old('event_id', $selected) === (string) $event->id)>{{ $event->name }}</option>
                @endforeach
            </select>
        </div>
        <x-field name="contact_name" label="Contact name" :required="true" autocomplete="name" />
        <div class="grid gap-4 sm:grid-cols-2">
            <x-field name="contact_email" label="Email" type="email" :required="true" autocomplete="email" />
            <x-field name="contact_phone" label="Phone (optional)" type="tel" autocomplete="tel" />
        </div>
        <x-field name="organization" label="Team or company (optional)" autocomplete="organization" />
        <div class="grid gap-4 sm:grid-cols-3">
            <x-field name="party_size" label="People" type="number" min="1" :required="true" />
            <x-field name="arrival_date" label="Arrival" type="date" :required="true" />
            <x-field name="departure_date" label="Departure" type="date" :required="true" />
        </div>
        <div>
            <label for="notes" class="label">What do you need? (rooms, transfers, tours...)</label>
            <textarea id="notes" name="notes" rows="4" class="input">{{ old('notes') }}</textarea>
        </div>
        <button type="submit" class="btn btn-primary">Request a quotation</button>
    </form>
</div>
@endsection
