<?php

namespace Database\Factories;

use App\Models\DigitalProduct;
use App\Models\DigitalProductFile;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<DigitalProductFile>
 */
class DigitalProductFileFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'digital_product_id' => DigitalProduct::factory(),
            'original_name' => fake()->word().'.pdf',
            'path' => 'digital-product-files/'.fake()->uuid().'.pdf',
            'mime_type' => 'application/pdf',
            'size_in_bytes' => fake()->numberBetween(1, 5 * 1024 * 1024),
        ];
    }
}
