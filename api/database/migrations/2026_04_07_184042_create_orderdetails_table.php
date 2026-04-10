<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('orderdetails', function (Blueprint $table) {
            $table->string('id_detail')->primary();
            $table->string('id_order');
            $table->string('id_book');
            $table->integer('quantity');
            $table->string('price');

            $table->foreign('id_order')->references('id_order')->on('orders');
            $table->foreign('id_book')->references('id_book')->on('books');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orderdetails');
    }
};
