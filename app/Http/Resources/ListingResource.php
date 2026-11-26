<?php

namespace App\Http\Resources;

use App\Models\Event;
use App\Models\Package;
use App\Support\Money;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Str;

/**
 * One public shape for events, stays, transport, tours and packages.
 * Supplier costs and margins are never included here.
 */
class ListingResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $m = $this->resource;

        $data = [
            'id' => $m->id,
            'kind' => $m->getMorphClass(),      // event | property | vehicle | tour | package
            'type' => $m->listingType(),        // event | stay | transport | tour | package
            'slug' => $m->slug,
            'name' => $m->name,
            'place' => $m->city,
            'tag' => Str::headline($m->tagValue()),
            'description' => $m->description,
            'status' => $m->status,
            'is_demo' => (bool) $m->is_demo,
            'is_featured' => (bool) $m->is_featured,
        ];

        if ($m instanceof Event) {
            $data['price'] = null;
            $data['starts_at'] = $m->starts_at?->toIso8601String();
            $data['ends_at'] = $m->ends_at?->toIso8601String();
            $data['venue'] = $m->venue;
            $data['verification_status'] = $m->verification_status;
            $data['verification_note'] = $m->verification_note;
            if ($m->relationLoaded('ticketLinks')) {
                $data['ticket_links'] = $m->ticketLinks->map(fn ($l) => ['seller' => $l->seller_name, 'url' => $l->url])->values();
                $data['ticket_notice'] = 'Prestiva does not sell tickets. Links go to the authorized seller.';
            }

            return $data;
        }

        $data['price'] = Money::toArray($m->price_minor, $m->currency, $m->price_unit);

        if ($m instanceof Package) {
            $data['capacity'] = $m->capacity;
            $data['booking_deadline'] = $m->booking_deadline?->toDateString();
            if ($m->relationLoaded('items')) {
                $data['includes'] = $m->items->filter(fn ($i) => $i->itemable)->map(fn ($i) => [
                    'kind' => $i->itemable_type,
                    'id' => $i->itemable_id,
                    'slug' => $i->itemable->slug,
                    'name' => $i->itemable->name,
                    'quantity' => $i->quantity,
                ])->values();
            }
        }

        return $data;
    }
}
