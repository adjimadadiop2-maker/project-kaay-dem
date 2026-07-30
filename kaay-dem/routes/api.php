<?php

use App\Http\Controllers\Api\V1\Admin\DriverRequestController as AdminDriverRequestController;
use App\Http\Controllers\Api\V1\Admin\ReportController;
use App\Http\Controllers\Api\V1\Admin\StatsController;
use App\Http\Controllers\Api\V1\Admin\UserController as AdminUserController;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\DriverRequestController;
use App\Http\Controllers\Api\V1\ProfileController;
use App\Http\Controllers\Api\V1\ReservationController;
use App\Http\Controllers\Api\V1\ReviewController;
use App\Http\Controllers\Api\V1\TripController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {

    // --- Authentification (EF-01) ---
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    // --- Trajets : lecture publique (EF-04) ---
    Route::get('/trips', [TripController::class, 'index']);
    Route::get('/trips/{trip}', [TripController::class, 'show']);

    // --- Routes protégées (utilisateur connecté) ---
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);

        Route::get('/me', [ProfileController::class, 'show']);
        Route::put('/me', [ProfileController::class, 'update']);

        Route::post('/driver-requests', [DriverRequestController::class, 'store']);

        // Trajets : écriture (EF-03), réservée aux conducteurs validés via policy + middleware
        Route::middleware('driver')->group(function () {
            Route::post('/trips', [TripController::class, 'store']);
            Route::patch('/trips/{trip}/close', [TripController::class, 'close']);
        });
        Route::put('/trips/{trip}', [TripController::class, 'update']);
        Route::delete('/trips/{trip}', [TripController::class, 'destroy']);

        // Réservations (EF-05, EF-06)
        Route::post('/trips/{trip}/reservations', [ReservationController::class, 'store']);
        Route::get('/reservations', [ReservationController::class, 'index']);
        Route::patch('/reservations/{reservation}/accept', [ReservationController::class, 'accept']);
        Route::patch('/reservations/{reservation}/refuse', [ReservationController::class, 'refuse']);
        Route::patch('/reservations/{reservation}/cancel', [ReservationController::class, 'cancel']);

        // Évaluations (EF-07)
        Route::post('/reservations/{reservation}/review', [ReviewController::class, 'store']);

        // --- Espace admin (EF-09), protégé par le middleware "admin" ---
        Route::prefix('admin')->middleware('admin')->group(function () {
            Route::get('/users', [AdminUserController::class, 'index']);
            Route::patch('/users/{user}/toggle-active', [AdminUserController::class, 'toggleActive']);

            Route::get('/driver-requests', [AdminDriverRequestController::class, 'index']);
            Route::patch('/driver-requests/{driverRequest}', [AdminDriverRequestController::class, 'update']);

            Route::get('/reports', [ReportController::class, 'index']);
            Route::patch('/reports/{report}', [ReportController::class, 'update']);

            Route::get('/stats', [StatsController::class, 'index']);
        });
    });
});
