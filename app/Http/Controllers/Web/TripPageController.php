<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\TripItem;
use App\Services\BookingService;
use App\Services\WebTripService;
use App\Support\Catalogue;
use App\Support\Seo;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

/** "My Trip": the planner where stays, transport, tours and packages are collected, then sent as one request. */
class TripPageController extends Controller
{
    public function __construct(private WebTripService $trips) {}

    public function show(Request $request): View
    {
        $trip = $this->trips->resolve($request);

        return view('trip.show', [
            'summary' => $this->trips->summary($trip),
            'seo' => Seo::page('My Trip', 'Your trip plan.', null, 'website', [], false),
        ]);
    }

    public function add(Request $request): RedirectResponse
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

        return back()->with('status', "{$model->name} was added to My Trip.");
    }

    public function update(Request $request, int $item): RedirectResponse
    {
        $data = $request->validate(['quantity' => 'required|integer|min:1|max:99']);

        $this->ownedItem($request, $item)->update(['quantity' => $data['quantity']]);

        return back()->with('status', 'Trip updated.');
    }

    public function remove(Request $request, int $item): RedirectResponse
    {
        $this->ownedItem($request, $item)->delete();

        return back()->with('status', 'Item removed.');
    }

    /** Turns the trip into a booking request. Signed-in customers only. */
    public function checkout(Request $request, BookingService $bookings): RedirectResponse
    {
        $data = $request->validate([
            'guests' => 'nullable|integer|min:1|max:500',
            'travel_start' => 'nullable|date',
            'travel_end' => 'nullable|date|after_or_equal:travel_start',
            'notes' => 'nullable|string|max:2000',
        ]);

        $trip = $this->trips->resolve($request);
        if (! $trip || $trip->items()->doesntExist()) {
            throw ValidationException::withMessages(['trip' => ['Your trip is empty.']]);
        }

        $booking = $bookings->fromTrip($request->user(), $trip, $data);

        return redirect()->route('account.bookings.show', $booking->id)
            ->with('status', 'Request sent. Each partner will confirm, then you can pay.');
    }

    private function ownedItem(Request $request, int $item): TripItem
    {
        $trip = $this->trips->resolve($request);
        abort_unless($trip, 404);

        return TripItem::where('trip_id', $trip->id)->findOrFail($item);
    }
}
