<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Money
    |--------------------------------------------------------------------------
    */
    'currency' => 'TZS',

    // Decimal places per currency. TZS is zero-decimal: 1 minor unit = 1 shilling.
    'currencies' => ['TZS' => 0, 'USD' => 2, 'KES' => 2],

    // Whole shillings per 1 US dollar. Customers can pay in USD only when this is set.
    'usd_tzs_rate' => env('USD_TZS_RATE'),

    // Prestiva's default commission on partner bookings, in basis points (1000 = 10.00%).
    'default_commission_bps' => 1000,

    // Hours a customer has to pay after a partner confirms.
    'payment_window_hours' => 48,

    'payments' => [
        // Only "mock" exists. Real providers (M-Pesa, Airtel Money, Mixx by Yas, HaloPesa, card)
        // are added by implementing App\Services\Payments\PaymentProvider.
        'driver' => env('PAYMENT_DRIVER', 'mock'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Site details (used by the page head, SEO tags and the footer)
    |--------------------------------------------------------------------------
    */
    'site' => [
        'name' => 'Prestiva',
        'legal_name' => 'Prestiva Limited',
        'tagline' => 'Events, stays, transport and tours in Tanzania, in one trip',
        'description' => 'Plan a trip around a big event in Tanzania. Prestiva puts hotels, airport transfers, '
            .'tours and ready-made packages for football, pageants, motorsport, marathons and music in one place.',
        'keywords' => 'Tanzania events, AFCON 2027 travel, Miss World Tanzania, Formula One Tanzania, '
            .'Dar es Salaam hotels, Zanzibar holidays, Serengeti safari, Kilimanjaro Marathon, '
            .'airport transfer Dar es Salaam, event travel packages, corporate travel Tanzania',
        'email' => env('SITE_EMAIL', 'hello@prestiva.example'),
        'phone' => env('SITE_PHONE', '+255 000 000 000'),
        'address' => env('SITE_ADDRESS', 'Dar es Salaam, Tanzania'),
        'social' => [
            'instagram' => env('SOCIAL_INSTAGRAM', ''),
            'facebook' => env('SOCIAL_FACEBOOK', ''),
            'linkedin' => env('SOCIAL_LINKEDIN', ''),
            'x' => env('SOCIAL_X', ''),
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Fixed page images  (paste a full link or a path inside /public into .env)
    |--------------------------------------------------------------------------
    | Leave a key empty to show the built-in illustration.
    | Pictures for events, stays, tours and so on are set per record instead:
    | see database/image-links.php and the "Edit" screen in the admin area.
    */
    'images' => [
        'hero' => env('IMAGE_HERO'),          // big picture at the top of the home page
        'why' => env('IMAGE_WHY'),            // "Why Prestiva" section
        'promo' => env('IMAGE_PROMO'),        // investor / premium banner
        'og_cover' => env('IMAGE_OG_COVER', 'images/og-cover.jpg'), // link-preview picture (1200x630)
    ],

    /*
    |--------------------------------------------------------------------------
    | Events
    |--------------------------------------------------------------------------
    */
    'event_categories' => [
        'football', 'motorsport', 'sports', 'pageant', 'music', 'marathon',
        'conference', 'exhibition', 'festival', 'corporate',
    ],

    // Filter chips on the events page: label => categories it covers.
    'event_groups' => [
        'football' => ['label' => 'Football', 'categories' => ['football']],
        'motorsport' => ['label' => 'Motorsport', 'categories' => ['motorsport']],
        'pageants' => ['label' => 'Pageants', 'categories' => ['pageant']],
        'running' => ['label' => 'Marathons', 'categories' => ['marathon', 'sports']],
        'music' => ['label' => 'Music and festivals', 'categories' => ['music', 'festival']],
        'business' => ['label' => 'Business', 'categories' => ['conference', 'exhibition', 'corporate']],
    ],

    /*
    |--------------------------------------------------------------------------
    | Home page: questions people ask (also sent to search engines as FAQ data)
    |--------------------------------------------------------------------------
    */
    'faq' => [
        [
            'q' => 'Does Prestiva sell event tickets?',
            'a' => 'No. Prestiva plans the trip around an event: stay, transport and tours. When tickets are on sale, '
                .'we link to the authorized seller. We never sell or resell tickets.',
        ],
        [
            'q' => 'How does booking work?',
            'a' => 'You build a trip, send it as a request, and each partner confirms. Once everything is confirmed '
                .'you pay, and only then is the booking confirmed.',
        ],
        [
            'q' => 'Are the events on Prestiva confirmed?',
            'a' => 'Each event shows a verified or unverified label and a note. Dates, venues and tickets are only '
                .'shown as confirmed when an official source backs them up.',
        ],
        [
            'q' => 'Can I plan travel for a team or a company?',
            'a' => 'Yes. Send a group request with your dates and party size and we prepare a quotation from partner rates.',
        ],
        [
            'q' => 'I run a hotel, a transport company or tours. Can I list with Prestiva?',
            'a' => 'Yes. Apply as a partner. After approval you can add listings, which go live once they are reviewed.',
        ],
    ],
];
