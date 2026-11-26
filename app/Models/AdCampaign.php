<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** A paid advert or event sponsorship shown in the app. */
class AdCampaign extends Model
{
    public const PLACEMENTS = [
        'home_top' => 'Home, top',
        'home_middle' => 'Home, middle',
        'packages' => 'Packages list',
        'explore' => 'Explore lists',
        'event_detail' => 'Event page',
    ];

    protected $guarded = [];

    protected $casts = [
        'starts_at' => 'datetime',
        'ends_at' => 'datetime',
        'price_minor' => 'integer',
        'impressions' => 'integer',
        'clicks' => 'integer',
    ];

    public function event(): BelongsTo
    {
        return $this->belongsTo(Event::class);
    }

    /** Campaigns customers can see now: active, paid for and inside their dates. */
    public function scopeLive(Builder $query): Builder
    {
        return $query
            ->where('status', 'active')
            ->where('payment_status', 'paid')
            ->where(fn ($q) => $q->whereNull('starts_at')->orWhere('starts_at', '<=', now()))
            ->where(fn ($q) => $q->whereNull('ends_at')->orWhere('ends_at', '>=', now()));
    }
}
