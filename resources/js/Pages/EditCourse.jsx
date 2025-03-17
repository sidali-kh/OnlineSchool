import { useState } from "react";
import { Head, useForm, router } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";

export default function EditCourse({ course }) {
    const { data, setData, post, processing, errors } = useForm({
        title: course?.title || "",
        description: course?.description || "",
        category_name: course?.category_name || "",
        language: course?.language || "",
        price: course?.price || 0,
        thumbnail: null,
        contents: course?.contents?.map(content => content.course_chapter) || [],
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        router.post(`/courses/${course.course_id}`, {
            _method: "PUT", // Laravel requires this for updates
            ...data
        });
    };

    return (
        <>
            <Head title="Edit Course" />
            <Layout>
                <h1 className="text-3xl font-bold text-center text-gray-800 my-6">
                    Edit Course
                </h1>
                <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white p-6 rounded shadow-md">
                    <label className="block">
                        Title:
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData("title", e.target.value)}
                            className="w-full mt-1 p-2 border rounded"
                        />
                        {errors.title && <p className="text-red-500">{errors.title}</p>}
                    </label>

                    <label className="block mt-3">
                        Description:
                        <textarea
                            value={data.description}
                            onChange={(e) => setData("description", e.target.value)}
                            className="w-full mt-1 p-2 border rounded"
                        />
                        {errors.description && <p className="text-red-500">{errors.description}</p>}
                    </label>

                    <label className="block mt-3">
                        Category:
                        <input
                            type="text"
                            value={data.category_name}
                            onChange={(e) => setData("category_name", e.target.value)}
                            className="w-full mt-1 p-2 border rounded"
                        />
                    </label>

                    <label className="block mt-3">
                        Language:
                        <input
                            type="text"
                            value={data.language}
                            onChange={(e) => setData("language", e.target.value)}
                            className="w-full mt-1 p-2 border rounded"
                        />
                    </label>

                    <label className="block mt-3">
                        Price:
                        <input
                            type="number"
                            value={data.price}
                            onChange={(e) => setData("price", e.target.value)}
                            className="w-full mt-1 p-2 border rounded"
                        />
                    </label>

                    <label className="block mt-3">
                        Thumbnail:
                        <input
                            type="file"
                            onChange={(e) => setData("thumbnail", e.target.files[0])}
                            className="w-full mt-1 p-2 border rounded"
                        />
                    </label>

                    <label className="block mt-3">
                        Course Contents:
                        {data.contents.map((content, index) => (
                            <input
                                key={index}
                                type="text"
                                value={content}
                                onChange={(e) => {
                                    const newContents = [...data.contents];
                                    newContents[index] = e.target.value;
                                    setData("contents", newContents);
                                }}
                                className="w-full mt-1 p-2 border rounded"
                            />
                        ))}
                        <button
                            type="button"
                            onClick={() => setData("contents", [...data.contents, ""])}
                            className="mt-2 p-1 bg-blue-500 text-white rounded"
                        >
                            Add Chapter
                        </button>
                    </label>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full mt-4 p-2 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                        Update Course
                    </button>
                </form>
            </Layout>
        </>
    );
}
