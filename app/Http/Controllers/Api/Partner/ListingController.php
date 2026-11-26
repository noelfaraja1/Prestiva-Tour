<?php

namespace App\Http\Controllers\Api\Partner;

use App\Http\Controllers\Controller;
use App\Http\Resources\ListingResource;
use App\Models\Partner;
use App\Models\Property;
use App\Models\Tour;
use App\Models\Vehicle;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

/**
 * A partner manages only the kind of listing their business type allows:
 * stay partners manage properties, transport partners vehicles, tour partners tours.
 * New and edited listings go to "pending_review"; an admin publishes them.
 */
class ListingController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $partner = $this->approvedPartner($request);
        $class = $partner->listingModel();

        return response()->json([
            'data' => ListingResource::collection($class::where('partner_id', $partner->id)->latest('id')->get())->resolve(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $partner = $this->approvedPartner($request);
        $class = $partner->listingModel();
        $data = $request->validate($this->rules($class));

        $listing = $class::create($data + [
            'partner_id' => $partner->id,
            'slug' => Str::slug($data['name']).'-'.Str::lower(Str::random(5)),
            'price_unit' => $data['price_unit'] ?? $this->defaultUnit($class),
            'currency' => config('prestiva.currency'),
            'status' => 'pending_review',
        ]);

        return response()->json(['data' => (new ListingResource($listing))->resolve()], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $partner = $this->approvedPartner($request);
        $class = $partner->listingModel();
        $listing = $class::where('partner_id', $partner->id)->findOrFail($id);
        $data = $request->validate($this->rules($class));

        // Any edit sends the listing back for review.
        $listing->update($data + ['status' => 'pending_review']);

        return response()->json(['data' => (new ListingResource($listing->refresh()))->resolve()]);
    }

    public function destroy(Request $request, int $id): JsonResponse
    {
        $partner = $this->approvedPartner($request);
        $class = $partner->listingModel();
        $class::where('partner_id', $partner->id)->findOrFail($id)->delete();

        return response()->json(['message' => 'Listing removed.']);
    }

    private function approvedPartner(Request $request): Partner
    {
        $partner = $request->user()->partner;
        abort_unless($partner && $partner->isApproved(), 403, 'Your partner account is not approved yet.');

        return $partner;
    }

    private function rules(string $class): array
    {
        $base = [
            'name' => 'required|string|max:160',
            'description' => 'nullable|string|max:5000',
            'city' => 'required|string|max:80',
            'price_minor' => 'nullable|integer|min:0',
            'price_unit' => 'nullable|string|max:40',
        ];

        return match ($class) {
            Property::class => $base + [
                'type' => 'required|in:hotel,resort,lodge,apartment,villa,guest_house',
                'destination_id' => 'nullable|integer|exists:destinations,id',
            ],
            Vehicle::class => $base + [
                'category' => 'required|in:airport_transfer,private_car,suv,luxury,van,minibus,bus,safari_vehicle,chauffeur,shuttle',
                'seats' => 'required|integer|min:1|max:80',
            ],
            Tour::class => $base + [
                'type' => 'required|in:safari,beach,mountain,cultural,historical,city,marine,day_trip',
                'duration_days' => 'required|integer|min:1|max:60',
                'destination_id' => 'nullable|integer|exists:destinations,id',
            ],
        };
    }

    private function defaultUnit(string $class): string
    {
        return match ($class) {
            Property::class => 'per night',
            Vehicle::class => 'per trip',
            Tour::class => 'per person',
        };
    }
}
