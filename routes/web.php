<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\TeacherController;
use App\Models\Course;
use App\Models\Review;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\CourseController;


Route::get('/', [HomeController::class, 'index'])->name('home');

// Lightweight endpoint used by the keep-alive cron (.github/workflows/keep-alive.yml)
// so pinging the app does not query the database.
Route::get('/ping', fn () => response()->json(['status' => 'ok']))->name('ping');

Route::get('/about', fn () => Inertia::render('About'))->name('about');
Route::get('/contact', fn () => Inertia::render('Contact'))->name('contact');

Route::get('/register', [HomeController::class, 'showRegisterForm']);
Route::post('/register', [HomeController::class, 'register']);
Route::get('/login', [HomeController::class, 'showLoginForm'])->name('login');
Route::post('/login', [HomeController::class, 'login']);
Route::post('/logout', [HomeController::class, 'logout']);


// Accessible uniquement aux étudiants
Route::middleware(['student'])->group(function () {
    // Route to show the course details
    Route::get('/courses/{course}', [CourseController::class, 'show'])->name('courses.show');
    Route::put('/courses/{course}/reviews', [CourseController::class, 'studentReview'])->name('courses.studentReview');

    // Route to handle course enrollment
    Route::get('/courses/enroll/{course}', [CourseController::class, 'enroll'])->name('courses.enroll');
    Route::get('/courses/unenroll/{course}', [CourseController::class, 'unenroll'])->name('courses.unenroll');

    // Route to handle course wishlist
    Route::get('/courses/add-to-wishlist/{course}', [CourseController::class, 'addToWishlist'])->name('courses.addToWishlist');
    Route::get('/courses/remove-from-wishlist/{course}', [CourseController::class, 'RemoveFromWishlist'])->name('courses.RemoveFromWishlist');

    Route::get('/my-learning', [CourseController::class, 'showLearning'])->name('courses.showLearning');
    Route::get('/my-wishlist', [CourseController::class, 'showWishlist'])->name('courses.showWishlist');    
});


// Accessible uniquement aux instructeurs
Route::middleware(['instructor'])->group(function () {
    Route::get('/my-courses', [TeacherController::class, 'index'])->name('instructor.index');
    Route::get('/create-course', [TeacherController::class, 'showCourseForm'])->name('instructor.showCourseForm');
    Route::post('/create-course', [TeacherController::class, 'store'])->name('instructor.store');
    Route::get('/courses/{course}/edit', [TeacherController::class, 'updateCourseForm'])->name('instructor.updateCourseForm');
    Route::put('/courses/{course}', [TeacherController::class, 'update'])->name('instructor.update');
    Route::delete('/delete-course/{course}', [TeacherController::class, 'destroy'])->name('instructor.delete');
});

// Accessible uniquement aux administrateurs
Route::middleware(['admin'])->group(function () {
    Route::get('/manage-users', [AdminController::class, 'index'])->name('admin.index');
    Route::put('/users/{id}/update-credit', [AdminController::class, 'update'])->name('admin.update');
    Route::delete('/users/{id}', [AdminController::class, 'destroy'])->name('admin.delete');
});


