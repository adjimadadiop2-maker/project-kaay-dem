<?php

namespace Database\Factories;

use App\Enums\ReservationStatus;
use App\Models\Trip;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class ReservationFactory extends Factory
{
    protected $model = \App\Models\Reservation::class;

    public function definition(): array
    {
        return [
            'trip_id' => Trip::factory(),
            'passenger_id' => User::factory(),
            'seats_count' => $this->faker->numberBetween(1, 2),
            'status' => ReservationStatus::PENDING,
        ];
    }
}