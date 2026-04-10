<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class BookController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $search = $request->input('search');

        $book = Book::with(['details', 'category', 'carts'])
            ->when($search, function ($query) use ($search) {
                $query->where('title', 'LIKE', '%' . $search . '%');
            })
            ->get()
        ;

        return response()->json(['data' => $book], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate($this->validating());

        $file = $request->file('cover_image');
        $path = $file->store('uploads', 'public');

        $validate['cover_image'] = $path;
        $validate['id_book'] = $this->generateIdBook();
        $book = Book::create($validate);

        return response()->json([
            'message' => 'Book is created',
            'data' => $book
        ], 200);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $book = Book::where('id_book', $id)->first();
        if (!$book) {
            return response()->json(['message' => "Book id not found"], 404);
        }

        $validate = $request->validate($this->validatingForUpdate());

        if ($request->hasFile('cover_image')) {
            if ($book->cover_image) {
                Storage::disk("public")->delete($book->cover_image);
            }

            $file = $request->file('cover_image');
            $path = $file->store('uploads', 'public');

            $validate['cover_image'] = $path;
        }

        $book->update($validate);

        return response()->json([
            'message' => 'Book is updated',
            'data' => $book
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $book = Book::findOrFail($id);

        if (!$book) {
            return response()->json(['message' => 'Book not found'], 404);
        }

        Storage::disk("public")->delete($book->cover_image);

        $book->delete();

        return response()->json(['message' => 'Book is deleted'], 200);
    }

    private function generateIdBook()
    {
        $number = Book::count();

        $generateIdBook = 'BOOK-' . date("Ymd") . str_pad($number + 1, 6, "0", STR_PAD_LEFT);

        return $generateIdBook;
    }


    private function validating()
    {
        $validating = [
            'id_category' => 'string|required|exists:categories,id_category',
            'title' => 'string|required',
            'author' => 'string|required',
            'price' => 'string|required',
            'stock' => 'integer|required',
            'description' => 'string|required',
            'cover_image' => 'image|required',
        ];

        return $validating;
    }

    private function validatingForUpdate()
    {
        $validating = [
            'id_category' => 'string|exists:categories,id_category',
            'title' => 'string',
            'author' => 'string',
            'price' => 'string',
            'stock' => 'integer',
            'description' => 'string',
            'cover_image' => 'image',
        ];

        return $validating;
    }
}
