<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Quotation extends Model
{
    protected $guarded = [];

    protected $casts = [
        'lines' => 'array',
        'total_minor' => 'integer',
        'valid_until' => 'date',
    ];

    public function groupRequest(): BelongsTo
    {
        return $this->belongsTo(GroupRequest::class);
    }

    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }
}
