<?php

namespace App\Support;

use App\Models\Portfolio;
use Illuminate\Support\Facades\Schema;
use Throwable;

final class GitakarsaCatalog
{
    /**
     * @return array<string, mixed>
     */
    public static function contact(): array
    {
        $socials = array_filter([
            'instagram' => self::optionalString(config('gitakarsa.instagram')),
            'facebook' => self::optionalString(config('gitakarsa.facebook')),
            'tiktok' => self::optionalString(config('gitakarsa.tiktok')),
            'youtube' => self::optionalString(config('gitakarsa.youtube')),
        ]);

        return [
            'name' => 'Gitakarsa',
            'tagline' => 'Sound System & Entertainment Pontianak',
            'location' => 'Pontianak, Kalimantan Barat, Indonesia',
            'whatsapp' => self::optionalString(config('gitakarsa.whatsapp')),
            'email' => self::optionalString(config('gitakarsa.email')),
            'socials' => $socials,
        ];
    }

    /**
     * @return list<array<string, mixed>>
     */
    public static function services(): array
    {
        return [
            [
                'slug' => 'sound-system-rental',
                'name' => 'Sound System Rental',
                'short' => 'Penyewaan perangkat sound system untuk berbagai kebutuhan acara.',
                'description' => 'Gitakarsa menyediakan layanan penyewaan perangkat sound system untuk acara dengan skala dan karakter yang berbeda. Kami membantu menyesuaikan perangkat dengan kebutuhan ruang, jenis hiburan, dan alur acara.',
                'points' => [
                    'Paket perangkat yang disesuaikan dengan jenis acara',
                    'Dukungan teknis selama persiapan dan pelaksanaan',
                    'Fokus pada kejelasan suara dan pengalaman tamu',
                ],
                'tone' => 'amber',
            ],
            [
                'slug' => 'event-project',
                'name' => 'Event Project',
                'short' => 'Dukungan sound system untuk acara pernikahan, gathering, dan berbagai jenis event.',
                'description' => 'Setiap acara memiliki ritme sendiri. Gitakarsa mendampingi kebutuhan audio untuk pernikahan, gathering, dan event lainnya agar momen penting terdengar jelas dan terasa lebih hidup.',
                'points' => [
                    'Pendampingan kebutuhan audio pernikahan dan gathering',
                    'Penyesuaian tata suara dengan konsep acara',
                    'Koordinasi yang ringkas dari persiapan hingga acara berlangsung',
                ],
                'tone' => 'gold',
            ],
            [
                'slug' => 'entertainment',
                'name' => 'Entertainment',
                'short' => 'Layanan hiburan dan kebutuhan pendukung acara.',
                'description' => 'Selain sound system, Gitakarsa mendukung kebutuhan hiburan acara agar suasana tetap terarah, energik, dan nyaman bagi penyelenggara maupun tamu.',
                'points' => [
                    'Dukungan hiburan yang selaras dengan karakter acara',
                    'Koordinasi kebutuhan pendukung audio dan panggung',
                    'Pendekatan yang menempatkan pengalaman tamu sebagai prioritas',
                ],
                'tone' => 'copper',
            ],
            [
                'slug' => 'installation-project',
                'name' => 'Installation Project',
                'short' => 'Pemasangan dan instalasi perangkat audio sesuai kebutuhan.',
                'description' => 'Gitakarsa membantu pemasangan perangkat audio sesuai kebutuhan ruang dan fungsi. Instalasi disusun agar perangkat bekerja dengan rapi, aman, dan mudah digunakan setelah terpasang.',
                'points' => [
                    'Instalasi sesuai kebutuhan ruang dan fungsi audio',
                    'Penempatan perangkat yang mempertimbangkan kualitas suara',
                    'Hasil kerja yang rapi dan siap digunakan',
                ],
                'tone' => 'stage',
            ],
            [
                'slug' => 'maintenance-service',
                'name' => 'Maintenance & Service',
                'short' => 'Layanan perawatan dan perbaikan perangkat audio.',
                'description' => 'Perangkat audio yang terawat membantu acara berjalan lebih tenang. Gitakarsa menyediakan layanan perawatan dan perbaikan agar perangkat tetap dalam kondisi layak pakai.',
                'points' => [
                    'Perawatan perangkat audio secara berkala',
                    'Pemeriksaan dan perbaikan sesuai kondisi perangkat',
                    'Fokus pada kesiapan perangkat sebelum digunakan kembali',
                ],
                'tone' => 'graphite',
            ],
        ];
    }

