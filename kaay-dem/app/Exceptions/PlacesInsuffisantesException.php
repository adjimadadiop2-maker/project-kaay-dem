<?php

namespace App\Exceptions;

use Exception;

class PlacesInsuffisantesException extends Exception
{
    protected $message = "Le nombre de places disponibles est insuffisant pour cette réservation.";

    public function render($request)
    {
        return response()->json([
            'message' => $this->getMessage(),
            'error_code' => 'PLACES_INSUFFISANTES',
        ], 409);
    }
}
