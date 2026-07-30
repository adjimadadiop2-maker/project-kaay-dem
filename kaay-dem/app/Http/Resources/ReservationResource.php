<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ReservationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'seats_count' => $this->seats_count,
            'status' => $this->status,
            'trip' => new TripResource($this->whenLoaded('trip')),
            'passenger' => new UserResource($this->whenLoaded('passenger')),
            'history' => ReservationStatusHistoryResource::collection($this->whenLoaded('statusHistories')),
            'review' => new ReviewResource($this->whenLoaded('review')),
            'created_at' => $this->created_at,
        ];
    }
}
