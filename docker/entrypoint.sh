#!/bin/sh
set -e

php artisan migrate --seed --force
php artisan optimize

exec php artisan serve --host=0.0.0.0 --port=8000
