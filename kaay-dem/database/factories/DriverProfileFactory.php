<?php

namespace Database\Factories;

use App\Enums\DriverStatus;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class DriverProfileFactory extends Factory
{
    protected $model = \App\Models\DriverProfile::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'license_number' => strtoupper($this->faker->bothify('PC-####??')),
            'vehicle_brand' => $this->faker->randomElement(['Toyota', 'Renault', 'Hyundai', 'Kia']),
            'vehicle_model' => $this->faker->word(),
            'vehicle_plate' => strtoupper($this->faker->bothify('DK-####-??')),
            'status' => DriverStatus::APPROVED,
        ];
    }
}