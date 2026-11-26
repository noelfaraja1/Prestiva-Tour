<?php

namespace App\Support;

use App\Models\Event;
use App\Models\Package;
use App\Models\Property;
use App\Models\Tour;
use App\Models\Vehicle;

class Catalogue
{
    /** URL segment => model class (public catalogue routes). */
    public const ROUTES = [
        'events' => Event::class,
        'stays' => Property::class,
        'transport' => Vehicle::class,
        'tours' => Tour::class,
        'packages' => Package::class,
    ];

    /** Morph alias => model class (stored in polymorphic columns). */
    public const MORPHS = [
        'event' => Event::class,
        'property' => Property::class,
        'vehicle' => Vehicle::class,
        'tour' => Tour::class,
        'package' => Package::class,
    ];

    public static function forRoute(string $segment): string
    {
        return self::ROUTES[$segment] ?? abort(404, 'Unknown catalogue section.');
    }

    /** URL segment for a model instance: Event => "events", Property => "stays", and so on. */
    public static function segmentFor(object $model): string
    {
        return array_search($model::class, self::ROUTES, true) ?: abort(404, 'Not a catalogue model.');
    }

    public static function forKind(string $kind): string
    {
        return self::MORPHS[$kind] ?? abort(404, 'Unknown listing type.');
    }
}
