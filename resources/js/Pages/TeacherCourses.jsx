import { Link, Head, router } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";

export default function TeacherCourses({ courses }) {
    // Function to calculate the average rating of a course
    const getAverageRating = (reviews) => {
        if (!reviews || reviews.length === 0) return "No ratings yet";
        const avgRating =
            reviews.reduce((sum, review) => sum + review.rating, 0) /
            reviews.length;
        return avgRating.toFixed(1);
    };

    // Function to handle course deletion
    const handleDelete = (courseId) => {
            router.delete(`/delete-course/${courseId}`);
    };

    return (
        <>
            <Head title="My Courses" />
            <Layout>
                <h1 className="text-3xl font-bold text-center text-gray-800 my-6">
                    My Courses
                </h1>

                {/* Courses List */}
                <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
                    {courses.map((course) => (
                        <div
                            key={course.course_id}
                            className="bg-white shadow-md rounded-lg p-4 border"
                        >
                            <img
                                src={
                                    course.thumbnail
                                        ? `/storage/${course.thumbnail}`
                                        : "/images/placeholders/default-course.svg"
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
                                <p className="text-blue-600 font-bold text-lg" style={{ color: "green" }}>
                                    ${course.price}
                                </p>
                                <p className="text-yellow-500">
                                    ⭐ {getAverageRating(course.reviews)}
                                </p>
                            </div>

                            {/* Course Content List */}
                            <div className="mt-3">
                                <h3 className="text-sm font-semibold text-gray-700">Course Content:</h3>
                                <ul className="list-disc pl-5 text-gray-600 text-sm">
                                    {course.contents.length > 0 ? (
                                        course.contents.map((content) => (
                                            <li key={content.content_id}>{content.course_chapter}</li>
                                        ))
                                    ) : (
                                        <li>No content available</li>
                                    )}
                                </ul>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex justify-between mt-4">
                                <Link
                                    href={`/courses/${course.course_id}/edit`}
                                    className="text-center bg-yellow-500 text-white py-2 px-4 rounded hover:bg-yellow-600 transition"
                                >
                                    Update
                                </Link>
                                <button
                                    onClick={() => handleDelete(course.course_id)}
                                    className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </Layout>
        </>
    );
}
