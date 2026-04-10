<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Message;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $message = Message::with('user')->get();

        return response()->json(['data' => $message], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate($this->validating());

        $validate['id_message'] = $this->generateIdMessage();
        $message = Message::create($validate);

        return response()->json([
            'message' => 'Message is created',
            'data' => $message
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
        $message = Message::where('id_message', $id)->first();

        if (!$message) {
            return response()->json(['message' => "Message id not found"], 404);
        }

        $validate = $request->validate($this->validating());

        $message->update($validate);

        return response()->json([
            'message' => 'Message is updated',
            'data' => $message
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $message = Message::findOrFail($id);

        if (!$message) {
            return response()->json(['message' => 'Message not found'], 404);
        }

        $message->delete();

        return response()->json(['message' => 'Message is deleted'], 200);
    }

    private function generateIdMessage()
    {
        $number = Message::count();

        $generateIdMessage = 'MSSG-' . date("Ymd") . str_pad($number + 1, 6, "0", STR_PAD_LEFT);

        return $generateIdMessage;
    }

    private function validating()
    {
        $validating = [
            'id_user' => 'required|integer|exists:users,id_user',
            'message' => 'string|required',
            'reply' => 'string|required'
        ];

        return $validating;
    }
}
