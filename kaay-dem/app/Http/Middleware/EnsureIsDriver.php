<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureIsDriver
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! $request->user() || ! $request->user()->isApprovedDriver()) {
            return response()->json(['message' => "Accès réservé aux conducteurs validés."], 403);
        }

        return $next($request);
    }
}
