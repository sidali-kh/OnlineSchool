<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class ReviewSeeder extends Seeder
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
            DB::table('reviews')->insert([
                'course_id' => rand(1, 40), // Randomly assign reviews to any course
                'user_id' => rand(1, 40),   // Randomly assign users to leave reviews
                'rating' => rand(1, 5),
                'comment' => $faker->paragraph,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
