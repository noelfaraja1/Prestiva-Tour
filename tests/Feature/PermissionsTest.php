<?php

namespace Tests\Feature;

use App\Models\Property;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\Concerns\BuildsBookings;
use Tests\TestCase;

class PermissionsTest extends TestCase
{
    use BuildsBookings, RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_signed_out_visitors_cannot_see_bookings(): void
    {
        $this->getJson('/api/bookings')->assertUnauthorized();
        $this->getJson('/api/admin/finance')->assertUnauthorized();
    }

    public function test_customers_cannot_use_admin_partner_or_organizer_areas(): void
    {
        $this->actAs('customer@prestiva.test');

        $this->getJson('/api/admin/finance')->assertForbidden();
        $this->getJson('/api/partner/bookings')->assertForbidden();
        $this->getJson('/api/organizer/events')->assertForbidden();
    }

    public function test_a_customer_cannot_read_another_customers_booking(): void
    {
        $booking = $this->bookingAwaitingPayment();

        $other = User::create(['name' => 'Other', 'email' => 'other@example.test', 'password' => 'password12']);
        $other->roles()->attach(Role::where('name', 'customer')->first());
        Sanctum::actingAs($other);

        $this->getJson("/api/bookings/{$booking->id}")->assertForbidden();
        $this->postJson("/api/bookings/{$booking->id}/pay")->assertForbidden();
        $this->postJson("/api/bookings/{$booking->id}/cancel")->assertForbidden();
    }

    public function test_a_partner_cannot_respond_to_a_booking_with_none_of_their_items(): void
    {
        $booking = $this->bookingAwaitingPayment(); // only a hotel line

        $this->actAs('transport@prestiva.test');
        $this->postJson("/api/partner/bookings/{$booking->id}/respond", ['decision' => 'accept'])->assertForbidden();
    }

    public function test_a_pending_partner_cannot_publish_anything(): void
    {
        $this->actAs('pending@prestiva.test');

        $this->postJson('/api/partner/listings', [
            'name' => 'New Lodge', 'city' => 'Arusha', 'type' => 'lodge',
        ])->assertForbidden();
    }

    public function test_partner_listings_need_admin_approval_before_they_are_public(): void
    {
        $this->actAs('hotel@prestiva.test');
        $created = $this->postJson('/api/partner/listings', [
            'name' => 'Sunset Guest House', 'city' => 'Bagamoyo', 'type' => 'guest_house', 'price_minor' => 90000,
        ])->assertCreated()->assertJsonPath('data.status', 'pending_review');

        $slug = $created->json('data.slug');
        $id = $created->json('data.id');

        $this->getJson("/api/stays/{$slug}")->assertNotFound();

        $this->actAs('admin@prestiva.test');
        $this->postJson("/api/admin/listings/property/{$id}/publish")->assertOk();

        $this->getJson("/api/stays/{$slug}")->assertOk();
    }

    public function test_a_customer_cannot_complete_someone_elses_payment(): void
    {
        $booking = $this->bookingAwaitingPayment();
        $reference = $this->postJson("/api/bookings/{$booking->id}/pay")->json('reference');

        $other = User::create(['name' => 'Other', 'email' => 'other2@example.test', 'password' => 'password12']);
        $other->roles()->attach(Role::where('name', 'customer')->first());
        Sanctum::actingAs($other);

        $this->postJson("/api/payments/{$reference}/mock-outcome", ['outcome' => 'success'])->assertForbidden();
    }

    public function test_payment_cannot_start_before_the_partner_confirms(): void
    {
        $stay = Property::where('slug', 'bahari-court-hotel')->firstOrFail();

        $this->actAs('customer@prestiva.test');
        $id = $this->postJson('/api/bookings', ['kind' => 'property', 'id' => $stay->id])->assertCreated()->json('data.id');

        $this->postJson("/api/bookings/{$id}/pay")->assertStatus(422);
    }

    public function test_admin_cannot_mark_a_booking_paid_by_hand(): void
    {
        $booking = $this->bookingAwaitingPayment();

        $this->actAs('admin@prestiva.test');
        $this->postJson("/api/admin/bookings/{$booking->id}/transition", ['to' => 'paid'])->assertStatus(422);
    }

    public function test_organizers_see_aggregate_demand_only(): void
    {
        $this->actAs('organizer@prestiva.test');
        $event = \App\Models\Event::where('slug', 'dar-es-salaam-marathon')->firstOrFail();

        $response = $this->getJson("/api/organizer/events/{$event->id}/demand")->assertOk();

        $this->assertStringNotContainsString('@', $response->getContent());
    }

    public function test_registration_creates_a_pending_partner_and_a_working_token(): void
    {
        $response = $this->postJson('/api/auth/register', [
            'name' => 'New Hotelier',
            'email' => 'new.hotel@example.test',
            'password' => 'a-long-password',
            'password_confirmation' => 'a-long-password',
            'role' => 'partner',
            'business_name' => 'New Hotel Ltd',
            'partner_type' => 'stay',
        ])->assertCreated()->assertJsonPath('user.partner.status', 'pending');

        $this->assertNotEmpty($response->json('token'));
    }
}
