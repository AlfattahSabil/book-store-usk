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
        Schema::create('carts', function (Blueprint $table) {
            $table->string('id_cart')->primary();
            $table->unsignedBigInteger('id_user');
            $table->string('id_book');
            $table->integer('quantity');

            $table->foreign('id_user')->references('id')->on('users');
            $table->foreign('id_book')->references('id_book')->on('books');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('carts');
    }
};
