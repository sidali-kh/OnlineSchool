<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\User;
use App\Models\Course;
use App\Models\Review;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;


class HomeController extends Controller
{
    public function index()
    {
        $courses = Course::orderBy('created_at', 'desc')->paginate(12); // ✅ Pagination + Latest courses
        $reviews = Review::latest()->get(); // ✅ Fetch latest reviews (or optimize this if needed)

        return Inertia::render('Home', [
            'courses' => $courses,
            'reviews' => $reviews,
        ]);
    }

    public function showRegisterForm() {
        return Inertia::render('Register');
    }

    public function showLoginForm() {
        return Inertia::render('Login');
    }
    


public function register(Request $request)
{
    // Validate the registration form inputs
    $request->validate([
        'username' => 'required|string|max:255|unique:users',
        'email' => 'required|string|email|max:255|unique:users',
        'password' => 'required|string|min:6|confirmed',
        'first_name' => 'required|string|max:255',
        'last_name' => 'required|string|max:255',
        'role' => 'required|in:student,instructor',
        'user_image' => 'nullable|image|mimes:jpg,png,jpeg|max:2048', // Validate image
    ]);

    // Handle image upload if a file is provided
    $profileImagePath = null;
    if ($request->hasFile('user_image')) {
        $profileImagePath = $request->file('user_image')->store('profiles', 'public'); // Store file
    }

    // Create the user and hash the password using bcrypt
    $user = User::create([
        'username' => $request->username,
        'email' => $request->email,
        'password' => bcrypt($request->password),  // Hash the password with bcrypt
        'first_name' => $request->first_name,
        'last_name' => $request->last_name,
        'role' => $request->role,
        'user_image' => $profileImagePath, // Save image path
    ]);

    return redirect()->route('login')->with('success', 'Registration successful!');
}

public function login(Request $request)
{
    // Validate the login form inputs
    $request->validate([
        'email' => 'required|email',
        'password' => 'required|string',
    ]);
    
    // Attempt to authenticate the user
    if (Auth::attempt(['email' => $request->email, 'password' => $request->password])) {
        // Authentication successful, redirect to home or dashboard
        return redirect()->route('home');
    } 
        // Authentication failed, redirect back with error message
        return back()->withErrors([
            'email' => 'The provided credentials are incorrect.',
        ]);
    
}

public function logout() {
    // Log out the user
    Auth::logout();

    // Redirect to the login page or any other page after logout
    return redirect()->route('home')->with('success', 'You have been logged out.');
}


}
