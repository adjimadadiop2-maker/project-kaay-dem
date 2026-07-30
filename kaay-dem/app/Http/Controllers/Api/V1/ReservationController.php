<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreReservationRequest;
use App\Http\Resources\ReservationResource;
use App\Models\Reservation;
use App\Models\Trip;
use App\Services\ReservationService;

class ReservationController extends Controller
{
    public function __construct(private ReservationService $reservationService)
    {
    }

    /** Réservation de places sur un trajet (EF-05) */
    public function store(StoreReservationRequest $request, Trip $trip)
    {
        $this->authorize('create', Reservation::class);

        $reservation = $this->reservationService->reserve($trip, $request->user(), $request->seats_count);

        return new ReservationResource($reservation->load('trip', 'passenger'));
    }

    /** Mes réservations (passager) ou réservations reçues (conducteur), EF-08 */
    public function index()
    {
        $user = auth()->user();

        $reservations = Reservation::query()
            ->with(['trip.driver', 'passenger'])
            ->where('passenger_id', $user->id)
            ->orWhereHas('trip', fn ($q) => $q->where('driver_id', $user->id))
            ->latest()
            ->paginate(15);

        return ReservationResource::collection($reservations);
    }

    public function accept(Reservation $reservation)
    {
        $this->authorize('respond', $reservation);

        $reservation = $this->reservationService->accept($reservation, auth()->user());

        return new ReservationResource($reservation);
    }

    public function refuse(Reservation $reservation)
    {
        $this->authorize('respond', $reservation);

        $reservation = $this->reservationService->refuse($reservation, auth()->user());

        return new ReservationResource($reservation);
    }

    public function cancel(Reservation $reservation)
    {
        $this->authorize('cancel', $reservation);

        $reservation = $this->reservationService->cancel($reservation, auth()->user());

        return new ReservationResource($reservation);
    }
}
