<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\ListingResource;
use App\Models\Event;
use App\Models\EventService;
use App\Support\Catalogue;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** Review queue, publishing, event verification and event-to-service links. */
class ListingController extends Controller
{
    public function pending(): JsonResponse
    {
        $rows = collect();
        foreach (Catalogue::MORPHS as $class) {
            $rows = $rows->concat($class::query()->where('status', 'pending_review')->get()->all());
        }

        return response()->json(['data' => ListingResource::collection($rows)->resolve()]);
    }

    public function publish(string $kind, int $id): JsonResponse
    {
        $listing = Catalogue::forKind($kind)::findOrFail($id);
        $listing->update(['status' => 'published']);

        return response()->json(['data' => (new ListingResource($listing))->resolve()]);
    }

    /** Sends a listing back to draft so the owner can fix it. */
    public function reject(string $kind, int $id): JsonResponse
    {
        $listing = Catalogue::forKind($kind)::findOrFail($id);
        $listing->update(['status' => 'draft']);

        return response()->json(['data' => (new ListingResource($listing))->resolve()]);
    }

    /** An event is "verified" only with a stated source. Default and fallback is unverified. */
    public function verifyEvent(Request $request, Event $event): JsonResponse
    {
        $data = $request->validate([
            'verification_status' => 'required|in:verified,unverified',
            'verification_note' => 'required_if:verification_status,verified|nullable|string|max:400',
        ]);
        $event->update($data);

        return response()->json(['data' => (new ListingResource($event))->resolve()]);
    }

    public function linkService(Request $request, Event $event): JsonResponse
    {
        $data = $request->validate([
            'kind' => 'required|in:property,vehicle,tour,package',
            'id' => 'required|integer',
        ]);

        $model = Catalogue::forKind($data['kind'])::findOrFail($data['id']);
        EventService::firstOrCreate([
            'event_id' => $event->id,
            'serviceable_type' => $model->getMorphClass(),
            'serviceable_id' => $model->getKey(),
        ]);

        return response()->json(['message' => 'Linked.'], 201);
    }

    public function unlinkService(Event $event, string $kind, int $id): JsonResponse
    {
        $class = Catalogue::forKind($kind);
        EventService::where('event_id', $event->id)
            ->where('serviceable_type', (new $class)->getMorphClass())
            ->where('serviceable_id', $id)
            ->delete();

        return response()->json(['message' => 'Unlinked.']);
    }
}
