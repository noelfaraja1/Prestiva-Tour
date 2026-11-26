<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\BookingResource;
use App\Models\Booking;
use App\Models\Event;
use App\Services\BookingService;
use App\Services\PaymentService;
use App\Support\Catalogue;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\ValidationException;

class BookingController extends Controller
{
    public function __construct(private BookingService $bookings, private PaymentService $payments) {}

    public function index(Request $request)
    {
        $page = Booking::query()
            ->where('user_id', $request->user()->id)
            ->with(['items', 'event'])
            ->latest('id')
            ->paginate(15);

        return BookingResource::collection($page);
    }

    public function show(Booking $booking): JsonResponse
    {
        Gate::authorize('view', $booking);
        $booking->load(['items', 'event', 'history', 'payments']);

        return response()->json(['data' => (new BookingResource($booking))->resolve()]);
    }

    /** Request a single service directly (without My Trip). */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'kind' => 'required|in:property,vehicle,tour,package',
            'id' => 'required|integer',
            'quantity' => 'nullable|integer|min:1|max:99',
            'event_id' => 'nullable|integer|exists:events,id',
            'guests' => 'nullable|integer|min:1|max:500',
            'travel_start' => 'nullable|date',
            'travel_end' => 'nullable|date|after_or_equal:travel_start',
            'notes' => 'nullable|string|max:2000',
        ]);

        $listing = Catalogue::forKind($data['kind'])::query()->visible()->whereKey($data['id'])->firstOrFail();

        if ($listing->price_minor === null) {
            throw ValidationException::withMessages(['id' => ['This listing has no fixed price. Send a group quote request instead.']]);
        }

        if (! empty($data['event_id']) && ! Event::query()->visible()->whereKey($data['event_id'])->exists()) {
            throw ValidationException::withMessages(['event_id' => ['That event is not available.']]);
        }

        $booking = $this->bookings->createFromLines(
            $request->user(),
            [$this->bookings->lineFor($listing, (int) ($data['quantity'] ?? 1))],
            $data + ['source' => 'direct']
        );

        return response()->json(['data' => (new BookingResource($booking))->resolve()], 201);
    }

    public function cancel(Request $request, Booking $booking): JsonResponse
    {
        Gate::authorize('cancel', $booking);
        $booking = $this->bookings->cancelByCustomer($booking, $request->user());

        return response()->json(['data' => (new BookingResource($booking->load(['items', 'history'])))->resolve()]);
    }

    public function pay(Request $request, Booking $booking): JsonResponse
    {
        Gate::authorize('pay', $booking);

        $data = $request->validate(['currency' => 'nullable|string|size:3']);

        return response()->json($this->payments->initiate($booking, $data['currency'] ?? null), 201);
    }
}
