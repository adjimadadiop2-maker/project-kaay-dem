<?php

namespace App\Models;

use App\Enums\TripStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Trip extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'driver_id', 'departure_city', 'arrival_city', 'stops',
        'departure_datetime', 'total_seats', 'available_seats',
        'price_per_seat', 'status',
    ];

    protected function casts(): array
    {
        return [
            'stops' => 'array',
            'departure_datetime' => 'datetime',
            'status' => TripStatus::class,
            'price_per_seat' => 'decimal:2',
        ];
    }

    public function driver()
    {
        return $this->belongsTo(User::class, 'driver_id');
    }

    public function reservations()
    {
        return $this->hasMany(Reservation::class);
    }

    /** Réservations qui "consomment" réellement des places (non refusées/annulées) */
    public function activeReservations()
    {
        return $this->reservations()->whereIn('status', ['pending', 'confirmed', 'completed']);
    }

    public function scopeSearch($query, array $filters)
    {
        return $query
            ->when($filters['departure_city'] ?? null, fn ($q, $v) => $q->where('departure_city', 'like', "%{$v}%"))
            ->when($filters['arrival_city'] ?? null, fn ($q, $v) => $q->where('arrival_city', 'like', "%{$v}%"))
            ->when($filters['date'] ?? null, fn ($q, $v) => $q->whereDate('departure_datetime', $v))
            ->when($filters['max_price'] ?? null, fn ($q, $v) => $q->where('price_per_seat', '<=', $v))
            ->when($filters['min_seats'] ?? null, fn ($q, $v) => $q->where('available_seats', '>=', $v));
    }
}
