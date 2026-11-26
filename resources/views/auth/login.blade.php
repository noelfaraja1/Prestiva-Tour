@extends('layouts.app')

@section('content')
<div class="wrap max-w-md py-14">
    <h1 class="text-3xl font-extrabold">Sign in</h1>

    <form method="POST" action="{{ route('login') }}" class="mt-8 space-y-4">
        @csrf
        <x-field name="email" label="Email" type="email" :required="true" autocomplete="email" autofocus />
        <x-field name="password" label="Password" type="password" :required="true" autocomplete="current-password" />
        <label class="flex items-center gap-2 text-sm"><input type="checkbox" name="remember" value="1"> Keep me signed in</label>
        <button type="submit" class="btn btn-primary w-full">Sign in</button>
    </form>

    <p class="mt-6 text-sm text-muted">New to Prestiva? <a class="font-semibold text-brand" href="{{ route('register') }}">Create an account</a></p>
    <p class="mt-6 rounded-xl bg-surface p-4 text-xs text-muted">Demo accounts (password: <code>password</code>): customer@prestiva.test, admin@prestiva.test</p>
</div>
@endsection
