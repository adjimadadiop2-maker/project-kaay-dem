<?php

namespace App\Models;

use App\Enums\DriverStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DriverProfile extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'license_number', 'vehicle_brand', 'vehicle_model',
        'vehicle_plate', 'status', 'rejection_reason',
    ];

    protected function casts(): array
    {
        return [
            'status' => DriverStatus::class,
        ];
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
