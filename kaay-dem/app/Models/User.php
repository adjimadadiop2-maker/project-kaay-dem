<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name', 'email', 'password', 'phone', 'campus', 'photo', 'is_admin', 'is_active',
    ];

    protected $hidden = ['password', 'remember_token'];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'is_admin' => 'boolean',
            'is_active' => 'boolean',
        ];
    }

    public function driverProfile()
    {
        return $this->hasOne(DriverProfile::class);
    }

    public function trips()
    {
        // Trajets publiés en tant que conducteur
        return $this->hasMany(Trip::class, 'driver_id');
    }

    public function reservations()
    {
        // Réservations faites en tant que passager
        return $this->hasMany(Reservation::class, 'passenger_id');
    }

    public function reportsMade()
    {
        return $this->hasMany(Report::class, 'reporter_id');
    }

    public function reportsReceived()
    {
        return $this->hasMany(Report::class, 'reported_user_id');
    }

    /** Un conducteur "actif" est un user dont le driverProfile est approuvé */
    public function isApprovedDriver(): bool
    {
        return $this->driverProfile?->status === \App\Enums\DriverStatus::APPROVED;
    }

    /** Note moyenne du conducteur, calculée via les reviews de ses trajets */
    public function averageRating(): float
    {
        return (float) Review::whereHas('reservation.trip', function ($q) {
            $q->where('driver_id', $this->id);
        })->avg('rating') ?? 0;
    }
}
