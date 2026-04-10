<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Cart extends Model
{
    public $primaryKey = 'id_cart';
    public $keyType = 'string';
    public $incrementing = false;

    public $fillable = ['id_cart', 'id_user', 'id_book', 'quantity'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'id_user', 'id_user');
    }

    public function book(): BelongsTo
    {
        return $this->belongsTo(Book::class, 'id_book', 'id_book');
    }
}
