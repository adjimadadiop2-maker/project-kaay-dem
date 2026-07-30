<?php

namespace App\Exceptions;

use Exception;

class TripNonModifiableException extends Exception
{
    protected $message = "Ce trajet ne peut plus être modifié ou annulé : une réservation est déjà confirmée.";

    public function render($request)
    {
        return response()->json([
            'message' => $this->getMessage(),
            'error_code' => 'TRIP_NON_MODIFIABLE',
        ], 409);
    }
}
