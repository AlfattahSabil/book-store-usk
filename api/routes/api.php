<?php

use App\Http\Controllers\Api\BookController;
use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\MessageController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\OrderdetailController;
use App\Http\Controllers\Api\UserController;
use App\Models\Order;
use Illuminate\Support\Facades\Route;

//User Controller
Route::controller(UserController::class)->group(function () {
    Route::post('/logout', 'logout')->middleware('auth:sanctum');
    Route::post('/register', 'register');
    Route::post('/login', 'login');
    Route::get('users', 'index');
});

//Category  
Route::apiResource('/category', CategoryController::class)->only('index', 'show');

//Book
Route::apiResource('/book', BookController::class)->only('index', 'show');

//Cart
Route::apiResource('/cart', CartController::class)->only('index', 'show');

//Order
Route::apiResource('/order', OrderController::class)->only('index', 'show');

//Order detail
Route::apiResource('/detail', OrderdetailController::class)->only('index', 'show');

//Message
Route::apiResource('/message', MessageController::class)->only('index', 'show');

Route::middleware('auth:sanctum')->group(function () {
    //Category 
    Route::apiResource('/category', CategoryController::class)->only('store', 'update', 'destroy');

    //Book 
    Route::apiResource('/book', BookController::class)->only('store', 'update', 'destroy');

    //Cart
    Route::apiResource('/cart', CartController::class)->only('store', 'update', 'destroy');

    //Order
    Route::apiResource('/order', OrderController::class)->only('store', 'update', 'destroy');

    //Order Detail
    Route::apiResource('/detail', OrderdetailController::class)->only('store', 'update', 'destroy');

    //Message
    Route::apiResource('/message', MessageController::class)->only('store', 'update', 'destroy');
});
