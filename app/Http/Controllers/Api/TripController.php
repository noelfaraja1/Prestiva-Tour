<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\BookingResource;
use App\Models\Trip;
use App\Models\TripItem;
use App\Services\BookingService;
use App\Services\TripService;
use App\Support\Catalogue;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class TripController extends Controller
{
    public function __construct(private TripService $trips) {}

    public function show(Request $request): JsonResponse
    {
        $trip = $this->trips->resolve($request, false);

        return response()->json($trip ? $this->trips->payload($trip) : $this->trips->emptyPayload());
    }

    public function addItem(Request $request): JsonResponse
    {
        $data = $request->validate([
            'kind' => 'required|in:event,property,vehicle,tour,package',
            'id' => 'required|integer',
            'quantity' => 'nullable|integer|min:1|max:99',
        ]);

        $model = Catalogue::forKind($data['kind'])::query()->visible()->whereKey($data['id'])->firstOrFail();
        $trip = $this->trips->resolve($request, true);

        $item = TripItem::firstOrNew([
            'trip_id' => $trip->id,
            'itemable_type' => $model->getMorphClass(),
            'itemable_id' => $model->getKey(),
        ]);
        $item->quantity = $data['quantity'] ?? ($item->exists ? $item->quantity : 1);
        $item->save();

        return response()->json($this->trips->payload($trip), 201);
    }

    public function updateItem(Request $request, int $item): JsonResponse
    {
        $data = $request->validate(['quantity' => 'required|integer|min:1|max:99']);
        $trip = $this->trips->resolve($request, false);
        abort_unless($trip, 404, 'Trip not found.');

        $row = TripItem::where('trip_id', $trip->id)->findOrFail($item);
        $row->update(['quantity' => $data['quantity']]);

        return response()->json($this->trips->payload($trip));
    }

    public function removeItem(Request $request, int $item): JsonResponse
    {
        $trip = $this->trips->resolve($request, false);
        abort_unless($trip, 404, 'Trip not found.');

        TripItem::where('trip_id', $trip->id)->findOrFail($item)->delete();

        return response()->json($this->trips->payload($trip));
    }

    public function clear(Request $request): JsonResponse
    {
        $trip = $this->trips->resolve($request, false);
        if ($trip) {
            $trip->items()->delete();
        }

        return response()->json($trip ? $this->trips->payload($trip) : $this->trips->emptyPayload());
    }

    /** After sign-in: fold the guest trip (X-Trip-Token) into the account's trip. */
    public function merge(Request $request): JsonResponse
    {
        $user = $request->user();
        $token = (string) $request->header('X-Trip-Token');
        $guest = $token !== '' ? Trip::where('token', $token)->whereNull('user_id')->first() : null;
        $mine = Trip::firstOrCreate(['user_id' => $user->id], ['token' => (string) Str::uuid()]);

        if ($guest) {
            DB::transaction(function () use ($guest, $mine) {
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
            });
        }

        return response()->json($this->trips->payload($mine));
    }

    public function checkout(Request $request, BookingService $bookings): JsonResponse
    {
        $data = $request->validate([
            'guests' => 'nullable|integer|min:1|max:500',
            'travel_start' => 'nullable|date',
            'travel_end' => 'nullable|date|after_or_equal:travel_start',
            'notes' => 'nullable|string|max:2000',
        ]);

        $trip = $this->trips->resolve($request, false);
        if (! $trip) {
            throw ValidationException::withMessages(['trip' => ['Your trip is empty.']]);
        }

        $booking = $bookings->fromTrip($request->user(), $trip, $data);

        return response()->json(['data' => (new BookingResource($booking))->resolve()], 201);
    }
}
