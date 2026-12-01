import { Head } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";

export default function Contact() {
  const details = [
    {
      label: "Email",
      value: "support@onlineschool.com",
      href: "mailto:support@onlineschool.com",
    },
    {
      label: "Phone",
      value: "+1 (555) 123-4567",
      href: "tel:+15551234567",
    },
    {
      label: "Address",
      value: "123 Learning Street, Suite 200, San Francisco, CA 94103",
    },
    {
      label: "Support hours",
      value: "Monday to Friday, 9:00 – 18:00",
    },
  ];

  return (
    <>
      <Head title="Contact" />
      <Layout>
        <div className="max-w-4xl mx-auto">
          <section className="text-center my-10">
            <h1 className="text-4xl font-bold text-gray-800">Contact Us</h1>
            <p className="mt-4 text-lg text-gray-600">
              Questions about a course, your account or teaching with us? We are
              happy to help.
            </p>
          </section>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Contact details */}
            <section className="bg-white shadow-md rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Get in touch
              </h2>
              <ul className="space-y-4">
                {details.map((detail) => (
                  <li key={detail.label}>
                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                      {detail.label}
                    </p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-gray-700">{detail.value}</p>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            {/* Guidance */}
            <section className="bg-white shadow-md rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Before you write
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                To help us answer quickly, include the email address on your
                account and, if your question is about a course, the course
                title.
              </p>

              <div className="mt-6 space-y-3 text-sm text-gray-600">
                <p>
                  <span className="font-semibold text-gray-800">
                    Account &amp; billing:
                  </span>{" "}
                  credits, refunds and login issues.
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Course support:
                  </span>{" "}
                  access to lessons and certificates.
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Instructors:
                  </span>{" "}
                  publishing, editing and payments for your courses.
                </p>
              </div>

              <p className="mt-6 text-xs text-gray-500">
                We usually reply within one business day.
              </p>
            </section>
          </div>
        </div>
      </Layout>
    </>
  );
}
