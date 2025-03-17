<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\User;
use App\Models\Review;
use App\Models\CourseContent;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;


class TeacherController extends Controller
{
    public function index() {
        $userId = Auth::id();
    
        $courses = Course::where('instructor_id', $userId)
            ->with(['reviews.user', 'contents']) // Eager load reviews and content
            ->get();

        return Inertia::render('TeacherCourses', [
            'courses' => $courses,
        ]);
    }

    public function showCourseForm() {
        return Inertia::render('NewCourse');
    }

    public function updateCourseForm($id) {
        $course = Course::where('course_id', $id)
            ->with(['reviews.user', 'contents']) // Eager load reviews and content
            ->get();
        
        return Inertia::render('EditCourse', ["course"=> $course[0]]);
    }


    public function store(Request $request)
    {
        // Validate the request
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'category_name' => 'required|string|max:100',
            'language' => 'required|string|max:100',
            'price' => 'required|numeric|min:0',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'contents' => 'required|array|min:1',
            'contents.*' => 'required|string|max:255', // Validate each course chapter
        ]);

        // Get the authenticated instructor
        $instructorId = Auth::id();

        // Handle thumbnail upload
        $thumbnailPath = null;
        if ($request->hasFile('thumbnail')) {
            $thumbnailPath = $request->file('thumbnail')->store('course_thumbnails', 'public');
        }

        // Create a new course
        $course = Course::create([
            'title' => $request->title,
            'description' => $request->description,
            'category_name' => $request->category_name,
            'language' => $request->language,
            'instructor_id' => $instructorId,
            'price' => $request->price,
            'thumbnail' => $thumbnailPath,
        ]);

        // Insert course contents
        foreach ($request->contents as $content) {
            CourseContent::create([
                'course_id' => $course->course_id,
                'course_chapter' => $content,
            ]);
        }

        // Redirect or respond with success message
        return redirect()->route('instructor.index')->with('success', 'Course created successfully!');
    }

    public function update(Request $request, $id)
    {
        // Validate the request
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'category_name' => 'required|string|max:100',
            'language' => 'required|string|max:100',
            'price' => 'required|numeric|min:0',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'contents' => 'required|array|min:1',
            'contents.*' => 'required|string|max:255', // Validate each course chapter
        ]);
    
        // Find the course
        $course = Course::findOrFail($id);
    
        // Ensure the authenticated user is the instructor of this course
        if (Auth::id() !== $course->instructor_id) {
            return redirect()->route('instructor.index')->with('error', 'Unauthorized action.');
        }
    
        // Handle thumbnail update
        if ($request->hasFile('thumbnail')) {
            // Delete the old thumbnail if it exists
            if ($course->thumbnail) {
                Storage::disk('public')->delete($course->thumbnail);
            }
            $thumbnailPath = $request->file('thumbnail')->store('course_thumbnails', 'public');
        } else {
            $thumbnailPath = $course->thumbnail;
        }
    
        // Update course details
        $course->update([
            'title' => $request->title,
            'description' => $request->description,
            'category_name' => $request->category_name,
            'language' => $request->language,
            'price' => $request->price,
            'thumbnail' => $thumbnailPath,
        ]);
    
        // Update course contents
        $course->contents()->delete(); // Remove old contents
        foreach ($request->contents as $content) {
            CourseContent::create([
                'course_id' => $course->course_id,
                'course_chapter' => $content,
            ]);
        }
    
        return redirect()->route('instructor.index')->with('success', 'Course updated successfully!');
    }
    



    public function destroy($id) {
        // Find the course by ID
        $course = Course::findOrFail($id);


        $course->contents()->delete();

        $course->delete();

        return redirect()->route('instructor.index')->with('success', 'Course deleted successfully!');
    }

}
