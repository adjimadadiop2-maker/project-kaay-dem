<?php

namespace App\Policies;

use App\Models\Reservation;
use App\Models\User;

class ReviewPolicy
{
    /** Seul le passager d'une réservation Terminée peut noter, une seule fois */
    public function create(User $user, Reservation $reservation): bool
    {
        return $user->id === $reservation->passenger_id
            && $reservation->status->value === 'completed'
            && ! $reservation->review()->exists();
    }
}
