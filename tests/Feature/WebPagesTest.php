<?php

namespace Tests\Feature;

use App\Models\Event;
use App\Models\User;
use App\Support\Image;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

/** The website (Blade pages): every event links to its own page, pictures come from image sources. */
class WebPagesTest extends TestCase
{
    use RefreshDatabase;

    private const EVENT_SLUG = 'afcon-2027-travel-experience';

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_public_pages_load(): void
    {
        foreach (['/', '/events', '/stays', '/transport', '/tours', '/packages', '/contact', '/group-request', '/login', '/register', '/trip'] as $path) {
            $this->get($path)->assertOk();
        }
    }

    public function test_every_event_card_links_to_its_own_event_page(): void
    {
        $response = $this->get('/events')->assertOk();

        foreach (Event::visible()->get() as $event) {
            $response->assertSee('/events/'.$event->slug, false);
        }
    }

    public function test_event_page_shows_the_event_and_its_linked_services(): void
    {
        $this->get('/events/'.self::EVENT_SLUG)
            ->assertOk()
            ->assertSee('AFCON 2027 Travel Experience')
            ->assertSee('Prestiva does not sell tickets')
            ->assertSee('Bahari Court Hotel');
    }

    public function test_unknown_or_unpublished_events_are_not_found(): void
    {
        $this->get('/events/does-not-exist')->assertNotFound();

        Event::where('slug', self::EVENT_SLUG)->update(['status' => 'draft']);
        $this->get('/events/'.self::EVENT_SLUG)->assertNotFound();
    }

    public function test_event_without_a_photo_shows_the_built_in_illustration(): void
    {
        $this->get('/events/'.self::EVENT_SLUG)->assertSee(Image::placeholder('stadium'), false);
    }

    public function test_image_source_link_is_used_when_it_is_set(): void
    {
        Event::where('slug', self::EVENT_SLUG)->update(['image_url' => 'https://images.example.com/afcon.jpg']);

        $this->get('/events/'.self::EVENT_SLUG)->assertSee('https://images.example.com/afcon.jpg', false);
        $this->get('/')->assertSee('https://images.example.com/afcon.jpg', false);
    }

    public function test_a_path_inside_public_is_turned_into_a_full_url(): void
    {
        $this->assertSame(asset('images/events/afcon.jpg'), Image::url('images/events/afcon.jpg'));
        $this->assertSame('https://x.test/a.jpg', Image::url('https://x.test/a.jpg'));
        $this->assertSame(Image::placeholder('hero'), Image::url(''));
    }

    public function test_sitemap_and_robots_are_generated(): void
    {
        $this->get('/sitemap.xml')->assertOk()->assertSee('/events/'.self::EVENT_SLUG, false);
        $this->get('/robots.txt')->assertOk()->assertSee('Sitemap:', false);
    }

    public function test_a_guest_can_collect_a_trip_and_it_survives_signing_in(): void
    {
        $stay = \App\Models\Property::where('slug', 'bahari-court-hotel')->firstOrFail();

        $this->post('/trip/add', ['kind' => 'property', 'id' => $stay->id])->assertRedirect();
        $this->get('/trip')->assertOk()->assertSee('Bahari Court Hotel');

        $this->post('/login', ['email' => 'customer@prestiva.test', 'password' => 'password'])->assertRedirect();
        $this->get('/trip')->assertOk()->assertSee('Bahari Court Hotel');
    }

    public function test_investor_enquiry_is_saved(): void
    {
        $this->post('/contact', [
            'type' => 'investor', 'name' => 'Asha', 'email' => 'asha@example.com', 'message' => 'Please send the pack.',
        ])->assertRedirect();

        $this->assertDatabaseHas('inquiries', ['type' => 'investor', 'email' => 'asha@example.com']);
    }

    public function test_admin_area_is_for_admins_only(): void
    {
        $this->get('/admin')->assertRedirect('/login');

        $this->actingAs(User::where('email', 'customer@prestiva.test')->firstOrFail())->get('/admin')->assertForbidden();
        $this->actingAs(User::where('email', 'admin@prestiva.test')->firstOrFail())->get('/admin')->assertOk();
    }

    public function test_admin_can_set_an_image_source_on_an_event(): void
    {
        $admin = User::where('email', 'admin@prestiva.test')->firstOrFail();
        $event = Event::where('slug', self::EVENT_SLUG)->firstOrFail();

        $this->actingAs($admin)->put("/admin/events/{$event->id}", [
            'name' => $event->name,
            'status' => 'published',
            'verification_status' => 'unverified',
            'image_url' => 'https://images.example.com/new.jpg',
            'image_alt' => 'Fans at the stadium',
            'highlights' => "One\nTwo",
            'gallery' => "https://images.example.com/g1.jpg\nhttps://images.example.com/g2.jpg",
        ])->assertRedirect();

        $event->refresh();
        $this->assertSame('https://images.example.com/new.jpg', $event->image_url);
        $this->assertSame(['One', 'Two'], $event->highlights);
        $this->assertCount(2, $event->gallery);
    }
}
