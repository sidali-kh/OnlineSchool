<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class CourseSeeder extends Seeder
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
            DB::table('courses')->insert([
                'title' => $faker->sentence(3),
                'description' => $faker->paragraph,
                'category_name' => $faker->randomElement(['Programming', 'Design', 'Business']),
                'language' => $faker->randomElement(['English', 'Spanish', 'French']),
                'instructor_id' => rand(1, 20), // Assigning instructors from user_ids 1-20
                'price' => $faker->randomFloat(2, 10, 200),
                'thumbnail' => null,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
