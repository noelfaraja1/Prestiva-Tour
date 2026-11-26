<?php

namespace Database\Seeders;

use App\Models\Destination;
use App\Models\Event;
use App\Models\EventService;
use App\Models\Package;
use App\Models\PackageItem;
use App\Models\Partner;
use App\Models\Property;
use App\Models\Role;
use App\Models\Tour;
use App\Models\User;
use App\Models\Vehicle;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

/**
 * Sample Tanzania data that mirrors the Prestiva front end. Safe to run more than once.
 * Everything here is marked is_demo = true. Demo password for every account: "password".
 * No real partners, sponsors, ratings or ticket sellers are invented.
 */
class DemoDataSeeder extends Seeder
{
    public function run(): void
    {
        $roles = Role::pluck('id', 'name');

        $user = function (string $email, string $name, string $role) use ($roles): User {
            $u = User::firstOrCreate(
                ['email' => $email],
                ['name' => $name, 'password' => 'password', 'country' => 'Tanzania']
            );
            $u->roles()->syncWithoutDetaching([$roles[$role]]);

            return $u;
        };

        $admin = $user('admin@prestiva.test', 'Prestiva Admin', 'admin');
        $user('customer@prestiva.test', 'Demo Customer', 'customer');
        $user('corporate@prestiva.test', 'Demo Team Manager', 'corporate');
        $organizer = $user('organizer@prestiva.test', 'Demo Organizer', 'organizer');

        $partnerFor = function (string $email, string $business, string $type, string $status, string $city) use ($user): Partner {
            $owner = $user($email, $business, 'partner');

            return Partner::firstOrCreate(
                ['user_id' => $owner->id],
                [
                    'type' => $type,
                    'business_name' => $business,
                    'email' => $email,
                    'city' => $city,
                    'status' => $status,
                    'commission_bps' => config('prestiva.default_commission_bps'),
                    'is_demo' => true,
                ]
            );
        };

        $hotels = $partnerFor('hotel@prestiva.test', 'Demo Hotels Ltd', 'stay', 'approved', 'Dar es Salaam');
        $cars = $partnerFor('transport@prestiva.test', 'Demo Cars & Shuttles', 'transport', 'approved', 'Dar es Salaam');
        $tours = $partnerFor('tours@prestiva.test', 'Demo Safari Co', 'tour', 'approved', 'Arusha');
        $partnerFor('pending@prestiva.test', 'Demo Lodge (awaiting approval)', 'stay', 'pending', 'Arusha');

        // ---------------------------------------------------------- destinations
        $destinations = [
            'Serengeti' => 'Northern circuit',
            'Ngorongoro' => 'Northern circuit',
            'Zanzibar' => 'Indian Ocean coast',
            'Mount Kilimanjaro' => 'Northern circuit',
            'Tarangire' => 'Northern circuit',
            'Nyerere National Park' => 'Southern circuit',
            'Dar es Salaam' => 'Coast',
            'Arusha' => 'Northern circuit',
            'Bagamoyo' => 'Coast',
        ];
        foreach ($destinations as $name => $region) {
            Destination::updateOrCreate(
                ['slug' => Str::slug($name)],
                ['name' => $name, 'region' => $region, 'is_demo' => true]
            );
        }
        $dest = Destination::pluck('id', 'name');

        // Helper: create or refresh a published demo listing keyed by its slug.
        $listing = function (string $class, string $name, array $attrs): object {
            // Events are never sold by Prestiva, so they carry no price or currency.
            $money = $class === Event::class ? [] : ['currency' => 'TZS'];

            return $class::updateOrCreate(
                ['slug' => Str::slug($name)],
                ['name' => $name, 'status' => 'published', 'is_demo' => true] + $money + $attrs
            );
        };

        // ---------------------------------------------------------------- events
        // Dates are left empty on purpose: nothing is shown as confirmed without an official source.
        $afcon = $listing(Event::class, 'AFCON 2027 Travel Experience', [
            'category' => 'football', 'city' => 'Dar es Salaam', 'scene' => 'stadium', 'is_featured' => true,
            'verification_status' => 'unverified',
            'verification_note' => 'Dates, venues and ticketing are not confirmed by an official source.',
            'description' => 'Travel and stay planning for fans, teams and media around the tournament. Tickets, when available, come from the authorized seller only.',
            'highlights' => ['Hotels near the likely match-day routes', 'Airport pickup and match-day shuttles', 'Team bus hire for delegations and media', 'City and heritage tours between matches'],
        ]);
        $missWorld = $listing(Event::class, 'Miss World Finals Week', [
            'category' => 'pageant', 'city' => 'Dar es Salaam', 'scene' => 'crown', 'is_featured' => true,
            'verification_status' => 'unverified',
            'verification_note' => 'Sample listing. No host country or dates have been confirmed by the organizer.',
            'description' => 'Sample listing showing how a pageant week is planned: delegation hotels, guest transfers, a coastal retreat and a city tour.',
            'highlights' => ['Delegation and guest hotel blocks', 'Airport meet-and-greet for guests and media', 'Beach retreat add-on in Zanzibar', 'Group quotations for sponsors and press'],
        ]);
        $formulaOne = $listing(Event::class, 'Formula One Fan Weekend', [
            'category' => 'motorsport', 'city' => 'Dar es Salaam', 'scene' => 'track', 'is_featured' => true,
            'verification_status' => 'unverified',
            'verification_note' => 'Sample listing for fans. This is not an official Formula One event.',
            'description' => 'A fan weekend built around a race broadcast and motorsport meet-ups, with stays and transfers close to the action.',
            'highlights' => ['Stays within a short ride of the viewing venues', 'Late-night transfers after the race', 'City tour on the free day', 'Group tables for fan clubs'],
        ]);
        $marathon = $listing(Event::class, 'Dar es Salaam Marathon', [
            'category' => 'marathon', 'city' => 'Dar es Salaam', 'scene' => 'runner', 'organizer_id' => $organizer->id,
            'verification_status' => 'unverified',
            'verification_note' => 'Sample listing for demonstration.',
            'description' => 'Sample listing showing how a running event links to nearby stays, early transfers and a city tour.',
            'highlights' => ['Rooms near the start line', 'Early-morning transfers on race day', 'Recovery-day city tour'],
        ]);
        $kilimanjaro = $listing(Event::class, 'Kilimanjaro Marathon', [
            'category' => 'marathon', 'city' => 'Moshi', 'scene' => 'mountain', 'is_featured' => true,
            'verification_status' => 'unverified',
            'verification_note' => 'Check dates, distances and entry with the official race organizer before booking.',
            'description' => 'Run at the foot of Africa\'s highest mountain. Stay near Moshi and Arusha, then add a waterfall day trip or a safari.',
            'highlights' => ['Villa and lodge stays near Moshi and Arusha', 'Safari 4x4 for the days after the race', 'Materuni waterfalls day trip'],
        ]);
        $busara = $listing(Event::class, 'Sauti za Busara Music Festival', [
            'category' => 'music', 'city' => 'Zanzibar', 'scene' => 'stage',
            'verification_status' => 'unverified',
            'verification_note' => 'Check dates and tickets with the festival organizer before booking.',
            'description' => 'Live African music in Stone Town. Plan beach nights, old-town walks and your ferry or flight around the festival.',
            'highlights' => ['Beach resort stays on the island', 'Stone Town walking tour', 'Zanzibar package with beach days'],
        ]);
        $conference = $listing(Event::class, 'East Africa Tourism Conference', [
            'category' => 'conference', 'city' => 'Arusha', 'scene' => 'city', 'organizer_id' => $organizer->id,
            'verification_status' => 'unverified',
            'verification_note' => 'Sample listing for demonstration.',
            'description' => 'Sample conference listing with delegate rooms, airport pickup and a post-event safari add-on.',
            'highlights' => ['Delegate rooms ten minutes from the venue', 'Airport pickup in Arusha', 'Post-conference safari add-on'],
        ]);

        // ----------------------------------------------------------------- stays
        $bahari = $listing(Property::class, 'Bahari Court Hotel', [
            'partner_id' => $hotels->id, 'type' => 'hotel', 'city' => 'Dar es Salaam', 'price_minor' => 180000, 'price_unit' => 'per night',
            'description' => 'City hotel near the waterfront with a pool, breakfast and a conference room. Block bookings available for teams.',
        ]);
        $mwamba = $listing(Property::class, 'Mwamba Beach Resort', [
            'scene' => 'beach',
            'partner_id' => $hotels->id, 'type' => 'resort', 'city' => 'Zanzibar', 'destination_id' => $dest['Zanzibar'], 'price_minor' => 320000, 'price_unit' => 'per night',
            'description' => 'Beachfront rooms on the east coast with snorkelling and a spa.',
        ]);
        $listing(Property::class, 'Rim View Lodge', [
            'scene' => 'mountain',
            'partner_id' => $hotels->id, 'type' => 'lodge', 'city' => 'Ngorongoro', 'destination_id' => $dest['Ngorongoro'], 'price_minor' => 450000, 'price_unit' => 'per night',
            'description' => 'Lodge on the crater rim with full-board meals and guided game drives.',
        ]);
        $coco = $listing(Property::class, 'Coco Lane Apartments', [
            'partner_id' => $hotels->id, 'type' => 'apartment', 'city' => 'Dar es Salaam', 'price_minor' => 120000, 'price_unit' => 'per night',
            'description' => 'Self-catering two-bedroom apartments for small groups and longer stays.',
        ]);
        $jacaranda = $listing(Property::class, 'Jacaranda Villa', [
            'partner_id' => $hotels->id, 'type' => 'villa', 'city' => 'Arusha', 'destination_id' => $dest['Arusha'], 'price_minor' => 260000, 'price_unit' => 'per night',
            'description' => 'Garden villa with a private cook, ten minutes from the conference centre.',
        ]);

        // ------------------------------------------------------------- transport
        $transfer = $listing(Vehicle::class, 'Airport transfer, sedan', [
            'scene' => 'city',
            'partner_id' => $cars->id, 'category' => 'airport_transfer', 'seats' => 3, 'city' => 'Dar es Salaam', 'price_minor' => 65000, 'price_unit' => 'per trip',
            'description' => 'Meet-and-greet pickup from Julius Nyerere International Airport to your hotel.',
        ]);
        $shuttle = $listing(Vehicle::class, 'Match-day shuttle', [
            'partner_id' => $cars->id, 'category' => 'shuttle', 'seats' => 25, 'city' => 'Dar es Salaam', 'price_minor' => 25000, 'price_unit' => 'per seat',
            'description' => 'Hotel-to-venue minibus shuttle on event days. Timetable set once the venue is confirmed.',
        ]);
        $safari4x4 = $listing(Vehicle::class, 'Safari 4x4 with driver', [
            'partner_id' => $cars->id, 'category' => 'safari_vehicle', 'seats' => 6, 'city' => 'Arusha', 'price_minor' => 380000, 'price_unit' => 'per day',
            'description' => 'Land Cruiser with pop-up roof, driver-guide and fuel included.',
        ]);
        $bus = $listing(Vehicle::class, 'Team bus, 30 seats', [
            'partner_id' => $cars->id, 'category' => 'bus', 'seats' => 30, 'city' => 'Dar es Salaam', 'price_minor' => 700000, 'price_unit' => 'per day',
            'description' => 'Air-conditioned coach for teams, media and delegations, daily hire.',
        ]);

        // ----------------------------------------------------------------- tours
        $serengeti = $listing(Tour::class, 'Serengeti 3-day safari', [
            'scene' => 'savanna',
            'partner_id' => $tours->id, 'type' => 'safari', 'is_featured' => true, 'duration_days' => 3, 'city' => 'Serengeti', 'destination_id' => $dest['Serengeti'], 'price_minor' => 1950000, 'price_unit' => 'per person',
            'description' => 'Three days of game drives with camp meals and park fees included.',
        ]);
        $stoneTown = $listing(Tour::class, 'Stone Town walking tour', [
            'scene' => 'town',
            'partner_id' => $tours->id, 'type' => 'cultural', 'is_featured' => true, 'duration_days' => 1, 'city' => 'Zanzibar', 'destination_id' => $dest['Zanzibar'], 'price_minor' => 60000, 'price_unit' => 'per person',
            'description' => 'Half-day guided walk through the old town, markets and spice stops.',
        ]);
        $materuni = $listing(Tour::class, 'Materuni waterfalls day trip', [
            'scene' => 'lake',
            'partner_id' => $tours->id, 'type' => 'day_trip', 'is_featured' => true, 'duration_days' => 1, 'city' => 'Arusha', 'destination_id' => $dest['Arusha'], 'price_minor' => 120000, 'price_unit' => 'per person',
            'description' => 'Village walk, waterfall swim and a coffee tasting.',
        ]);
        $cityTour = $listing(Tour::class, 'Dar city and Kariakoo tour', [
            'scene' => 'city',
            'partner_id' => $tours->id, 'type' => 'city', 'duration_days' => 1, 'city' => 'Dar es Salaam', 'destination_id' => $dest['Dar es Salaam'], 'price_minor' => 85000, 'price_unit' => 'per person',
            'description' => 'Markets, the National Museum and the harbour with a local guide.',
        ]);
        $bagamoyo = $listing(Tour::class, 'Bagamoyo heritage day trip', [
            'scene' => 'lagoon',
            'partner_id' => $tours->id, 'type' => 'historical', 'duration_days' => 1, 'city' => 'Bagamoyo', 'destination_id' => $dest['Bagamoyo'], 'price_minor' => 140000, 'price_unit' => 'per person',
            'description' => 'Historic town and old ruins, a short drive north of Dar es Salaam.',
        ]);

        // -------------------------------------------------------------- packages
        $p1 = $listing(Package::class, 'AFCON Fan Package, 4 nights', [
            'type' => 'event', 'city' => 'Dar es Salaam', 'price_minor' => 1500000, 'supplier_cost_minor' => 1100000, 'price_unit' => 'per person', 'capacity' => 200,
            'description' => 'Four hotel nights, airport transfer, match-day shuttle and a city tour. Ticket not included.',
        ]);
        $p2 = $listing(Package::class, 'Safari & Stay', [
            'scene' => 'savanna',
            'type' => 'safari_stay', 'city' => 'Arusha', 'price_minor' => 3200000, 'supplier_cost_minor' => 2500000, 'price_unit' => 'per person', 'capacity' => 40,
            'description' => 'Villa in Arusha, a 4x4 with driver and the three-day Serengeti safari.',
        ]);
        $p3 = $listing(Package::class, 'Zanzibar Escape', [
            'scene' => 'island',
            'type' => 'beach', 'city' => 'Zanzibar', 'price_minor' => 2400000, 'supplier_cost_minor' => 1800000, 'price_unit' => 'per person', 'capacity' => 60,
            'description' => 'Beach resort for five nights with a guided Stone Town tour.',
        ]);
        $p5 = $listing(Package::class, 'VIP Hospitality Weekend', [
            'type' => 'vip', 'city' => 'Dar es Salaam', 'scene' => 'crown', 'is_featured' => true,
            'price_minor' => 4800000, 'supplier_cost_minor' => 3700000, 'price_unit' => 'per person', 'capacity' => 20,
            'description' => 'Premium stay, private chauffeur, a reserved dining evening and priority arrangements around your chosen event. Tickets not included.',
        ]);
        $p4 = $listing(Package::class, 'Corporate Team Package', [
            'type' => 'corporate', 'city' => 'Dar es Salaam', 'price_minor' => null, 'supplier_cost_minor' => null, 'price_unit' => 'quote',
            'description' => 'Block rooms, transfers and daily team bus. Priced as a custom quote from partner rates.',
        ]);

        $pack = function (Package $package, array $items): void {
            foreach ($items as [$model, $qty]) {
                PackageItem::updateOrCreate(
                    ['package_id' => $package->id, 'itemable_type' => $model->getMorphClass(), 'itemable_id' => $model->getKey()],
                    ['quantity' => $qty]
                );
            }
        };
        $pack($p1, [[$bahari, 4], [$transfer, 1], [$shuttle, 2], [$cityTour, 1]]);
        $pack($p2, [[$jacaranda, 3], [$safari4x4, 3], [$serengeti, 1]]);
        $pack($p3, [[$mwamba, 5], [$stoneTown, 1]]);
        $pack($p4, [[$bahari, 5], [$transfer, 2], [$bus, 5], [$cityTour, 1]]);
        $pack($p5, [[$bahari, 2], [$transfer, 2], [$cityTour, 1]]);

        // ---------------------------------------- event <-> service links (cross-linking)
        $link = function (Event $event, array $models): void {
            foreach ($models as $model) {
                EventService::firstOrCreate([
                    'event_id' => $event->id,
                    'serviceable_type' => $model->getMorphClass(),
                    'serviceable_id' => $model->getKey(),
                ]);
            }
        };
        $link($afcon, [$bahari, $coco, $transfer, $shuttle, $bus, $cityTour, $bagamoyo, $p1, $p4, $p5]);
        $link($missWorld, [$bahari, $mwamba, $coco, $transfer, $bus, $cityTour, $p4, $p5]);
        $link($formulaOne, [$bahari, $coco, $transfer, $shuttle, $cityTour, $p5]);
        $link($kilimanjaro, [$jacaranda, $safari4x4, $materuni, $serengeti, $p2]);
        $link($busara, [$mwamba, $stoneTown, $p3]);
        $link($marathon, [$bahari, $coco, $transfer, $cityTour]);
        $link($conference, [$jacaranda, $safari4x4, $serengeti, $materuni, $p2]);
    }
}
