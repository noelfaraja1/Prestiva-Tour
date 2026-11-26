<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Refund extends Model
{
    protected $guarded = [];

    protected $casts = ['amount_minor' => 'integer', 'base_amount_minor' => 'integer'];

    public function payment(): BelongsTo
    {
        return $this->belongsTo(Payment::class);
    }
}
