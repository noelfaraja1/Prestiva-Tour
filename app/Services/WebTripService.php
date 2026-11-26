<?php

namespace App\Services;

use App\Models\Event;
use App\Models\Trip;
use App\Models\TripItem;
use App\Models\User;
use App\Support\Money;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;

/**
 * "My Trip" for the website (session based).
 *
 * Signed-in visitors have one trip tied to their account. Guests get a trip tied to a token kept in
 * their session; when they sign in, that trip is merged into their account trip.
 * The JSON API has its own token-based version in TripService.
 */
class WebTripService
{
    private const SESSION_KEY = 'prestiva_trip_token';

    public function __construct(private RelatedService $related) {}

    /** Find the visitor's trip. Creates one only when $create is true. */
    public function resolve(Request $request, bool $create = false): ?Trip
    {
        $user = $request->user();

        if ($user) {
            return Trip::firstOrCreate(['user_id' => $user->id], ['token' => (string) Str::uuid()]);
        }

        $token = (string) $request->session()->get(self::SESSION_KEY, '');
        $trip = $token !== '' ? Trip::where('token', $token)->whereNull('user_id')->first() : null;

        if (! $trip && $create) {
            $trip = Trip::create(['token' => (string) Str::uuid()]);
            $request->session()->put(self::SESSION_KEY, $trip->token);
        }

        return $trip;
    }

    /** Number of items in the visitor's trip (shown on the header button). */
    public function count(Request $request): int
    {
        $trip = $this->resolve($request);

        return $trip ? (int) $trip->items()->count() : 0;
    }

    /**
     * Everything the My Trip page needs.
     *
     * @return array{rows: Collection, total: int, excluded: array<int, string>, suggestions: Collection, has_quote_only: bool}
     */
    public function summary(?Trip $trip): array
    {
        $rows = collect();
        $total = 0;
        $excluded = [];

        if ($trip) {
            $items = $trip->items()->with('itemable')->get()
                ->filter(fn (TripItem $row) => $row->itemable && $row->itemable->isVisible());

            foreach ($items as $row) {
                $model = $row->itemable;
                $unit = $model instanceof Event ? null : $model->price_minor;
                $line = $unit === null ? null : $unit * $row->quantity;

                if ($line !== null) {
                    $total += $line;
                } elseif (! $model instanceof Event) {
                    $excluded[] = $model->name;
                }

                $rows->push((object) [
                    'id' => $row->id,
                    'quantity' => $row->quantity,
                    'model' => $model,
                    'line' => $line,
                    'line_label' => $line === null ? null : Money::format($line, $model->currency),
                ]);
            }
        }

        return [
            'rows' => $rows,
            'total' => $total,
            'total_label' => Money::format($total, config('prestiva.currency')),
            'excluded' => $excluded,
            'has_quote_only' => $excluded !== [],
            'suggestions' => $this->related->suggestFor($rows->pluck('model'), 3),
        ];
    }

    /** After sign-in: fold the guest trip into the account's trip. */
    public function mergeGuestInto(Request $request, User $user): void
    {
        $token = (string) $request->session()->pull(self::SESSION_KEY, '');
        $guest = $token !== '' ? Trip::where('token', $token)->whereNull('user_id')->first() : null;

        if (! $guest) {
            return;
        }

        $mine = Trip::firstOrCreate(['user_id' => $user->id], ['token' => (string) Str::uuid()]);

        foreach ($guest->items as $guestItem) {
            $existing = TripItem::where('trip_id', $mine->id)
                ->where('itemable_type', $guestItem->itemable_type)
                ->where('itemable_id', $guestItem->itemable_id)
                ->first();

            if ($existing) {
                $existing->update(['quantity' => max($existing->quantity, $guestItem->quantity)]);
            } else {
                $guestItem->update(['trip_id' => $mine->id]);
            }
        }

        $guest->delete();
    }
}
