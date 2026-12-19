<?php

namespace Tests\Feature;

use Illuminate\Contracts\Http\Kernel;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use Tests\TestCase;

class SeoTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
        config(['app.url' => 'https://www.keynisgroup.ci']);
    }

    public function test_each_page_serves_its_own_title_description_and_canonical_in_the_raw_html(): void
    {
        $this->get('/trading')
            ->assertOk()
            ->assertSee('<title inertia>Trading &amp; Négoce - Keynis Trading &amp; Logistics Group</title>', false)
            ->assertSee('<link rel="canonical" href="https://www.keynisgroup.ci/trading" inertia>', false)
            ->assertSee('<meta name="robots" content="index, follow" inertia>', false)
            ->assertSee('name="description" content="Keynis identifie et mobilise', false);

        $this->get('/contact')
            ->assertSee('<title inertia>Contact - Keynis Trading &amp; Logistics Group</title>', false);
    }

    public function test_the_canonical_drops_filters_and_tracking_but_keeps_pagination(): void
    {
        $this->get('/produits?search=riz&utm_source=x')
            ->assertSee('<link rel="canonical" href="https://www.keynisgroup.ci/produits" inertia>', false);

        $this->get('/produits?page=2&category=btp')
            ->assertSee('<link rel="canonical" href="https://www.keynisgroup.ci/produits?page=2" inertia>', false);
    }

    public function test_the_homepage_canonical_has_a_trailing_slash(): void
    {
        $this->get('/')
            ->assertSee('<link rel="canonical" href="https://www.keynisgroup.ci/" inertia>', false);
    }

    public function test_a_trailing_slash_is_permanently_redirected(): void
    {
        // $this->get() trims trailing slashes: send the raw request instead.
        $response = $this->app->make(Kernel::class)
            ->handle(Request::create('https://www.keynisgroup.ci/trading/?a=1'));

        $this->assertSame(301, $response->getStatusCode());
        $this->assertSame('https://www.keynisgroup.ci/trading?a=1', $response->headers->get('Location'));
    }

    public function test_the_render_origin_is_redirected_to_the_public_domain(): void
    {
        $this->get('https://keynis-group-xu0n.onrender.com/logistics')
            ->assertStatus(301)
            ->assertRedirect('https://www.keynisgroup.ci/logistics');
    }

    public function test_the_health_check_is_not_redirected_on_the_render_origin(): void
    {
        $this->get('https://keynis-group-xu0n.onrender.com/up')->assertOk();
    }

    public function test_transactional_and_account_pages_are_noindex(): void
    {
        $this->get('/login')
            ->assertHeader('X-Robots-Tag', 'noindex, nofollow');

        $this->get('/trading')
            ->assertHeaderMissing('X-Robots-Tag');
    }

    public function test_the_sitemap_lists_static_pages_on_the_public_domain(): void
    {
        $this->get('/sitemap.xml')
            ->assertOk()
            ->assertHeader('Content-Type', 'application/xml; charset=utf-8')
            ->assertSee('<loc>https://www.keynisgroup.ci/</loc>', false)
            ->assertSee('<loc>https://www.keynisgroup.ci/trading</loc>', false)
            ->assertSee('<loc>https://www.keynisgroup.ci/recrutement</loc>', false);
    }
}
