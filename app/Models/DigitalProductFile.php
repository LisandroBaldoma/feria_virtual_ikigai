<?php

namespace App\Models;

use Database\Factories\DigitalProductFileFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DigitalProductFile extends Model
{
    /** @use HasFactory<DigitalProductFileFactory> */
    use HasFactory;

    protected $fillable = [
        'original_name',
        'path',
        'mime_type',
        'size_in_bytes',
        'removed_at',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'removed_at' => 'datetime',
            'size_in_bytes' => 'integer',
        ];
    }

    public function digitalProduct(): BelongsTo
    {
        return $this->belongsTo(DigitalProduct::class);
    }
}
