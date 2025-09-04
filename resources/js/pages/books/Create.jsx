import React from 'react';
import { Head, useForm } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        author: '',
        year: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/books');
    };

    return (
        <>
            <Head title="Thêm sách" />
            <div className="flex justify-center items-center min-h-screen bg-gray-100">
                <div className="w-full max-w-sm p-6 bg-white rounded-lg shadow-md">
                    <h1 className="text-lg font-semibold text-center mb-4">Thêm sách</h1>
                    <div className="space-y-3">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Tiêu đề</label>
                            <input
                                type="text"
                                value={data.title}
                                onChange={e => setData('title', e.target.value)}
                                className="mt-1 border rounded w-full p-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
                            />
                            {errors.title && <span className="text-red-500 text-xs mt-1">{errors.title}</span>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Tác giả</label>
                            <input
                                type="text"
                                value={data.author}
                                onChange={e => setData('author', e.target.value)}
                                className="mt-1 border rounded w-full p-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
                            />
                            {errors.author && <span className="text-red-500 text-xs mt-1">{errors.author}</span>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Năm xuất bản</label>
                            <input
                                type="number"
                                value={data.year}
                                onChange={e => setData('year', e.target.value)}
                                className="mt-1 border rounded w-full p-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
                            />
                            {errors.year && <span className="text-red-500 text-xs mt-1">{errors.year}</span>}
                        </div>
                        <button
                            type="button"
                            onClick={handleSubmit}
                            disabled={processing}
                            className="w-full bg-gray-600 text-white rounded py-2 text-sm hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-300"
                        >
                            Thêm
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}