# Image dasar untuk pengembangan lokal, termasuk PHP, Composer, dan Node.js.
FROM php:8.5-cli-alpine AS dev

# Pasang alat sistem dan ekstensi PHP yang dibutuhkan Laravel serta PostgreSQL.
RUN apk add --no-cache \
    bash \
    git \
    nodejs \
    npm \
    postgresql-dev \
    libzip-dev \
    zip \
    unzip \
    icu-dev \
    oniguruma-dev \
    && docker-php-ext-install pdo pdo_pgsql zip intl mbstring

# Gunakan Composer dari image resminya agar tidak perlu memasangnya melalui APK.
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Direktori kerja aplikasi di dalam container.
WORKDIR /app

# Port server Laravel yang digunakan di lingkungan pengembangan.
EXPOSE 8000

# Turunan image dev untuk menyiapkan dependensi dan aset aplikasi produksi.
FROM dev AS prod

# Pasang dependensi PHP terlebih dahulu agar layer ini dapat digunakan ulang.
COPY composer.json composer.lock ./
RUN composer install --no-scripts --no-autoloader --no-interaction

# Pasang dependensi frontend sesuai lockfile.
COPY package.json package-lock.json ./
RUN npm ci

# Salin kode aplikasi setelah dependensi agar perubahan kode tidak membatalkan
# cache layer instalasi di atas.
COPY . .

# Siapkan autoloader, Laravel, aset frontend, tautan storage, dan izin runtime.
# Perintah default menjalankan build.sh untuk menyiapkan aplikasi saat container dimulai.
RUN composer dump-autoload --optimize --no-interaction \
    && php artisan package:discover --ansi \
    && cp -n .env.example .env \
    && php artisan key:generate \
    && npm run build \
    && rm -rf node_modules \
    && php artisan storage:link --force \
    && chmod -R 775 storage bootstrap/cache \
    && chmod +x /app/docker/build.sh /app/docker/entrypoint.sh

CMD ["/app/docker/build.sh"]
