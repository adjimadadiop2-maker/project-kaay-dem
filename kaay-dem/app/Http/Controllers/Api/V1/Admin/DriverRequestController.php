<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Enums\DriverStatus;
use App\Http\Controllers\Controller;
use App\Http\Resources\DriverProfileResource;
use App\Models\DriverProfile;
use Illuminate\Http\Request;

class DriverRequestController extends Controller
{
    /** Liste des demandes de statut conducteur en attente */
    public function index(Request $request)
    {
        $requests = DriverProfile::query()
            ->with('user')
            ->when($request->status, fn ($q, $v) => $q->where('status', $v), fn ($q) => $q->where('status', 'pending'))
            ->paginate(20);

        return DriverProfileResource::collection($requests);
    }

    /** Validation ou rejet d'une demande conducteur (EF-02) */
    public function update(Request $request, DriverProfile $driverRequest)
    {
        $request->validate([
            'status' => ['required', 'in:approved,rejected'],
            'rejection_reason' => ['required_if:status,rejected', 'nullable', 'string'],
        ]);

        $driverRequest->update([
            'status' => DriverStatus::from($request->status),
            'rejection_reason' => $request->rejection_reason,
        ]);

        return new DriverProfileResource($driverRequest);
    }
}
