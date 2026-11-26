<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class GroupRequest extends Model
{
    protected $guarded = [];

    protected $casts = [
        'requirements' => 'array',
        'arrival_date' => 'date',
        'departure_date' => 'date',
        'party_size' => 'integer',
        'budget_minor' => 'integer',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function event(): BelongsTo
    {
        return $this->belongsTo(Event::class);
    }

    public function quotations(): HasMany
    {
        return $this->hasMany(Quotation::class);
    }

    public function ownedBy(User $user): bool
    {
        return $this->user_id === $user->id || strcasecmp((string) $this->contact_email, $user->email) === 0;
    }
}
