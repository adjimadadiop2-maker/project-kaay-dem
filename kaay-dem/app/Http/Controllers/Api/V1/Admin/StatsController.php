<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Services\StatsService;

class StatsController extends Controller
{
    public function __construct(private StatsService $statsService)
    {
    }

    /** Statistiques admin : trajets/mois, taux d'occupation, top conducteurs (EF-08) */
    public function index()
    {
        return response()->json($this->statsService->summary());
    }
}
