<?php

use App\Http\Controllers\ProductController;
use App\Http\Controllers\BookingController;
use App\Models\Booking;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('excursions', function () {
    return Inertia::render('excursions', [
        'products' => \App\Models\Product::all()
    ]);
})->name('excursions');

Route::get('contact', function () {
    return Inertia::render('Contact');
})->name('contact');

Route::post('contact', function (\Illuminate\Http\Request $request) {
    $validated = $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|max:255',
        'subject' => 'required|string|max:255',
        'message' => 'required|string|max:5000',
    ]);

    return response()->json(['success' => true]);
})->name('contact.store');

Route::get('dashboard', function () {
    $bookings = \App\Models\Booking::with(['user', 'product'])
        ->latest()
        ->paginate(15);

    return Inertia::render('dashboard', [
        'bookings' => $bookings,
    ]);
})->middleware(['auth', 'verified', 'admin'])->name('dashboard');

Route::resource('products', ProductController::class)->middleware(['auth', 'verified']);

// Booking routes
Route::middleware(['auth', 'verified'])->group(function () {
    Route::post('bookings', [BookingController::class, 'store'])->name('bookings.store');
    Route::get('my-bookings', [BookingController::class, 'userBookings'])->name('bookings.user');
    Route::delete('bookings/{booking}', [BookingController::class, 'cancel'])->name('bookings.cancel');
});

// Admin routes
Route::middleware(['auth', 'verified', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('bookings', [BookingController::class, 'allBookings'])->name('bookings');
    Route::patch('bookings/{booking}/status', [BookingController::class, 'updateStatus'])->name('bookings.status');
    Route::delete('bookings/{booking}', [BookingController::class, 'cancel'])->name('bookings.cancel');
});

require __DIR__.'/settings.php';
