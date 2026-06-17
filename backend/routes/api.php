<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\AFCONController;
use App\Http\Controllers\TourismController;
use App\Http\Controllers\AccommodationController;
use App\Http\Controllers\TransportationController;
use App\Http\Controllers\InvestmentController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\RewardsController;
use App\Http\Controllers\AIController;
use App\Http\Controllers\AdminController;

// API Version 1 Prefix
Route::prefix('api/v1')->group(function () {

    // ========== PUBLIC AUTHENTICATION ROUTES ==========
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('/auth/reset-password', [AuthController::class, 'resetPassword']);
    Route::post('/auth/verify-email', [AuthController::class, 'verifyEmail']);

    // ========== PROTECTED ROUTES (Require Authentication) ==========
    Route::middleware('auth:api')->group(function () {

        // ===== AUTHENTICATION =====
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::post('/auth/refresh', [AuthController::class, 'refresh']);
        Route::get('/auth/user', [AuthController::class, 'getAuthenticatedUser']);
        Route::post('/auth/change-password', [AuthController::class, 'changePassword']);

        // ===== USER MANAGEMENT =====
        Route::prefix('users')->group(function () {
            Route::get('/', [UserController::class, 'index'])->middleware('permission:view_users');
            Route::get('/{id}', [UserController::class, 'show']);
            Route::put('/{id}', [UserController::class, 'update']);
            Route::delete('/{id}', [UserController::class, 'destroy'])->middleware('permission:delete_users');
            Route::get('/{id}/profile', [UserController::class, 'getProfile']);
            Route::put('/{id}/profile', [UserController::class, 'updateProfile']);
            Route::post('/{id}/avatar', [UserController::class, 'uploadAvatar']);
            Route::get('/{id}/bookings', [UserController::class, 'getUserBookings']);
            Route::get('/{id}/transactions', [UserController::class, 'getUserTransactions']);
            Route::post('/{id}/two-factor/enable', [UserController::class, 'enableTwoFactor']);
            Route::post('/{id}/two-factor/disable', [UserController::class, 'disableTwoFactor']);
        });

        // ===== AFCON 2027 MODULE =====
        Route::prefix('afcon')->group(function () {
            // Teams and Players
            Route::get('/teams', [AFCONController::class, 'getTeams']);
            Route::get('/teams/{id}', [AFCONController::class, 'getTeam']);
            Route::get('/teams/{id}/players', [AFCONController::class, 'getTeamPlayers']);
            Route::post('/teams', [AFCONController::class, 'createTeam'])->middleware('permission:create_afcon_team');
            Route::put('/teams/{id}', [AFCONController::class, 'updateTeam'])->middleware('permission:update_afcon_team');
            Route::post('/teams/{id}/players', [AFCONController::class, 'addPlayer'])->middleware('permission:manage_afcon');

            // Stadiums
            Route::get('/stadiums', [AFCONController::class, 'getStadiums']);
            Route::get('/stadiums/{id}', [AFCONController::class, 'getStadium']);

            // Matches
            Route::get('/matches', [AFCONController::class, 'getMatches']);
            Route::get('/matches/{id}', [AFCONController::class, 'getMatch']);
            Route::get('/matches/{id}/details', [AFCONController::class, 'getMatchDetails']);
            Route::post('/matches', [AFCONController::class, 'createMatch'])->middleware('permission:manage_afcon');
            Route::put('/matches/{id}', [AFCONController::class, 'updateMatch'])->middleware('permission:manage_afcon');
            Route::post('/matches/{id}/start', [AFCONController::class, 'startMatch'])->middleware('permission:manage_afcon');
            Route::post('/matches/{id}/end', [AFCONController::class, 'endMatch'])->middleware('permission:manage_afcon');

            // Tickets
            Route::get('/matches/{matchId}/tickets', [AFCONController::class, 'getTickets']);
            Route::post('/tickets/book', [AFCONController::class, 'bookTickets']);
            Route::get('/bookings', [AFCONController::class, 'getUserTicketBookings']);
            Route::get('/bookings/{bookingId}', [AFCONController::class, 'getBookingDetails']);
            Route::post('/bookings/{bookingId}/cancel', [AFCONController::class, 'cancelBooking']);

            // Predictions
            Route::get('/predictions', [AFCONController::class, 'getUserPredictions']);
            Route::post('/predictions', [AFCONController::class, 'createPrediction']);
            Route::put('/predictions/{id}', [AFCONController::class, 'updatePrediction']);
            Route::get('/predictions/leaderboard', [AFCONController::class, 'getPredictionLeaderboard']);

            // Fantasy League
            Route::get('/fantasy-leagues', [AFCONController::class, 'getFantasyLeagues']);
            Route::post('/fantasy-leagues', [AFCONController::class, 'createFantasyLeague']);
            Route::get('/fantasy-leagues/{leagueId}', [AFCONController::class, 'getFantasyLeague']);
            Route::post('/fantasy-leagues/{leagueId}/join', [AFCONController::class, 'joinFantasyLeague']);
            Route::get('/fantasy-leagues/{leagueId}/standings', [AFCONController::class, 'getFantasyStandings']);

            // Fan Discussions
            Route::get('/discussions', [AFCONController::class, 'getDiscussions']);
            Route::post('/discussions', [AFCONController::class, 'createDiscussion']);
            Route::get('/discussions/{id}', [AFCONController::class, 'getDiscussion']);
            Route::post('/discussions/{id}/comments', [AFCONController::class, 'addDiscussionComment']);
            Route::post('/discussions/{id}/like', [AFCONController::class, 'likeDiscussion']);

            // VIP Packages
            Route::get('/vip-packages', [AFCONController::class, 'getVIPPackages']);
        });

        // ===== MISS WORLD 2027 MODULE =====
        Route::prefix('missworld')->group(function () {
            Route::get('/contestants', [AFCONController::class, 'getMissWorldContestants']);
            Route::get('/contestants/{id}', [AFCONController::class, 'getContestant']);
            Route::get('/events', [AFCONController::class, 'getMissWorldEvents']);
            Route::get('/events/{id}', [AFCONController::class, 'getMissWorldEvent']);
            Route::get('/venues', [AFCONController::class, 'getVenues']);
            Route::get('/tickets', [AFCONController::class, 'getMissWorldTickets']);
            Route::post('/tickets/book', [AFCONController::class, 'bookMissWorldTickets']);
            Route::get('/gala-packages', [AFCONController::class, 'getGalaPackages']);
            Route::get('/bookings', [AFCONController::class, 'getUserMissWorldBookings']);
        });

        // ===== TOURISM MODULE =====
        Route::prefix('tourism')->group(function () {
            // Attractions
            Route::get('/attractions', [TourismController::class, 'getAttractions']);
            Route::get('/attractions/{id}', [TourismController::class, 'getAttraction']);
            Route::get('/attractions/{id}/images', [TourismController::class, 'getAttractionImages']);
            Route::post('/attractions', [TourismController::class, 'createAttraction'])->middleware('permission:manage_tourism');

            // Tours
            Route::get('/tours', [TourismController::class, 'getTours']);
            Route::get('/tours/{id}', [TourismController::class, 'getTour']);
            Route::get('/tours/{id}/itinerary', [TourismController::class, 'getTourItinerary']);
            Route::get('/tours/{id}/reviews', [TourismController::class, 'getTourReviews']);
            Route::post('/tours', [TourismController::class, 'createTour'])->middleware('role:tour_operator');
            Route::put('/tours/{id}', [TourismController::class, 'updateTour'])->middleware('role:tour_operator');

            // Tour Bookings
            Route::post('/tours/{id}/book', [TourismController::class, 'bookTour']);
            Route::get('/bookings', [TourismController::class, 'getUserTourBookings']);
            Route::get('/bookings/{bookingId}', [TourismController::class, 'getBookingDetails']);
            Route::post('/bookings/{bookingId}/cancel', [TourismController::class, 'cancelTourBooking']);

            // Reviews
            Route::post('/tours/{id}/review', [TourismController::class, 'addReview']);
            Route::put('/reviews/{id}', [TourismController::class, 'updateReview']);

            // Safari Packages
            Route::get('/safari-packages', [TourismController::class, 'getSafariPackages']);
            Route::get('/safari-packages/{id}', [TourismController::class, 'getSafariPackage']);
            Route::post('/safari-packages/{id}/book', [TourismController::class, 'bookSafari']);
        });

        // ===== ACCOMMODATION MODULE =====
        Route::prefix('accommodations')->group(function () {
            Route::get('/', [AccommodationController::class, 'index']);
            Route::get('/{id}', [AccommodationController::class, 'show']);
            Route::get('/{id}/rooms', [AccommodationController::class, 'getRooms']);
            Route::get('/{id}/availability', [AccommodationController::class, 'checkAvailability']);
            Route::get('/{id}/reviews', [AccommodationController::class, 'getReviews']);
            Route::post('/{id}/book', [AccommodationController::class, 'bookAccommodation']);
            Route::post('/{id}/review', [AccommodationController::class, 'addReview']);

            // Host Management
            Route::post('/', [AccommodationController::class, 'createListing'])->middleware('role:hotel_owner');
            Route::put('/{id}', [AccommodationController::class, 'updateListing'])->middleware('role:hotel_owner');
            Route::post('/{id}/rooms', [AccommodationController::class, 'addRoom'])->middleware('role:hotel_owner');
            Route::post('/{id}/availability', [AccommodationController::class, 'updateAvailability'])->middleware('role:hotel_owner');

            // Bookings
            Route::get('/bookings', [AccommodationController::class, 'getUserBookings']);
            Route::get('/bookings/{id}', [AccommodationController::class, 'getBookingDetails']);
            Route::post('/bookings/{id}/cancel', [AccommodationController::class, 'cancelBooking']);
        });

        // ===== TRANSPORTATION MODULE =====
        Route::prefix('transportation')->group(function () {
            // Flights
            Route::get('/flights/search', [TransportationController::class, 'searchFlights']);
            Route::get('/flights/{id}', [TransportationController::class, 'getFlight']);
            Route::post('/flights/{id}/book', [TransportationController::class, 'bookFlight']);
            Route::get('/flights/bookings', [TransportationController::class, 'getUserFlightBookings']);

            // Trains
            Route::get('/trains/search', [TransportationController::class, 'searchTrains']);
            Route::post('/trains/book', [TransportationController::class, 'bookTrain']);
            Route::get('/trains/bookings', [TransportationController::class, 'getUserTrainBookings']);

            // Car Rentals
            Route::get('/cars/search', [TransportationController::class, 'searchCars']);
            Route::get('/cars/{id}', [TransportationController::class, 'getCar']);
            Route::post('/cars/{id}/book', [TransportationController::class, 'bookCar']);
            Route::get('/cars/bookings', [TransportationController::class, 'getUserCarBookings']);
        });

        // ===== INVESTMENT MODULE =====
        Route::prefix('investments')->group(function () {
            Route::get('/', [InvestmentController::class, 'index']);
            Route::get('/{id}', [InvestmentController::class, 'show']);
            Route::get('/{id}/analytics', [InvestmentController::class, 'getAnalytics']);
            Route::get('/{id}/investors', [InvestmentController::class, 'getInvestors']);
            Route::post('/', [InvestmentController::class, 'create'])->middleware('role:investor,business_owner');
            Route::post('/{id}/apply', [InvestmentController::class, 'applyForInvestment']);
            Route::post('/{id}/schedule-meeting', [InvestmentController::class, 'scheduleMeeting']);
            Route::get('/meetings', [InvestmentController::class, 'getUserMeetings']);
            Route::get('/applications', [InvestmentController::class, 'getUserApplications']);
        });

        // ===== PAYMENT MODULE =====
        Route::prefix('payments')->group(function () {
            Route::post('/initiate', [PaymentController::class, 'initiatePayment']);
            Route::post('/confirm', [PaymentController::class, 'confirmPayment']);
            Route::get('/{id}', [PaymentController::class, 'getPayment']);
            Route::post('/{id}/refund', [PaymentController::class, 'refundPayment'])->middleware('permission:manage_payments');
            Route::get('/transactions', [PaymentController::class, 'getUserTransactions']);
            Route::get('/methods', [PaymentController::class, 'getPaymentMethods']);
            Route::post('/methods', [PaymentController::class, 'addPaymentMethod']);
            Route::delete('/methods/{id}', [PaymentController::class, 'deletePaymentMethod']);
        });

        // ===== LOYALTY & REWARDS =====
        Route::prefix('rewards')->group(function () {
            Route::get('/points', [RewardsController::class, 'getPoints']);
            Route::get('/history', [RewardsController::class, 'getPointHistory']);
            Route::post('/redeem', [RewardsController::class, 'redeemPoints']);
            Route::get('/referrals', [RewardsController::class, 'getReferrals']);
            Route::post('/referrals/generate', [RewardsController::class, 'generateReferralLink']);
            Route::get('/referrals/earnings', [RewardsController::class, 'getReferralEarnings']);
            Route::get('/tier', [RewardsController::class, 'getLoyaltyTier']);
        });

        // ===== AI SERVICES =====
        Route::prefix('ai')->group(function () {
            Route::post('/chat', [AIController::class, 'chat']);
            Route::post('/travel-assistant', [AIController::class, 'travelAssistant']);
            Route::post('/match-assistant', [AIController::class, 'matchAssistant']);
            Route::post('/investment-advisor', [AIController::class, 'investmentAdvisor']);
            Route::get('/recommendations', [AIController::class, 'getRecommendations']);
            Route::post('/recommendations', [AIController::class, 'generateRecommendations']);
        });

        // ===== NOTIFICATIONS =====
        Route::get('/notifications', [UserController::class, 'getNotifications']);
        Route::put('/notifications/{id}/read', [UserController::class, 'markNotificationAsRead']);
        Route::put('/notifications/read-all', [UserController::class, 'markAllAsRead']);
        Route::delete('/notifications/{id}', [UserController::class, 'deleteNotification']);
    });

    // ===== ADMIN ROUTES (Require Admin Role) =====
    Route::middleware(['auth:api', 'role:administrator,super_administrator'])->prefix('admin')->group(function () {
        Route::get('/dashboard', [AdminController::class, 'getDashboard']);
        Route::get('/analytics', [AdminController::class, 'getAnalytics']);
        Route::get('/revenue', [AdminController::class, 'getRevenueAnalytics']);

        // User Management
        Route::get('/users', [AdminController::class, 'getUsers']);
        Route::get('/users/{id}', [AdminController::class, 'getUserDetails']);
        Route::post('/users/{id}/ban', [AdminController::class, 'banUser']);
        Route::post('/users/{id}/unban', [AdminController::class, 'unbanUser']);
        Route::post('/users/{id}/roles', [AdminController::class, 'assignRole']);

        // Booking Management
        Route::get('/bookings', [AdminController::class, 'getBookings']);
        Route::get('/bookings/{id}', [AdminController::class, 'getBookingDetails']);
        Route::post('/bookings/{id}/approve', [AdminController::class, 'approveBooking']);
        Route::post('/bookings/{id}/reject', [AdminController::class, 'rejectBooking']);

        // Content Management
        Route::get('/content', [AdminController::class, 'getContent']);
        Route::post('/content', [AdminController::class, 'createContent']);
        Route::put('/content/{id}', [AdminController::class, 'updateContent']);
        Route::delete('/content/{id}', [AdminController::class, 'deleteContent']);

        // Advertisements
        Route::get('/advertisements', [AdminController::class, 'getAdvertisements']);
        Route::post('/advertisements', [AdminController::class, 'createAdvertisement']);
        Route::put('/advertisements/{id}', [AdminController::class, 'updateAdvertisement']);
        Route::post('/advertisements/{id}/approve', [AdminController::class, 'approveAdvertisement']);

        // System Settings
        Route::get('/settings', [AdminController::class, 'getSettings']);
        Route::put('/settings', [AdminController::class, 'updateSettings']);
        Route::get('/logs', [AdminController::class, 'getActivityLogs']);
        Route::get('/errors', [AdminController::class, 'getErrorLogs']);
    });
});

// Health Check Endpoint
Route::get('/health', function () {
    return response()->json(['status' => 'OK', 'timestamp' => now()]);
});

// API Documentation
Route::get('/api/documentation', function () {
    return response()->json([
        'name' => 'Royal Tour East Africa 2027 API',
        'version' => '1.0',
        'documentation' => 'https://docs.royaltoureastafrica.com',
    ]);
});
