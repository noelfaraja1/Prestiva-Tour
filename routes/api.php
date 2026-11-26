<?php

use App\Http\Controllers\Api\AdController;
use App\Http\Controllers\Api\Admin;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\CatalogueController;
use App\Http\Controllers\Api\GroupRequestController;
use App\Http\Controllers\Api\InquiryController;
use App\Http\Controllers\Api\Organizer;
use App\Http\Controllers\Api\Partner;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\TripController;
use App\Http\Middleware\ForceJson;
use App\Http\Middleware\RequireRole;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Prestiva API  (served under /api)
|--------------------------------------------------------------------------
| Token auth with Laravel Sanctum: send "Authorization: Bearer <token>".
| Guests keep a trip with the "X-Trip-Token" header returned by POST /api/trip/items.
*/

Route::middleware([ForceJson::class, 'throttle:prestiva-api'])->group(function () {

    Route::get('health', fn () => ['status' => 'ok', 'service' => 'prestiva-api']);

    // ---------------------------------------------------------------- auth
    Route::post('auth/register', [AuthController::class, 'register'])->middleware('throttle:auth');
    Route::post('auth/login', [AuthController::class, 'login'])->middleware('throttle:auth');

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('auth/logout', [AuthController::class, 'logout']);
        Route::get('auth/me', [AuthController::class, 'me']);
    });

    // ------------------------------------------------- public catalogue
    foreach (['events', 'stays', 'transport', 'tours', 'packages'] as $segment) {
        Route::get($segment, [CatalogueController::class, 'index'])->defaults('segment', $segment);
        Route::get($segment.'/{slug}', [CatalogueController::class, 'show'])->defaults('segment', $segment);
    }
    Route::get('destinations', [CatalogueController::class, 'destinations']);
    Route::get('destinations/{slug}', [CatalogueController::class, 'destination']);
    Route::get('search', [CatalogueController::class, 'search']);
    Route::get('related/{kind}/{id}', [CatalogueController::class, 'related'])->whereNumber('id');

    // ------------------------------------------------------------------ adverts
    Route::get('ads', [AdController::class, 'index']);
    Route::post('ads/{campaign}/track', [AdController::class, 'track'])->whereNumber('campaign');

    // ------------------------------------------- public forms (guests allowed)
    Route::post('inquiries', [InquiryController::class, 'store'])->middleware('throttle:auth');
    Route::post('group-requests', [GroupRequestController::class, 'store'])->middleware('throttle:auth');

    // ---------------------------------------- My Trip (guest token or signed in)
    Route::get('trip', [TripController::class, 'show']);
    Route::post('trip/items', [TripController::class, 'addItem']);
    Route::patch('trip/items/{item}', [TripController::class, 'updateItem'])->whereNumber('item');
    Route::delete('trip/items/{item}', [TripController::class, 'removeItem'])->whereNumber('item');
    Route::delete('trip', [TripController::class, 'clear']);

    // ------------------------------------------------------- signed-in customers
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('trip/merge', [TripController::class, 'merge']);
        Route::post('trip/checkout', [TripController::class, 'checkout']);

        Route::get('bookings', [BookingController::class, 'index']);
        Route::post('bookings', [BookingController::class, 'store']);
        Route::get('bookings/{booking}', [BookingController::class, 'show'])->whereNumber('booking');
        Route::post('bookings/{booking}/cancel', [BookingController::class, 'cancel'])->whereNumber('booking');
        Route::post('bookings/{booking}/pay', [BookingController::class, 'pay'])->whereNumber('booking');

        Route::get('payments/{reference}', [PaymentController::class, 'show']);
        Route::post('payments/{reference}/mock-outcome', [PaymentController::class, 'mockOutcome']);

        Route::get('group-requests', [GroupRequestController::class, 'index']);
        Route::get('group-requests/{groupRequest}', [GroupRequestController::class, 'show'])->whereNumber('groupRequest');
        Route::post('group-requests/{groupRequest}/accept', [GroupRequestController::class, 'accept'])->whereNumber('groupRequest');
        Route::post('group-requests/{groupRequest}/decline', [GroupRequestController::class, 'decline'])->whereNumber('groupRequest');
    });

    // ------------------------------------------------------------- partners
    Route::middleware(['auth:sanctum', RequireRole::class.':partner'])->prefix('partner')->group(function () {
        Route::get('listings', [Partner\ListingController::class, 'index']);
        Route::post('listings', [Partner\ListingController::class, 'store']);
        Route::put('listings/{id}', [Partner\ListingController::class, 'update'])->whereNumber('id');
        Route::delete('listings/{id}', [Partner\ListingController::class, 'destroy'])->whereNumber('id');

        Route::get('bookings', [Partner\BookingController::class, 'index']);
        Route::post('bookings/{booking}/respond', [Partner\BookingController::class, 'respond'])->whereNumber('booking');
        Route::get('earnings', [Partner\BookingController::class, 'earnings']);
    });

    // ----------------------------------------------------------- organizers
    Route::middleware(['auth:sanctum', RequireRole::class.':organizer'])->prefix('organizer')->group(function () {
        Route::get('events', [Organizer\EventController::class, 'index']);
        Route::post('events', [Organizer\EventController::class, 'store']);
        Route::put('events/{id}', [Organizer\EventController::class, 'update'])->whereNumber('id');
        Route::post('events/{id}/submit', [Organizer\EventController::class, 'submit'])->whereNumber('id');
        Route::get('events/{id}/demand', [Organizer\EventController::class, 'demand'])->whereNumber('id');
    });

    // ---------------------------------------------------------------- admin
    Route::middleware(['auth:sanctum', RequireRole::class.':admin'])->prefix('admin')->group(function () {
        Route::get('overview', [Admin\FinanceController::class, 'overview']);
        Route::get('finance', [Admin\FinanceController::class, 'finance']);

        Route::get('partners', [Admin\PartnerController::class, 'index']);
        Route::post('partners/{partner}/approve', [Admin\PartnerController::class, 'approve'])->whereNumber('partner');
        Route::post('partners/{partner}/reject', [Admin\PartnerController::class, 'reject'])->whereNumber('partner');
        Route::post('partners/{partner}/suspend', [Admin\PartnerController::class, 'suspend'])->whereNumber('partner');
        Route::patch('partners/{partner}/commission', [Admin\PartnerController::class, 'commission'])->whereNumber('partner');

        Route::get('listings/pending', [Admin\ListingController::class, 'pending']);
        Route::post('listings/{kind}/{id}/publish', [Admin\ListingController::class, 'publish'])->whereNumber('id');
        Route::post('listings/{kind}/{id}/reject', [Admin\ListingController::class, 'reject'])->whereNumber('id');

        Route::post('events/{event}/verify', [Admin\ListingController::class, 'verifyEvent'])->whereNumber('event');
        Route::post('events/{event}/services', [Admin\ListingController::class, 'linkService'])->whereNumber('event');
        Route::delete('events/{event}/services/{kind}/{id}', [Admin\ListingController::class, 'unlinkService'])->whereNumber(['event', 'id']);

        Route::get('packages', [Admin\PackageController::class, 'index']);
        Route::post('packages', [Admin\PackageController::class, 'store']);
        Route::put('packages/{package}', [Admin\PackageController::class, 'update'])->whereNumber('package');
        Route::delete('packages/{package}', [Admin\PackageController::class, 'destroy'])->whereNumber('package');

        Route::get('bookings', [Admin\BookingController::class, 'index']);
        Route::get('bookings/{booking}', [Admin\BookingController::class, 'show'])->whereNumber('booking');
        Route::post('bookings/{booking}/transition', [Admin\BookingController::class, 'transition'])->whereNumber('booking');
        Route::post('bookings/{booking}/open-payment', [Admin\BookingController::class, 'openPayment'])->whereNumber('booking');
        Route::post('bookings/{booking}/refund', [Admin\BookingController::class, 'refund'])->whereNumber('booking');

        Route::get('group-requests', [Admin\GroupRequestController::class, 'index']);
        Route::post('group-requests/{groupRequest}/quotation', [Admin\GroupRequestController::class, 'quote'])->whereNumber('groupRequest');

        Route::get('inquiries', [Admin\InquiryController::class, 'index']);
        Route::patch('inquiries/{inquiry}', [Admin\InquiryController::class, 'update'])->whereNumber('inquiry');
    });
});
