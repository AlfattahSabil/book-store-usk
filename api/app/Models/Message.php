<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Message extends Model
{
    public $primaryKey = 'id_message';
    public $keyType = 'string';
    public $incrementing = false;

    public $fillable = ['id_message', 'id_user', 'message', 'reply'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'id_user', 'id_user');
    }
}
