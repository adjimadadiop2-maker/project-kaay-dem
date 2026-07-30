<?php

namespace App\Policies;

use App\Models\Reservation;
use App\Models\User;

class ReservationPolicy
{
    /** Un passager approuvé (tout utilisateur actif) peut réserver un trajet */
    public function create(User $user): bool
    {
        return $user->is_active;
    }

    /** Seul le conducteur du trajet accepte/refuse la réservation */
    public function respond(User $user, Reservation $reservation): bool
    {
        return $user->id === $reservation->trip->driver_id;
    }

    /** Le passager (avant confirmation) ou le conducteur peut annuler */
    public function cancel(User $user, Reservation $reservation): bool
    {
        return $user->id === $reservation->passenger_id
            || $user->id === $reservation->trip->driver_id;
    }

    public function view(User $user, Reservation $reservation): bool
    {
        return $user->id === $reservation->passenger_id
            || $user->id === $reservation->trip->driver_id
            || $user->is_admin;
    }
}
