<?php

namespace App\Models;

use App\Models\Concerns\IsListing;
use App\Support\Image;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Event extends Model
{
    use IsListing, SoftDeletes;

    protected $guarded = [];

    protected $casts = [
        'is_demo' => 'boolean',
        'starts_at' => 'datetime',
        'ends_at' => 'datetime',
        'is_featured' => 'boolean',
        'highlights' => 'array',
        'gallery' => 'array',
    ];

    public function organizer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'organizer_id');
    }

    public function ticketLinks(): HasMany
    {
        return $this->hasMany(EventTicketLink::class);
    }

    public function services(): HasMany
    {
        return $this->hasMany(EventService::class);
    }

    /** Gallery pictures as loadable URLs. Empty entries are skipped. */
    public function galleryUrls(): array
    {
        return collect($this->gallery ?? [])
            ->filter(fn ($source) => trim((string) $source) !== '')
            ->map(fn ($source) => Image::url($source))
            ->values()
            ->all();
    }

    /** Human-readable date, or an honest "to be confirmed" when none is set. */
    public function dateLabel(): string
    {
        if (! $this->starts_at) {
            return 'Dates to be confirmed';
        }

        $start = $this->starts_at;
        $end = $this->ends_at;

        if (! $end || $end->isSameDay($start)) {
            return $start->format('j M Y');
        }

        return $start->format('j M').' – '.$end->format('j M Y');
    }

    public function isVisible(): bool
    {
        return in_array($this->status, ['published', 'ongoing'], true);
    }

    public function scopeVisible(Builder $query): Builder
    {
        return $query->whereIn('status', ['published', 'ongoing']);
    }

    public function listingType(): string
    {
        return 'event';
    }

    public function tagValue(): string
    {
        return (string) $this->category;
    }
}
