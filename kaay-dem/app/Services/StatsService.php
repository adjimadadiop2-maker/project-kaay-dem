<?php

namespace App\Services;

use App\Models\Reservation;
use App\Models\Trip;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class StatsService
{
    public function tripsPerMonth(int $months = 6): array
    {
        return Trip::query()
            ->selectRaw("DATE_FORMAT(departure_datetime, '%Y-%m') as month, COUNT(*) as total")
            ->where('departure_datetime', '>=', now()->subMonths($months))
            ->groupBy('month')
            ->orderBy('month')
            ->get()
            ->toArray();
    }

    public function occupationRate(): float
    {
        $trips = Trip::query()->where('status', '!=', 'cancelled')->get();

        if ($trips->isEmpty()) {
            return 0;
        }

        $totalSeats = $trips->sum('total_seats');
        $bookedSeats = $totalSeats - $trips->sum('available_seats');

        return $totalSeats > 0 ? round(($bookedSeats / $totalSeats) * 100, 1) : 0;
    }

    public function topDrivers(int $limit = 5): array
    {
        return User::query()
            ->whereHas('driverProfile', fn ($q) => $q->where('status', 'approved'))
            ->withCount('trips')
            ->orderByDesc('trips_count')
            ->limit($limit)
            ->get(['id', 'name'])
            ->map(fn ($u) => [
                'id' => $u->id,
                'name' => $u->name,
                'trips_count' => $u->trips_count,
                'average_rating' => round($u->averageRating(), 1),
            ])->toArray();
    }

    public function summary(): array
    {
        return [
            'total_users' => User::count(),
            'total_drivers' => User::whereHas('driverProfile', fn ($q) => $q->where('status', 'approved'))->count(),
            'total_trips' => Trip::count(),
            'total_reservations' => Reservation::count(),
            'occupation_rate' => $this->occupationRate(),
            'trips_per_month' => $this->tripsPerMonth(),
            'top_drivers' => $this->topDrivers(),
        ];
    }
}
