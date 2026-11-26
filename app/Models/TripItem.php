<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphTo;

class TripItem extends Model
{
    protected $guarded = [];

    protected $casts = ['quantity' => 'integer'];

    public function trip(): BelongsTo
    {
        return $this->belongsTo(Trip::class);
    }

    public function itemable(): MorphTo
    {
        return $this->morphTo();
    }
}
