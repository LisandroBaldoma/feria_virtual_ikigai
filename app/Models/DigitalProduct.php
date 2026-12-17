<?php

namespace App\Models;

use Database\Factories\DigitalProductFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class DigitalProduct extends Model
{
    /** @use HasFactory<DigitalProductFactory> */
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'price_in_cents',
        'is_active',
        'is_featured',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'price_in_cents' => 'integer',
            'is_active' => 'boolean',
            'is_featured' => 'boolean',
        ];
    }

    public function store(): BelongsTo
    {
        return $this->belongsTo(Store::class);
    }

    public function files(): HasMany
    {
        return $this->hasMany(DigitalProductFile::class);
    }
}
