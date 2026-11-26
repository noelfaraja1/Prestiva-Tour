<?php

namespace Tests\Feature;

use App\Enums\BookingStatus;
use App\Enums\PaymentStatus;
use App\Models\Booking;
use App\Models\Event;
use App\Models\GroupRequest;
use App\Models\Package;
use App\Models\Property;
use App\Models\Tour;
use App\Models\User;
use App\Models\Vehicle;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Concerns\BuildsBookings;
use Tests\TestCase;

/** Website journeys beyond simple page loads: detail pages, booking through payment, forms, admin edits. */
class WebFlowsTest extends TestCase
{
    use BuildsBookings, RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_every_listing_has_a_working_detail_page(): void
    {
        foreach ([Property::class, Vehicle::class, Tour::class, Package::class] as $class) {
            foreach ($class::visible()->get() as $item) {
                $this->get($item->pageUrl())->assertOk()->assertSee($item->name);
            }
        }

        foreach (Event::visible()->get() as $event) {
            $this->get($event->pageUrl())->assertOk()->assertSee($event->name);
        }
    }

    public function test_unknown_listing_is_not_found(): void
    {
        foreach (['stays', 'transport', 'tours', 'packages'] as $segment) {
            $this->get("/{$segment}/does-not-exist")->assertNotFound();
        }
    }

    public function test_customer_goes_from_my_trip_to_a_confirmed_paid_booking(): void
    {
        $stay = Property::where('slug', 'bahari-court-hotel')->firstOrFail();
        $event = Event::where('slug', 'afcon-2027-travel-experience')->firstOrFail();
        $customer = $this->demoUser('customer@prestiva.test');

        $this->actingAs($customer);
        $this->post('/trip/add', ['kind' => 'event', 'id' => $event->id])->assertRedirect();
        $this->post('/trip/add', ['kind' => 'property', 'id' => $stay->id, 'quantity' => 2])->assertRedirect();

        $this->post('/trip/checkout', ['guests' => 2, 'travel_start' => '2027-06-01', 'travel_end' => '2027-06-03'])
            ->assertRedirect();

        $booking = Booking::where('user_id', $customer->id)->latest('id')->firstOrFail();
        $this->assertSame(BookingStatus::PartnerReview, $booking->status);
        $this->assertSame(360000, (int) $booking->total_minor);
        $this->get("/account/bookings/{$booking->id}")->assertOk()->assertSee($booking->reference);
        $this->get('/account/bookings')->assertOk()->assertSee($booking->reference);

        $this->actAs('hotel@prestiva.test');
        $this->postJson("/api/partner/bookings/{$booking->id}/respond", ['decision' => 'accept'])->assertOk();

        $this->app['auth']->forgetGuards();
        $this->actingAs($customer);

        $location = $this->post("/account/bookings/{$booking->id}/pay")->assertRedirect()->headers->get('Location');
        $this->get($location)->assertOk();
        $reference = basename($location);

        $this->post("/account/payments/{$reference}/mock-outcome", ['outcome' => 'success'])
            ->assertRedirect("/account/bookings/{$booking->id}");

        $booking->refresh();
        $this->assertSame(BookingStatus::Confirmed, $booking->status);
        $this->assertSame(PaymentStatus::Paid, $booking->payment_status);
        $this->get("/account/bookings/{$booking->id}")->assertOk();
    }

    public function test_checkout_needs_an_account_and_a_filled_trip(): void
    {
        $this->post('/trip/checkout')->assertRedirect('/login');

        $this->actingAs($this->demoUser('customer@prestiva.test'));
        $this->from('/trip')->post('/trip/checkout')->assertRedirect('/trip')->assertSessionHasErrors('trip');
    }

    public function test_customer_cannot_open_another_customers_booking(): void
    {
        $booking = $this->bookingAwaitingPayment();
        $this->app['auth']->forgetGuards();

        $this->actingAs($this->demoUser('corporate@prestiva.test'))
            ->get("/account/bookings/{$booking->id}")
            ->assertForbidden();
    }

    public function test_register_and_sign_out(): void
    {
        $this->post('/register', [
            'name' => 'New Visitor',
            'email' => 'new.visitor@example.com',
            'password' => 'a-long-password-1',
            'password_confirmation' => 'a-long-password-1',
        ])->assertRedirect();

        $this->assertAuthenticated();
        $this->assertTrue(User::where('email', 'new.visitor@example.com')->firstOrFail()->hasRole('customer'));

        $this->post('/logout')->assertRedirect();
        $this->assertGuest();
    }

    public function test_group_request_is_saved(): void
    {
        $event = Event::firstOrFail();

        $this->post('/group-request', [
            'contact_name' => 'Team Manager',
            'contact_email' => 'manager@example.com',
            'event_id' => $event->id,
            'party_size' => 25,
            'arrival_date' => '2027-06-01',
            'departure_date' => '2027-06-05',
        ])->assertRedirect('/group-request');

        $this->assertSame(1, GroupRequest::where('contact_email', 'manager@example.com')->count());
    }

    public function test_admin_can_edit_every_kind_of_listing(): void
    {
        $this->actingAs($this->demoUser('admin@prestiva.test'));

        $classes = ['stays' => Property::class, 'transport' => Vehicle::class, 'tours' => Tour::class, 'packages' => Package::class];

        foreach ($classes as $segment => $class) {
            $item = $class::firstOrFail();

            $this->get("/admin/{$segment}/{$item->id}/edit")->assertOk();
            $this->put("/admin/{$segment}/{$item->id}", [
                'name' => $item->name,
                'status' => 'published',
                'image_url' => 'images/test.jpg',
                'image_alt' => 'A test picture',
            ])->assertRedirect("/admin/{$segment}/{$item->id}/edit");

            $this->assertSame('images/test.jpg', $item->fresh()->image_url);
        }
    }

    public function test_admin_inbox_lists_and_updates_an_enquiry(): void
    {
        $this->post('/contact', ['type' => 'partner', 'name' => 'Asha', 'email' => 'asha@example.com', 'message' => 'Hello.']);
        $inquiry = \App\Models\Inquiry::firstOrFail();

        $this->actingAs($this->demoUser('admin@prestiva.test'));
        $this->get('/admin/inbox')->assertOk()->assertSee('asha@example.com');
        $this->patch("/admin/inbox/{$inquiry->id}", ['status' => 'closed'])->assertRedirect();

        $this->assertSame('closed', $inquiry->fresh()->status);
    }
}
