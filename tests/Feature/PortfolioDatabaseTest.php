<?php

namespace Tests\Feature;

use App\Models\Portfolio;
use Database\Seeders\PortfolioSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PortfolioDatabaseTest extends TestCase
{
    use RefreshDatabase;

    public function test_portfolio_seeder_inserts_curated_and_random_portfolio_images(): void
    {
        $this->seed(PortfolioSeeder::class);

        $this->assertDatabaseCount('portfolios', 12);
        $this->assertDatabaseHas('portfolios', [
            'slug' => 'wedding-ballroom-pontianak',
            'image' => '/images/hero/stage-2.jpg',
        ]);

        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('welcome')
                ->has('portfolio', 12)
            );
    }

    public function test_portfolio_factory_generates_random_items(): void
    {
        $items = Portfolio::factory()->count(4)->create();

        $this->assertCount(4, $items);
        foreach ($items as $item) {
            $this->assertNotEmpty($item->image);
            $this->assertNotEmpty($item->title);
            $this->assertContains($item->category, [
                'wedding',
                'gathering',
                'entertainment',
                'installation',
                'other',
            ]);
        }
    }
}
