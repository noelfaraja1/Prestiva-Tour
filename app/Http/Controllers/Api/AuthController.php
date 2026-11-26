<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Partner;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => 'required|string|max:120',
            'email' => 'required|email|max:190|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
            'phone' => 'nullable|string|max:30',
            'country' => 'nullable|string|max:60',
            'role' => 'nullable|in:customer,partner,organizer,corporate',
            'business_name' => 'required_if:role,partner|nullable|string|max:160',
            'partner_type' => 'required_if:role,partner|nullable|in:stay,transport,tour',
        ]);

        $role = $data['role'] ?? 'customer';

        $user = DB::transaction(function () use ($data, $role) {
            $user = User::create([
                'name' => $data['name'],
                'email' => $data['email'],
                'password' => $data['password'],
                'phone' => $data['phone'] ?? null,
                'country' => $data['country'] ?? null,
            ]);

            $user->roles()->attach(Role::where('name', $role)->firstOrFail());

            // Partners start as "pending" and cannot publish anything until an admin approves them.
            if ($role === 'partner') {
                Partner::create([
                    'user_id' => $user->id,
                    'type' => $data['partner_type'],
                    'business_name' => $data['business_name'],
                    'email' => $user->email,
                    'phone' => $data['phone'] ?? null,
                    'status' => 'pending',
                    'commission_bps' => config('prestiva.default_commission_bps'),
                ]);
            }

            return $user;
        });

        return response()->json([
            'token' => $user->createToken('web')->plainTextToken,
            'user' => $this->payload($user),
        ], 201);
    }

    public function login(Request $request): JsonResponse
    {
        $data = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $data['email'])->first();

        if (! $user || ! Hash::check($data['password'], $user->password)) {
            throw ValidationException::withMessages(['email' => ['These credentials do not match our records.']]);
        }

        return response()->json([
            'token' => $user->createToken('web')->plainTextToken,
            'user' => $this->payload($user),
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Signed out.']);
    }

    public function me(Request $request): JsonResponse
    {
        return response()->json(['user' => $this->payload($request->user())]);
    }

    private function payload(User $user): array
    {
        $user->load('roles', 'partner');

        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'phone' => $user->phone,
            'country' => $user->country,
            'roles' => $user->roles->pluck('name')->values(),
            'partner' => $user->partner ? [
                'id' => $user->partner->id,
                'type' => $user->partner->type,
                'business_name' => $user->partner->business_name,
                'status' => $user->partner->status,
            ] : null,
        ];
    }
}
