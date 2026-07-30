<?php

namespace Database\Seeders;

use App\Enums\ReservationStatus;
use App\Models\DriverProfile;
use App\Models\Reservation;
use App\Models\Trip;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Compte admin de test
        User::factory()->admin()->create([
            'name' => 'Admin KaayDem',
            'email' => 'admin@kaaydem.sn',
        ]);

        // Compte conducteur de test (identifiants fixes pour la soutenance)
        $driverUser = User::factory()->create([
            'name' => 'Moussa Diop',
            'email' => 'conducteur@kaaydem.sn',
        ]);
        DriverProfile::factory()->for($driverUser)->create();

        // Compte passager de test
        $passengerUser = User::factory()->create([
            'name' => 'Fatou Sarr',
            'email' => 'passager@kaaydem.sn',
        ]);

        // Quelques conducteurs et trajets aléatoires supplémentaires
        $drivers = User::factory(5)->create();
        $drivers->each(fn ($u) => DriverProfile::factory()->for($u)->create());

        $trips = collect();
        $drivers->push($driverUser)->each(function ($driver) use (&$trips) {
            $trips = $trips->merge(Trip::factory(3)->for($driver, 'driver')->create());
        });

        $passengers = User::factory(10)->create()->push($passengerUser);

        // Réservations de démonstration sur quelques trajets
        $trips->take(8)->each(function ($trip) use ($passengers) {
            Reservation::factory()->create([
                'trip_id' => $trip->id,
                'passenger_id' => $passengers->random()->id,
                'status' => collect(ReservationStatus::cases())->random()->value,
            ]);
        });
    }
}