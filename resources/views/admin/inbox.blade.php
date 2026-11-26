{{-- Enquiries (contact, partner, investor, sponsor) and group travel requests. --}}
@extends('layouts.app')

@section('content')
<div class="wrap py-12">
    <h1 class="text-3xl font-extrabold">Inbox</h1>
    <div class="mt-6">@include('admin._nav')</div>

    <h2 class="text-xl font-bold">Enquiries</h2>
    <ul class="mt-4 divide-y divide-line rounded-2xl border border-line">
        @forelse ($inquiries as $inquiry)
            <li class="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
                <div class="min-w-0">
                    <p class="font-semibold">{{ $inquiry->name }} <span class="badge ml-2">{{ \Illuminate\Support\Str::headline($inquiry->type) }}</span></p>
                    <p class="text-sm text-muted">{{ $inquiry->email }}@if ($inquiry->organization) · {{ $inquiry->organization }}@endif</p>
                    <p class="mt-2 text-sm">{{ $inquiry->message }}</p>
                </div>
                <form method="POST" action="{{ route('admin.inbox.update', $inquiry->id) }}" class="flex items-center gap-2">
                    @csrf
                    @method('PATCH')
                    <label for="status-{{ $inquiry->id }}" class="sr-only">Status</label>
                    <select id="status-{{ $inquiry->id }}" name="status" class="input !w-36">
                        @foreach (['new', 'in_progress', 'closed'] as $status)
                            <option value="{{ $status }}" @selected($inquiry->status === $status)>{{ \Illuminate\Support\Str::headline($status) }}</option>
                        @endforeach
                    </select>
                    <button type="submit" class="btn btn-ghost">Save</button>
                </form>
            </li>
        @empty
            <li class="p-4 text-sm text-muted">No enquiries yet.</li>
        @endforelse
    </ul>
    <div class="mt-6">{{ $inquiries->links() }}</div>

    <h2 class="mt-12 text-xl font-bold">Group travel requests</h2>
    <ul class="mt-4 divide-y divide-line rounded-2xl border border-line">
        @forelse ($groupRequests as $request)
            <li class="p-4">
                <p class="font-semibold">{{ $request->contact_name }} · {{ $request->party_size }} people</p>
                <p class="text-sm text-muted">{{ $request->contact_email }} · {{ $request->arrival_date->format('j M') }} to {{ $request->departure_date->format('j M Y') }}</p>
            </li>
        @empty
            <li class="p-4 text-sm text-muted">No requests yet.</li>
        @endforelse
    </ul>
</div>
@endsection
