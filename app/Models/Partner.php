<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Partner extends Model
{
    use SoftDeletes;

    protected $guarded = [];

    protected $casts = [
        'is_demo' => 'boolean',
        'commission_bps' => 'integer',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function properties(): HasMany
    {
        return $this->hasMany(Property::class);
    }

    public function vehicles(): HasMany
    {
        return $this->hasMany(Vehicle::class);
    }

    public function tours(): HasMany
    {
        return $this->hasMany(Tour::class);
    }

    public function isApproved(): bool
    {
        return $this->status === 'approved';
    }

    /** The listing model this kind of partner is allowed to manage. */
    public function listingModel(): string
    {
        return match ($this->type) {
            'stay' => Property::class,
            'transport' => Vehicle::class,
            'tour' => Tour::class,
        };
    }
}
