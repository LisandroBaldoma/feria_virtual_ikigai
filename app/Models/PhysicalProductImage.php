<?php

namespace App\Models;

use Database\Factories\PhysicalProductImageFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PhysicalProductImage extends Model
{
    /** @use HasFactory<PhysicalProductImageFactory> */
    use HasFactory;

    protected $fillable = [
        'path',
    ];

    public function physicalProduct(): BelongsTo
    {
        return $this->belongsTo(PhysicalProduct::class);
    }
}
