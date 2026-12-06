# Gitakarsa — Sound System & Entertainment Pontianak

Aplikasi web resmi **Gitakarsa**, penyedia layanan _sound system_, _entertainment_, instalasi audio, dan perawatan perangkat untuk berbagai acara di Pontianak dan Kalimantan Barat.

## Tech Stack

- **Backend:** PHP (`^8.3`, Docker `php:8.5-cli-alpine`), Laravel `^13.17`, Inertia.js Laravel `^3.0`, Laravel Fortify `^1.37.2`, Laravel Wayfinder `^0.1.14`
- **Frontend:** React `^19.2.0`, TypeScript `^5.7.2`, `@inertiajs/react` `^3.0.0`, Tailwind CSS `^4.0.0`, Lucide React, Vite (`vite-plus`)
- **Tipografi:** `Plus Jakarta Sans` (display) & `Instrument Sans` (body) melalui Bunny Fonts
- **Database:** PostgreSQL 17 (`postgres:17-alpine` di Docker) atau SQLite (default lokal `.env.example`)

---

## Rute Utama

| Rute              | Nama             | Deskripsi                                                                                                                                 |
| ----------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `/`               | `home`           | Halaman utama (Hero Stage Luxury, About, Perbandingan Layanan Tabel/Kartu, Galeri Portfolio + Lightbox, Keunggulan, CTA, Kontak WhatsApp) |
| `/tentang`        | `about`          | Halaman profil dan pendekatan kerja Gitakarsa                                                                                             |
| `/layanan`        | `services.index` | Katalog lengkap layanan Gitakarsa                                                                                                         |
| `/layanan/{slug}` | `services.show`  | Halaman detail untuk masing-masing layanan                                                                                                |
| `/portfolio`      | `portfolio`      | Galeri dokumentasi acara dengan filter kategori & lightbox                                                                                |
| `/kontak`         | `contact`        | Halaman kontak dan formulir konsultasi WhatsApp                                                                                           |
| `/dashboard`      | `dashboard`      | Area terautentikasi (auth, verifikasi email, 2FA & passkey via Fortify)                                                                   |

---

## Menjalankan dengan Docker Compose (Port 8000)

Konfigurasi container tersedia di `Dockerfile` dan `compose.yaml`.

```bash
docker compose up -d --build
```

Setelah container berjalan:

- **Aplikasi Web:** http://localhost:8000
- **PostgreSQL:** `127.0.0.1:5432` (Database: `gitakarsa`, User: `postgres`, Password: `rahasiaGita`)

Saat container `gitakarsa-laravel` menyala, perintah berikut dijalankan otomatis:

```sh
php artisan migrate --seed --force && php artisan optimize && php artisan serve --host=0.0.0.0 --port=8000
```

---

## Menjalankan Secara Lokal (Tanpa Docker)

1. Jalankan setup awal:

    ```bash
    composer run setup
    ```

    _(Menginstal dependensi PHP & Node, membuat `.env` dari `.env.example`, menghasilkan `APP_KEY`, menjalankan migrasi SQLite, dan mem-build aset Vite.)_

2. Jalankan server pengembangan:
    ```bash
    composer run dev
    ```
    Atau jalankan terpisah di port `8000`:
    ```bash
    php artisan serve --port=8000
    npm run dev
    ```

---

## Konfigurasi Kontak & Media Sosial (`.env`)

Tambahkan variabel berikut di `.env` (atau environment Docker) untuk mengaktifkan tombol WhatsApp dan tautan sosial media secara dinamis:

```env
APP_URL=http://localhost:8000

GITAKARSA_WHATSAPP=62812xxxxxxxx
GITAKARSA_EMAIL=hello@gitakarsa.id
GITAKARSA_INSTAGRAM=https://instagram.com/gitakarsa
GITAKARSA_FACEBOOK=
GITAKARSA_TIKTOK=
GITAKARSA_YOUTUBE=
```

---

## Database & Seeder

- **Model & Migrasi:**
    - `App\Models\User` (`database/migrations/0001_01_01_000000_create_users_table.php`, `2024_01_01_000000_create_passkeys_table.php`, `2025_08_14_170933_add_two_factor_columns_to_users_table.php`)
    - `App\Models\Service` (`database/migrations/2026_12_05_165611_create_services_table.php`)
- **Seeder Idempoten:**
    - `DatabaseSeeder` membuat akun `admin@gitakarsa.com` (jika belum ada), menambahkan user acak hingga total 6 user, dan memanggil `ServiceSeeder`.
    - `ServiceSeeder` menyinkronkan 5 layanan utama dari `App\Support\GitakarsaCatalog::services()` dan melengkapi sampel layanan acak melalui `ServiceFactory`.

Perintah database di dalam container:

```bash
# Menjalankan migrasi & seeder
docker exec -it gitakarsa-laravel php artisan migrate --seed

# Masuk ke PostgreSQL CLI (psql)
docker exec -it gitakarsa-postgres psql -U postgres -d gitakarsa

# Masuk ke Laravel Tinker
docker exec -it gitakarsa-laravel php artisan tinker
```

---

## Pemeriksaan Kode & Pengujian

```bash
# Backend: Pint, PHPStan, dan PHPUnit
composer run lint:check
./vendor/bin/phpstan analyse --memory-limit=512M
php artisan test

# Frontend: Format/Lint, TypeScript, dan Build Vite
npm run check
npm run types:check
npm run build
```
