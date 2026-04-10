<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    public $primaryKey = 'id_order';
    public $keyType = 'string';
    public $incrementing = false;

    public $fillable = ['id_order', 'id_user', 'order_date', 'quantity', 'total_price', 'status', 'phone', 'address'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'id_user', 'id');
    }

    public function details(): HasMany
    {
        return $this->hasMany(Orderdetail::class, 'id_order', 'id_order');
    }
}
