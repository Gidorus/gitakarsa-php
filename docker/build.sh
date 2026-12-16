#!/bin/sh
set -eu

composer install --optimize-autoloader --no-interaction
cp -n .env.example .env
php artisan key:generate
php artisan package:discover --ansi
npm ci
npm run build
rm -rf node_modules
php artisan storage:link --force
chmod -R 775 storage bootstrap/cache

exec /app/docker/entrypoint.sh
