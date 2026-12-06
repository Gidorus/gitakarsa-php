<?php

namespace Database\Seeders;

use App\Models\Service;
use App\Support\GitakarsaCatalog;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        foreach (GitakarsaCatalog::services() as $service) {
            Service::query()->updateOrCreate(
                ['slug' => $service['slug']],
                [
                    'name' => $service['name'],
                    'short' => $service['short'],
                    'description' => $service['description'],
                    'points' => $service['points'],
                    'tone' => $service['tone'],
                ],
            );
        }

        if (Service::query()->count() < 8) {
            Service::factory()
                ->count(8 - Service::query()->count())
                ->create();
        }
    }
}
