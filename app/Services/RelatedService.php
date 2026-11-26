<?php

namespace App\Services;

use App\Models\Event;
use App\Models\EventService;
use App\Models\Package;
use App\Models\PackageItem;
use App\Models\Property;
use App\Models\Tour;
use App\Models\Vehicle;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Collection;

/**
 * Cross-linking: the reason a visitor never has to leave Prestiva.
 * An event links to its stays, transport, tours and packages; every service links back
 * to its events, the packages that include it, and other listings in the same city.
 */
class RelatedService
{
    public function for(Model $model, int $limit = 8): Collection
    {
        $found = collect();

        if ($model instanceof Event) {
            $found = $found->concat(
                EventService::query()->where('event_id', $model->id)->with('serviceable')->get()->pluck('serviceable')->all()
            );
        } else {
            if ($model instanceof Package) {
                $found = $found->concat(
                    $model->items()->with('itemable')->get()->pluck('itemable')->all()
                );
            }
            $found = $found->concat($this->eventsFor($model)->all());
            $found = $found->concat($this->packagesIncluding($model)->all());
            $found = $found->concat($this->sameCity($model)->all());
        }

        return $found
            ->filter(fn ($m) => $m instanceof Model && $m->isVisible() && ! ($m->getMorphClass() === $model->getMorphClass() && $m->getKey() === $model->getKey()))
            ->unique(fn ($m) => $m->getMorphClass().':'.$m->getKey())
            ->values()
            ->take($limit);
    }

    /** Add-on ideas for My Trip: related services not already in the trip, never events. */
    public function suggestFor(Collection $models, int $limit = 3): Collection
    {
        $inTrip = $models->map(fn ($m) => $m->getMorphClass().':'.$m->getKey())->all();

        return $models
            ->flatMap(fn ($m) => $this->for($m, 10)->all())
            ->reject(fn ($m) => $m instanceof Event || in_array($m->getMorphClass().':'.$m->getKey(), $inTrip, true))
            ->unique(fn ($m) => $m->getMorphClass().':'.$m->getKey())
            ->values()
            ->take($limit);
    }

    private function eventsFor(Model $model): Collection
    {
        $ids = EventService::query()
            ->where('serviceable_type', $model->getMorphClass())
            ->where('serviceable_id', $model->getKey())
            ->pluck('event_id');

        return Event::query()->visible()->whereIn('id', $ids)->get();
    }

    private function packagesIncluding(Model $model): Collection
    {
        if ($model instanceof Package) {
            return collect();
        }

        $ids = PackageItem::query()
            ->where('itemable_type', $model->getMorphClass())
            ->where('itemable_id', $model->getKey())
            ->pluck('package_id');

        return Package::query()->visible()->whereIn('id', $ids)->get();
    }

    private function sameCity(Model $model): Collection
    {
        if (! $model->city) {
            return collect();
        }

        $out = collect();
        foreach ([Property::class, Vehicle::class, Tour::class, Package::class] as $class) {
            $out = $out->concat($class::query()->visible()->where('city', $model->city)->limit(4)->get()->all());
        }

        return $out;
    }
}
