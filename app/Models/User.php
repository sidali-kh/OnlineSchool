<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;
use Illuminate\Foundation\Auth\User as Authenticatable; 

class User extends Authenticatable
{
    use HasFactory,Notifiable;

    protected $primaryKey = 'user_id';
    protected $fillable = [
        'username', 'email', 'password', 'first_name', 'last_name', 'role', 'credit', 'user_image'
    ];

    // One-to-many relationship: a user can be an instructor for many courses
    public function courses()
    {
        return $this->hasMany(Course::class, 'instructor_id', 'user_id');
    }

    // One-to-many relationship: a user can leave many reviews
    public function reviews()
    {
        return $this->hasMany(Review::class, 'user_id', 'user_id');
    }

    // Many-to-many relationship: a user can enroll in many courses
    public function enrollments()
    {
        return $this->hasMany(Enrollment::class, 'user_id', 'user_id');
    }
}
