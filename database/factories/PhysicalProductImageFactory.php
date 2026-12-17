<?php

namespace Database\Factories;

use App\Models\PhysicalProduct;
use App\Models\PhysicalProductImage;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PhysicalProductImage>
 */
class PhysicalProductImageFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'physical_product_id' => PhysicalProduct::factory(),
            'path' => 'physical-product-images/'.fake()->unique()->uuid().'.jpg',
        ];
    }
}
