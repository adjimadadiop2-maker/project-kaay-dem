<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'phone' => $this->phone,
            'campus' => $this->campus,
            'photo' => $this->photo,
            'is_admin' => $this->is_admin,
            'is_active' => $this->is_active,
            'driver_profile' => new DriverProfileResource($this->whenLoaded('driverProfile')),
            'average_rating' => $this->when($this->relationLoaded('driverProfile'), fn () => round($this->averageRating(), 1)),
            'created_at' => $this->created_at,
        ];
    }
}
