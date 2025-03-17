<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('enrollments', function (Blueprint $table) {
            $table->id('enrollment_id');
            // Explicitly reference 'user_id' in 'users' table
            $table->foreignId('user_id')->constrained('users', 'user_id')->onDelete('cascade');
            // Explicitly reference 'course_id' in 'courses' table
            $table->foreignId('course_id')->constrained('courses', 'course_id')->onDelete('cascade');
            $table->dateTime('enrollment_date');
            $table->integer('progress');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('enrollments');
    }
};
