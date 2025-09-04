import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Index() {
    const { books } = usePage().props;
    const [yearFilter, setYearFilter] = useState('');

    const handleFilter = (e) => {
        e.preventDefault();
        window.location.href = `/books?year=${yearFilter}`;
    };

    return (
        <>
            <Head title="Danh sách sách" />
            <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    {/* Header Section */}
                    <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                            Danh sách sách
                        </h1>
                        <Link
                            href="/books/create"
                            className="mt-4 sm:mt-0 inline-block rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition duration-200 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                        >
                            Thêm sách mới
                        </Link>
                    </div>

                    {/* Filter Form */}
                    <form onSubmit={handleFilter} className="mb-10 flex flex-col sm:flex-row items-center gap-4">
                        <input
                            type="number"
                            placeholder="Lọc theo năm xuất bản"
                            value={yearFilter}
                            onChange={(e) => setYearFilter(e.target.value)}
                            className="w-full sm:w-64 rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition duration-200"
                        />
                        <button
                            type="submit"
                            className="w-full sm:w-auto rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                        >
                            Lọc
                        </button>
                    </form>

                    {/* Book List */}
                    {books && books.data && books.data.length > 0 ? (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {books.data.map((book) => (
                                <div
                                    key={book.id}
                                    className="rounded-xl bg-white p-6 shadow-sm hover:shadow-md transition-all duration-200 ease-in-out transform hover:-translate-y-1"
                                >
                                    <h2 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                                        {book.title}
                                    </h2>
                                    <p className="text-sm text-gray-600 mb-1">
                                        <span className="font-medium">Tác giả:</span> {book.author}
                                    </p>
                                    <p className="text-sm text-gray-600 mb-4">
                                        <span className="font-medium">Năm:</span> {book.year}
                                    </p>
                                    <div className="flex justify-end">
                                        <Link
                                            href={`/books/${book.id}/edit`}
                                            className="text-sm font-medium text-blue-600 hover:text-blue-800 transition duration-200 focus:outline-none focus:underline"
                                        >
                                            Sửa
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-16 text-center bg-white rounded-lg shadow-sm">
                            <p className="text-lg text-gray-500">
                                Không có sách nào để hiển thị.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}