<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BookingController extends Controller
{
    /**
     * Store a new booking
     */
    public function store(Request $request)
    {
        $this->authorize('create', Booking::class);

        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'number_of_participants' => 'required|integer|min:1',
            'booking_date' => 'required|date|after_or_equal:today',
            'notes' => 'nullable|string',
        ]);

        $product = Product::findOrFail($validated['product_id']);
        $validated['user_id'] = auth()->id();
        $validated['total_price'] = $product->price * $validated['number_of_participants'];
        $validated['status'] = 'pending';

        $booking = Booking::create($validated);

        return redirect()->back()->with('success', 'Réservation effectuée avec succès! En attente de confirmation.');
    }

    /**
     * Get user's bookings
     */
    public function userBookings()
    {
        $bookings = auth()->user()->bookings()->with('product')->latest()->get();

        return Inertia::render('MyBookings', [
            'bookings' => $bookings,
        ]);
    }

    /**
     * Admin: Get all bookings
     */
    public function allBookings()
    {
        $this->authorize('viewAny', Booking::class);

        $bookings = Booking::with(['user', 'product'])
            ->latest()
            ->paginate(15);

        return Inertia::render('Admin/Bookings', [
            'bookings' => $bookings,
        ]);
    }

    /**
     * Admin: Update booking status
     */
    public function updateStatus(Request $request, Booking $booking)
    {
        $this->authorize('update', $booking);

        $validated = $request->validate([
            'status' => 'required|in:pending,confirmed,cancelled',
        ]);

        $booking->update($validated);

        return redirect()->back()->with('success', 'Statut de réservation mis à jour.');
    }

    /**
     * Cancel a booking
     */
    public function cancel(Booking $booking)
    {
        $this->authorize('delete', $booking);

        $booking->update(['status' => 'cancelled']);

        return redirect()->back()->with('success', 'Réservation annulée.');
    }
}
