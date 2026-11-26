<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ListingResource;
use App\Models\Destination;
use App\Models\Event;
use App\Models\Package;
use App\Models\Vehicle;
use App\Services\RelatedService;
use App\Support\Catalogue;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Public catalogue: events, stays, transport, tours and packages share one controller
 * and one response shape, so the front end builds one card for all of them.
 */
class CatalogueController extends Controller
{
    public function __construct(private RelatedService $related) {}

    public function index(Request $request, string $segment)
    {
        $class = Catalogue::forRoute($segment);
        $request->validate([
            'q' => 'nullable|string|max:80',
            'city' => 'nullable|string|max:80',
            'type' => 'nullable|string|max:40',
            'min_price' => 'nullable|integer|min:0',
            'max_price' => 'nullable|integer|min:0',
            'verification' => 'nullable|in:verified,unverified',
        ]);

        $query = $class::query()->visible();

        if ($q = trim((string) $request->query('q'))) {
            $like = '%'.$q.'%';
            $query->where(fn ($w) => $w->where('name', 'like', $like)
                ->orWhere('city', 'like', $like)
                ->orWhere('description', 'like', $like));
        }

        if ($city = $request->query('city')) {
            $query->where('city', $city);
        }

        if ($type = $request->query('type')) {
            $column = in_array($class, [Event::class, Vehicle::class], true) ? 'category' : 'type';
            $query->where($column, $type);
        }

        if ($class === Event::class) {
            if ($v = $request->query('verification')) {
                $query->where('verification_status', $v);
            }
        } else {
            if ($request->filled('min_price')) {
                $query->where('price_minor', '>=', (int) $request->query('min_price'));
            }
            if ($request->filled('max_price')) {
                $query->where('price_minor', '<=', (int) $request->query('max_price'));
            }
        }

        return ListingResource::collection($query->orderBy('name')->paginate(12)->withQueryString());
    }

    // Route parameters arrive in order: the {slug} from the URL, then the "segment" route default.
    public function show(string $slug, string $segment): JsonResponse
    {
        $class = Catalogue::forRoute($segment);
        $model = $class::query()->visible()->where('slug', $slug)->firstOrFail();

        if ($model instanceof Event) {
            $model->load('ticketLinks');
        }
        if ($model instanceof Package) {
            $model->load('items.itemable');
        }

        return response()->json([
            'data' => (new ListingResource($model))->resolve(),
            'related' => ListingResource::collection($this->related->for($model))->resolve(),
        ]);
    }

    public function related(string $kind, int $id): JsonResponse
    {
        $class = Catalogue::forKind($kind);
        $model = $class::query()->visible()->whereKey($id)->firstOrFail();

        return response()->json([
            'data' => ListingResource::collection($this->related->for($model))->resolve(),
        ]);
    }

    public function search(Request $request): JsonResponse
    {
        $request->validate(['q' => 'required|string|min:2|max:80']);
        $q = trim((string) $request->query('q'));
        $like = '%'.$q.'%';

        $groups = [];
        $total = 0;

        foreach (Catalogue::ROUTES as $segment => $class) {
            $rows = $class::query()->visible()
                ->where(fn ($w) => $w->where('name', 'like', $like)
                    ->orWhere('city', 'like', $like)
                    ->orWhere('description', 'like', $like))
                ->orderBy('name')
                ->limit(5)
                ->get();

            $groups[$segment] = ListingResource::collection($rows)->resolve();
            $total += $rows->count();
        }

        return response()->json(['q' => $q, 'total' => $total, 'groups' => $groups]);
    }

    public function destinations(): JsonResponse
    {
        return response()->json([
            'data' => Destination::orderBy('name')->get()->map(fn ($d) => [
                'id' => $d->id, 'name' => $d->name, 'slug' => $d->slug, 'region' => $d->region, 'description' => $d->description,
            ]),
        ]);
    }

    public function destination(string $slug): JsonResponse
    {
        $d = Destination::where('slug', $slug)->firstOrFail();

        return response()->json([
            'data' => ['id' => $d->id, 'name' => $d->name, 'slug' => $d->slug, 'region' => $d->region, 'description' => $d->description],
            'stays' => ListingResource::collection($d->properties()->visible()->get())->resolve(),
            'tours' => ListingResource::collection($d->tours()->visible()->get())->resolve(),
        ]);
    }
}
