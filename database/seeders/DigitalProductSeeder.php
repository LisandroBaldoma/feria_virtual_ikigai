<?php

namespace Database\Seeders;

use App\Models\DigitalProduct;
use App\Models\Store;
use Illuminate\Database\Seeder;

class DigitalProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Store::query()
            ->where('type', 'digital')
            ->each(fn (Store $store) => DigitalProduct::factory()->for($store)->create());
    }
}
