<?php

namespace App\Http\Controllers\Api\Organizer;

use App\Http\Controllers\Controller;
use App\Http\Resources\ListingResource;
use App\Models\Booking;
use App\Models\Event;
use App\Models\GroupRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

/**
 * Organizers list their own events and see aggregate demand.
 * They cannot publish or verify events, and never see customer personal data.
 */
class EventController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $events = Event::where('organizer_id', $request->user()->id)->with('ticketLinks')->latest('id')->get();

        return response()->json(['data' => ListingResource::collection($events)->resolve()]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate($this->rules());

        $event = Event::create([
            'organizer_id' => $request->user()->id,
            'name' => $data['name'],
            'slug' => Str::slug($data['name']).'-'.Str::lower(Str::random(5)),
            'category' => $data['category'],
            'city' => $data['city'],
            'venue' => $data['venue'] ?? null,
            'starts_at' => $data['starts_at'] ?? null,
            'ends_at' => $data['ends_at'] ?? null,
            'description' => $data['description'] ?? null,
            'status' => 'draft',
            'verification_status' => 'unverified',
        ]);

        $this->syncTicketLinks($event, $data['ticket_links'] ?? []);

        return response()->json(['data' => (new ListingResource($event->load('ticketLinks')))->resolve()], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $event = $this->own($request, $id);
        $data = $request->validate($this->rules());

        $event->update([
            'name' => $data['name'],
            'category' => $data['category'],
            'city' => $data['city'],
            'venue' => $data['venue'] ?? null,
            'starts_at' => $data['starts_at'] ?? null,
            'ends_at' => $data['ends_at'] ?? null,
            'description' => $data['description'] ?? null,
            // Edits to a live event go back for review.
            'status' => in_array($event->status, ['published', 'ongoing'], true) ? 'pending_review' : $event->status,
        ]);

        if (array_key_exists('ticket_links', $data)) {
            $this->syncTicketLinks($event, $data['ticket_links'] ?? []);
        }

        return response()->json(['data' => (new ListingResource($event->load('ticketLinks')))->resolve()]);
    }

    public function submit(Request $request, int $id): JsonResponse
    {
        $event = $this->own($request, $id);

        if ($event->status !== 'draft') {
            throw ValidationException::withMessages(['status' => ['Only draft events can be submitted for review.']]);
        }
        $event->update(['status' => 'pending_review']);

        return response()->json(['data' => (new ListingResource($event))->resolve()]);
    }

    public function demand(Request $request, int $id): JsonResponse
    {
        $event = $this->own($request, $id);

        $bookings = Booking::where('event_id', $event->id);
        $groups = GroupRequest::where('event_id', $event->id);

        return response()->json([
            'event' => ['id' => $event->id, 'name' => $event->name],
            'bookings' => [
                'requests' => (clone $bookings)->count(),
                'confirmed' => (clone $bookings)->whereIn('status', ['confirmed', 'in_progress', 'completed'])->count(),
                'guests' => (int) (clone $bookings)->sum('guests'),
            ],
            'group_requests' => [
                'requests' => (clone $groups)->count(),
                'people' => (int) (clone $groups)->sum('party_size'),
            ],
            'linked_services' => $event->services()->count(),
            'note' => 'Aggregate figures only. Customer details are not shared with organizers.',
        ]);
    }

    private function own(Request $request, int $id): Event
    {
        return Event::where('organizer_id', $request->user()->id)->findOrFail($id);
    }

    private function rules(): array
    {
        return [
            'name' => 'required|string|max:190',
            'category' => ['required', Rule::in(config('prestiva.event_categories'))],
            'city' => 'required|string|max:80',
            'venue' => 'nullable|string|max:160',
            'starts_at' => 'nullable|date',
            'ends_at' => 'nullable|date|after_or_equal:starts_at',
            'description' => 'nullable|string|max:5000',
            'ticket_links' => 'nullable|array|max:5',
            'ticket_links.*.seller_name' => 'required|string|max:160',
            'ticket_links.*.url' => 'required|url|max:500',
        ];
    }

    private function syncTicketLinks(Event $event, array $links): void
    {
        $event->ticketLinks()->delete();
        foreach ($links as $link) {
            $event->ticketLinks()->create(['seller_name' => $link['seller_name'], 'url' => $link['url']]);
        }
    }
}
