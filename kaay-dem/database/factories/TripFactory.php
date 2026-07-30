<?php

namespace Database\Factories;

use App\Enums\TripStatus;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class TripFactory extends Factory
{
    protected $model = \App\Models\Trip::class;

    public function definition(): array
    {
        $totalSeats = $this->faker->numberBetween(2, 4);

        return [
            'driver_id' => User::factory(),
            'departure_city' => $this->faker->randomElement(['Dakar', 'Rufisque', 'Diamniadio', 'Bargny']),
            'arrival_city' => $this->faker->randomElement(['Diamniadio', 'Dakar', 'Rufisque']),
            'stops' => [],
            'departure_datetime' => $this->faker->dateTimeBetween('+1 day', '+2 weeks'),
            'total_seats' => $totalSeats,
            'available_seats' => $totalSeats,
            'price_per_seat' => $this->faker->randomElement([500, 1000, 1500, 2000]),
            'status' => TripStatus::SCHEDULED,
        ];
    }
}