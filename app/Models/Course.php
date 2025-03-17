<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    use HasFactory;

    protected $primaryKey = 'course_id';
    protected $fillable = [
        'title', 'description', 'category_name', 'language', 'instructor_id', 'price', 'thumbnail'
    ];

    public function instructor()
    {
        return $this->belongsTo(User::class, 'instructor_id', 'user_id');
    }
    
    public function reviews()
    {
        return $this->hasMany(Review::class, 'course_id', 'course_id');
    }
    
    public function courseContents()
    {
        return $this->hasMany(CourseContent::class, 'course_id', 'course_id');
    }
    



    // One-to-many relationship: a course can have many contents
    public function contents()
    {
        return $this->hasMany(CourseContent::class, 'course_id', 'course_id');
    }



    // One-to-many relationship: a course can have many enrollments
    public function enrollments()
    {
        return $this->hasMany(Enrollment::class, 'course_id', 'course_id');
    }

    public function wishlists()
    {
        return $this->hasMany(Wishlist::class, 'course_id', 'course_id');
    }
}
