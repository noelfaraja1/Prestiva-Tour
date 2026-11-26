<?php

use App\Http\Controllers\Web\AccountController;
use App\Http\Controllers\Web\Admin;
use App\Http\Controllers\Web\AuthPageController;
use App\Http\Controllers\Web\EventPageController;
use App\Http\Controllers\Web\FormController;
use App\Http\Controllers\Web\HomeController;
use App\Http\Controllers\Web\ListingPageController;
use App\Http\Controllers\Web\SearchController;
use App\Http\Controllers\Web\SitemapController;
use App\Http\Controllers\Web\TripPageController;
use App\Http\Middleware\RequireWebRole;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Prestiva website routes
|--------------------------------------------------------------------------
| The JSON API lives in routes/api.php. These routes render the Blade pages.
*/

Route::get('/', [HomeController::class, 'index'])->name('home');

// ---------------------------------------------------------------- catalogue
// Events get their own detail controller. "View event" buttons link to events.show.
Route::get('events', [ListingPageController::class, 'index'])->defaults('segment', 'events')->name('events.index');
Route::get('events/{slug}', [EventPageController::class, 'show'])->name('events.show');

// Stays, transport, tours and packages share one list page and one detail page layout.
foreach (['stays', 'transport', 'tours', 'packages'] as $segment) {
    Route::get($segment, [ListingPageController::class, 'index'])->defaults('segment', $segment)->name("{$segment}.index");
    Route::get("{$segment}/{slug}", [ListingPageController::class, 'show'])->defaults('segment', $segment)->name("{$segment}.show");
}

Route::get('search', SearchController::class)->name('search');

// ----------------------------------------------------------------- My Trip
Route::get('trip', [TripPageController::class, 'show'])->name('trip.show');
Route::post('trip/add', [TripPageController::class, 'add'])->name('trip.add');
Route::patch('trip/items/{item}', [TripPageController::class, 'update'])->whereNumber('item')->name('trip.update');
Route::delete('trip/items/{item}', [TripPageController::class, 'remove'])->whereNumber('item')->name('trip.remove');
Route::post('trip/checkout', [TripPageController::class, 'checkout'])->middleware('auth')->name('trip.checkout');

// ------------------------------------------------------------ public forms
Route::get('contact', [FormController::class, 'contact'])->name('contact');
Route::post('contact', [FormController::class, 'storeInquiry'])->middleware('throttle:auth')->name('contact.store');
Route::get('group-request', [FormController::class, 'groupRequest'])->name('group-request');
Route::post('group-request', [FormController::class, 'storeGroupRequest'])->middleware('throttle:auth')->name('group-request.store');

// -------------------------------------------------------------------- auth
Route::middleware('guest')->group(function () {
    Route::get('login', [AuthPageController::class, 'showLogin'])->name('login');
    Route::post('login', [AuthPageController::class, 'login'])->middleware('throttle:auth');
    Route::get('register', [AuthPageController::class, 'showRegister'])->name('register');
    Route::post('register', [AuthPageController::class, 'register'])->middleware('throttle:auth');
});
Route::post('logout', [AuthPageController::class, 'logout'])->middleware('auth')->name('logout');

// ----------------------------------------------------------------- account
Route::middleware('auth')->prefix('account')->name('account.')->group(function () {
    Route::get('bookings', [AccountController::class, 'index'])->name('bookings');
    Route::get('bookings/{booking}', [AccountController::class, 'show'])->whereNumber('booking')->name('bookings.show');
    Route::post('bookings/{booking}/cancel', [AccountController::class, 'cancel'])->whereNumber('booking')->name('bookings.cancel');
    Route::post('bookings/{booking}/pay', [AccountController::class, 'pay'])->whereNumber('booking')->name('bookings.pay');
    Route::get('payments/{reference}', [AccountController::class, 'checkout'])->name('payments.show');
    Route::post('payments/{reference}/mock-outcome', [AccountController::class, 'mockOutcome'])->name('payments.mock');
});

// ------------------------------------------------------------------- admin
Route::middleware(['auth', RequireWebRole::class.':admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', Admin\DashboardController::class)->name('dashboard');
    Route::get('inbox', [Admin\InquiryController::class, 'index'])->name('inbox');
    Route::patch('inbox/{inquiry}', [Admin\InquiryController::class, 'update'])->whereNumber('inquiry')->name('inbox.update');

    Route::get('ads', [Admin\AdCampaignController::class, 'index'])->name('ads.index');
    Route::get('ads/new', [Admin\AdCampaignController::class, 'create'])->name('ads.create');
    Route::post('ads', [Admin\AdCampaignController::class, 'store'])->name('ads.store');
    Route::get('ads/{campaign}/edit', [Admin\AdCampaignController::class, 'edit'])->whereNumber('campaign')->name('ads.edit');
    Route::put('ads/{campaign}', [Admin\AdCampaignController::class, 'update'])->whereNumber('campaign')->name('ads.update');
    Route::delete('ads/{campaign}', [Admin\AdCampaignController::class, 'destroy'])->whereNumber('campaign')->name('ads.destroy');

    Route::get('{segment}', [Admin\ListingController::class, 'index'])
        ->whereIn('segment', ['events', 'stays', 'transport', 'tours', 'packages'])->name('listings.index');
    Route::get('{segment}/{id}/edit', [Admin\ListingController::class, 'edit'])
        ->whereIn('segment', ['events', 'stays', 'transport', 'tours', 'packages'])->whereNumber('id')->name('listings.edit');
    Route::put('{segment}/{id}', [Admin\ListingController::class, 'update'])
        ->whereIn('segment', ['events', 'stays', 'transport', 'tours', 'packages'])->whereNumber('id')->name('listings.update');
});

// --------------------------------------------------------------------- SEO
Route::get('sitemap.xml', [SitemapController::class, 'sitemap'])->name('sitemap');
Route::get('robots.txt', [SitemapController::class, 'robots'])->name('robots');
