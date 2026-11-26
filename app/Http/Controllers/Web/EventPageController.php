<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\EventService;
use App\Support\Seo;
use Illuminate\Contracts\View\View;

/**
 * One page per event:  /events/{slug}
 * Every "View event" button on the site points here (see Event::pageUrl()).
 */
class EventPageController extends Controller
{
    public function show(string $slug): View
    {
        $event = Event::visible()->with('ticketLinks')->where('slug', $slug)->firstOrFail();

        // Stays, transport, tours and packages linked to this event, grouped for the page.
        $services = EventService::query()
            ->where('event_id', $event->id)
            ->with('serviceable')
            ->get()
            ->pluck('serviceable')
            ->filter(fn ($item) => $item && $item->isVisible())
            ->groupBy(fn ($item) => $item->listingType());

        $moreEvents = Event::visible()
            ->where('id', '!=', $event->id)
            ->orderByDesc('is_featured')
            ->limit(3)
            ->get();

        return view('events.show', [
            'event' => $event,
            'stays' => $services->get('stay', collect()),
            'transport' => $services->get('transport', collect()),
            'tours' => $services->get('tour', collect()),
            'packages' => $services->get('package', collect()),
            'moreEvents' => $moreEvents,
            'seo' => Seo::page(
                $event->name,
                $event->description,
                $event->imageUrl(),
                'article',
                [$this->eventSchema($event)],
            ),
        ]);
    }

    /** schema.org Event data, with the honest "not confirmed" status when there is no date. */
    private function eventSchema(Event $event): array
    {
        $schema = [
            '@context' => 'https://schema.org',
            '@type' => 'Event',
            'name' => $event->name,
            'description' => $event->description,
            'image' => [$event->imageUrl()],
            'url' => $event->pageUrl(),
            'eventAttendanceMode' => 'https://schema.org/OfflineEventAttendanceMode',
            'location' => [
                '@type' => 'Place',
                'name' => $event->venue ?: $event->city,
                'address' => ['@type' => 'PostalAddress', 'addressLocality' => $event->city, 'addressCountry' => 'TZ'],
            ],
        ];

        // Only publish dates when we really have them.
        if ($event->starts_at) {
            $schema['startDate'] = $event->starts_at->toIso8601String();
            if ($event->ends_at) {
                $schema['endDate'] = $event->ends_at->toIso8601String();
            }
        }

        return $schema;
    }
}
