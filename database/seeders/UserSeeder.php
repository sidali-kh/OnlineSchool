<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Faker\Factory as Faker;

class UserSeeder extends Seeder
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
            DB::table('users')->insert([
                'username' => $faker->userName,
                'email' => $faker->unique()->safeEmail,
                'password' => bcrypt('password123'),
                'first_name' => $faker->firstName,
                'last_name' => $faker->lastName,
                'role' => $faker->randomElement(['student', 'instructor', 'admin']),
                'credit' => $faker->randomFloat(2, 0, 500),
                'user_image' => null,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
