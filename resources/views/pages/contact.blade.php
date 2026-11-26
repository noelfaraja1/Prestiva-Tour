{{-- Contact form. The "type" decides which inbox label the message gets (partner, sponsor, investor...). --}}
@extends('layouts.app')

@section('content')
<div class="wrap max-w-2xl py-12">
    <h1 class="text-3xl font-extrabold sm:text-4xl">Contact us</h1>
    <p class="lead mt-3">Questions, partnerships, sponsorship or investment. We reply by email.</p>

    <form method="POST" action="{{ route('contact.store') }}" class="mt-8 space-y-4">
        @csrf
        <div>
            <label for="type" class="label">What is this about?</label>
            <select id="type" name="type" class="input">
                @foreach (['contact' => 'General question', 'partner' => 'Becoming a partner', 'sponsor' => 'Sponsoring an event', 'advertiser' => 'Advertising', 'investor' => 'Investing', 'corporate' => 'Corporate travel'] as $value => $label)
                    <option value="{{ $value }}" @selected(old('type', $type) === $value)>{{ $label }}</option>
                @endforeach
            </select>
        </div>
        <x-field name="name" label="Your name" :required="true" autocomplete="name" />
        <x-field name="email" label="Email" type="email" :required="true" autocomplete="email" />
        <x-field name="phone" label="Phone (optional)" type="tel" autocomplete="tel" />
        <x-field name="organization" label="Organization (optional)" autocomplete="organization" />
        <div>
            <label for="message" class="label">Message <span class="text-red-600" aria-hidden="true">*</span></label>
            <textarea id="message" name="message" rows="5" required class="input">{{ old('message') }}</textarea>
            @error('message')<p class="field-error">{{ $message }}</p>@enderror
        </div>
        <button type="submit" class="btn btn-primary">Send message</button>
    </form>
</div>
@endsection
