@extends('layouts.app')

@section('content')
<div class="wrap max-w-md py-14">
    <h1 class="text-3xl font-extrabold">Create an account</h1>
    <p class="mt-2 text-sm text-muted">Your trip is kept when you sign up. Hotels, transport companies and tour operators: <a class="font-semibold text-brand" href="{{ route('contact', ['type' => 'partner']) }}">apply as a partner</a>.</p>

    <form method="POST" action="{{ route('register') }}" class="mt-8 space-y-4">
        @csrf
        <x-field name="name" label="Full name" :required="true" autocomplete="name" />
        <x-field name="email" label="Email" type="email" :required="true" autocomplete="email" />
        <x-field name="phone" label="Phone (optional)" type="tel" autocomplete="tel" />
        <x-field name="password" label="Password (8+ characters)" type="password" :required="true" autocomplete="new-password" />
        <x-field name="password_confirmation" label="Confirm password" type="password" :required="true" autocomplete="new-password" />
        <button type="submit" class="btn btn-primary w-full">Create account</button>
    </form>

    <p class="mt-6 text-sm text-muted">Already registered? <a class="font-semibold text-brand" href="{{ route('login') }}">Sign in</a></p>
</div>
@endsection
