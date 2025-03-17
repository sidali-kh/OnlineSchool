<?php
namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;
use Illuminate\Support\Facades\Auth;

class HandleInertiaRequests extends Middleware
{
    public function share(Request $request): array
    {
        return array_merge(parent::share($request), [
            'auth' => [
                'user' => Auth::check() ? [
                    'id' => Auth::id(),
                    'username' => Auth::user()->username,
                    'email' => Auth::user()->email,
                    'role' => Auth::user()->role, // Assuming you have a role column
                    'credit' => Auth::user()->credit, // Assuming you have a role column
                    'user_image' => Auth::user()->user_image, // If you store profile images
                ] : null,
            ],
        ]);
    }
}
