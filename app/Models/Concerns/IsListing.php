<?php

namespace App\Models\Concerns;

use App\Support\Catalogue;
use App\Support\Money;
use Illuminate\Database\Eloquent\Builder;

/**
 * Shared behaviour for anything shown in the public catalogue.
 * Events override isVisible() and scopeVisible() because they also show while ongoing.
 */
trait IsListing
{
    use HasImage;

    public function isVisible(): bool
    {
        return $this->status === 'published';
    }

    public function scopeVisible(Builder $query): Builder
    {
        return $query->where('status', 'published');
    }

    /** Public page for this listing, for example /events/afcon-2027-travel-experience. */
    public function pageUrl(): string
    {
        return route(Catalogue::segmentFor($this).'.show', $this->slug);
    }

    public function scopeFeatured(Builder $query): Builder
    {
        return $query->where('is_featured', true);
    }

    /** "TZS 180,000 per night", or "Request a quote" when no price is set. */
    public function priceLabel(): string
    {
        if ($this->price_minor === null) {
            return 'Request a quote';
        }

        return Money::format((int) $this->price_minor, $this->currency ?: config('prestiva.currency'))
            .' '.($this->price_unit ?? '');
    }
}
