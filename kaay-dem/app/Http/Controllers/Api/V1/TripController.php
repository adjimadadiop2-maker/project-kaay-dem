<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTripRequest;
use App\Http\Requests\UpdateTripRequest;
use App\Http\Resources\TripResource;
use App\Models\Trip;
use App\Services\ReservationService;
use App\Services\TripService;
use Illuminate\Http\Request;

class TripController extends Controller
{
    public function __construct(private TripService $tripService, private ReservationService $reservationService)
    {
    }

    /** Recherche publique paginée + filtres (EF-04) */
    public function index(Request $request)
    {
        $trips = Trip::query()
            ->with('driver')
            ->withCount('reservations')
            ->where('status', 'scheduled')
            ->search($request->only(['departure_city', 'arrival_city', 'date', 'max_price', 'min_seats']))
            ->orderBy($request->get('sort_by', 'departure_datetime'), $request->get('sort_dir', 'asc'))
            ->paginate($request->get('per_page', 10));

        return TripResource::collection($trips);
    }

    /** Publication d'un trajet (conducteur validé uniquement, EF-03) */
    public function store(StoreTripRequest $request)
    {
        $this->authorize('create', Trip::class);

        $trip = $this->tripService->create($request->user(), $request->validated());

        return new TripResource($trip->load('driver'));
    }

    public function show(Trip $trip)
    {
        return new TripResource($trip->load('driver')->loadCount('reservations'));
    }

    public function update(UpdateTripRequest $request, Trip $trip)
    {
        $this->authorize('update', $trip);

        $trip = $this->tripService->update($trip, $request->validated());

        return new TripResource($trip);
    }

    /** Annulation d'un trajet (soft delete + statut cancelled) */
    public function destroy(Trip $trip)
    {
        $this->authorize('delete', $trip);

        $this->tripService->cancel($trip);
        $trip->delete();

        return response()->json(['message' => "Trajet annulé."]);
    }

    /** Clôture du trajet par le conducteur : réservations confirmées -> Terminée */
    public function close(Trip $trip)
    {
        $this->authorize('close', $trip);

        $this->reservationService->completeTripReservations($trip, auth()->user());

        return new TripResource($trip->fresh());
    }
}
