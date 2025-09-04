import { Head, useForm } from '@inertiajs/react';

export default function Edit({ book }) {
    const { data, setData, put, processing, errors } = useForm({
        title: book.title,
        author: book.author,
        year: book.year,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(`/books/${book.id}`);
    };

    return (
        <>
            <Head title="Cập nhật sách" />
            <div className="p-6">
                <h1 className="mb-4 text-2xl">Cập nhật sách</h1>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label>Title</label>
                        <input type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className="w-full border p-2" />
                        {errors.title && <span className="text-red-500">{errors.title}</span>}
                    </div>
                    <div className="mb-4">
                        <label>Author</label>
                        <input type="text" value={data.author} onChange={(e) => setData('author', e.target.value)} className="w-full border p-2" />
                        {errors.author && <span className="text-red-500">{errors.author}</span>}
                    </div>
                    <div className="mb-4">
                        <label>Year</label>
                        <input type="number" value={data.year} onChange={(e) => setData('year', e.target.value)} className="w-full border p-2" />
                        {errors.year && <span className="text-red-500">{errors.year}</span>}
                    </div>
                    <button type="submit" disabled={processing} className="bg-blue-500 p-2 text-white">
                        Cập nhật
                    </button>
                </form>
            </div>
        </>
    );
}
