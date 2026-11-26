{{--
    Card for a stay, transport option, tour or package.
    "View details" opens its own page; "Add" puts it in My Trip.
--}}
@props(['item'])

<article class="card-link group flex h-full flex-col">
    <a href="{{ $item->pageUrl() }}" class="relative block aspect-[16/10] overflow-hidden bg-surface" tabindex="-1" aria-hidden="true">
        <x-cover :model="$item" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span class="badge absolute left-3 top-3 bg-bg/90 text-ink backdrop-blur">{{ \Illuminate\Support\Str::headline($item->tagValue()) }}</span>
    </a>

    <div class="flex flex-1 flex-col gap-2 p-5">
        <p class="text-sm text-muted">{{ $item->city }}</p>
        <h3 class="text-lg font-bold leading-snug">
            <a href="{{ $item->pageUrl() }}" class="hover:text-brand">{{ $item->name }}</a>
        </h3>
        <p class="line-clamp-2 text-sm text-muted">{{ $item->description }}</p>

        <div class="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
            <p class="text-sm font-semibold">{{ $item->priceLabel() }}</p>

            <div class="flex items-center gap-2">
                <a href="{{ $item->pageUrl() }}" class="btn btn-ghost">View details</a>
                @if ($item->price_minor !== null)
                    <form method="POST" action="{{ route('trip.add') }}">
                        @csrf
                        <input type="hidden" name="kind" value="{{ $item->getMorphClass() }}">
                        <input type="hidden" name="id" value="{{ $item->id }}">
                        <button type="submit" class="btn btn-primary" aria-label="Add {{ $item->name }} to My Trip">Add</button>
                    </form>
                @endif
            </div>
        </div>
    </div>
</article>
