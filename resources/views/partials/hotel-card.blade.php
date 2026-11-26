<article class="hotel-card h-100">
    <div class="hotel-media">
        <img src="{{ asset('images/'.$hotel['image']) }}" alt="{{ $hotel['name'] }}" width="600" height="400" loading="lazy">
        <span class="hotel-rating">
            <i class="bi bi-star-fill" aria-hidden="true"></i>
            <span class="visually-hidden">Rated</span> {{ $hotel['rating'] }}
        </span>
        <button type="button" class="hotel-wish" aria-pressed="false" aria-label="Save {{ $hotel['name'] }}" data-wish>
            <i class="bi bi-heart" aria-hidden="true"></i>
        </button>
    </div>
    <div class="hotel-body">
        <h3 class="hotel-name">{{ $hotel['name'] }}</h3>
        <p class="hotel-address"><i class="bi bi-geo-alt" aria-hidden="true"></i> {{ $hotel['address'] }}</p>
        <p class="hotel-price">${{ number_format($hotel['price'], 2) }}<small>/ night</small></p>
        <a href="#" class="btn btn-soft w-100 mt-auto">Book Now<span class="visually-hidden">: {{ $hotel['name'] }}</span></a>
    </div>
</article>
