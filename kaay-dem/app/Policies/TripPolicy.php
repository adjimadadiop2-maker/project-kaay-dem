<?php

namespace App\Policies;

use App\Models\Trip;
use App\Models\User;

class TripPolicy
{
    /** Tout le monde (même visiteur) peut consulter les trajets publics */
    public function viewAny(?User $user): bool
    {
        return true;
    }

    public function view(?User $user, Trip $trip): bool
    {
        return true;
    }

    /** Seul un conducteur validé peut publier un trajet */
    public function create(User $user): bool
    {
        return $user->isApprovedDriver();
    }

    /** Seul l'auteur du trajet peut le modifier, et seulement s'il n'y a pas de réservation confirmée */
    public function update(User $user, Trip $trip): bool
    {
        if ($user->id !== $trip->driver_id) {
            return false;
        }

        return ! $trip->activeReservations()->where('status', 'confirmed')->exists();
    }

    public function delete(User $user, Trip $trip): bool
    {
        return $this->update($user, $trip);
    }

    /** Seul l'auteur du trajet peut le clôturer */
    public function close(User $user, Trip $trip): bool
    {
        return $user->id === $trip->driver_id;
    }
}
