<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\SiteController;
use Illuminate\Support\Facades\Route;

Route::get('/', [SiteController::class, 'home'])->name('home');
Route::get('/tentang', [SiteController::class, 'about'])->name('about');
Route::get('/layanan', [SiteController::class, 'services'])->name('services.index');
Route::get('/layanan/{slug}', [SiteController::class, 'service'])->name('services.show');
Route::get('/portfolio', [SiteController::class, 'portfolio'])->name('portfolio');
Route::get('/kontak', [SiteController::class, 'contact'])->name('contact');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::post('dashboard/services', [DashboardController::class, 'storeService'])->name('dashboard.services.store');
    Route::put('dashboard/services/{service}', [DashboardController::class, 'updateService'])->name('dashboard.services.update');
    Route::delete('dashboard/services/{service}', [DashboardController::class, 'destroyService'])->name('dashboard.services.destroy');
});

require __DIR__.'/settings.php';
