#!/bin/sh
set -e

cd /app

# Jalankan migrasi saja saat start (hapus --seed agar data tidak duplikat tiap restart)
php artisan migrate --force

# Jalankan Laravel server jika belum aktif
if ! ps aux | grep -v grep | grep -q "artisan serve"; then
    nohup php artisan serve --host=0.0.0.0 --port=8000 >/tmp/artisan-serve.log 2>&1 &
fi

# Jalankan Vite dev server jika belum aktif
if ! ps aux | grep -v grep | grep -q "vite"; then
    nohup npm run dev -- --host 0.0.0.0 --port=5173 >/tmp/vite-dev.log 2>&1 &
fi
