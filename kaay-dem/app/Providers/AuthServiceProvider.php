<?php

namespace App\Providers;

use App\Models\Reservation;
use App\Models\Trip;
use App\Policies\ReservationPolicy;
use App\Policies\ReviewPolicy;
use App\Policies\TripPolicy;
use App\Models\Review;
use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;

class AuthServiceProvider extends ServiceProvider
{
    /**
     * Association Modèle -> Policy (contrôle d'accès, cf. 3.2 "policies pour toutes les autorisations")
     */
    protected $policies = [
        Trip::class => TripPolicy::class,
        Reservation::class => ReservationPolicy::class,
        Review::class => ReviewPolicy::class,
    ];

    public function boot(): void
    {
        // Enregistrement automatique via $policies ci-dessus (Laravel 11 : app/Providers/AuthServiceProvider.php
        // doit être ajouté manuellement dans bootstrap/providers.php si le squelette par défaut ne l'inclut pas)
    }
}
