<?php

namespace App\Http\Controllers\Web\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Event;
use App\Models\Inquiry;
use App\Models\Package;
use App\Models\Property;
use App\Models\Tour;
use App\Models\Vehicle;
use App\Services\FinanceService;
use Illuminate\Contracts\View\View;

/** Admin home: counts, the four finance numbers and the latest enquiries. */
class DashboardController extends Controller
{
    public function __invoke(FinanceService $finance): View
    {
        return view('admin.dashboard', [
            'counts' => [
                'Events' => Event::count(),
                'Stays' => Property::count(),
                'Transport' => Vehicle::count(),
                'Tours' => Tour::count(),
                'Packages' => Package::count(),
                'Bookings' => Booking::count(),
            ],
            'finance' => $finance->summary(),
            'inquiries' => Inquiry::latest()->limit(5)->get(),
        ]);
    }
}
