import { Head, Link, useForm } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";

export default function NewCourse() {
    const { data, setData, post, processing, errors, reset } = useForm({
        title: '',
        description: '',
        category_name: '',
        language: '',
        price: '',
        thumbnail: null,
        contents: [''], // Initialize with one empty content field
    });

    // Handle adding a new content field
    const addContentField = () => {
        setData('contents', [...data.contents, '']);
    };

    // Handle removing a content field
    const removeContentField = (index) => {
        const newContents = [...data.contents];
        newContents.splice(index, 1);
        setData('contents', newContents);
    };

    // Handle input changes
    const handleInputChange = (e, index = null) => {
        if (index !== null) {
            const newContents = [...data.contents];
            newContents[index] = e.target.value;
            setData('contents', newContents);
        } else {
            setData(e.target.name, e.target.value);
        }
    };

    // Handle file input change
    const handleFileChange = (e) => {
        setData('thumbnail', e.target.files[0]);
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post('/create-course', {
            onSuccess: () => reset(),
        });
    };

    return (
        <>
            <Head title="Create New Course" />
            <Layout>
                <h1 className="text-3xl font-bold text-center text-gray-800 my-6">
                    Create New Course
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md"
                >
                    {/* Title */}
                    <div className="mb-4">
                        <label className="block text-sm font-semibold text-gray-600" htmlFor="title">
                            Course Title
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={data.title}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
                    </div>

                    {/* Description */}
                    <div className="mb-4">
                        <label className="block text-sm font-semibold text-gray-600" htmlFor="description">
                            Course Description
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={data.description}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
                    </div>

                    {/* Category */}
                    <div className="mb-4">
                        <label className="block text-sm font-semibold text-gray-600" htmlFor="category_name">
                            Category
                        </label>
                        <input
                            type="text"
                            id="category_name"
                            name="category_name"
                            value={data.category_name}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.category_name && <p className="text-red-500 text-sm">{errors.category_name}</p>}
                    </div>

                    {/* Language */}
                    <div className="mb-4">
                        <label className="block text-sm font-semibold text-gray-600" htmlFor="language">
                            Language
                        </label>
                        <input
                            type="text"
                            id="language"
                            name="language"
                            value={data.language}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.language && <p className="text-red-500 text-sm">{errors.language}</p>}
                    </div>

                    {/* Price */}
                    <div className="mb-4">
                        <label className="block text-sm font-semibold text-gray-600" htmlFor="price">
                            Price
                        </label>
                        <input
                            type="number"
                            id="price"
                            name="price"
                            value={data.price}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.price && <p className="text-red-500 text-sm">{errors.price}</p>}
                    </div>

                    {/* Thumbnail */}
                    <div className="mb-4">
                        <label className="block text-sm font-semibold text-gray-600" htmlFor="thumbnail">
                            Course Thumbnail
                        </label>
                        <input
                            type="file"
                            id="thumbnail"
                            name="thumbnail"
                            onChange={handleFileChange}
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.thumbnail && <p className="text-red-500 text-sm">{errors.thumbnail}</p>}
                    </div>

                    {/* Course Contents */}
                    <div className="mb-4">
                        <label className="block text-sm font-semibold text-gray-600">Course Contents</label>
                        {data.contents.map((content, index) => (
                            <div key={index} className="flex items-center mb-2">
                                <input
                                    type="text"
                                    value={content}
                                    onChange={(e) => handleInputChange(e, index)}
                                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder={`Chapter ${index + 1}`}
                                />
                                {index > 0 && (
                                    <button
                                        type="button"
                                        onClick={() => removeContentField(index)}
                                        className="ml-2 text-red-600"
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>
                        ))}
                        <button
                            type="button"
                            onClick={addContentField}
                            className="text-blue-600"
                        >
                            Add Chapter
                        </button>
                        {errors.contents && <p className="text-red-500 text-sm">{errors.contents}</p>}
                    </div>

                    {/* Submit Button */}
                    <div className="mt-4">
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                        >
                            {processing ? "Creating..." : "Create Course"}
                        </button>
                    </div>
                </form>

                <div className="mt-4 text-center">
                    <Link href="/my-courses" className="text-blue-600">Back to My Courses</Link>
                </div>
            </Layout>
        </>
    );
}
