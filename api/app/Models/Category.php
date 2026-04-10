<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Category extends Model
{
    public $primaryKey = 'id_category';
    public $keyType = 'string';
    public $incrementing = false;

    protected $fillable = ['id_category', 'category_name'];

    public function books(): HasMany
    {
        return $this->hasMany(Book::class, 'id_category', 'id_category');
    }
}
