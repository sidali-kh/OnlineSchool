import { Link, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function Layout({ children }) {
  const { auth } = usePage().props; // Get authentication data from Inertia
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md py-4 px-6">
        <div className="container mx-auto flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-blue-600">
            OnlineSchool
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-6">
            <Link href="/" className="text-gray-700 hover:text-blue-600">
              Home
            </Link>
            <div className="hidden md:flex space-x-4">
            {auth.user ? (
              <>
                {auth.user.role === "student" && (
                  <>
                    <Link href="/my-learning" className="text-gray-700 hover:text-blue-600">
                      My Learning
                    </Link>
                    <Link href="/my-wishlist" className="text-gray-700 hover:text-blue-600">
                      My Wishlist
                    </Link>
                  </>
                )}
          
                {auth.user.role === "instructor" && (
                  <>
                    <Link href="/my-courses" className="text-gray-700 hover:text-blue-600">
                      My Courses
                    </Link>
                    <Link href="/create-course" className="text-gray-700 hover:text-blue-600">
                      Create Course
                    </Link>
                  </>
                )}
          
                {auth.user.role === "admin" && (
                  <>
                    <Link href="/manage-users" className="text-gray-700 hover:text-blue-600">
                      Manage Users
                    </Link>
                  </>
                )}
              </>
            ) : null}
          </div>
            <Link href="/about" className="text-gray-700 hover:text-blue-600">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600">
              Contact
            </Link>
          </div>

          {/* Authentication Links */}
          <div className="hidden md:flex space-x-4">
            {auth.user ? (
              <>
                {/* Profile Icon with Clickable Popup */}
                <button
                  onClick={() => setIsProfileOpen(true)}
                  className="flex items-center space-x-2 focus:outline-none"
                >
                  <img
                    src={auth.user.user_image ? `/storage/${auth.user.user_image}` : "/images/placeholders/default-avatar.svg"}
                    alt="Profile"
                    className="w-8 h-8 rounded-full border border-gray-300"
                  />
                  <span className="text-gray-700">{auth.user.username}</span>
                </button>

                {/* Logout Button */}
                <Link
                  href="/logout"
                  method="post"
                  as="button"
                  className="px-4 py-2 border border-red-600 text-red-600 rounded hover:bg-red-600 hover:text-white transition"
                >
                  Logout
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-600 hover:text-white transition"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Profile Popup Modal */}
      {isProfileOpen && auth.user && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <button
              onClick={() => setIsProfileOpen(false)}
              className="absolute top-3 right-4 text-gray-600 hover:text-red-600 text-lg"
            >
              &times;
            </button>

            <div className="text-center">
              <img
                src={auth.user.user_image ? `/storage/${auth.user.user_image}` : "/images/placeholders/default-avatar.svg"}
                alt="Profile"
                className="w-24 h-24 rounded-full mx-auto border-2 border-gray-300"
              />
              <h2 className="text-xl font-semibold mt-2">{auth.user.username}</h2>
              <p className="text-gray-600">{auth.user.email}</p>
              <p className="text-gray-500">Role: {auth.user.role}</p>
              <p className="text-gray-500">credit: {auth.user.credit}</p>
            </div>

            <button
              onClick={() => setIsProfileOpen(false)}
              className="mt-4 w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Page Content */}
      <main className="flex-1 container mx-auto p-6">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6 text-center mt-10">
        <p>&copy; {new Date().getFullYear()} OnlineSchool. All rights reserved.</p>
      </footer>
    </div>
  );
}
