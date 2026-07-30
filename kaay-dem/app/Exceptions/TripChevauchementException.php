<?php

namespace App\Exceptions;

use Exception;

class TripChevauchementException extends Exception
{
    protected $message = "Vous avez déjà une réservation sur un trajet qui chevauche cet horaire.";

    public function render($request)
    {
        return response()->json([
            'message' => $this->getMessage(),
            'error_code' => 'TRIP_CHEVAUCHEMENT',
        ], 409);
    }
}
