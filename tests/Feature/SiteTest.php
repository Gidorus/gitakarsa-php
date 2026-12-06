<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SiteTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_page_renders_gitakarsa_portfolio(): void
    {
        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('welcome')
                ->where('contact.name', 'Gitakarsa')
                ->has('services', 5)
                ->has('portfolio', 8)
            );
    }

    public function test_about_services_portfolio_and_contact_pages_render(): void
    {
        $this->get(route('about'))->assertOk();
        $this->get(route('services.index'))->assertOk();
        $this->get(route('portfolio'))->assertOk();
        $this->get(route('contact'))->assertOk();
    }

    public function test_service_detail_page_renders(): void
    {
        $this->get(route('services.show', 'sound-system-rental'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('services/show')
                ->where('service.slug', 'sound-system-rental')
            );
    }

    public function test_unknown_service_returns_not_found(): void
    {
        $this->get('/layanan/tidak-ada')->assertNotFound();
    }
}
