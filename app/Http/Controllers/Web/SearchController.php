<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Destination;
use App\Support\Catalogue;
use App\Support\Seo;
use Illuminate\Contracts\View\View;
use Illuminate\Http\Request;

/** Site search across events, stays, transport, tours and packages. */
class SearchController extends Controller
{
    public function __invoke(Request $request): View
    {
        $term = trim((string) $request->query('q'));
        $results = [];

        if (mb_strlen($term) >= 2) {
            foreach (Catalogue::ROUTES as $segment => $model) {
                $found = $model::query()->visible()
                    ->where(function ($q) use ($term) {
                        $q->where('name', 'like', "%{$term}%")
                            ->orWhere('city', 'like', "%{$term}%")
                            ->orWhere('description', 'like', "%{$term}%");
                    })
                    ->limit(8)
                    ->get();

                if ($found->isNotEmpty()) {
                    $results[$segment] = $found;
                }
            }
        }

        return view('pages.search', [
            'term' => $term,
            'results' => $results,
            'destinations' => mb_strlen($term) >= 2
                ? Destination::where('name', 'like', "%{$term}%")->get()
                : collect(),
            'seo' => Seo::page('Search', 'Search events, stays, transport, tours and packages in Tanzania.', null, 'website', [], false),
        ]);
    }
}
