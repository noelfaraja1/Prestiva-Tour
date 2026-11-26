{{--
    Cover picture for any listing, event or destination.

    Usage:  <x-cover :model="$event" class="aspect-[16/10]" />

    The picture comes from the record's image_url. When it is empty (or fails to load),
    the built-in illustration is shown instead, so nothing ever looks broken.
--}}
@props(['model', 'eager' => false])

<img
    src="{{ $model->imageUrl() }}"
    alt="{{ $model->imageAlt() }}"
    width="800"
    height="500"
    loading="{{ $eager ? 'eager' : 'lazy' }}"
    decoding="async"
    onerror="this.onerror=null;this.src='{{ \App\Support\Image::placeholder($model->scene) }}'"
    {{ $attributes->merge(['class' => 'h-full w-full object-cover']) }}
>
