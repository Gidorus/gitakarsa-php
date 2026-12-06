# Gitakarsa — Sound System & Entertainment Pontianak

Aplikasi web resmi **Gitakarsa**, penyedia layanan *sound system*, *entertainment*, instalasi audio, dan perawatan perangkat untuk berbagai acara di Pontianak dan Kalimantan Barat.

## Tech Stack

- **Backend:** PHP (`^8.3`, Docker `php:8.5-cli-alpine`), Laravel `^13.17`, Inertia.js Laravel `^3.0`, Laravel Fortify `^1.37.2`, Laravel Wayfinder `^0.1.14`.
- **Frontend:** React `^19.2.0`, TypeScript `^5.7.2`, `@inertiajs/react` `^3.0.0`, Tailwind CSS `^4.0.0`, Lucide React, Vite (`vite-plus`).
- **Tipografi:** Plus Jakarta Sans (display) dan Instrument Sans (body) melalui Bunny Fonts.
- **Database:** PostgreSQL 17 (`postgres:17-alpine` di Docker) atau SQLite (default lokal `.env.example`).
- **Containerization:** Docker dan Docker Compose.
- **Database Management:** Adminer.

---

## Rute Utama

| Rute | Nama | Deskripsi |
|---|---|---|
| `/` | `home` | Halaman utama (Hero Stage Luxury, About, Perbandingan Layanan Tabel/Kartu, Galeri Portfolio + Lightbox, Keunggulan, CTA, Kontak WhatsApp) |
| `/tentang` | `about` | Halaman profil dan pendekatan kerja Gitakarsa |
| `/layanan` | `services.index` | Katalog lengkap layanan Gitakarsa |
| `/layanan/{slug}` | `services.show` | Halaman detail untuk masing-masing layanan |
| `/portfolio` | `portfolio` | Galeri dokumentasi acara dengan filter kategori dan lightbox |
| `/kontak` | `contact` | Halaman kontak dan formulir konsultasi WhatsApp |
| `/dashboard` | `dashboard` | Area terautentikasi (auth, verifikasi email, 2FA dan passkey via Fortify) |

---

## Menjalankan dengan Docker Compose

Proyek ini menggunakan Docker agar aplikasi dapat dijalankan tanpa perlu menginstal PHP, Composer, Node.js, npm, atau PostgreSQL secara manual di komputer host.

Persyaratan:
- Docker Desktop atau Docker Engine.
- Docker Compose.

### Menjalankan aplikasi

```bash
docker compose up -d --build
```

Setelah seluruh container berjalan, aplikasi dapat diakses melalui:

| Service | URL / Port | Keterangan |
|---|---|---|
| Laravel Application | http://localhost:8000 | Website Gitakarsa |
| Adminer | http://localhost:8081 | Database Management |
| PostgreSQL | `127.0.0.1:5432` | Database server |

### Mengakses Adminer

Buka http://localhost:8081 dan gunakan konfigurasi berikut:

| Field | Nilai |
|---|---|
| System | PostgreSQL |
| Server | `db` |
| Username | Sesuai `POSTGRES_USER` |
| Password | Sesuai `POSTGRES_PASSWORD` |
| Database | Sesuai `POSTGRES_DB` |

### Konfigurasi Database

Untuk koneksi Laravel dari dalam Docker, gunakan nama service database sebagai host.

Contoh konfigurasi:

```env
DB_CONNECTION=pgsql
DB_HOST=db
DB_PORT=5432
DB_DATABASE=gitakarsa
DB_USERNAME=postgres
DB_PASSWORD=your-local-password
```

Sesuaikan dengan konfigurasi environment Docker yang digunakan.

### Proses Startup

Saat container aplikasi Laravel dijalankan, proses startup menjalankan perintah berikut sesuai konfigurasi aplikasi:

```bash
php artisan migrate --seed --force \
    && php artisan optimize \
    && php artisan serve --host=0.0.0.0 --port=8000
```

### Perintah Docker yang Berguna

Melihat status container:

