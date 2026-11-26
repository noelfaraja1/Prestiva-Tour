<?php

namespace Tests\Feature;

use App\Models\AdCampaign;
use App\Models\Event;
use App\Services\FinanceService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Concerns\BuildsBookings;
use Tests\TestCase;

class MonetizationTest extends TestCase
{
    use BuildsBookings, RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
        config(['prestiva.usd_tzs_rate' => 2500]);
    }

    private function campaign(array $overrides = []): AdCampaign
    {
        return AdCampaign::create($overrides + [
            'advertiser' => 'Acme',
            'placement' => 'home_top',
            'headline' => 'Acme headline',
            'body' => 'Acme body',
            'url' => 'https://example.com',
            'status' => 'active',
            'payment_status' => 'paid',
            'price_minor' => 500000,
        ]);
    }

    public function test_a_booking_offers_tzs_and_usd_rounded_up_to_the_cent(): void
    {
        $booking = $this->bookingAwaitingPayment(); // TZS 180,000

        $options = $this->getJson("/api/bookings/{$booking->id}")->assertOk()->json('data.payment_options');

        $this->assertSame(['TZS', 'USD'], array_column($options, 'currency'));
        $this->assertSame(180000, $options[0]['amount']['amount']);
        $this->assertSame(7200, $options[1]['amount']['amount']);
        $this->assertSame('USD 72.00', $options[1]['amount']['display']);
        $this->assertSame(2500, $options[1]['rate']);

        config(['prestiva.usd_tzs_rate' => 2507]);
        $options = $this->getJson("/api/bookings/{$booking->id}")->json('data.payment_options');
        $this->assertSame(7180, $options[1]['amount']['amount']); // 71.7990... rounds up
    }

    public function test_usd_is_not_offered_or_accepted_without_a_rate(): void
    {
        config(['prestiva.usd_tzs_rate' => null]);
        $booking = $this->bookingAwaitingPayment();

        $options = $this->getJson("/api/bookings/{$booking->id}")->json('data.payment_options');
        $this->assertSame(['TZS'], array_column($options, 'currency'));

        $this->postJson("/api/bookings/{$booking->id}/pay", ['currency' => 'USD'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('currency');
    }

    public function test_paying_in_usd_keeps_finance_totals_in_tzs(): void
    {
        $booking = $this->bookingAwaitingPayment();

        $pay = $this->postJson("/api/bookings/{$booking->id}/pay", ['currency' => 'USD'])
            ->assertCreated()
            ->assertJsonPath('amount.amount', 7200)
            ->assertJsonPath('amount.currency', 'USD');

        // A later rate change does not change a payment that has already started.
        config(['prestiva.usd_tzs_rate' => 3000]);

        $this->postJson('/api/payments/'.$pay->json('reference').'/mock-outcome', ['outcome' => 'success'])
            ->assertOk()
            ->assertJsonPath('booking.status', 'confirmed');

        $this->getJson("/api/bookings/{$booking->id}")
            ->assertJsonPath('data.amount_paid.display', 'USD 72.00')
            ->assertJsonPath('data.total.display', 'TZS 180,000')
            ->assertJsonPath('data.payment_options', []);

        $payment = $booking->payments()->firstOrFail();
        $this->assertSame(2500, $payment->exchange_rate);

        $finance = app(FinanceService::class)->summary();
        $this->assertSame(180000, $finance['cash_collected']['amount']);
        $this->assertSame(180000, $finance['gross_booking_value']['amount']);
        $this->assertSame(18000, $finance['prestiva_revenue']['amount']); // 10% commission
    }

    public function test_refunding_a_usd_payment_records_both_currencies(): void
    {
        $booking = $this->bookingAwaitingPayment();
        $reference = $this->postJson("/api/bookings/{$booking->id}/pay", ['currency' => 'USD'])->json('reference');
        $this->postJson("/api/payments/{$reference}/mock-outcome", ['outcome' => 'success'])->assertOk();

        $this->actAs('admin@prestiva.test');
        $this->postJson("/api/admin/bookings/{$booking->id}/refund", ['reason' => 'Test refund'])->assertSuccessful();

        $refund = $booking->payments()->firstOrFail()->hasMany(\App\Models\Refund::class)->firstOrFail();
        $this->assertSame(7200, $refund->amount_minor);
        $this->assertSame('USD', $refund->currency);
        $this->assertSame(180000, $refund->base_amount_minor);
        $this->assertSame(180000, app(FinanceService::class)->summary()['refunds']['amount']);
    }

    public function test_only_live_campaigns_reach_the_app_and_prices_stay_private(): void
    {
        $live = $this->campaign();
        $this->campaign(['headline' => 'Unpaid', 'payment_status' => 'unpaid']);
        $this->campaign(['headline' => 'Paused', 'status' => 'paused']);
        $this->campaign(['headline' => 'Ended', 'ends_at' => now()->subDay()]);
        $this->campaign(['headline' => 'Not yet', 'starts_at' => now()->addDay()]);

        $response = $this->getJson('/api/ads')->assertOk();

        $this->assertSame([$live->id], array_column($response->json('data'), 'id'));
        $this->assertArrayNotHasKey('price_minor', $response->json('data.0'));
        $this->assertArrayNotHasKey('clicks', $response->json('data.0'));
    }

    public function test_views_and_taps_are_counted_for_live_campaigns_only(): void
    {
        $live = $this->campaign();
        $paused = $this->campaign(['status' => 'paused']);

        $this->postJson("/api/ads/{$live->id}/track", ['event' => 'impression'])->assertOk();
        $this->postJson("/api/ads/{$live->id}/track", ['event' => 'click'])->assertOk();
        $this->postJson("/api/ads/{$live->id}/track", ['event' => 'nonsense'])->assertUnprocessable();
        $this->postJson("/api/ads/{$paused->id}/track", ['event' => 'click'])->assertNotFound();

        $live->refresh();
        $this->assertSame(1, $live->impressions);
        $this->assertSame(1, $live->clicks);
        $this->assertSame(0, $paused->refresh()->clicks);
    }

    public function test_paid_campaigns_count_as_revenue_but_unpaid_ones_do_not(): void
    {
        $this->campaign();
        $this->campaign(['payment_status' => 'unpaid', 'price_minor' => 900000]);

        $finance = app(FinanceService::class)->summary();

        $this->assertSame(500000, $finance['advertising_revenue']['amount']);
        $this->assertSame(500000, $finance['prestiva_revenue']['amount']);
        $this->assertSame(0, $finance['cash_collected']['amount']);
    }

    public function test_the_catalogue_says_which_events_are_featured(): void
    {
        $event = Event::query()->visible()->firstOrFail();
        $event->update(['is_featured' => true]);

        $response = $this->getJson('/api/events')->assertOk();
        $row = collect($response->json('data'))->firstWhere('id', $event->id);

        $this->assertTrue($row['is_featured']);
    }

    public function test_admin_manages_campaigns_on_the_website(): void
    {
        $this->actingAs($this->demoUser('admin@prestiva.test'));
        $this->get('/admin/ads')->assertOk();
        $this->get('/admin/ads/new')->assertOk();

        $form = [
            'kind' => 'sponsorship',
            'advertiser' => 'Acme',
            'placement' => 'event_detail',
            'event_id' => Event::query()->firstOrFail()->id,
            'headline' => 'Proud sponsor',
            'body' => 'Acme supports this event.',
            'action_label' => 'Visit Acme',
            'url' => 'https://example.com',
            'status' => 'active',
            'price_minor' => 2000000,
            'payment_status' => 'paid',
        ];
        $this->post('/admin/ads', $form)->assertRedirect('/admin/ads');
        $campaign = AdCampaign::query()->sole();

        $this->get('/admin/ads')->assertSee('Proud sponsor')->assertSee('TZS 2,000,000');
        $this->get("/admin/ads/{$campaign->id}/edit")->assertOk()->assertSee('Proud sponsor');

        $this->put("/admin/ads/{$campaign->id}", ['headline' => 'New headline'] + $form)->assertRedirect('/admin/ads');
        $this->assertSame('New headline', $campaign->refresh()->headline);

        $this->post('/admin/ads', ['url' => 'javascript:alert(1)'] + $form)->assertSessionHasErrors('url');
        $this->post('/admin/ads', ['url' => 'http://example.com'] + $form)->assertSessionHasErrors('url');

        $this->delete("/admin/ads/{$campaign->id}")->assertRedirect('/admin/ads');
        $this->assertSame(0, AdCampaign::count());
    }

    public function test_customers_cannot_open_the_ads_admin(): void
    {
        $this->actingAs($this->demoUser('customer@prestiva.test'));

        $this->get('/admin/ads')->assertForbidden();
        $this->post('/admin/ads', [])->assertForbidden();
    }
}
