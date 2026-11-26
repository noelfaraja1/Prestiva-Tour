<?php

namespace App\Models;

use App\Models\Concerns\IsListing;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Package extends Model
{
    use IsListing, SoftDeletes;

    protected $guarded = [];

    protected $casts = [
        'is_demo' => 'boolean',
        'is_featured' => 'boolean',
        'price_minor' => 'integer',
        'supplier_cost_minor' => 'integer',
        'capacity' => 'integer',
        'booking_deadline' => 'date',
    ];

    public function items(): HasMany
    {
        return $this->hasMany(PackageItem::class);
    }

    public function listingType(): string
    {
        return 'package';
    }

    public function tagValue(): string
    {
        return (string) $this->type;
    }
}
