<?php

namespace App\Services;

use App\Enums\TripStatus;
use App\Exceptions\TripNonModifiableException;
use App\Models\Trip;
use App\Models\User;

class TripService
{
    public function create(User $driver, array $data): Trip
    {
        return Trip::create([
            'driver_id' => $driver->id,
            'departure_city' => $data['departure_city'],
            'arrival_city' => $data['arrival_city'],
            'stops' => $data['stops'] ?? [],
            'departure_datetime' => $data['departure_datetime'],
            'total_seats' => $data['total_seats'],
            'available_seats' => $data['total_seats'],
            'price_per_seat' => $data['price_per_seat'],
            'status' => TripStatus::SCHEDULED,
        ]);
    }

    public function update(Trip $trip, array $data): Trip
    {
        if ($trip->activeReservations()->where('status', 'confirmed')->exists()) {
            throw new TripNonModifiableException();
        }

        $trip->update($data);

        return $trip->fresh();
    }

    public function cancel(Trip $trip): Trip
    {
        if ($trip->activeReservations()->where('status', 'confirmed')->exists()) {
            throw new TripNonModifiableException();
        }

        $trip->update(['status' => TripStatus::CANCELLED]);

        return $trip;
    }
}
