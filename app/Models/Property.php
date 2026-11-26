<?php

namespace App\Models;

use App\Models\Concerns\IsListing;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Property extends Model
{
    use IsListing, SoftDeletes;

    protected $guarded = [];

    protected $casts = ['is_demo' => 'boolean', 'price_minor' => 'integer'];

    public function partner(): BelongsTo
    {
        return $this->belongsTo(Partner::class);
    }

    public function destination(): BelongsTo
    {
        return $this->belongsTo(Destination::class);
    }

    public function roomTypes(): HasMany
    {
        return $this->hasMany(RoomType::class);
    }

    public function listingType(): string
    {
        return 'stay';
    }

    public function tagValue(): string
    {
        return (string) $this->type;
    }
}
