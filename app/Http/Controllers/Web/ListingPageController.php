<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\Package;
use App\Support\Catalogue;
use App\Support\Seo;
use App\Services\RelatedService;
use Illuminate\Contracts\View\View;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

/**
 * List and detail pages for stays, transport, tours, packages and the events list.
 * (A single event page is handled by EventPageController.)
 */
class ListingPageController extends Controller
{
    /** Heading, intro and the column used for the "type" filter on each section. */
    private const SECTIONS = [
        'events' => [
            'title' => 'Events in Tanzania',
            'intro' => 'Football, motorsport, pageants, marathons, music and business events. Open an event to see the stays, transport and tours around it.',
            'type_column' => 'category',
        ],
        'stays' => [
            'title' => 'Stays',
            'intro' => 'Hotels, resorts, lodges, apartments and villas near the events and places you want to visit.',
            'type_column' => 'type',
        ],
        'transport' => [
            'title' => 'Transport',
            'intro' => 'Airport transfers, shuttles, team buses and safari vehicles with drivers.',
            'type_column' => 'category',
        ],
        'tours' => [
            'title' => 'Tours',
            'intro' => 'Safaris, beach days, mountain trips and city tours with local guides.',
            'type_column' => 'type',
        ],
        'packages' => [
            'title' => 'Packages',
            'intro' => 'Ready-made trips that bundle stay, transport and tours into one booking.',
            'type_column' => 'type',
        ],
    ];

    public function index(Request $request, string $segment): View
    {
        $section = self::SECTIONS[$segment] ?? abort(404);
        $model = Catalogue::forRoute($segment);

        $query = $model::query()->visible();
        $this->applyFilters($query, $request, $segment, $section['type_column']);

        $items = $query->paginate(12)->withQueryString();

        return view('listings.index', [
            'segment' => $segment,
            'section' => $section,
            'items' => $items,
            'groups' => config('prestiva.event_groups'),
            'cities' => $model::query()->visible()->whereNotNull('city')->distinct()->orderBy('city')->pluck('city'),
            'types' => $model::query()->visible()->distinct()->orderBy($section['type_column'])->pluck($section['type_column']),
            'filters' => $request->only(['q', 'city', 'type', 'group']),
            'seo' => Seo::page($section['title'], $section['intro']),
        ]);
    }

    public function show(string $slug, string $segment, RelatedService $related): View
    {
        $model = Catalogue::forRoute($segment);
        $item = $model::query()->visible()->where('slug', $slug)->firstOrFail();

        if ($item instanceof Package) {
            $item->load('items.itemable');
        }

        return view('listings.show', [
            'segment' => $segment,
            'item' => $item,
            'related' => $related->for($item, 6),
            'seo' => Seo::page($item->name, $item->description, $item->imageUrl(), 'article'),
        ]);
    }

    /** Search box, city, type and (for events) the group chips. */
    private function applyFilters(Builder $query, Request $request, string $segment, string $typeColumn): void
    {
        if ($term = trim((string) $request->query('q'))) {
            $query->where(function (Builder $q) use ($term) {
                $q->where('name', 'like', "%{$term}%")->orWhere('description', 'like', "%{$term}%");
            });
        }

        if ($city = $request->query('city')) {
            $query->where('city', $city);
        }

        if ($type = $request->query('type')) {
            $query->where($typeColumn, $type);
        }

        if ($segment === 'events') {
            $group = config('prestiva.event_groups.'.$request->query('group'));
            if ($group) {
                $query->whereIn('category', $group['categories']);
            }
            $query->orderByDesc('is_featured')->orderBy('starts_at')->orderBy('name');

            return;
        }

        $query->orderBy('name');
    }
}
