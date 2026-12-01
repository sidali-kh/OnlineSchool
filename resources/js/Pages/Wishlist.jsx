import { Link, Head } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";
import { useState } from "react";
import { bgcolor } from "@mui/system";

export default function Wishlist({ courses, reviews }) {
    // Function to calculate the average rating of a course
    const getAverageRating = (courseId) => {
        const courseReviews = reviews.filter(
            (review) => review.course_id === courseId
        );
        if (courseReviews.length === 0) return "No ratings yet";
        const avgRating =
            courseReviews.reduce((sum, review) => sum + review.rating, 0) /
            courseReviews.length;
        return avgRating.toFixed(1);
    };

    return (
        <>
            <Head title="Home" />
            <Layout>
                <h1 className="text-3xl font-bold text-center text-gray-800 my-6">
                    My Wishlist
                </h1>

                {/* Courses List */}
                <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
                    {
                        courses.map((course) => (
                            <div
                                key={course.course_id}
                                className="bg-white shadow-md rounded-lg p-4 border"
                            >
                                <img
                                    src={
                                        course.thumbnail ||
                                        "/images/placeholders/default-course.svg"
                                    }
                                    alt={course.title}
                                    className="w-full h-40 object-cover rounded"
                                />
                                <h2 className="text-lg font-semibold text-gray-900 mt-3">
                                    {course.title}
                                </h2>
                                <p className="text-sm text-gray-600">
                                    {course.description.substring(0, 100)}...
                                </p>
                                <div className="flex justify-between items-center mt-2">
                                    <p className="text-blue-600 font-bold text-lg">
                                        ${course.price}
                                    </p>
                                    <p className="text-yellow-500">
                                        ⭐ {getAverageRating(course.course_id)}
                                    </p>
                                </div>
                                <Link
                                    href={`/courses/${course.course_id}`}
                                    className="block mt-3 text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                                >
                                    View Course
                                </Link>
                            </div>
                        ))
                    }
                </div>

            </Layout>
        </>
    );
}
