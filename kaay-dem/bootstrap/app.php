<?php

use App\Http\Middleware\EnsureIsAdmin;
use App\Http\Middleware\EnsureIsDriver;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->api(prepend: [
            \Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
        ]);

        // Alias de rôles utilisés dans routes/api.php
        $middleware->alias([
            'admin' => EnsureIsAdmin::class,
            'driver' => EnsureIsDriver::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        // Le rendu personnalisé des erreurs API est géré dans app/Exceptions/Handler.php
    })->create();
