<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\Package;
use App\Models\Property;
use App\Models\Tour;
use App\Models\User;
use App\Models\Vehicle;
use App\Services\FinanceService;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class FinanceController extends Controller
{
    public function finance(FinanceService $finance): JsonResponse
    {
        return response()->json($finance->summary());
    }

    public function overview(FinanceService $finance): JsonResponse
    {
        return response()->json([
            'customers' => User::whereHas('roles', fn ($q) => $q->where('name', 'customer'))->count(),
            'partners' => DB::table('partners')->whereNull('deleted_at')->selectRaw('status, count(*) as n')->groupBy('status')->pluck('n', 'status'),
            'listings' => [
                'events' => Event::visible()->count(),
                'stays' => Property::visible()->count(),
                'transport' => Vehicle::visible()->count(),
                'tours' => Tour::visible()->count(),
                'packages' => Package::visible()->count(),
            ],
            'awaiting_review' => [
                'events' => Event::where('status', 'pending_review')->count(),
                'stays' => Property::where('status', 'pending_review')->count(),
                'transport' => Vehicle::where('status', 'pending_review')->count(),
                'tours' => Tour::where('status', 'pending_review')->count(),
                'packages' => Package::where('status', 'pending_review')->count(),
            ],
            'bookings' => DB::table('bookings')->selectRaw('status, count(*) as n')->groupBy('status')->pluck('n', 'status'),
            'new_inquiries' => DB::table('inquiries')->where('status', 'new')->count(),
            'finance' => $finance->summary(),
        ]);
    }
}
