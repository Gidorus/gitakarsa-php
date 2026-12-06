<?php

use App\Http\Controllers\SiteController;
use Illuminate\Support\Facades\Route;

Route::get('/', [SiteController::class, 'home'])->name('home');
Route::get('/tentang', [SiteController::class, 'about'])->name('about');
Route::get('/layanan', [SiteController::class, 'services'])->name('services.index');
Route::get('/layanan/{slug}', [SiteController::class, 'service'])->name('services.show');
Route::get('/portfolio', [SiteController::class, 'portfolio'])->name('portfolio');
Route::get('/kontak', [SiteController::class, 'contact'])->name('contact');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
