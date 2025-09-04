<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BookController extends Controller
{
    public function index(Request $request)
    {
        $query = Book::query();

        if ($request->has('year')) {
            $query->where('year', $request->year);
        }

        $books = $query->paginate(10);

        return Inertia::render('books/Index', [
            'books' => $books,
        ]);
    }

    // Form tạo mới
    public function create()
    {
        return Inertia::render('books/Create');
    }

    // Lưu sách mới
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'year' => 'required|integer|min:1900|max:2100',
        ]);

        Book::create($validated);

        return redirect()->route('books.index')->with('success', 'Sách đã được thêm!');
    }

    // Form chỉnh sửa
    public function edit(Book $book)
    {
        return Inertia::render('books/Edit', [
            'book' => $book,
        ]);
    }

    // Cập nhật sách
    public function update(Request $request, Book $book)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'year' => 'required|integer|min:1900|max:2100',
        ]);

        $book->update($validated);

        return redirect()->route('books.index')->with('success', 'Sách đã được cập nhật!');
    }
}