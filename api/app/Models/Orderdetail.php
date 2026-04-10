<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Orderdetail extends Model
{
    public $primaryKey = 'id_detail';
    public $keyType = 'string';
    public $incrementing = false;

    public $fillable = ['id_detail', 'id_order', 'id_book', 'quantity', 'price'];

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class, 'id_order', 'id_order');
    }

    public function book(): BelongsTo
    {
        return $this->belongsTo(Book::class, 'id_book', 'id_book');
    }
}
