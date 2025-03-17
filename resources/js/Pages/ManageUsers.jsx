import { useState } from "react";
import { Head, router } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";

export default function ManageUsers({ students, instructors }) {
    const [selectedUser, setSelectedUser] = useState(null);
    const [newCredit, setNewCredit] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    // Filter students by search term
    const filteredStudents = students.filter(student =>
        `${student.last_name} ${student.first_name}`.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Filter instructors by search term
    const filteredInstructors = instructors.filter(instructor =>
        `${instructor.last_name} ${instructor.first_name}`.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Handle delete user
    const handleDelete = (userId) => {
            router.delete(`/users/${userId}`);
    };

    // Handle update credit
    const handleUpdateCredit = (e) => {
        e.preventDefault();
        
        router.post(`/users/${selectedUser.user_id}/update-credit`, {
            _method: "PUT",
            credit: newCredit,
        });

        setSelectedUser(null); // Close modal after update
        setNewCredit("");
    };

    return (
        <>
            <Head title="Manage Users" />
            <Layout>
                <h1 className="text-3xl font-bold text-center text-gray-800 my-6">
                    Manage Users
                </h1>

                {/* Search Bar */}
                <div className="flex justify-center mb-4">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by full name..."
                        className="w-1/2 p-2 border rounded-lg shadow-sm"
                    />
                </div>

                {/* Students Table */}
                <h2 className="text-2xl font-semibold text-gray-700 mt-6">Students</h2>
                <div className="overflow-x-auto bg-white shadow-md rounded-lg p-4 mt-3">
                    <table className="w-full table-auto border-collapse border border-gray-200">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="border px-4 py-2">Full Name</th>
                                <th className="border px-4 py-2">Email</th>
                                <th className="border px-4 py-2">Credit</th>
                                <th className="border px-4 py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredStudents.length > 0 ? (
                                filteredStudents.map((student) => (
                                    <tr key={student.id} className="text-center">
                                        <td className="border px-4 py-2">{student.last_name} {student.first_name}</td>
                                        <td className="border px-4 py-2">{student.email}</td>
                                        <td className="border px-4 py-2">{student.credit}</td>
                                        <td className="border px-4 py-2">
                                            <button
                                                onClick={() => setSelectedUser(student)}
                                                className="bg-blue-500 text-white px-3 py-1 rounded mx-1"
                                            >
                                                Edit Credit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(student.user_id)}
                                                className="bg-red-500 text-white px-3 py-1 rounded"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="border px-4 py-2 text-center text-gray-500">
                                        No students found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Instructors Table */}
                <h2 className="text-2xl font-semibold text-gray-700 mt-6">Instructors</h2>
                <div className="overflow-x-auto bg-white shadow-md rounded-lg p-4 mt-3">
                    <table className="w-full table-auto border-collapse border border-gray-200">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="border px-4 py-2">Full Name</th>
                                <th className="border px-4 py-2">Email</th>
                                <th className="border px-4 py-2">Credit</th>
                                <th className="border px-4 py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredInstructors.length > 0 ? (
                                filteredInstructors.map((instructor) => (
                                    <tr key={instructor.id} className="text-center">
                                        <td className="border px-4 py-2">{instructor.last_name} {instructor.first_name}</td>
                                        <td className="border px-4 py-2">{instructor.email}</td>
                                        <td className="border px-4 py-2">{instructor.credit}</td>
                                        <td className="border px-4 py-2">
                                            <button
                                                onClick={() => setSelectedUser(instructor)}
                                                className="bg-blue-500 text-white px-3 py-1 rounded mx-1"
                                            >
                                                Edit Credit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(instructor.user_id)}
                                                className="bg-red-500 text-white px-3 py-1 rounded"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="border px-4 py-2 text-center text-gray-500">
                                        No instructors found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Edit Credit Modal */}
                {selectedUser && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                        <div className="bg-white p-6 rounded-lg shadow-lg">
                            <h2 className="text-xl font-bold">Edit Credit for {selectedUser.last_name} {selectedUser.first_name}</h2>
                            <input
                                type="number"
                                value={newCredit}
                                onChange={(e) => setNewCredit(e.target.value)}
                                className="w-full mt-2 p-2 border rounded"
                                placeholder="Enter new credit amount"
                            />
                            <div className="mt-4 flex justify-end">
                                <button
                                    onClick={() => setSelectedUser(null)}
                                    className="bg-gray-500 text-white px-4 py-2 rounded mr-2"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleUpdateCredit}
                                    className="bg-green-500 text-white px-4 py-2 rounded"
                                >
                                    Update
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </Layout>
        </>
    );
}
