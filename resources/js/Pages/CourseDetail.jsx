import { Head, Link, router } from '@inertiajs/react';
import Layout from "@/Layouts/Layout";
import { Button, TextField, MenuItem } from "@mui/material";
import { useState } from "react";

export default function CourseDetail({ 
  course, 
  instructor, 
  reviews, 
  courseContents, 
  recommendedCourses, 
  isEnrolled, 
  isInWishlist 
}) {
  // State to track if the course is enrolled or added to wishlist
  const [isEnrolledState, setIsEnrolledState] = useState(isEnrolled);
  const [isInWishlistState, setIsInWishlistState] = useState(isInWishlist);

  // States for the review form (only for enrolled students)
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState("");

  // Function to calculate the average rating of the course
  const getAverageRating = () => {
    if (reviews.length === 0) return "No ratings yet";
    const avgRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
    return avgRating.toFixed(1);
  };

  // Handle Enroll/Unenroll button click
  const handleEnrollClick = () => {
    // Call backend API to enroll or unenroll if needed
    setIsEnrolledState((prev) => !prev); 
  };

  // Handle Add to Wishlist/Remove from Wishlist button click
  const handleWishlistClick = () => {
    // Call backend API to add/remove course from wishlist if needed
    setIsInWishlistState((prev) => !prev); 
  };

  // Handle review form submission
  const handleReviewSubmit = (e) => {
    e.preventDefault();

    router.post(`/courses/${course.course_id}/reviews`,
      { _method: "PUT", rating: newRating, comment: newComment });
    // Reset the form
    setNewRating(5);
    setNewComment("");
  };

  return (
    <>
      <Head title={course.title} />
      <Layout>
        <div className="max-w-4xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
          {/* Course Header */}
          <h2 className="text-3xl font-semibold text-center mb-6">{course.title}</h2>
          <img
            src={course.thumbnail ? `/storage/${course.thumbnail}` : "/images/placeholders/default-course.svg"}
            alt={course.title}
            className="w-full h-80 object-cover rounded-lg"
          />
          <p className="text-lg text-gray-800 mt-4">{course.description}</p>

          {/* Course Info */}
          <div className="mt-4 flex justify-between items-center border-b pb-4">
            <p className="text-blue-600 font-bold text-xl">${course.price}</p>
            <p className="text-yellow-500">⭐ {getAverageRating()}</p>
          </div>

          {/* Instructor Details */}
          <div className="mt-6 p-4 border rounded-lg bg-gray-100">
            <h3 className="text-xl font-bold">Instructor</h3>
            <div className="flex items-center mt-2">
              <img
                src={instructor.user_image ? `/storage/${instructor.user_image}` : "/images/placeholders/default-avatar.svg"}
                alt={instructor.first_name}
                className="w-16 h-16 rounded-full border"
              />
              <div className="ml-4">
                <p className="text-lg font-semibold">
                  {instructor.first_name} {instructor.last_name}
                </p>
                <p className="text-gray-500">{instructor.email}</p>
                <p className="text-gray-600">{instructor.role.toUpperCase()}</p>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-6 flex space-x-4">
            <Button
              href={isEnrolledState ? `/courses/enroll/${course.course_id}` : `/courses/unenroll/${course.course_id}`}
              variant={isEnrolledState ? "outlined" : "contained"}
              color={isEnrolledState ? "secondary" : "primary"}
              onClick={handleEnrollClick}
            >
              {isEnrolledState ? "Unenroll" : "Enroll Now"}
            </Button>
            <Button
              href={isInWishlistState ? `/courses/add-to-wishlist/${course.course_id}` : `/courses/remove-from-wishlist/${course.course_id}`}
              variant={isInWishlistState ? "outlined" : "contained"}
              color={isInWishlistState ? "secondary" : "primary"}
              onClick={handleWishlistClick}
            >
              {isInWishlistState ? "Remove from Wishlist" : "Add to Wishlist"}
            </Button>
          </div>

          {/* Course Contents */}
          <div className="mt-8">
            <h3 className="text-xl font-bold">Course Contents</h3>
            <ul className="list-disc list-inside mt-3">
              {courseContents.length > 0 ? (
                courseContents.map((content) => (
                  <li key={content.content_id} className="text-gray-700">
                    {content.course_chapter}
                  </li>
                ))
              ) : (
                <p className="text-gray-500">No course contents available.</p>
              )}
            </ul>
          </div>

          {/* Reviews */}
          <div className="mt-8">
            <h3 className="text-xl font-bold">Reviews</h3>
            {reviews.length > 0 ? (
              reviews.map((review) => (
                <div key={review.review_id} className="p-4 mt-3 border rounded-lg">
                  <p className="text-yellow-500">⭐ {review.rating} / 5</p>
                  <p>{review.comment}</p>
                  <p className="text-gray-500 text-sm">
                    - {review.user?.username || "Anonymous"}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No reviews yet.</p>
            )}
          </div>

          {/* Review Form - Visible only to enrolled students */}
          {isEnrolledState && (
            <div className="mt-8">
              <h3 className="text-xl font-bold">Leave a Review</h3>
              <form onSubmit={handleReviewSubmit} className="mt-4 space-y-4">
                <TextField
                  select
                  label="Rating"
                  value={newRating}
                  onChange={(e) => setNewRating(Number(e.target.value))}
                  fullWidth
                >
                  {[1, 2, 3, 4, 5].map((value) => (
                    <MenuItem key={value} value={value}>
                      {value} Star{value > 1 ? "s" : ""}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  label="Comment"
                  multiline
                  rows={3}
                  fullWidth
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                />
                <Button type="submit" variant="contained" color="primary">
                  Submit Review
                </Button>
              </form>
            </div>
          )}

          {/* Recommended Courses by the Same Instructor */}
          <div className="mt-8">
            <h3 className="text-xl font-bold">More Courses by {instructor.first_name}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {recommendedCourses.length > 0 ? (
                recommendedCourses.map((recCourse) => (
                  <div key={recCourse.course_id} className="p-4 border rounded-lg">
                    <img
                      src={recCourse.thumbnail || "/images/placeholders/default-course.svg"}
                      alt={recCourse.title}
                      className="w-full h-32 object-cover rounded"
                    />
                    <h4 className="text-lg font-semibold mt-2">{recCourse.title}</h4>
                    <p className="text-blue-600 font-bold">${recCourse.price}</p>
                    <a
                      href={`/courses/${recCourse.course_id}`}
                      className="text-blue-500 mt-2 block"
                    >
                      View Course →
                    </a>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No other courses available.</p>
              )}
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}
