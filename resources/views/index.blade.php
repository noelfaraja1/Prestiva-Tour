@extends('layouts.app')

@section('title', 'Camp | Your Perfect Stay at the Best Price')

@section('content')
    {{-- Hero and search --}}
    <section class="hero inset-panel">
        <img class="panel-bg" src="{{ asset('images/hero.jpg') }}" alt="" fetchpriority="high">
        <div class="container hero-content">
            <div class="hero-copy text-center">
                <h1>Your Perfect Stay at the Best Price</h1>
                <p>We bring together the people, brands, and technology that enable the success of others&mdash;welcoming every guest, every partner, everywhere their journey takes them.</p>
            </div>

            <form class="search-card" data-demo-form>
                <div class="search-tabs" role="group" aria-label="Search type">
                    @foreach ($searchTabs as $tab)
                        <button type="button" class="search-tab {{ $loop->first ? 'active' : '' }}" aria-pressed="{{ $loop->first ? 'true' : 'false' }}" data-search-tab>
                            <i class="bi {{ $tab['icon'] }}" aria-hidden="true"></i> {{ $tab['label'] }}
                        </button>
                    @endforeach
                </div>

                <div class="row g-3">
                    <div class="col-12 col-lg-3">
                        <label class="search-label" for="searchLocation"><i class="bi bi-geo-alt" aria-hidden="true"></i> Location</label>
                        <input id="searchLocation" type="text" class="form-control" value="Zurich, Switzerland" autocomplete="off">
                    </div>
                    <div class="col-6 col-lg-3">
                        <label class="search-label" for="searchCheckIn"><i class="bi bi-calendar4" aria-hidden="true"></i> Check in</label>
                        <input id="searchCheckIn" type="date" class="form-control" value="{{ $checkIn }}" min="{{ now()->toDateString() }}">
                    </div>
                    <div class="col-6 col-lg-3">
                        <label class="search-label" for="searchCheckOut"><i class="bi bi-calendar4" aria-hidden="true"></i> Check out</label>
                        <input id="searchCheckOut" type="date" class="form-control" value="{{ $checkOut }}" min="{{ $checkIn }}">
                    </div>
                    <div class="col-12 col-lg-3">
                        <label class="search-label" for="searchGuests"><i class="bi bi-person" aria-hidden="true"></i> Guests</label>
                        <select id="searchGuests" class="form-select">
                            @foreach (range(1, 6) as $count)
                                <option value="{{ $count }}" @selected($count === 2)>{{ $count }} {{ Str::plural('Guest', $count) }}</option>
                            @endforeach
                        </select>
                    </div>
                </div>

                <div class="search-footer">
                    <div class="form-check mb-0">
                        <input class="form-check-input" type="checkbox" id="searchWork">
                        <label class="form-check-label" for="searchWork">I am travelling for work</label>
                    </div>
                    <button type="submit" class="btn btn-primary search-submit">
                        <i class="bi bi-search me-2" aria-hidden="true"></i>Search Now
                    </button>
                </div>
            </form>
        </div>
    </section>

    {{-- Places --}}
    <section class="section">
        <div class="container">
            <div class="section-intro text-center mx-auto">
                <h2 class="section-title">Experience Thailand's<br>Nature Beauty</h2>
                <p>Embark on an enriching exploration of the vibrant landscapes, rich cultural tapestry, and warm hospitality of Thailand</p>
            </div>

            <div class="row row-cols-2 row-cols-lg-4 g-3 g-xl-4">
                @foreach ($places as $place)
                    <div class="col">
                        <a href="#" class="place-card">
                            <img src="{{ asset('images/'.$place['image']) }}" alt="" width="600" height="825" loading="lazy">
                            <span class="place-text">
                                <strong>{{ $place['name'] }}</strong>
                                <span>{{ $place['location'] }}</span>
                            </span>
                            <i class="bi bi-arrow-right place-arrow" aria-hidden="true"></i>
                        </a>
                    </div>
                @endforeach
            </div>

            <div class="text-center mt-4 mt-lg-5">
                <a href="#" class="btn btn-soft">Explore All Places</a>
            </div>
        </div>
    </section>

    {{-- Featured hotels --}}
    <section class="section pt-0">
        <div class="container">
            <h2 class="section-title mb-4">Discover Top-Rated<br>Featured Hotels Globally.</h2>

            <div class="country-filter" role="group" aria-label="Filter hotels by country">
                <button type="button" class="country-pill active" aria-pressed="true" data-country-filter="all">All Countries</button>
                @foreach ($countries as $country)
                    <button type="button" class="country-pill" aria-pressed="false" data-country-filter="{{ $country }}">{{ $country }}</button>
                @endforeach
            </div>

            <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3 g-xl-4">
                @foreach ($hotels as $hotel)
                    <div class="col" data-country="{{ $hotel['country'] }}">
                        @include('partials.hotel-card')
                    </div>
                @endforeach
            </div>

            <p class="text-center text-secondary py-5 mb-0 d-none" role="status" data-country-empty>
                No featured hotels here yet. Please try another country.
            </p>

            <div class="text-center mt-4 mt-lg-5">
                <a href="#" class="btn btn-soft">View All Hotel</a>
            </div>
        </div>
    </section>

    <div class="tinted">
        {{-- Why Camp --}}
        <section class="section">
            <div class="container">
                <div class="row align-items-center gy-4 gx-xl-5">
                    <div class="col-12 col-lg-6">
                        <h2 class="section-title">Why Camp<br>Stands Out Here</h2>
                        <p class="section-lead mb-4">In the bustling world of travel and accommodation, Camp stands out as a beacon of excellence.</p>
                        <div class="d-grid gap-3 feature-list">
                            @foreach ($features as $feature)
                                <div class="feature-card">
                                    <h3><i class="bi {{ $feature['icon'] }}" aria-hidden="true"></i> {{ $feature['title'] }}</h3>
                                    <p>{{ $feature['text'] }}</p>
                                </div>
                            @endforeach
                        </div>
                    </div>
                    <div class="col-12 col-lg-6">
                        <img class="why-photo" src="{{ asset('images/traveler.jpg') }}" alt="A traveler with a backpack looking out over a mountain valley" width="900" height="1000" loading="lazy">
                    </div>
                </div>
            </div>
        </section>

        {{-- Reviews --}}
        <section class="section pt-0">
            <div class="container">
                <div class="section-intro text-center mx-auto">
                    <h2 class="section-title">Stories from Our Guests</h2>
                    <p>In the bustling world of travel and accommodation, Camp stands out as a beacon of excellence.</p>
                </div>

                <div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3 g-xl-4 justify-content-center">
                    @foreach ($reviews as $review)
                        <div class="col">
                            <figure class="review-card h-100 mb-0">
                                <figcaption class="review-head">
                                    <img src="{{ asset('images/'.$review['avatar']) }}" alt="" width="52" height="52" loading="lazy">
                                    <span class="review-author">
                                        <strong>{{ $review['name'] }}</strong>
                                        <small>{{ $review['date'] }}</small>
                                    </span>
                                    <span class="review-stars" role="img" aria-label="{{ $review['rating'] }} out of 5 stars">
                                        @foreach (range(1, 5) as $star)
                                            <i class="bi {{ $review['rating'] >= $star ? 'bi-star-fill' : ($review['rating'] >= $star - 0.5 ? 'bi-star-half' : 'bi-star') }}" aria-hidden="true"></i>
                                        @endforeach
                                    </span>
                                </figcaption>
                                <blockquote class="review-text mb-0">{{ $review['text'] }}</blockquote>
                            </figure>
                        </div>
                    @endforeach
                </div>

                <div class="text-center mt-4 mt-lg-5">
                    <a href="#" class="btn btn-primary">View All Reviews</a>
                </div>
            </div>
        </section>
    </div>

    {{-- Unique properties --}}
    <section class="section">
        <div class="container">
            <div class="row align-items-end gy-3 mb-4">
                <div class="col-12 col-lg-7">
                    <h2 class="section-title mb-0">Stay at Our Top<br>Unique Properties</h2>
                </div>
                <div class="col-12 col-lg-5">
                    <p class="section-lead mb-3">The results are in! Explore this year's expert-approved list of must-see destinations, places, and unforgettable experiences guaranteed to inspire.</p>
                    <a href="#" class="btn btn-soft">View All Properties</a>
                </div>
            </div>

            <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3 g-xl-4">
                @foreach ($uniqueHotels as $hotel)
                    <div class="col">
                        @include('partials.hotel-card')
                    </div>
                @endforeach
            </div>
        </div>
    </section>

    {{-- Promotions --}}
    <section class="promo inset-panel">
        <img class="panel-bg" src="{{ asset('images/promo.jpg') }}" alt="" loading="lazy">
        <div class="container">
            <div class="row align-items-center gy-4">
                <div class="col-12 col-lg-6">
                    <div class="promo-panel">
                        <h2>New year, new adventures</h2>
                        <p>Save 15% or more when you book and stay before 1 April 2024</p>
                        <a href="#" class="btn btn-primary">Find Early 2024 Deals</a>
                    </div>
                </div>
                <div class="col-12 col-lg-6">
                    <div class="promo-panel promo-glass">
                        <h2>Take your longest holiday yet</h2>
                        <p>Browse properties offering long-term stays, many at reduced monthly rates.</p>
                        <a href="#" class="btn btn-light">Find a stay</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
@endsection
