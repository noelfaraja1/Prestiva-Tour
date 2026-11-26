<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RoomType extends Model
{
    protected $guarded = [];

    protected $casts = ['price_minor' => 'integer'];

    public function property(): BelongsTo
    {
        return $this->belongsTo(Property::class);
    }
}
