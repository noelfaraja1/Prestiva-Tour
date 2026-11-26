<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Support\Catalogue;
use Illuminate\Http\Response;

/** /sitemap.xml and /robots.txt, built from the live catalogue so new events appear automatically. */
class SitemapController extends Controller
{
    public function sitemap(): Response
    {
        $urls = [[route('home'), null]];

        foreach (Catalogue::ROUTES as $segment => $model) {
            $urls[] = [route("{$segment}.index"), null];

            foreach ($model::query()->visible()->get(['slug', 'updated_at']) as $item) {
                $urls[] = [route("{$segment}.show", $item->slug), $item->updated_at];
            }
        }

        $urls[] = [route('group-request'), null];
        $urls[] = [route('contact'), null];

        return response()
            ->view('pages.sitemap', ['urls' => $urls])
            ->header('Content-Type', 'application/xml');
    }

    public function robots(): Response
    {
        $lines = [
            'User-agent: *',
            'Disallow: /admin',
            'Disallow: /account',
            'Disallow: /trip',
            'Disallow: /api',
            '',
            'Sitemap: '.route('sitemap'),
        ];

        return response(implode("\n", $lines)."\n", 200, ['Content-Type' => 'text/plain']);
    }
}
