{{-- Success message and validation summary shown under the header. --}}
@if (session('status'))
    <div class="wrap pt-4" role="status">
        <p class="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">{{ session('status') }}</p>
    </div>
@endif

@if ($errors->any() && ! request()->routeIs('login', 'register'))
    <div class="wrap pt-4" role="alert">
        <ul class="list-inside list-disc rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-800 dark:text-red-200">
            @foreach ($errors->all() as $error)
                <li>{{ $error }}</li>
            @endforeach
        </ul>
    </div>
@endif
