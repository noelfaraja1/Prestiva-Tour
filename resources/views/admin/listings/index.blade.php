@extends('layouts.app')

@section('content')
<div class="wrap py-12">
    <h1 class="text-3xl font-extrabold">{{ \Illuminate\Support\Str::headline($segment) }}</h1>
    <div class="mt-6">@include('admin._nav')</div>

    <div class="overflow-x-auto rounded-2xl border border-line">
        <table class="w-full min-w-[40rem] text-left text-sm">
            <thead class="bg-surface text-muted">
                <tr><th class="p-4">Picture</th><th class="p-4">Name</th><th class="p-4">Status</th><th class="p-4">Image source</th><th class="p-4"></th></tr>
            </thead>
            <tbody class="divide-y divide-line">
                @foreach ($items as $item)
                    <tr>
                        <td class="p-4"><div class="h-12 w-20 overflow-hidden rounded-lg"><x-cover :model="$item" /></div></td>
                        <td class="p-4 font-semibold">{{ $item->name }}</td>
                        <td class="p-4"><span class="badge">{{ \Illuminate\Support\Str::headline($item->status) }}</span></td>
                        <td class="p-4">
                            @if ($item->hasRealImage())
                                <span class="badge badge-ok">Set</span>
                            @else
                                <span class="badge badge-warn">Illustration</span>
                            @endif
                        </td>
                        <td class="p-4 text-right"><a class="font-semibold text-brand" href="{{ route('admin.listings.edit', [$segment, $item->id]) }}">Edit</a></td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    </div>
    <div class="mt-6">{{ $items->links() }}</div>
</div>
@endsection
