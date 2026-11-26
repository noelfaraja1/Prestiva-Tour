<?php

namespace Tests\Feature;

use App\Models\Commission;
use App\Models\Property;
use App\Models\Vehicle;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Concerns\BuildsBookings;
use Tests\TestCase;

class TripToPaymentFlowTest extends TestCase
{
    use BuildsBookings, RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_guest_trip_becomes_a_paid_confirmed_booking_with_correct_money(): void
    {
        $stay = Property::where('slug', 'bahari-court-hotel')->firstOrFail();           // TZS 180,000 per night
        $transfer = Vehicle::where('slug', 'airport-transfer-sedan')->firstOrFail();    // TZS 65,000 per trip

        // 1. A guest builds a trip. The first call hands back a token for later calls.
        $first = $this->postJson('/api/trip/items', ['kind' => 'property', 'id' => $stay->id, 'quantity' => 3])->assertCreated();
        $token = $first->json('token');
        $this->assertNotEmpty($token);

        $trip = $this->withHeader('X-Trip-Token', $token)
            ->postJson('/api/trip/items', ['kind' => 'vehicle', 'id' => $transfer->id])
            ->assertCreated();
        $this->assertSame(605000, $trip->json('estimated_total.amount'));

        // 2. The customer signs in; the guest trip merges into the account.
        $this->actAs('customer@prestiva.test');
        $merged = $this->withHeader('X-Trip-Token', $token)->postJson('/api/trip/merge')->assertOk();
        $this->assertCount(2, $merged->json('items'));

        // 3. Checkout creates one booking, sent to partner review.
        $booking = $this->postJson('/api/trip/checkout', ['guests' => 2])
            ->assertCreated()
            ->assertJsonPath('data.status', 'partner_review')
            ->assertJsonPath('data.total.amount', 605000);
        $id = $booking->json('data.id');

        // 4. Both partners accept their own lines. Only then is payment requested.
        $this->actAs('hotel@prestiva.test');
        $this->postJson("/api/partner/bookings/{$id}/respond", ['decision' => 'accept'])
            ->assertOk()
            ->assertJsonPath('data.status', 'partner_review');

        $this->actAs('transport@prestiva.test');
        $this->postJson("/api/partner/bookings/{$id}/respond", ['decision' => 'accept'])
            ->assertOk()
            ->assertJsonPath('data.status', 'awaiting_payment');

        // 5. The customer pays with the mock provider. The server verifies the result.
        $this->actAs('customer@prestiva.test');
        $reference = $this->postJson("/api/bookings/{$id}/pay")->assertCreated()->json('reference');

        $this->postJson("/api/payments/{$reference}/mock-outcome", ['outcome' => 'success'])
            ->assertOk()
            ->assertJsonPath('booking.status', 'confirmed')
            ->assertJsonPath('booking.payment_status', 'paid');

        // 6. Commissions: 10% of each partner line.
        $this->assertSame(2, Commission::count());
        $this->assertSame(60500, (int) Commission::sum('amount_minor'));

        // 7. The four finance numbers stay separate.
        $this->actAs('admin@prestiva.test');
        $this->getJson('/api/admin/finance')
            ->assertOk()
            ->assertJsonPath('gross_booking_value.amount', 605000)
            ->assertJsonPath('cash_collected.amount', 605000)
            ->assertJsonPath('prestiva_revenue.amount', 60500)
            ->assertJsonPath('supplier_payable.amount', 544500)
            ->assertJsonPath('unallocated.amount', 0);
    }

    public function test_a_failed_payment_leaves_the_booking_unpaid_and_can_be_retried(): void
    {
        $booking = $this->bookingAwaitingPayment();

        $reference = $this->postJson("/api/bookings/{$booking->id}/pay")->assertCreated()->json('reference');
        $this->postJson("/api/payments/{$reference}/mock-outcome", ['outcome' => 'failure'])
            ->assertOk()
            ->assertJsonPath('booking.status', 'awaiting_payment')
            ->assertJsonPath('booking.payment_status', 'pending');

        $retry = $this->postJson("/api/bookings/{$booking->id}/pay")->assertCreated()->json('reference');
        $this->assertNotSame($reference, $retry);

        $this->postJson("/api/payments/{$retry}/mock-outcome", ['outcome' => 'success'])
            ->assertJsonPath('booking.status', 'confirmed');
    }

    public function test_a_refund_reverses_commission_and_closes_the_booking(): void
    {
        $booking = $this->bookingAwaitingPayment();
        $reference = $this->postJson("/api/bookings/{$booking->id}/pay")->json('reference');
        $this->postJson("/api/payments/{$reference}/mock-outcome", ['outcome' => 'success'])->assertOk();

        $this->actAs('admin@prestiva.test');
        $this->postJson("/api/admin/bookings/{$booking->id}/refund", ['reason' => 'Customer request'])
            ->assertOk()
            ->assertJsonPath('data.status', 'refunded')
            ->assertJsonPath('data.payment_status', 'refunded');

        $this->assertSame('reversed', Commission::first()->status);
        $this->getJson('/api/admin/finance')->assertJsonPath('gross_booking_value.amount', 0);
    }

    public function test_a_trip_with_a_quote_only_package_cannot_be_checked_out(): void
    {
        $quoteOnly = \App\Models\Package::where('slug', 'corporate-team-package')->firstOrFail();

        $this->actAs('customer@prestiva.test');
        $this->postJson('/api/trip/items', ['kind' => 'package', 'id' => $quoteOnly->id])->assertCreated();
        $this->postJson('/api/trip/checkout')->assertStatus(422);
    }
}
