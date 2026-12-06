<?php

namespace Tests\Feature;

use App\Models\Service;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_are_redirected_to_the_login_page(): void
    {
        $response = $this->get(route('dashboard'));
        $response->assertRedirect(route('login'));
    }

    public function test_authenticated_users_can_visit_the_dashboard_with_stats(): void
    {
        $user = User::factory()->create();
        Service::factory()->count(2)->create();

        $this->actingAs($user)
            ->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('dashboard')
                ->has('services', 2)
                ->has('portfolio', 8)
                ->where('stats.servicesCount', 2)
                ->where('stats.portfolioCount', 8)
                ->where('stats.usersCount', 1)
            );
    }

    public function test_authenticated_users_can_create_update_and_delete_services(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $this->post(route('dashboard.services.store'), [
            'name' => 'Stage Lighting Pro',
            'short' => 'Tata cahaya panggung profesional.',
            'description' => 'Pencahayaan acara indoor dan outdoor.',
            'tone' => 'gold',
            'points' => ['Moving head LED', 'Operator DMX'],
        ])->assertRedirect();

        $service = Service::query()->where('slug', 'stage-lighting-pro')->first();
        $this->assertNotNull($service);
        $this->assertSame(['Moving head LED', 'Operator DMX'], $service->points);

        $this->put(route('dashboard.services.update', $service), [
            'name' => 'Stage Lighting Deluxe',
            'slug' => 'stage-lighting-deluxe',
            'short' => 'Tata cahaya panggung skala besar.',
            'description' => 'Updated description.',
            'tone' => 'amber',
            'points' => ['Beam & Wash'],
        ])->assertRedirect();

        $service->refresh();
        $this->assertSame('Stage Lighting Deluxe', $service->name);
        $this->assertSame('stage-lighting-deluxe', $service->slug);

        $this->delete(route('dashboard.services.destroy', $service))
            ->assertRedirect();

        $this->assertDatabaseMissing('services', ['id' => $service->id]);
    }
}
