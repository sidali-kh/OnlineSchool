<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Inertia\Inertia;
class AdminController extends Controller
{


public function index() {
    $students = User::where('role', 'student')->get();
    $instructors = User::where('role', 'instructor')->get();

    return Inertia::render('ManageUsers', [
        'students' => $students,
        'instructors' => $instructors
    ]);
}

public function update(Request $request, $id) {
    $request->validate([
        'credit' => 'required|numeric|min:0',
    ]);

    $user = User::findOrFail($id);
    $user->credit = $request->credit;
    $user->save();

    return to_route('admin.index');
}

public function destroy($id) {
    $user = User::findOrFail($id);
    $user->delete();

    return to_route('admin.index');
}


}
