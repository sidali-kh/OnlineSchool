<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class EnrollmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $faker = Faker::create();

        foreach (range(1, 40) as $index) {
            DB::table('enrollments')->insert([
                'user_id' => rand(1, 40),   // Randomly assign users to enroll in courses
                'course_id' => rand(1, 40), // Randomly assign courses
                'enrollment_date' => now(),
                'progress' => rand(10, 100), // Random progress
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
