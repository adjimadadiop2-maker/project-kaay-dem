<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    /** Liste des utilisateurs, pour gestion admin (EF-09) */
    public function index(Request $request)
    {
        $users = User::query()
            ->with('driverProfile')
            ->when($request->search, fn ($q, $v) => $q->where('name', 'like', "%{$v}%")->orWhere('email', 'like', "%{$v}%"))
            ->paginate(20);

        return UserResource::collection($users);
    }

    /** Activation / désactivation d'un compte */
    public function toggleActive(User $user)
    {
        $user->update(['is_active' => ! $user->is_active]);

        return new UserResource($user);
    }
}
