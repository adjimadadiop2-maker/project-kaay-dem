<?php

namespace Tests\Feature;

use App\Models\Trip;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class KaayDemApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_register_and_login(): void
    {
        $response = $this->postJson('/api/v1/auth/register', [
            'name' => 'Alice Ndiaye',
            'email' => 'alice@example.com',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
            'telephone' => '771234567',
            'campus' => 'Diamniadio',
        ]);

        $response->assertStatus(201)
            ->assertJsonStructure(['user', 'token']);

        $login = $this->postJson('/api/v1/auth/login', [
            'email' => 'alice@example.com',
            'password' => 'secret123',
        ]);

        $login->assertStatus(200)
            ->assertJsonStructure(['user', 'token']);
    }

    public function test_driver_can_create_trip_and_passenger_can_book(): void
    {
        $driver = User::factory()->create(['role' => 'conducteur', 'actif' => true]);
        $passenger = User::factory()->create(['role' => 'passager', 'actif' => true]);

        $driverToken = $driver->createToken('test')->plainTextToken;
        $passengerToken = $passenger->createToken('test')->plainTextToken;

        $tripResponse = $this->withHeader('Authorization', 'Bearer ' . $driverToken)
            ->postJson('/api/v1/trips', [
                'ville_depart' => 'Dakar',
                'ville_arrivee' => 'Diamniadio',
                'points_arret' => ['Rufisque'],
                'date_heure_depart' => now()->addDay()->toDateTimeString(),
                'places_totales' => 3,
                'prix_place' => 1500,
            ]);

        $tripResponse->assertStatus(201)
            ->assertJsonPath('driver_id', $driver->id);

        $trip = Trip::latest()->first();

        $bookingResponse = $this->withHeader('Authorization', 'Bearer ' . $passengerToken)
            ->postJson('/api/v1/trips/' . $trip->id . '/reservations', [
                'nombre_places' => 1,
            ]);

        $bookingResponse->assertStatus(201)
            ->assertJsonPath('trip_id', $trip->id);
    }
}
