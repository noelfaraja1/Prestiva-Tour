<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\BookingResource;
use App\Models\GroupRequest;
use App\Services\BookingService;
use App\Support\Money;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

/**
 * Teams, delegations, media and companies send one request for many services.
 * An admin answers with a quotation; accepting it creates a booking.
 */
class GroupRequestController extends Controller
{
    public static function present(GroupRequest $g): array
    {
        $g->loadMissing('quotations');

        return [
            'id' => $g->id,
            'status' => $g->status,
            'event_id' => $g->event_id,
            'contact_name' => $g->contact_name,
            'contact_email' => $g->contact_email,
            'organization' => $g->organization,
            'party_size' => $g->party_size,
            'arrival_date' => $g->arrival_date?->toDateString(),
            'departure_date' => $g->departure_date?->toDateString(),
            'requirements' => $g->requirements,
            'budget' => Money::toArray($g->budget_minor, $g->currency),
            'notes' => $g->notes,
            'quotations' => $g->quotations->map(fn ($q) => [
                'id' => $q->id,
                'status' => $q->status,
                'total' => Money::toArray($q->total_minor, $q->currency),
                'lines' => collect($q->lines)->map(fn ($l) => [
                    'description' => $l['description'],
                    'amount' => Money::toArray((int) $l['amount_minor'], $q->currency),
                ])->values(),
                'valid_until' => $q->valid_until?->toDateString(),
                'booking_id' => $q->booking_id,
            ])->values(),
            'created_at' => $g->created_at?->toIso8601String(),
        ];
    }

    /** Open to guests. If a token is sent, the request is linked to that account. */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'contact_name' => 'required|string|max:120',
            'contact_email' => 'required|email|max:190',
            'contact_phone' => 'nullable|string|max:30',
            'organization' => 'nullable|string|max:160',
            'event_id' => 'nullable|integer|exists:events,id',
            'party_size' => 'required|integer|min:2|max:5000',
            'arrival_date' => 'required|date',
            'departure_date' => 'required|date|after_or_equal:arrival_date',
            'requirements' => 'nullable|array',
            'requirements.rooms' => 'nullable|integer|min:0',
            'requirements.airport_transfers' => 'nullable|boolean',
            'requirements.daily_transport' => 'nullable|boolean',
            'requirements.catering' => 'nullable|boolean',
            'requirements.tours' => 'nullable|boolean',
            'requirements.notes' => 'nullable|string|max:1000',
            'budget_minor' => 'nullable|integer|min:0',
            'notes' => 'nullable|string|max:3000',
        ]);

        $group = GroupRequest::create([
            'user_id' => $request->user('sanctum')?->id,
            'event_id' => $data['event_id'] ?? null,
            'contact_name' => $data['contact_name'],
            'contact_email' => $data['contact_email'],
            'contact_phone' => $data['contact_phone'] ?? null,
            'organization' => $data['organization'] ?? null,
            'party_size' => $data['party_size'],
            'arrival_date' => $data['arrival_date'],
            'departure_date' => $data['departure_date'],
            'requirements' => Arr::only($data['requirements'] ?? [], ['rooms', 'airport_transfers', 'daily_transport', 'catering', 'tours', 'notes']),
            'budget_minor' => $data['budget_minor'] ?? null,
            'currency' => config('prestiva.currency'),
            'notes' => $data['notes'] ?? null,
            'status' => 'submitted',
        ]);

        return response()->json(['data' => self::present($group)], 201);
    }

    public function index(Request $request): JsonResponse
    {
        $user = $request->user();
        $rows = GroupRequest::query()
            ->where(fn ($q) => $q->where('user_id', $user->id)->orWhere('contact_email', $user->email))
            ->with('quotations')
            ->latest('id')
            ->get();

        return response()->json(['data' => $rows->map(fn ($g) => self::present($g))->values()]);
    }

    public function show(Request $request, GroupRequest $groupRequest): JsonResponse
    {
        $this->authorizeOwner($request, $groupRequest);

        return response()->json(['data' => self::present($groupRequest)]);
    }

    public function accept(Request $request, GroupRequest $groupRequest, BookingService $bookings): JsonResponse
    {
        $this->authorizeOwner($request, $groupRequest);

        $quotation = $groupRequest->quotations()->where('status', 'sent')->latest('id')->first();
        if (! $quotation) {
            throw ValidationException::withMessages(['quotation' => ['There is no open quotation for this request.']]);
        }
        if ($quotation->valid_until && $quotation->valid_until->isPast()) {
            throw ValidationException::withMessages(['quotation' => ['This quotation has expired. Ask for a new one.']]);
        }

        $booking = DB::transaction(function () use ($request, $groupRequest, $quotation, $bookings) {
            $lines = collect($quotation->lines)->map(fn ($l) => [
                'bookable' => null,
                'name' => $l['description'],
                'unit' => (int) $l['amount_minor'],
                'qty' => 1,
                'partner_id' => null,
                'supplier_cost' => null,
                'currency' => $quotation->currency,
            ])->all();

            $booking = $bookings->createFromLines($request->user(), $lines, [
                'event_id' => $groupRequest->event_id,
                'guests' => $groupRequest->party_size,
                'travel_start' => $groupRequest->arrival_date,
                'travel_end' => $groupRequest->departure_date,
                'notes' => 'From group request #'.$groupRequest->id,
                'source' => 'group_request',
            ]);

            $quotation->update(['status' => 'accepted', 'booking_id' => $booking->id]);
            $groupRequest->update(['status' => 'accepted']);

            return $booking;
        });

        return response()->json(['data' => (new BookingResource($booking))->resolve()], 201);
    }

    public function decline(Request $request, GroupRequest $groupRequest): JsonResponse
    {
        $this->authorizeOwner($request, $groupRequest);

        $groupRequest->quotations()->where('status', 'sent')->update(['status' => 'declined']);
        $groupRequest->update(['status' => 'under_review']);

        return response()->json(['data' => self::present($groupRequest->refresh())]);
    }

    private function authorizeOwner(Request $request, GroupRequest $groupRequest): void
    {
        $user = $request->user();
        abort_unless($user && ($groupRequest->ownedBy($user) || $user->hasRole('admin')), 403, 'This request belongs to another account.');
    }
}
