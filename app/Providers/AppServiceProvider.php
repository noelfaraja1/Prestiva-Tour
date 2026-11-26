<?php

namespace App\Providers;

use App\Models\Booking;
use App\Policies\BookingPolicy;
use App\Support\Catalogue;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Database\Eloquent\Relations\Relation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        // Short aliases ("property", "vehicle"...) are stored in polymorphic columns.
        // Not enforced, so Sanctum's own morph columns keep working.
        Relation::morphMap(Catalogue::MORPHS);

        Gate::policy(Booking::class, BookingPolicy::class);

        RateLimiter::for('prestiva-api', function (Request $request) {
            return Limit::perMinute(120)->by($request->ip());
        });

        // Login, registration and public forms.
        RateLimiter::for('auth', function (Request $request) {
            return Limit::perMinute(10)->by($request->ip());
        });
    }
}
