<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        if (! User::query()->where('email', 'admin@gitakarsa.com')->exists()) {
            User::factory()->create([
                'name' => 'Gita Karsa',
                'email' => 'admin@gitakarsa.com',
                'password' => Hash::make('admin123'),
            ]);
        }

        if (User::query()->count() < 6) {
            User::factory()
                ->count(6 - User::query()->count())
                ->create();
        }

        $this->call([
            ServiceSeeder::class,
            PortfolioSeeder::class,
        ]);
    }
}
