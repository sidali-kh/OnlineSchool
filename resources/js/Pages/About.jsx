import { Link, Head } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";

export default function About() {
  const values = [
    {
      title: "Learn by doing",
      description:
        "Every course is built around hands-on projects, so you leave with work you can show, not just notes.",
    },
    {
      title: "Taught by practitioners",
      description:
        "Our instructors are working professionals who teach the tools and habits they use every day.",
    },
    {
      title: "Accessible to everyone",
      description:
        "Courses are available in multiple languages and at a range of prices, with no long-term commitment.",
    },
  ];

  const stats = [
    { label: "Courses", value: "500+" },
    { label: "Students", value: "25k+" },
    { label: "Instructors", value: "120+" },
    { label: "Countries", value: "40+" },
  ];

  return (
    <>
      <Head title="About" />
      <Layout>
        <div className="max-w-4xl mx-auto">
          {/* Hero */}
          <section className="text-center my-10">
            <h1 className="text-4xl font-bold text-gray-800">
              About OnlineSchool
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              We help people learn the skills they need to move their careers
              and their ideas forward — one practical course at a time.
            </p>
          </section>

          {/* Story */}
          <section className="bg-white shadow-md rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Our story
            </h2>
            <p className="text-gray-600 leading-relaxed">
              OnlineSchool started as a small collection of programming lessons
              shared between friends. Today it is an open marketplace where
              instructors publish courses and students learn at their own pace,
              on their own schedule. Our catalogue covers programming, design
              and business, and it keeps growing with every instructor who joins.
            </p>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white shadow-md rounded-lg p-5 text-center"
              >
                <p className="text-2xl font-bold text-blue-600">{stat.value}</p>
                <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
              </div>
            ))}
          </section>

          {/* Values */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              What we believe
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="bg-white shadow-md rounded-lg p-5 border-t-4 border-blue-600"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm mt-2">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="bg-blue-600 text-white rounded-lg p-8 text-center">
            <h2 className="text-2xl font-semibold">Ready to start learning?</h2>
            <p className="mt-2 text-blue-100">
              Browse the catalogue, or share your own expertise as an instructor.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/"
                className="px-6 py-2 bg-white text-blue-600 font-semibold rounded hover:bg-blue-50 transition"
              >
                Browse Courses
              </Link>
              <Link
                href="/register"
                className="px-6 py-2 border border-white font-semibold rounded hover:bg-blue-700 transition"
              >
                Become an Instructor
              </Link>
            </div>
          </section>
        </div>
      </Layout>
    </>
  );
}
