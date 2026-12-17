<?php

namespace App\Models;

use Database\Factories\StoreFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Store extends Model
{
    /** @use HasFactory<StoreFactory> */
    use HasFactory;

    protected $fillable = [
        'category_id',
        'title',
        'description',
        'subdomain',
        'type',
        'profile_image_path',
        'transfer_alias',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'approved_at' => 'datetime',
            'suspended_at' => 'datetime',
            'deactivated_at' => 'datetime',
        ];
    }

    public function hasPaymentMethod(): bool
    {
        return filled($this->transfer_alias);
    }

    public function isPublishable(): bool
    {
        return $this->approved_at !== null
            && $this->hasPaymentMethod()
            && $this->suspended_at === null
            && $this->deactivated_at === null;
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function digitalProducts(): HasMany
    {
        return $this->hasMany(DigitalProduct::class);
    }

    public function physicalProducts(): HasMany
    {
        return $this->hasMany(PhysicalProduct::class);
    }
}
