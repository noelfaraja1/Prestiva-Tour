{{-- One labelled form field with its validation message. <x-field name="email" label="Email" type="email" /> --}}
@props(['name', 'label', 'type' => 'text', 'value' => null, 'required' => false])

<div>
    <label for="{{ $name }}" class="label">{{ $label }}@if ($required)<span class="text-red-600" aria-hidden="true"> *</span>@endif</label>
    <input
        id="{{ $name }}"
        name="{{ $name }}"
        type="{{ $type }}"
        value="{{ $type === 'password' ? '' : old($name, $value) }}"
        @required($required)
        {{ $attributes->merge(['class' => 'input']) }}
    >
    @error($name)
        <p class="field-error">{{ $message }}</p>
    @enderror
</div>