    /**
     * @return list<array<string, mixed>>
     */
    public static function portfolio(): array
    {
        try {
            if (Schema::hasTable('portfolios')) {
                $items = Portfolio::query()
                    ->orderBy('sort_order')
                    ->orderBy('id')
                    ->get();

                if ($items->isNotEmpty()) {
                    return $items
                        ->map(fn (Portfolio $item): array => $item->toFrontendArray())
                        ->values()
                        ->all();
                }
            }
        } catch (Throwable) {
            // Fall back to static catalog when database is unavailable
        }

        return [
            [
                'id' => 'wedding-1',
                'title' => 'Wedding Event',
                'category' => 'wedding',
                'categoryLabel' => 'Wedding Event',
                'image' => '/images/hero/stage-2.jpg',
                'description' => 'Ilustrasi konsep tata suara elegan untuk resepsi ballroom.',
                'placeholder' => true,
            ],
            [
                'id' => 'wedding-2',
                'title' => 'Wedding Event',
                'category' => 'wedding',
                'categoryLabel' => 'Wedding Event',
                'image' => '/images/hero/stage-3.jpg',
                'description' => 'Ilustrasi konsep audio yang menyatu dengan suasana acara pernikahan.',
                'placeholder' => true,
            ],
            [
                'id' => 'gathering-1',
                'title' => 'Gathering',
                'category' => 'gathering',
                'categoryLabel' => 'Gathering',
                'image' => '/images/portfolio/gathering-live.jpg',
                'description' => 'Ilustrasi tata suara untuk sambutan, presentasi, dan hiburan acara perusahaan.',
                'placeholder' => true,
            ],
            [
                'id' => 'gathering-2',
                'title' => 'Gathering',
                'category' => 'gathering',
                'categoryLabel' => 'Gathering',
                'image' => '/images/hero/stage-3.jpg',
                'description' => 'Ilustrasi sistem audio untuk gala dinner dan pertemuan perusahaan.',
                'placeholder' => true,
            ],
            [
                'id' => 'entertainment-1',
                'title' => 'Entertainment',
                'category' => 'entertainment',
                'categoryLabel' => 'Entertainment',
                'image' => '/images/portfolio/entertainment-live.jpg',
                'description' => 'Ilustrasi panggung live music dengan dukungan tata suara dan pencahayaan.',
                'placeholder' => true,
            ],
            [
                'id' => 'entertainment-2',
                'title' => 'Entertainment',
                'category' => 'entertainment',
                'categoryLabel' => 'Entertainment',
                'image' => '/images/hero/stage-1.jpg',
                'description' => 'Ilustrasi sistem audio panggung untuk pertunjukan musik dan festival.',
                'placeholder' => true,
            ],
            [
                'id' => 'installation-1',
                'title' => 'Installation Project',
                'category' => 'installation',
                'categoryLabel' => 'Installation Project',
                'image' => '/images/hero/stage-3.jpg',
                'description' => 'Ilustrasi instalasi audio untuk ballroom, aula, dan ruang pertemuan.',
                'placeholder' => true,
            ],
            [
                'id' => 'other-1',
                'title' => 'Other Events',
                'category' => 'other',
                'categoryLabel' => 'Other Events',
                'image' => '/images/hero/stage-1.jpg',
                'description' => 'Ilustrasi kebutuhan audio untuk acara komunitas dan kegiatan khusus.',
                'placeholder' => true,
            ],
        ];
    }

    /**
     * @return array<string, mixed>|null
     */
    public static function service(string $slug): ?array
    {
        foreach (self::services() as $service) {
            if ($service['slug'] === $slug) {
                return $service;
            }
        }

        return null;
    }

    private static function optionalString(mixed $value): ?string
    {
        if (! is_string($value) || $value === '') {
            return null;
        }

        return $value;
    }
}
