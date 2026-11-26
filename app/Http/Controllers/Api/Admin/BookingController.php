<?php

namespace App\Http\Controllers\Api\Admin;

use App\Enums\BookingStatus;
use App\Http\Controllers\Controller;
use App\Http\Resources\BookingResource;
use App\Models\Booking;
use App\Services\BookingService;
use App\Services\PaymentService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class BookingController extends Controller
{
    public function __construct(private BookingService $bookings, private PaymentService $payments) {}

    public function index(Request $request)
    {
        $query = Booking::query()->with(['user', 'event', 'items'])->latest('id');

        foreach (['status', 'payment_status', 'event_id'] as $filter) {
            if ($value = $request->query($filter)) {
                $query->where($filter, $value);
            }
        }
        if ($ref = $request->query('q')) {
            $query->where('reference', 'like', '%'.$ref.'%');
        }

        return BookingResource::collection($query->paginate(20)->withQueryString());
    }

    public function show(Booking $booking): JsonResponse
    {
        $booking->load(['user', 'event', 'items', 'history']);

        return response()->json(['data' => (new BookingResource($booking))->resolve()]);
    }

    /**
     * Manual status step. "paid" and "refunded" are excluded on purpose:
     * paid only happens after server-side payment verification, refunded through the refund endpoint.
     */
    public function transition(Request $request, Booking $booking): JsonResponse
    {
        $allowed = collect(BookingStatus::cases())
            ->reject(fn ($s) => in_array($s, [BookingStatus::Paid, BookingStatus::Refunded], true))
            ->map->value->all();

        $data = $request->validate([
            'to' => ['required', Rule::in($allowed)],
            'reason' => 'nullable|string|max:400',
        ]);

        $booking = $this->bookings->transition($booking, BookingStatus::from($data['to']), $request->user(), $data['reason'] ?? null);

        return response()->json(['data' => (new BookingResource($booking->load(['items', 'history'])))->resolve()]);
    }

    /** For package and group-quote lines that no partner confirms: admin opens the payment window. */
    public function openPayment(Request $request, Booking $booking): JsonResponse
    {
        $booking = $this->bookings->openForPayment($booking, $request->user());

        return response()->json(['data' => (new BookingResource($booking->load(['items', 'history'])))->resolve()]);
    }

    public function refund(Request $request, Booking $booking): JsonResponse
    {
        $data = $request->validate(['reason' => 'required|string|max:400']);
        $this->payments->refund($booking, $request->user(), $data['reason']);

        return response()->json(['data' => (new BookingResource($booking->refresh()->load(['items', 'history'])))->resolve()]);
    }
}
