<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Destination;
use App\Models\Event;
use App\Models\Package;
use App\Models\Property;
use App\Models\Tour;
use App\Support\Seo;
use Illuminate\Contracts\View\View;

/** The landing page. Every card on it links to a real page of its own. */
class HomeController extends Controller
{
    public function index(): View
    {
        $site = config('prestiva.site');

        return view('pages.home', [
            // Featured events first, then the rest in order of date.
            'events' => Event::visible()->orderByDesc('is_featured')->orderBy('starts_at')->orderBy('name')->limit(6)->get(),
            'destinations' => Destination::orderBy('name')->limit(6)->get(),
            'stays' => Property::visible()->orderBy('price_minor')->limit(3)->get(),
            'tours' => Tour::visible()->orderByDesc('is_featured')->limit(3)->get(),
            'premium' => Package::visible()->whereNotNull('price_minor')->orderByDesc('is_featured')->orderByDesc('price_minor')->limit(3)->get(),
            'groups' => config('prestiva.event_groups'),
            'faq' => config('prestiva.faq'),
            'seo' => Seo::page($site['name'], $site['description'], null, 'website', [$this->faqSchema()]),
        ]);
    }

    /** FAQ structured data, built from the same questions that are shown on the page. */
    private function faqSchema(): array
    {
        return [
            '@context' => 'https://schema.org',
            '@type' => 'FAQPage',
            'mainEntity' => collect(config('prestiva.faq'))->map(fn ($item) => [
                '@type' => 'Question',
                'name' => $item['q'],
                'acceptedAnswer' => ['@type' => 'Answer', 'text' => $item['a']],
            ])->all(),
        ];
    }
}
