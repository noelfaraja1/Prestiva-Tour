<?php

namespace App\Services;

use App\Http\Resources\ListingResource;
use App\Models\Event;
use App\Models\Package;
use App\Models\Property;
use App\Models\Trip;
use App\Models\Vehicle;
use App\Support\Money;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

/** "My Trip": one planner that works for guests (X-Trip-Token header) and signed-in users. */
class TripService
{
    public function __construct(private RelatedService $related) {}

    public function resolve(Request $request, bool $create): ?Trip
    {
        $user = $request->user('sanctum');

        if ($user) {
            return Trip::firstOrCreate(['user_id' => $user->id], ['token' => (string) Str::uuid()]);
        }

        $token = (string) $request->header('X-Trip-Token');
        if ($token !== '') {
            $trip = Trip::where('token', $token)->whereNull('user_id')->first();
            if ($trip) {
                return $trip;
            }
        }

        return $create ? Trip::create(['token' => (string) Str::uuid()]) : null;
    }

    public function emptyPayload(): array
    {
        return [
            'token' => null,
            'items' => [],
            'estimated_total' => Money::toArray(0),
            'excluded_from_total' => [],
            'warnings' => [],
            'suggestions' => [],
        ];
    }

    public function payload(Trip $trip): array
    {
        $rows = $trip->items()->with('itemable')->get()
            ->filter(fn ($row) => $row->itemable && $row->itemable->isVisible())
            ->values();

        $items = [];
        $total = 0;
        $excluded = [];
        $models = collect();

        foreach ($rows as $row) {
            $m = $row->itemable;
            $models->push($m);

            $unit = $m instanceof Event ? null : $m->price_minor;
            $line = $unit === null ? null : $unit * $row->quantity;

            if ($line !== null) {
                $total += $line;
            } elseif (! $m instanceof Event) {
                $excluded[] = $m->name;
            }

            $items[] = [
                'id' => $row->id,
                'quantity' => $row->quantity,
                'line_total' => Money::toArray($line, $m instanceof Event ? null : $m->currency),
                'listing' => (new ListingResource($m))->resolve(),
            ];
        }

        $hasStay = $models->contains(fn ($m) => $m instanceof Property || $m instanceof Package);
        $hasTransport = $models->contains(fn ($m) => $m instanceof Vehicle || $m instanceof Package);

        $warnings = [];
        if ($hasStay && ! $hasTransport) {
            $warnings[] = ['code' => 'no_transport', 'message' => 'No transport yet. Most visitors add an airport transfer.'];
        }

        return [
            'token' => $trip->user_id ? null : $trip->token,
            'items' => $items,
            'estimated_total' => Money::toArray($total, config('prestiva.currency')),
            'excluded_from_total' => $excluded,
            'warnings' => $warnings,
            'suggestions' => ListingResource::collection($this->related->suggestFor($models, 3))->resolve(),
        ];
    }
}
