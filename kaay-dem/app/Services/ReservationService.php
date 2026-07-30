<?php

namespace App\Services;

use App\Enums\ReservationStatus;
use App\Enums\TripStatus;
use App\Exceptions\PlacesInsuffisantesException;
use App\Exceptions\TripChevauchementException;
use App\Models\Reservation;
use App\Models\Trip;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class ReservationService
{
    /**
     * Crée une réservation :
     * - vérifie qu'il reste assez de places
     * - interdit de réserver deux trajets qui se chevauchent pour le même passager
     */
    public function reserve(Trip $trip, User $passenger, int $seatsCount): Reservation
    {
        return DB::transaction(function () use ($trip, $passenger, $seatsCount) {
            $trip = Trip::lockForUpdate()->find($trip->id);

            if ($trip->available_seats < $seatsCount) {
                throw new PlacesInsuffisantesException();
            }

            $this->assertNoOverlap($trip, $passenger);

            $reservation = Reservation::create([
                'trip_id' => $trip->id,
                'passenger_id' => $passenger->id,
                'seats_count' => $seatsCount,
                'status' => ReservationStatus::PENDING,
            ]);

            $trip->decrement('available_seats', $seatsCount);

            $this->logHistory($reservation, null, ReservationStatus::PENDING, $passenger->id);

            return $reservation;
        });
    }

    /** Le conducteur accepte la réservation */
    public function accept(Reservation $reservation, User $actor): Reservation
    {
        return $this->transition($reservation, ReservationStatus::CONFIRMED, $actor);
    }

    /** Le conducteur refuse la réservation : les places sont recréditées */
    public function refuse(Reservation $reservation, User $actor): Reservation
    {
        $reservation = $this->transition($reservation, ReservationStatus::REFUSED, $actor);
        $reservation->trip()->increment('available_seats', $reservation->seats_count);

        return $reservation;
    }

    /** Annulation (par le passager ou le conducteur) : les places sont recréditées */
    public function cancel(Reservation $reservation, User $actor): Reservation
    {
        $reservation = $this->transition($reservation, ReservationStatus::CANCELLED, $actor);
        $reservation->trip()->increment('available_seats', $reservation->seats_count);

        return $reservation;
    }

    /** Clôture du trajet : toutes les réservations confirmées passent à "Terminée" */
    public function completeTripReservations(Trip $trip, User $actor): void
    {
        $trip->reservations()
            ->where('status', ReservationStatus::CONFIRMED->value)
            ->each(function (Reservation $reservation) use ($actor) {
                $this->transition($reservation, ReservationStatus::COMPLETED, $actor);
            });

        $trip->update(['status' => TripStatus::COMPLETED]);
    }

    private function transition(Reservation $reservation, ReservationStatus $to, User $actor): Reservation
    {
        return DB::transaction(function () use ($reservation, $to, $actor) {
            $from = $reservation->status;
            $reservation->update(['status' => $to]);
            $this->logHistory($reservation, $from, $to, $actor->id);

            return $reservation->fresh();
        });
    }

    private function logHistory(Reservation $reservation, ?ReservationStatus $from, ReservationStatus $to, int $actorId): void
    {
        $reservation->statusHistories()->create([
            'from_status' => $from?->value,
            'to_status' => $to->value,
            'actor_id' => $actorId,
            'changed_at' => now(),
        ]);
    }

    /** Vérifie qu'aucune réservation active du passager ne chevauche l'horaire du nouveau trajet */
    private function assertNoOverlap(Trip $trip, User $passenger): void
    {
        $overlap = Reservation::query()
            ->where('passenger_id', $passenger->id)
            ->whereIn('status', ['pending', 'confirmed'])
            ->whereHas('trip', function ($q) use ($trip) {
                // Chevauchement simple : même journée +/- 2h autour du départ
                $q->whereBetween('departure_datetime', [
                    $trip->departure_datetime->copy()->subHours(2),
                    $trip->departure_datetime->copy()->addHours(2),
                ]);
            })->exists();

        if ($overlap) {
            throw new TripChevauchementException();
        }
    }
}
