<?php

namespace App\Http\Controllers\Api\V1;

use App\Enums\DriverStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\DriverRequestRequest;
use App\Http\Resources\DriverProfileResource;
use App\Models\DriverProfile;

class DriverRequestController extends Controller
{
    public function store(DriverRequestRequest $request)
    {
        $user = $request->user();

        if ($user->driverProfile()->exists()) {
            return response()->json([
                'message' => "Une demande de statut conducteur existe déjà pour ce compte.",
            ], 422);
        }

        $profile = DriverProfile::create([
            'user_id' => $user->id,
            ...$request->validated(),
            'status' => DriverStatus::PENDING,
        ]);

        return new DriverProfileResource($profile);
    }
}
