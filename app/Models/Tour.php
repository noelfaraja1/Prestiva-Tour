<?php

namespace App\Models;

use App\Models\Concerns\IsListing;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Tour extends Model
{
    use IsListing, SoftDeletes;

    protected $guarded = [];

    protected $casts = ['is_demo' => 'boolean', 'is_featured' => 'boolean', 'price_minor' => 'integer', 'duration_days' => 'integer'];

    public function partner(): BelongsTo
    {
        return $this->belongsTo(Partner::class);
    }

    public function destination(): BelongsTo
    {
        return $this->belongsTo(Destination::class);
    }

    public function listingType(): string
    {
        return 'tour';
    }

    public function tagValue(): string
    {
        return (string) $this->type;
    }
}
