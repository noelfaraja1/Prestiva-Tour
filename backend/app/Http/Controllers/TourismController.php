<?php

namespace App\Http\Controllers;

use App\Models\Tour;
use App\Models\Accommodation;
use App\Models\TourBooking;
use App\Models\AccommodationBooking;
use App\Models\TourReview;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TourismController extends Controller
{
    /**
     * Get all attractions
     */
    public function getAttractions(Request $request)
    {
        try {
            $query = \App\Models\Attraction::query();

            if ($request->has('country_id')) {
                $query->where('country_id', $request->country_id);
            }

            if ($request->has('category')) {
                $query->where('category', $request->category);
            }

            if ($request->has('search')) {
                $query->whereRaw("MATCH(name, description) AGAINST(? IN BOOLEAN MODE)", [$request->search]);
            }

            $attractions = $query->paginate(15);

            return response()->json($attractions, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Get single attraction
     */
    public function getAttraction($id)
    {
        try {
            $attraction = \App\Models\Attraction::findOrFail($id);
            return response()->json($attraction, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Attraction not found'], 404);
        }
    }

    /**
     * Get tours
     */
    public function getTours(Request $request)
    {
        try {
            $query = Tour::where('is_active', true);

            if ($request->has('tour_type')) {
                $query->where('tour_type', $request->tour_type);
            }

            if ($request->has('search')) {
                $query->whereRaw("MATCH(name, description) AGAINST(? IN BOOLEAN MODE)", [$request->search]);
            }

            if ($request->has('min_price')) {
                $query->where('price_per_person', '>=', $request->min_price);
            }

            if ($request->has('max_price')) {
                $query->where('price_per_person', '<=', $request->max_price);
            }

            $tours = $query->with('tourOperator', 'startCity', 'endCity')
                          ->paginate(15);

            return response()->json($tours, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Get single tour
     */
    public function getTour($id)
    {
        try {
            $tour = Tour::with('tourOperator', 'itineraries', 'reviews')->findOrFail($id);
            return response()->json($tour, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Tour not found'], 404);
        }
    }

    /**
     * Get tour itinerary
     */
    public function getTourItinerary($id)
    {
        try {
            $tour = Tour::findOrFail($id);
            $itineraries = $tour->itineraries()->orderBy('day_number')->get();
            
            return response()->json([
                'tour' => $tour,
                'itinerary' => $itineraries,
            ], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Book a tour
     */
    public function bookTour(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'departure_date' => 'required|date|after:today',
            'number_of_people' => 'required|integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        try {
            $tour = Tour::findOrFail($id);
            
            $totalPrice = $tour->price_per_person * $request->number_of_people;

            $booking = TourBooking::create([
                'user_id' => auth()->id(),
                'tour_id' => $id,
                'departure_date' => $request->departure_date,
                'number_of_people' => $request->number_of_people,
                'total_price' => $totalPrice,
                'status' => 'PENDING',
            ]);

            // Award loyalty points
            $this->awardLoyaltyPoints(auth()->id(), $totalPrice, 'TOUR_BOOKING');

            return response()->json([
                'message' => 'Tour booked successfully',
                'booking' => $booking,
            ], 201);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Get user tour bookings
     */
    public function getUserTourBookings()
    {
        try {
            $bookings = TourBooking::where('user_id', auth()->id())
                                  ->with('tour')
                                  ->paginate(15);
            return response()->json($bookings, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Add tour review
     */
    public function addReview(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'rating' => 'required|integer|min:1|max:5',
            'review_text' => 'nullable|string',
            'would_recommend' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        try {
            $tour = Tour::findOrFail($id);
            
            // Check if user has booked this tour
            $hasBooked = TourBooking::where('user_id', auth()->id())
                                   ->where('tour_id', $id)
                                   ->exists();

            if (!$hasBooked) {
                return response()->json(['error' => 'You must have booked this tour to leave a review'], 403);
            }

            $review = TourReview::create([
                'tour_id' => $id,
                'user_id' => auth()->id(),
                'rating' => $request->rating,
                'review_text' => $request->review_text,
                'would_recommend' => $request->would_recommend ?? false,
            ]);

            // Update tour rating
            $avgRating = $tour->reviews()->avg('rating');
            $tour->update([
                'rating' => $avgRating,
                'total_reviews' => $tour->reviews()->count(),
            ]);

            return response()->json([
                'message' => 'Review added successfully',
                'review' => $review,
            ], 201);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Get safari packages
     */
    public function getSafariPackages(Request $request)
    {
        try {
            $query = \App\Models\SafariPackage::query();

            if ($request->has('park_id')) {
                $query->where('primary_park_id', $request->park_id);
            }

            $packages = $query->paginate(15);
            return response()->json($packages, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Cancel tour booking
     */
    public function cancelTourBooking($bookingId)
    {
        try {
            $booking = TourBooking::findOrFail($bookingId);
            
            if ($booking->user_id !== auth()->id()) {
                return response()->json(['error' => 'Unauthorized'], 403);
            }

            if ($booking->status !== 'PENDING') {
                return response()->json(['error' => 'Cannot cancel this booking'], 400);
            }

            $booking->update(['status' => 'CANCELLED']);

            return response()->json(['message' => 'Booking cancelled successfully'], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Helper method to award loyalty points
     */
    private function awardLoyaltyPoints($userId, $amount, $reason)
    {
        $points = intval($amount * 0.1); // 10% points
        
        $userPoints = \App\Models\UserPoints::firstOrCreate(
            ['user_id' => $userId],
            ['total_points' => 0, 'available_points' => 0]
        );

        $userPoints->addPoints($points, $reason);
    }
}
