<?php

namespace App\Models;

use App\Models\Concerns\HasImage;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Destination extends Model
{
    use HasImage;

    protected $guarded = [];

    protected $casts = ['is_demo' => 'boolean'];

    public function properties(): HasMany
    {
        return $this->hasMany(Property::class);
    }

    public function tours(): HasMany
    {
        return $this->hasMany(Tour::class);
    }
}
