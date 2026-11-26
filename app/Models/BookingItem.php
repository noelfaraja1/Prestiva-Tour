<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\MorphTo;

class BookingItem extends Model
{
    protected $guarded = [];

    protected $casts = [
        'unit_price_minor' => 'integer',
        'line_total_minor' => 'integer',
        'supplier_cost_minor' => 'integer',
        'quantity' => 'integer',
    ];

    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }

    public function partner(): BelongsTo
    {
        return $this->belongsTo(Partner::class);
    }

    public function bookable(): MorphTo
    {
        return $this->morphTo();
    }

    public function commission(): HasOne
    {
        return $this->hasOne(Commission::class);
    }
}
