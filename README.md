# Gitakarsa — Sound System & Entertainment Pontianak

Aplikasi web resmi **Gitakarsa**, penyedia layanan *sound system*, *entertainment*, instalasi audio, dan perawatan perangkat untuk berbagai acara di Pontianak dan Kalimantan Barat.

- **Nama:** Gregorius
- **NIM:** 245314102

---

## Tech Stack

- **Backend:** PHP (`^8.3`, Docker `php:8.5-cli-alpine`), Laravel `^13.17`, Inertia.js Laravel `^3.0`, Laravel Fortify `^1.37.2`, Laravel Wayfinder `^0.1.14`
- **Frontend:** React `^19.2.0`, TypeScript `^5.7.2`, `@inertiajs/react` `^3.0.0`, Tailwind CSS `^4.0.0`, Lucide React, Vite (`vite-plus`)
- **Tipografi:** `Plus Jakarta Sans` (display) & `Instrument Sans` (body) melalui Bunny Fonts
- **Database:** PostgreSQL 17 (`postgres:17-alpine` di Docker) atau SQLite (default lokal `.env.example`)

---

## Rute Utama

| Rute | Nama | Deskripsi |
| --- | --- | --- |
| `/` | `home` | Halaman utama (Hero Stage Luxury, About, Perbandingan Layanan Tabel/Kartu, Galeri Portfolio + Lightbox, Keunggulan, CTA, Kontak WhatsApp) |
| `/tentang` | `about` | Halaman profil dan pendekatan kerja Gitakarsa |
| `/layanan` | `services.index` | Katalog lengkap layanan Gitakarsa |
| `/layanan/{slug}` | `services.show` | Halaman detail untuk masing-masing layanan |
| `/portfolio` | `portfolio` | Galeri dokumentasi acara dengan filter kategori & lightbox |
| `/kontak` | `contact` | Halaman kontak dan formulir konsultasi WhatsApp |
| `/dashboard` | `dashboard` | Dashboard admin (CRUD layanan, statistik, status saluran kontak) |

---

## Menjalankan dengan Docker Compose (Port 8000)

Service aplikasi (`app`) di `compose.yaml` **tidak menggunakan image jadi**, melainkan di-build langsung dari source code dan `Dockerfile` (`build: context: .`, `dockerfile: Dockerfile`).

### 1. Perintah Menjalankan & Build dari Source Code
```bash
./docker/compose-up.sh
```

Skrip menunggu proses build selesai, lalu menjalankan container di background dan mengembalikan terminal.

Setelah container berjalan:
- **Aplikasi Web:** http://localhost:8000
- **Login Admin Dashboard (`/login` -> `/dashboard`):**
  - **Email:** `gregorius245314102@gitakarsa.com`
  - **Password:** `gregorius245314102`
- **PostgreSQL (`127.0.0.1:5432`):**
  - **Database:** `gitakarsa`
  - **Username:** `gregorius_245314102`
  - **Password:** `gregorius245314102`

### 2. Perintah Selain `docker compose up` yang Perlu Dijalankan / Diketahui

- **Build ulang image saat pertama kali atau setelah mengubah kode/Dockerfile:**
  ```bash
  ./docker/compose-up.sh
  ```
- **Reset volume database jika mengubah kredensial `POSTGRES_USER` / `POSTGRES_PASSWORD` (atau jika volume lama masih tersimpan):**
  ```bash
  docker compose down -v
  ./docker/compose-up.sh
  ```
- **Memantau status & log startup container:**
  ```bash
  docker ps
  docker compose logs -f app
  ```
- **Menjalankan migrasi & seeder secara manual di dalam container** *(catatan: `Dockerfile` juga menjalankannya otomatis saat startup container)*:
  ```bash
  docker exec -it gitakarsa-laravel php artisan migrate --seed --force
  ```
- **Masuk ke PostgreSQL CLI (`psql`) untuk melihat/mengecek data di database:**
  ```bash
  docker exec -it gitakarsa-postgres psql -U gregorius_245314102 -d gitakarsa
  ```
  Di dalam `psql`:
  - `\dt` — melihat daftar tabel
  - `SELECT id, name, email FROM users;` — melihat data user
  - `SELECT id, slug, name FROM services;` — melihat data layanan
  - `\q` — keluar dari `psql`
- **Masuk ke Laravel Tinker atau menjalankan test suite:**
  ```bash
  docker exec -it gitakarsa-laravel php artisan tinker
  docker exec -it gitakarsa-laravel php artisan test
  ```

---

## Menjalankan Secara Lokal (Tanpa Docker)

1. Jalankan setup awal:
   ```bash
   composer run setup
   ```
2. Jalankan server pengembangan di port `8000`:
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
