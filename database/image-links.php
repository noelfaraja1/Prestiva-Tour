<?php

/*
|--------------------------------------------------------------------------
| IMAGE SOURCE LINKS  — fill in the pictures for your site here
|--------------------------------------------------------------------------
| For each item, paste the picture's source between the quotes. A source is either
|
|   - a full link:             'https://images.example.com/afcon.jpg'
|   - a file inside /public:   'images/events/afcon.jpg'  (put the file in public/images/events/)
|
| Leave '' (empty) to keep the built-in illustration for that item.
|
| After editing, load the pictures into the database with:
|
|       php artisan db:seed --class=ImageLinksSeeder
|
| The key on the left is the page address (slug) of the item. You can run the command as often as
| you like. Only filled-in rows are applied, so pictures set in the admin area are not wiped.
|
| 'alt' is a short description of the picture (helps search engines and screen readers).
| For events, 'gallery' is a list of extra pictures shown on the event page.
*/

return [

    // -------------------------------------------------------------- EVENTS
    'events' => [
        'afcon-2027-travel-experience' => [
            'image' => '',
            'alt' => 'Football fans in a stadium',
            'gallery' => ['', '', ''],
        ],
        'miss-world-finals-week' => [
            'image' => '',
            'alt' => 'Pageant stage with spotlights',
            'gallery' => ['', '', ''],
        ],
        'formula-one-fan-weekend' => [
            'image' => '',
            'alt' => 'Racing cars on a circuit',
            'gallery' => ['', '', ''],
        ],
        'kilimanjaro-marathon' => [
            'image' => '',
            'alt' => 'Runners with Mount Kilimanjaro behind them',
            'gallery' => ['', '', ''],
        ],
        'sauti-za-busara-music-festival' => [
            'image' => '',
            'alt' => 'Live music on a festival stage',
            'gallery' => ['', '', ''],
        ],
        'dar-es-salaam-marathon' => [
            'image' => '',
            'alt' => 'Runners along the Dar es Salaam coast',
            'gallery' => ['', '', ''],
        ],
        'east-africa-tourism-conference' => [
            'image' => '',
            'alt' => 'Delegates at a conference',
            'gallery' => ['', '', ''],
        ],
    ],

    // --------------------------------------------------------------- STAYS
    'stays' => [
        'bahari-court-hotel' => ['image' => '', 'alt' => 'Bahari Court Hotel'],
        'mwamba-beach-resort' => ['image' => '', 'alt' => 'Mwamba Beach Resort'],
        'rim-view-lodge' => ['image' => '', 'alt' => 'Rim View Lodge'],
        'coco-lane-apartments' => ['image' => '', 'alt' => 'Coco Lane Apartments'],
        'jacaranda-villa' => ['image' => '', 'alt' => 'Jacaranda Villa'],
    ],

    // ----------------------------------------------------------- TRANSPORT
    'transport' => [
        'airport-transfer-sedan' => ['image' => '', 'alt' => 'Airport transfer sedan'],
        'match-day-shuttle' => ['image' => '', 'alt' => 'Match-day shuttle minibus'],
        'safari-4x4-with-driver' => ['image' => '', 'alt' => 'Safari 4x4 with driver'],
        'team-bus-30-seats' => ['image' => '', 'alt' => 'Team bus'],
    ],

    // --------------------------------------------------------------- TOURS
    'tours' => [
        'serengeti-3-day-safari' => ['image' => '', 'alt' => 'Serengeti safari'],
        'stone-town-walking-tour' => ['image' => '', 'alt' => 'Stone Town walking tour'],
        'materuni-waterfalls-day-trip' => ['image' => '', 'alt' => 'Materuni waterfalls'],
        'dar-city-and-kariakoo-tour' => ['image' => '', 'alt' => 'Dar es Salaam city tour'],
        'bagamoyo-heritage-day-trip' => ['image' => '', 'alt' => 'Bagamoyo heritage site'],
    ],

    // ------------------------------------------------------------ PACKAGES
    'packages' => [
        'afcon-fan-package-4-nights' => ['image' => '', 'alt' => 'AFCON fan package'],
        'safari-stay' => ['image' => '', 'alt' => 'Safari and stay package'],
        'zanzibar-escape' => ['image' => '', 'alt' => 'Zanzibar beach package'],
        'corporate-team-package' => ['image' => '', 'alt' => 'Corporate team package'],
        'vip-hospitality-weekend' => ['image' => '', 'alt' => 'VIP hospitality weekend'],
    ],

    // -------------------------------------------------------- DESTINATIONS
    'destinations' => [
        // Photos from tanzaniatourism.com (© Tanzania Tourism Gateways). Get their permission before going live.
        'serengeti' => ['image' => 'https://www.tanzaniatourism.com/images/uploads/Serengeti_Migration_P103.jpg', 'alt' => 'The great migration crossing the Serengeti plains'],
        'ngorongoro' => ['image' => 'https://www.tanzaniatourism.com/images/uploads/Ngorongoro_Crater_View_NCA.jpg', 'alt' => 'View over the Ngorongoro Crater'],
        'zanzibar' => ['image' => 'https://www.tanzaniatourism.com/images/uploads/Zanzibar_Prestine_Beach_04.jpg', 'alt' => 'White sand beach on Zanzibar'],
        'mount-kilimanjaro' => ['image' => 'https://www.tanzaniatourism.com/images/uploads/Mount_Kilimanjaro_Tanzania.jpg', 'alt' => 'Mount Kilimanjaro'],
        'tarangire' => ['image' => 'https://www.tanzaniatourism.com/images/uploads/Tarangire_National_Park_Baobab_Trees_20.jpg', 'alt' => 'Baobab trees in Tarangire National Park'],
        'nyerere-national-park' => ['image' => 'https://www.tanzaniatourism.com/images/uploads/Selous_Game_Reserve_Aeroview.jpg', 'alt' => 'Aerial view of Nyerere National Park'],
        'dar-es-salaam' => ['image' => 'https://www.tanzaniatourism.com/images/uploads/Pugu_Hill_Nature_Forest_with_Lake_Minaki.jpg', 'alt' => 'Lake Minaki in the Pugu Hills near Dar es Salaam'],
        'arusha' => ['image' => 'https://www.tanzaniatourism.com/images/made/images/uploads/Mount_Lolmalasin_NCA_1_1920_300shar-50brig-20_c1.jpg', 'alt' => 'Highlands of the Arusha region'],
        'bagamoyo' => ['image' => 'https://www.tanzaniatourism.com/images/uploads/Bagamoyo/Caravan_Serai_Museum_Bagamoyo_03.jpg', 'alt' => 'Caravan Serai Museum in Bagamoyo'],
    ],
];
