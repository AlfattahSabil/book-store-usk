<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Orderdetail;
use Illuminate\Http\Request;

class OrderdetailController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $detail = Orderdetail::with(['order', 'book'])->get();

        return response()->json(['data' => $detail], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate($this->validating());

        $validate['id_detail'] = $this->generateIdDetail();
        $detail = Orderdetail::create($validate);

        return response()->json([
            'message' => 'Order detail is created',
            'data' => $detail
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
        $detail = Orderdetail::where('id_detail', $id)->first();

        if (!$detail) {
            return response()->json(['message' => "Order detail id not found"], 404);
        }

        $validate = $request->validate($this->validating());

        $detail->update($validate);

        return response()->json([
            'message' => 'Order detail is updated',
            'data' => $detail
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $detail = Orderdetail::findOrFail($id);

        if (!$detail) {
            return response()->json(['message' => 'Order detail not found'], 404);
        }

        $detail->delete();

        return response()->json(['message' => 'Order detail is deleted'], 200);
    }

    private function generateIdDetail()
    {
        $number = Orderdetail::count();

        $generateIdDetail = 'DTL-' . date("Ymd") . str_pad($number + 1, 6, "0", STR_PAD_LEFT);

        return $generateIdDetail;
    }

    private function validating()
    {
        $validating = [
            'id_order' => 'required|string|exists:orders,id_order',
            'id_book' => 'required|string|exists:books,id_book',
            'quantity' => 'integer|required',
            'price' => 'string|required'
        ];

        return $validating;
    }
}
