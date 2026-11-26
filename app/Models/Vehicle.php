<?php

namespace App\Models;

use App\Models\Concerns\IsListing;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Vehicle extends Model
{
    use IsListing, SoftDeletes;

    protected $guarded = [];

    protected $casts = ['is_demo' => 'boolean', 'price_minor' => 'integer', 'seats' => 'integer'];

    public function partner(): BelongsTo
    {
        return $this->belongsTo(Partner::class);
    }

    public function listingType(): string
    {
        return 'transport';
    }

    public function tagValue(): string
    {
        return (string) $this->category;
    }
}
