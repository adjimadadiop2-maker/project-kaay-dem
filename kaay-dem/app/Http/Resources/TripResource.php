<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TripResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'departure_city' => $this->departure_city,
            'arrival_city' => $this->arrival_city,
            'stops' => $this->stops,
            'departure_datetime' => $this->departure_datetime,
            'total_seats' => $this->total_seats,
            'available_seats' => $this->available_seats,
            'price_per_seat' => $this->price_per_seat,
            'status' => $this->status,
            'driver' => new UserResource($this->whenLoaded('driver')),
            'reservations_count' => $this->whenCounted('reservations'),
            'created_at' => $this->created_at,
        ];
    }
}
