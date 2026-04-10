<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use Illuminate\Http\Request;

class CartController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $carts = Cart::with(['user', 'book'])->get();

        return response()->json(['data' => $carts], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate($this->validating());

        $validate['id_cart'] = $this->generateIdCart();
        $cart = Cart::create($validate);

        return response()->json([
            'message' => 'Cart is created',
            'data' => $cart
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
        $cart = Cart::where('id_cart', $id)->first();

        if (!$cart) {
            return response()->json(['message' => "Cart id not found"], 404);
        }

        $validate = $request->validate([
            'quantity' => 'integer|required',
        ]);

        $cart->update($validate);

        return response()->json([
            'message' => 'Cart is updated',
            'data' => $cart
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $cart = Cart::findOrFail($id);

        if (!$cart) {
            return response()->json(['message' => 'Cart not found'], 404);
        }

        $cart->delete();

        return response()->json(['message' => 'Cart is deleted'], 200);
    }

    private function generateIdCart()
    {
        $number = Cart::count();

        $generateIdCart = 'CART-' . date("Ymd") . str_pad($number + 1, 6, "0", STR_PAD_LEFT);

        return $generateIdCart;
    }

    private function validating()
    {
        $validating = [
            'id_user' => 'required|integer|exists:users,id',
            'id_book' => 'string|required|exists:books,id_book',
            'quantity' => 'integer|required',
        ];

        return $validating;
    }
}
