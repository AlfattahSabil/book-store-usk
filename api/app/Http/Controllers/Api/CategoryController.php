<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $categories = Category::all();

        return response()->json(['data' => $categories], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate($this->validating());

        $categoryExist = Category::where('category_name', $validate['category_name'])->exists();

        if ($categoryExist) {
            return response()->json(['message' => "category exist"], 409);
        }

        $validate['id_category'] = $this->generateIdCategory();
        $category = Category::create($validate);

        return response()->json([
            'message' => 'Category is created',
            'data' => $category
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
        $category = Category::where('id_category', $id)->first();

        if (!$category) {
            return response()->json(['message' => "Category id not found"], 404);
        }

        $validate = $request->validate($this->validating());

        if ($category['category_name'] == $validate['category_name']) {
            return response()->json(['message' => "Category exist"], 409);
        }

        $category->update($validate);

        return response()->json([
            'message' => 'Category is updated',
            'data' => $category
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $category = Category::findOrFail($id);

        if (!$category) {
            return response()->json(['message' => 'Category not found'], 404);
        }

        if($category->books()->exists()){
            return response()->json(['message' => 'cannot delete category'], 409);
        }

        $category->delete();

        return response()->json(['message' => 'Category is deleted'], 200);
    }

    private function generateIdCategory()
    {
        $number = Category::count();

        $generateIdCategory = 'CATEG-' . date("Ymd") . str_pad($number + 1, 6, "0", STR_PAD_LEFT);

        return $generateIdCategory;
    }

    private function validating()
    {
        $validating = [
            'category_name' => 'string|required'
        ];

        return $validating;
    }
}
