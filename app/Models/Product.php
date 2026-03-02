<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'price',
        'description',
        'date',
        'nombre_de_participants',
        'langue',
        'image_path',
    ];

    /**
     * Get all bookings for this product
     */
    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }
}
