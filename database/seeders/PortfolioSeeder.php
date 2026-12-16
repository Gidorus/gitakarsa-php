<?php

namespace Database\Seeders;

use App\Models\Portfolio;
use Illuminate\Database\Seeder;

class PortfolioSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $curated = [
            [
                'slug' => 'wedding-ballroom-pontianak',
                'title' => 'Grand Wedding Ballroom',
                'category' => 'wedding',
                'category_label' => 'Wedding Event',
                'image' => '/images/hero/stage-2.jpg',
                'description' => 'Ilustrasi konsep tata suara elegan untuk resepsi ballroom dengan cakupan akustik merata.',
                'location' => null,
                'is_placeholder' => true,
                'sort_order' => 1,
            ],
            [
                'slug' => 'live-concert-foh-stage',
                'title' => 'Live Concert & FOH Mixing',
                'category' => 'entertainment',
                'category_label' => 'Entertainment',
                'image' => '/images/hero/stage-1.jpg',
                'description' => 'Ilustrasi konsep sistem line array dan kontrol FOH digital untuk pertunjukan musik live.',
                'location' => null,
                'is_placeholder' => true,
                'sort_order' => 2,
            ],
            [
                'slug' => 'corporate-gala-gathering',
                'title' => 'Corporate Gala & Gathering',
                'category' => 'gathering',
                'category_label' => 'Gathering',
                'image' => '/images/portfolio/gathering-live.jpg',
                'description' => 'Ilustrasi konsep dukungan audio untuk sambutan, awarding night, dan hiburan acara perusahaan.',
                'location' => null,
                'is_placeholder' => true,
                'sort_order' => 3,
            ],
            [
                'slug' => 'outdoor-music-festival',
                'title' => 'Outdoor Music Showcase',
                'category' => 'entertainment',
                'category_label' => 'Entertainment',
                'image' => '/images/portfolio/entertainment-live.jpg',
                'description' => 'Ilustrasi konsep panggung outdoor dengan proyeksi suara untuk festival dan acara komunitas.',
                'location' => null,
                'is_placeholder' => true,
                'sort_order' => 4,
            ],
            [
                'slug' => 'custom-hall-installation',
                'title' => 'Custom Audio Installation',
                'category' => 'installation',
                'category_label' => 'Installation Project',
                'image' => '/images/hero/stage-3.jpg',
                'description' => 'Ilustrasi konsep instalasi audio permanen untuk aula, ballroom, dan ruang pertemuan.',
                'location' => null,
                'is_placeholder' => true,
                'sort_order' => 5,
            ],
        ];

        foreach ($curated as $item) {
            Portfolio::query()->updateOrCreate(
                ['slug' => $item['slug']],
                $item,
            );
        }

        // Seed additional random portfolio items into the database up to 12 total
        $currentCount = Portfolio::query()->count();
        if ($currentCount < 12) {
            Portfolio::factory()
                ->count(12 - $currentCount)
                ->create();
        }
    }
}
