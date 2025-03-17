<?php
namespace App\Http\Controllers;

use Illuminate\Support\Facades\DB; 
use App\Models\Course;
use App\Models\User;
use App\Models\Review;
use App\Models\Enrollment;
use App\Models\Wishlist;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;


class CourseController extends Controller
{
    public function show($id)
    {
        // Fetch course with instructor details
        $course = Course::with('instructor')->findOrFail($id);

        // Fetch reviews related to the course
        $reviews = $course->reviews()->with('user')->get();

        // Fetch course contents
        $courseContents = $course->courseContents;

        // Fetch other courses by the same instructor (excluding the current course)
        $recommendedCourses = Course::where('instructor_id', $course->instructor_id)
            ->where('course_id', '!=', $id)->get();

        // Check if the logged-in user is enrolled in this course
        $isEnrolled = Enrollment::where('user_id', auth()->id())
            ->where('course_id', $id)->exists();

        // Check if the logged-in user has this course in their wishlist
        $isInWishlist = Wishlist::where('user_id', auth()->id())
            ->where('course_id', $id)->exists();

        return Inertia::render('CourseDetail', [
            'course' => $course,
            'instructor' => $course->instructor,
            'reviews' => $reviews,
            'courseContents' => $courseContents,
            'recommendedCourses' => $recommendedCourses,
            'isEnrolled' => $isEnrolled,
            'isInWishlist' => $isInWishlist,
        ]);
    }


        /**
     * Enroll the authenticated user in a course.
     */


public function enroll($courseId)
{

    $user = User::find(Auth::user()->user_id);

    $selectedCourse = Course::findOrFail($courseId);
    $courseInstructor = Course::findOrFail($courseId)->instructor_id;
    $courseInstructor = User::findOrFail($courseInstructor);
    $admin = User::where('role','admin')->first();

    // Check if the user has enough credit
    if (floatval($user->credit) < floatval($selectedCourse->price)) { // Ensure correct column name
        return redirect()->route("courses.show", $courseId)
            ->with('error', 'Insufficient credit to enroll in this course.');
    }

    // Perform enrollment inside a transaction

        $user->credit -= $selectedCourse->price;
        $courseInstructor->credit = ($courseInstructor->credit+$selectedCourse->price) - ($selectedCourse->price * 0.1);
        $admin->credit += $selectedCourse->price * 0.1;
        
        $user->save(); 
        $courseInstructor->save(); 
        $admin->save();

        // Enroll user in the course
        Enrollment::create([
            'user_id' => $user->user_id,
            'course_id' => $courseId,
            'enrollment_date' => now(),
            'progress' => 0,
        ]);

    return redirect()->route("courses.show", $courseId)
        ->with('success', 'Successfully enrolled in the course.');
}


    /**
     * Unenroll the authenticated user from a course.
     */
    public function unenroll($courseId)
    {
        $user = User::find(Auth::user()->user_id);
        $selectedCourse = Course::findOrFail($courseId);

        // Check if user is enrolled
        $enrollment = Enrollment::where('user_id', $user->user_id)->where('course_id', $courseId)->first();

        // Remove enrollment
        $enrollment->delete();
        $user->credit += $selectedCourse->price;
        $user->save(); 
        return to_route("courses.show" , $courseId);
    }

    /**
     * Add a course to the user's wishlist.
     */
    public function addToWishlist($courseId)
    {
        $userId = Auth::id();

        // Add to wishlist
        Wishlist::create([
            'user_id' => $userId,
            'course_id' => $courseId,
            'enrollment_date' => now(),
        ]);

        return to_route("courses.show", $courseId);
    }

    /**
     * Remove a course from the user's wishlist.
     */
    public function removeFromWishlist($courseId)
    {
        $userId = Auth::id();

        // Check if in wishlist
        $wishlistItem = Wishlist::where('user_id', $userId)->where('course_id', $courseId)->first();

        // Remove from wishlist
        $wishlistItem->delete();

        return to_route("courses.show", $courseId);
    }

/**
     * Display the user's enrolled courses.
     */

public function showLearning()
{
    $userId = Auth::id();
    

    $courses = Course::whereHas('enrollments', function ($query) use ($userId) {
        $query->where('user_id', $userId);
    })->pluck('course_id'); // Get only course IDs
    
    $reviews = Review::whereIn('course_id', $courses)->get(); // Fetch reviews for those courses
    $courses = Course::whereIn('course_id', $courses)->get(); // Fetch Courses
    
    
    return Inertia::render('Learning', [
        'courses' => $courses,
        'reviews' => $reviews,
    ]);
}


    /**
     * Display the user's wishlist courses.
     */
    public function showWishlist()
    {
        $userId = Auth::id();
    
    $courses = Course::whereHas('wishlists', function ($query) use ($userId) {
        $query->where('user_id', $userId);
    })->pluck('course_id'); // Get only course IDs
    
    $reviews = Review::whereIn('course_id', $courses)->get(); // Fetch reviews for those courses
    $courses = Course::whereIn('course_id', $courses)->get(); // Fetch Courses
    
    
    return Inertia::render('Wishlist', [
        'courses' => $courses,
        'reviews' => $reviews,
    ]);
    }

    public function studentReview(Request $request, $course_id)
    {
        // Validate request input
        $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string|max:1000',
        ]);

        $user = Auth::user();


        // update and save the review
        $review = Review::find($course_id);

        $review->course_id = $course_id;
        $review->user_id = $user->user_id;
        $review->rating = $request->rating;
        $review->comment = $request->comment;
        $review->update();

        return redirect()->back();
    }


}
