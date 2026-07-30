<?php

namespace App\Exceptions;

use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Throwable;

class Handler extends ExceptionHandler
{
    /**
     * Normalise toutes les erreurs API en JSON avec les bons codes HTTP
     * (401 non authentifié, 403 non autorisé, 404 introuvable, 422 validation).
     */
    public function render($request, Throwable $e)
    {
        if ($request->is('api/*')) {
            if ($e instanceof AuthenticationException) {
                return response()->json(['message' => "Authentification requise."], 401);
            }

            if ($e instanceof AuthorizationException) {
                return response()->json(['message' => "Action non autorisée."], 403);
            }

            if ($e instanceof ModelNotFoundException) {
                return response()->json(['message' => "Ressource introuvable."], 404);
            }

            if ($e instanceof ValidationException) {
                return response()->json([
                    'message' => "Les données envoyées sont invalides.",
                    'errors' => $e->errors(),
                ], 422);
            }
        }

        return parent::render($request, $e);
    }
}
