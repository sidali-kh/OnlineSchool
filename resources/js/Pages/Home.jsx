import { Link, Head } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";
import { useState } from "react";

export default function Home({ courses, reviews }) {

  // State for filter options
  const [filters, setFilters] = useState({
    language: "",
    minPrice: 0,
    maxPrice: 500,
    rating: "",
    category: "",
    searchQuery: "",
  });

  // Function to calculate the average rating of a course
  const getAverageRating = (courseId) => {
    const courseReviews = reviews.filter((review) => review.course_id === courseId);
    if (courseReviews.length === 0) return "No ratings yet";
    const avgRating = courseReviews.reduce((sum, review) => sum + review.rating, 0) / courseReviews.length;
    return avgRating.toFixed(1);
  };

  // Function to handle the filter changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: value,
    }));
  };

  // Filter courses based on selected filters
  const filteredCourses = courses.data.filter((course) => {
    const avgRating = getAverageRating(course.course_id);
    return (
      (filters.language ? course.language === filters.language : true) &&
      (parseFloat(course.price) >= filters.minPrice && parseFloat(course.price) <= filters.maxPrice) &&
      (filters.rating ? parseFloat(avgRating) >= parseFloat(filters.rating) : true) &&
      (filters.category ? course.category_name === filters.category : true) &&
      (filters.searchQuery ? course.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) : true) // Add this line
    );
  });

  return (
    <>
      <Head title="Home" />
      <Layout>
        <h1 className="text-3xl font-bold text-center text-gray-800 my-6">
          Welcome to OnlineSchool
        </h1>

        <div className="container mx-auto px-1">
          {/* Filters Control Panel */}
          <div className="bg-white p-4 shadow-md rounded-lg mb-6">
  <h3 className="text-xl font-semibold mb-4">Filter Courses</h3>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {/* Add Search Filter */}
    <div>
      <label className="block text-gray-700">Search</label>
      <input
        type="text"
        name="searchQuery"
        placeholder="Search by course name"
        value={filters.searchQuery}
        onChange={handleFilterChange}
        className="w-full mt-1 border p-2 rounded"
      />
    </div>

    {/* Language Filter */}
    <div>
      <label className="block text-gray-700">Language</label>
      <select
        name="language"
        value={filters.language}
        onChange={handleFilterChange}
        className="w-full mt-1 border p-2 rounded"
      >
        <option value="">All Languages</option>
        <option value="english">English</option>
        <option value="spanish">Spanish</option>
        <option value="french">French</option>
      </select>
    </div>

    {/* Rating Filter */}
    <div>
      <label className="block text-gray-700">Rating</label>
      <select
        name="rating"
        value={filters.rating}
        onChange={handleFilterChange}
        className="w-full mt-1 border p-2 rounded"
      >
        <option value="">All Ratings</option>
        <option value="4">4 Stars & up</option>
        <option value="3">3 Stars & up</option>
        <option value="2">2 Stars & up</option>
      </select>
    </div>

    {/* Category Filter */}
    <div>
      <label className="block text-gray-700">Category</label>
      <select
        name="category"
        value={filters.category}
        onChange={handleFilterChange}
        className="w-full mt-1 border p-2 rounded"
      >
        <option value="">All Categories</option>
        <option value="programming">Programming</option>
        <option value="design">Design</option>
        <option value="business">Business</option>
      </select>
    </div>

    {/* Price Range Filter */}
    <div>
      <label className="block text-gray-700">Min Price</label>
      <input
        type="number"
        name="minPrice"
        placeholder="Min Price"
        value={filters.minPrice}
        onChange={handleFilterChange}
        className="w-full mt-1 border p-2 rounded"
      />
    </div>
    <div>
      <label className="block text-gray-700">Max Price</label>
      <input
        type="number"
        name="maxPrice"
        placeholder="Max Price"
        value={filters.maxPrice}
        onChange={handleFilterChange}
        className="w-full mt-1 border p-2 rounded"
      />
    </div>
  </div>
</div>

          {/* Courses List */}
          <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <div key={course.course_id} className="bg-white shadow-md rounded-lg p-4 border">
                  <img
                    src={course.thumbnail
                      ? `/storage/${course.thumbnail}` // Ensure this path is correct
                      : "/images/placeholders/default-course.svg"} // Placeholder image
                    alt={course.title}
                    className="w-full h-40 object-cover rounded"
                  />
                  <h2 className="text-lg font-semibold text-gray-900 mt-3">
                    {course.title}
                  </h2>
                  <p className="text-sm text-gray-600">{course.description.substring(0, 100)}...</p>
                  <div className="flex justify-between items-center mt-2">
                    <p className="text-blue-600 font-bold text-lg">${course.price}</p>
                    <p className="text-yellow-500">⭐ {getAverageRating(course.course_id)}</p>
                  </div>
                  <Link
                    href={`/courses/${course.course_id}`}
                    className="block mt-3 text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                  >
                    View Course
                  </Link>
                </div>
              ))
            ) : (
              <p>No courses found based on your filters.</p>
            )}
          </div>

          {/* Pagination Controls */}
          <div className="mt-8 flex justify-center space-x-3">
            <Link
              href={courses.prev_page_url || "#"}
              className={`px-4 py-2 rounded-md font-semibold text-white transition ${
                courses.prev_page_url
                  ? "bg-blue-500 hover:bg-blue-600"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              Previous
            </Link>
            <span className="px-4 py-2 bg-gray-100 rounded-md text-gray-700 font-semibold">
              Page {courses.current_page} of {courses.last_page}
            </span>
            <Link
              href={courses.next_page_url || "#"}
              className={`px-4 py-2 rounded-md font-semibold text-white transition ${
                courses.next_page_url
                  ? "bg-blue-500 hover:bg-blue-600"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              Next
            </Link>
          </div>
        </div>
      </Layout>
    </>
  );
}
