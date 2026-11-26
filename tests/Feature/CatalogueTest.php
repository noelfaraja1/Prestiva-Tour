<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CatalogueTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_health_endpoint_answers(): void
    {
        $this->getJson('/api/health')->assertOk()->assertJsonPath('status', 'ok');
    }

    public function test_events_are_listed_and_unverified_ones_say_so(): void
    {
        $this->getJson('/api/events')->assertOk()->assertJsonCount(7, 'data');

        $this->getJson('/api/events/afcon-2027-travel-experience')
            ->assertOk()
            ->assertJsonPath('data.verification_status', 'unverified')
            ->assertJsonPath('data.price', null);
    }

    public function test_an_event_links_to_stays_transport_tours_and_packages(): void
    {
        $response = $this->getJson('/api/events/afcon-2027-travel-experience')->assertOk();

        $kinds = collect($response->json('related'))->pluck('kind')->unique()->all();

        foreach (['property', 'vehicle', 'tour', 'package'] as $kind) {
            $this->assertContains($kind, $kinds, "The AFCON event should link to a {$kind}.");
        }
    }

    public function test_a_stay_links_back_to_its_events_and_packages(): void
    {
        $kinds = collect($this->getJson('/api/stays/bahari-court-hotel')->assertOk()->json('related'))
            ->pluck('kind')->unique()->all();

        $this->assertContains('event', $kinds);
        $this->assertContains('package', $kinds);
    }

    public function test_package_detail_lists_what_it_includes(): void
    {
        $response = $this->getJson('/api/packages/afcon-fan-package-4-nights')->assertOk();

        $this->assertNotEmpty($response->json('data.includes'));
        $this->assertSame(1500000, $response->json('data.price.amount'));
    }

    public function test_supplier_cost_is_never_public(): void
    {
        $this->assertStringNotContainsString('supplier_cost', $this->getJson('/api/packages')->assertOk()->getContent());
        $this->assertStringNotContainsString('supplier_cost', $this->getJson('/api/packages/safari-stay')->assertOk()->getContent());
    }

    public function test_search_groups_results_by_type(): void
    {
        $this->getJson('/api/search?q=airport')
            ->assertOk()
            ->assertJsonFragment(['name' => 'Airport transfer, sedan']);

        $this->getJson('/api/search?q=a')->assertStatus(422);
    }

    public function test_unpublished_listings_are_hidden(): void
    {
        \App\Models\Property::where('slug', 'bahari-court-hotel')->update(['status' => 'draft']);

        $this->getJson('/api/stays/bahari-court-hotel')->assertNotFound();
    }
}
