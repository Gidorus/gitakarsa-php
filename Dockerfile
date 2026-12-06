FROM php:8.5-cli-alpine

# 1. Instal dependensi sistem, Node.js, npm, dan ekstensi PHP (PostgreSQL, zip, intl, mbstring)
RUN apk add --no-cache \
    nodejs \
    npm \
    postgresql-dev \
    libzip-dev \
    zip \
    unzip \
    icu-dev \
    oniguruma-dev \
    && docker-php-ext-install pdo pdo_pgsql zip intl mbstring

# 2. Ambil Composer dari image resmi
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /app

# 3. Salin seluruh kode proyek
COPY . .

# 4. Instal paket PHP terlebih dahulu (dibutuhkan oleh @laravel/vite-plugin-wayfinder saat build)
RUN composer install --optimize-autoloader --no-interaction \
    && cp -n .env.example .env \
    && php artisan key:generate

# 5. Instal paket Node, build aset React/Vite, lalu hapus node_modules agar image tetap ringan
RUN npm ci \
    && npm run build \
    && rm -rf node_modules

# 6. Buat storage link & atur hak akses folder runtime
RUN php artisan storage:link --force \
    && chmod -R 775 storage bootstrap/cache

EXPOSE 8000

# 7. Jalankan migrasi & seeder idempoten saat database siap, optimize config, lalu jalankan server port 8000
CMD ["sh", "-c", "php artisan migrate --seed --force && php artisan optimize && php artisan serve --host=0.0.0.0 --port=8000"]
