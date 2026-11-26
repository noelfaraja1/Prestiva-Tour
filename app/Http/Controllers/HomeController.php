<?php

namespace App\Http\Controllers;

use Illuminate\Contracts\View\View;

class HomeController extends Controller
{
    public function __invoke(): View
    {
        $hotels = $this->hotels();

        return view('index', [
            'searchTabs' => [
                ['label' => 'All Stays', 'icon' => 'bi-house-door'],
                ['label' => 'Flight', 'icon' => 'bi-airplane'],
                ['label' => 'Car', 'icon' => 'bi-car-front'],
                ['label' => 'Cruises', 'icon' => 'bi-tsunami'],
                ['label' => 'Package', 'icon' => 'bi-box-seam'],
            ],
            'checkIn' => now()->addWeek()->toDateString(),
            'checkOut' => now()->addWeek()->addDays(2)->toDateString(),
            'places' => [
                ['name' => 'Phi Phi Island', 'location' => 'Thailand', 'image' => 'places/phi-phi.jpg'],
                ['name' => 'Railay Beach', 'location' => 'Thailand', 'image' => 'places/railay.jpg'],
                ['name' => 'Buddhist Temple', 'location' => 'Chaiwatthanaram, Thailand', 'image' => 'places/temple.jpg'],
                ['name' => 'Lagoon Phi Paradise', 'location' => 'Thailand', 'image' => 'places/lagoon.jpg'],
            ],
            'countries' => ['United State', 'Thailand', 'Indonesia', 'Maldives', 'Dubai', 'Singapore', 'Nepal', 'India'],
            'hotels' => $hotels,
            'uniqueHotels' => array_slice($hotels, 4),
            'features' => [
                ['title' => 'Search simply', 'text' => 'Search through 5 million hotels in just a few seconds.', 'icon' => 'bi-search'],
                ['title' => 'Compare Confidently', 'text' => 'Compare hotel prices from 100s of sites at once.', 'icon' => 'bi-arrow-left-right'],
                ['title' => 'Save Big', 'text' => 'Discover a great deal to book on our partner sites.', 'icon' => 'bi-camera'],
            ],
            'reviews' => [
                [
                    'name' => 'Alex Jon',
                    'date' => 'Dec 01, 2023',
                    'rating' => 5,
                    'avatar' => 'avatars/alex.jpg',
                    'text' => "I booked this hotel for a weekend getaway and I enjoyed my stay. The room was clean, bathroom was a bit dated there were some loose fixtures but still nice. Keys didn't work for the gate but front desk clerks were very helpful. I may book again!",
                ],
                [
                    'name' => 'Meckel John',
                    'date' => 'Dec 21, 2023',
                    'rating' => 5,
                    'avatar' => 'avatars/meckel.jpg',
                    'text' => '"Everything. Lovely and amazing place: Clean and comfortable beds, good location, nice view, friendly staff. We definitely come back"',
                ],
                [
                    'name' => 'Alex Jon',
                    'date' => 'Dec 22, 2023',
                    'rating' => 4.5,
                    'avatar' => 'avatars/alex-2.jpg',
                    'text' => '"Nice place. No fuss and in a great location. It did the job perfectly for a small group who spend most of their time out and about"',
                ],
            ],
            'footerLinks' => [
                'Enterprise' => ['About us', 'Jobs', 'Press', 'Privacy', 'Terms', 'Imprint'],
                'Other Services' => ['Investor Relations', 'List My Hotel', 'All Hotels', 'FAQ', 'Info and Guides', 'Blog'],
            ],
        ]);
    }

    /**
     * @return array<int, array{name: string, address: string, country: string, price: float, rating: float, image: string}>
     */
    private function hotels(): array
    {
        return [
            ['name' => 'Fuvahmulah Hotel', 'address' => 'Fuvahmulah City, Maldives', 'country' => 'Maldives', 'price' => 39.99, 'rating' => 4.9, 'image' => 'hotels/fuvahmulah.jpg'],
            ['name' => 'Bellyard Hotel', 'address' => 'Atlanta, Georgia, 30318, United States', 'country' => 'United State', 'price' => 39.99, 'rating' => 4.9, 'image' => 'hotels/bellyard.jpg'],
            ['name' => 'Twin Towers Hotel', 'address' => 'Pathum Wan, 10330, Thailand', 'country' => 'Thailand', 'price' => 39.99, 'rating' => 4.9, 'image' => 'hotels/twin-towers.jpg'],
            ['name' => 'Luxor Hotel & Casino', 'address' => 'Las Vegas, Nevada, 89119, United States', 'country' => 'United State', 'price' => 39.99, 'rating' => 4.9, 'image' => 'hotels/luxor.jpg'],
            ['name' => 'Tejaprana Bisma', 'address' => 'Ubud, Gianyar, Bali 80571, Indonesia', 'country' => 'Indonesia', 'price' => 39.99, 'rating' => 4.9, 'image' => 'hotels/tejaprana.jpg'],
            ['name' => 'Chelsea Hotel Toronto', 'address' => 'M5G 1Z4 Toronto, Canada', 'country' => 'Canada', 'price' => 156.99, 'rating' => 4.9, 'image' => 'hotels/chelsea.jpg'],
            ['name' => 'IBIS Styles Singapore Albert', 'address' => 'Bencoolen, Singapore', 'country' => 'Singapore', 'price' => 129.99, 'rating' => 4.9, 'image' => 'hotels/ibis.jpg'],
            ['name' => 'Delphin Imperial Hotel', 'address' => 'New Jersey City, US', 'country' => 'United State', 'price' => 39.99, 'rating' => 4.9, 'image' => 'hotels/delphin.jpg'],
        ];
    }
}
