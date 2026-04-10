<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{

    public function index()
    {
        $allUser = User::with(['carts', 'orders'])->get();

        return response()->json([
            'data' => $allUser
        ], 200);
    }

    public function login(Request $request)
    {
        $validated = $request->validate([
            'email' => 'string|email|required',
            'password' => 'string|required|min:6',
        ]);

        $user = User::where('email', $validated['email'])->first();

        if (!$user || !Hash::check($validated['password'], $user->password)) {
            return response()->json(['message' => 'Invalid user'], 401);
        }

        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json([
            'message' => 'Login Successfully',
            'token' => $token,
            'user' => $user
        ], 200);
    }

    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();

        return response()->json(['message' => 'logout succesfully']);
    }

    public function register(Request $request)
    {
        $validated = $request->validate($this->validated());
        $validated["password"] = Hash::make($request->password);

        $validated["role"] = $validated["role"] ?? "user";

        if($validated["name"] == "admin" && $validated['email'] == "admin@bukuku.com"){
            $validated["role"] = "admin";
        }
        
        $user = User::create($validated);

        return response()->json([
            'message' => 'User is created',
            'data' => $user
        ], 200);
    }

    private function validated()
    {
        $validate = [
            'name' => 'string|required',
            'email' => 'string|email|required',
            'password' => 'string|required|min:6',
            'role' => 'string|in:admin,user'
        ];

        return $validate;
    }
}
