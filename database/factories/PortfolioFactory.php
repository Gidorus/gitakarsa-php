<?php

namespace Database\Factories;

use App\Models\Portfolio;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Portfolio>
 */
class PortfolioFactory extends Factory
{
    /**
     * @var array<string, string>
     */
    private const CATEGORIES = [
        'wedding' => 'Wedding Event',
        'gathering' => 'Gathering',
        'entertainment' => 'Entertainment',
        'installation' => 'Installation Project',
        'other' => 'Other Events',
    ];

    /**
     * @var array<string, list<string>>
     */
    private const IMAGE_POOL = [
        'wedding' => [
            '/images/hero/stage-2.jpg',
            '/images/portfolio/wedding-1.svg',
            '/images/portfolio/wedding-2.svg',
        ],
        'gathering' => [
            '/images/portfolio/gathering-live.jpg',
            '/images/portfolio/gathering-1.svg',
            '/images/portfolio/gathering-2.svg',
        ],
        'entertainment' => [
            '/images/portfolio/entertainment-live.jpg',
            '/images/hero/stage-1.jpg',
            '/images/portfolio/entertainment-1.svg',
            '/images/portfolio/entertainment-2.svg',
        ],
        'installation' => [
            '/images/hero/stage-3.jpg',
            '/images/portfolio/installation-1.svg',
        ],
        'other' => [
            '/images/hero/stage-1.jpg',
            '/images/portfolio/other-1.svg',
        ],
    ];

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $category = fake()->randomElement(array_keys(self::CATEGORIES));
        $categoryLabel = self::CATEGORIES[$category];
        $image = fake()->randomElement(self::IMAGE_POOL[$category]);
        $title = match ($category) {
            'wedding' => fake()->randomElement([
                'Resepsi Ballroom Pontianak',
                'Intimate Garden Wedding Audio',
                'Grand Wedding Acoustic Setup',
            ]),
            'gathering' => fake()->randomElement([
                'Corporate Gala Dinner',
                'Annual Company Gathering',
                'Executive Townhall & Awarding',
            ]),
            'entertainment' => fake()->randomElement([
                'Live Music & Festival Stage',
                'Acoustic Night Showcase',
                'Konser Malam Apresiasi',
            ]),
            'installation' => fake()->randomElement([
                'Instalasi Audio Ballroom & Hall',
                'Sistem Suara Kafe & Lounge',
                'Ruang Rapat & Auditorium Setup',
            ]),
            default => fake()->randomElement([
                'Komunitas & Pameran Kreatif',
                'Opening Ceremony & Launching',
                'Festival Budaya Pontianak',
            ]),
        };

        return [
            'slug' => Str::slug($title).'-'.fake()->unique()->numberBetween(100, 9999),
            'title' => $title,
            'category' => $category,
            'category_label' => $categoryLabel,
            'image' => $image,
            'description' => 'Ilustrasi konsep tata suara untuk '.$categoryLabel.'.',
            'location' => null,
            'is_placeholder' => true,
            'sort_order' => fake()->numberBetween(10, 100),
        ];
    }
}