```bash
docker compose ps
```

Melihat log aplikasi:

```bash
docker compose logs -f app
```

Melihat log database:

```bash
docker compose logs -f db
```

Menghentikan aplikasi:

```bash
docker compose down
```

Menjalankan ulang aplikasi:

```bash
docker compose up -d
```

**Catatan:** Database menggunakan Docker Named Volume agar data tetap tersimpan ketika container dihentikan atau dibuat ulang. Hindari `docker compose down -v` karena dapat menghapus volume dan data database.

---

## Menjalankan Secara Lokal (Tanpa Docker)

Bagian ini bersifat opsional untuk pengembangan, bukan persyaratan demonstrasi aplikasi.

1. Jalankan setup awal:

   ```bash
   composer run setup
   ```

   Perintah ini menginstal dependensi PHP dan Node, membuat `.env` dari `.env.example`, menghasilkan `APP_KEY`, menjalankan migrasi SQLite, dan membangun aset Vite.

2. Jalankan development server:

   ```bash
   composer run dev
   ```

   Atau jalankan secara terpisah:

   ```bash
   php artisan serve --port=8000
   npm run dev
   ```

---

## Konfigurasi Kontak & Media Sosial

Tambahkan variabel berikut di `.env` atau environment Docker untuk mengaktifkan tombol WhatsApp dan tautan media sosial secara dinamis.

```env
APP_URL=http://localhost:8000

GITAKARSA_WHATSAPP=62812xxxxxxxx
GITAKARSA_EMAIL=hello@gitakarsa.id
GITAKARSA_INSTAGRAM=https://instagram.com/gitakarsa
GITAKARSA_FACEBOOK=
GITAKARSA_TIKTOK=
GITAKARSA_YOUTUBE=
```

Sesuaikan informasi kontak dengan data resmi Gitakarsa.

---

## Database & Seeder

### Model & Migrasi

- `App\Models\User`
  - `0001_01_01_000000_create_users_table.php`
  - `2024_01_01_000000_create_passkeys_table.php`
  - `2025_08_14_170933_add_two_factor_columns_to_users_table.php`
- `App\Models\Service`
  - `2026_12_05_165611_create_services_table.php`

### Seeder Idempoten

- `DatabaseSeeder`
  - Membuat akun `admin@gitakarsa.com` jika belum tersedia.
  - Menambahkan user acak hingga total 6 user.
  - Memanggil `ServiceSeeder`.
- `ServiceSeeder`
  - Menyinkronkan lima layanan utama dari `App\Support\GitakarsaCatalog::services()`.
  - Melengkapi sampel layanan acak melalui `ServiceFactory`.

### Perintah Database

Menjalankan migrasi dan seeder:

```bash
docker compose exec app php artisan migrate --seed
```

Memeriksa status migrasi:

```bash
docker compose exec app php artisan migrate:status
```

Masuk ke PostgreSQL CLI:

```bash
docker compose exec db sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

Masuk ke Laravel Tinker:

```bash
docker compose exec app php artisan tinker
```

---

## Pemeriksaan Kode & Pengujian

Perintah berikut digunakan untuk pengembangan dan pengujian ketika dependency tersedia.

### Backend

```bash
composer run lint:check
./vendor/bin/phpstan analyse --memory-limit=512M
php artisan test
```

### Frontend

```bash
npm run check
npm run types:check
npm run build
```

### Pengujian melalui Docker

Pastikan aplikasi dan database berjalan:

```bash
docker compose ps
```

Periksa status migrasi:

```bash
docker compose exec app php artisan migrate:status
```

Periksa log aplikasi:

```bash
docker compose logs --tail=100 app
```

---

## Keamanan

- Jangan menyimpan password database atau credential pribadi di repository publik.
- Gunakan environment variable untuk konfigurasi sensitif.
- Jangan mengaktifkan `APP_DEBUG=true` pada deployment publik.
- Jangan mengekspos port database ke jaringan publik tanpa kebutuhan.
- Gunakan password yang kuat untuk database dan akun administrator.