# ==========================================
# STAGE 1: Base / Dev 
# ==========================================
FROM php:8.5-cli-alpine AS dev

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

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /app

EXPOSE 8000

# ==========================================
# STAGE 2: Production (Untuk Deploy / Server)
# ==========================================
FROM dev AS prod

COPY composer.json composer.lock ./
RUN composer install --no-scripts --no-autoloader --no-interaction

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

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
