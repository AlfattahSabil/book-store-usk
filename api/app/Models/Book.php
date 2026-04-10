<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Book extends Model
{
    public $primaryKey = 'id_book';
    public $keyType = 'string';
    public $incrementing = false;

    public $fillable = ['id_book', 'id_category', 'title', 'author', 'price', 'stock', 'description', 'cover_image'];

    public function details(): HasMany
    {
        return $this->hasMany(Orderdetail::class, 'id_book', 'id_book');
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'id_category', 'id_category');
    }

    public function carts(): HasMany
    {
        return $this->hasMany(Cart::class, 'id_book', 'id_book');
    }
}
