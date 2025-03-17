<?php

namespace Database\Seeders;

use App\Models\Wishlist;
use App\Models\User;
use App\Models\Course;
use Illuminate\Database\Seeder;

class WishlistSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // Example: Seed 10 wishlist entries for random users and courses
        $users = User::all();
        $courses = Course::all();

        // Ensure there are users and courses in the database
        if ($users->isNotEmpty() && $courses->isNotEmpty()) {
            foreach ($users as $user) {
                // Choose 2 random courses for each user to add to their wishlist
                $randomCourses = $courses->random(2);

                foreach ($randomCourses as $course) {
                    Wishlist::create([
                        'user_id' => $user->user_id,  // Assuming user_id is the primary key in the users table
                        'course_id' => $course->course_id,  // Assuming course_id is the primary key in the courses table
                    ]);
                }
            }
        }
    }
}
