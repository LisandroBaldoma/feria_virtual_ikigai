<?php

use App\Models\DigitalProduct;
use App\Models\DigitalProductFile;
use App\Models\Store;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

test('the digital product list shows the count of current files for each product', function () {
    $store = Store::factory()->create(['type' => 'digital']);
    $productWithoutFiles = DigitalProduct::factory()->for($store)->create([
        'created_at' => now()->subMinute(),
    ]);
    $productWithFiles = DigitalProduct::factory()->for($store)->create([
        'created_at' => now(),
    ]);
    DigitalProductFile::factory()->count(2)->for($productWithFiles, 'digitalProduct')->create();
    DigitalProductFile::factory()->for($productWithFiles, 'digitalProduct')->create([
        'removed_at' => now(),
    ]);

    $this->actingAs($store->user)
        ->get(route('digital-products.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('digital-products/index')
            ->has('products', 2)
            ->where('products.0.id', $productWithFiles->id)
            ->where('products.0.files_count', 2)
            ->where('products.1.id', $productWithoutFiles->id)
            ->where('products.1.files_count', 0)
        );
});

test('a digital store provider can add a valid file to their product', function () {
    Storage::fake('local');
    $product = DigitalProduct::factory()->create();
    $file = UploadedFile::fake()->create('guia.pdf', 256, 'application/pdf');

    $this->actingAs($product->store->user)
        ->post(route('digital-product-files.store', $product), ['file' => $file])
        ->assertRedirect(route('digital-products.edit', $product))
        ->assertSessionHasNoErrors();

    $productFile = DigitalProductFile::query()->whereBelongsTo($product)->sole();

    expect($productFile)
        ->original_name->toBe('guia.pdf')
        ->mime_type->toBe('application/pdf')
        ->size_in_bytes->toBeGreaterThan(0)
        ->removed_at->toBeNull();

    Storage::disk('local')->assertExists($productFile->path);
});

test('a product cannot have more than five current files', function () {
    Storage::fake('local');
    $product = DigitalProduct::factory()->create();
    DigitalProductFile::factory()->count(5)->for($product, 'digitalProduct')->create();

    $this->actingAs($product->store->user)
        ->from(route('digital-products.edit', $product))
        ->post(route('digital-product-files.store', $product), [
            'file' => UploadedFile::fake()->create('extra.pdf', 256, 'application/pdf'),
        ])
        ->assertRedirect(route('digital-products.edit', $product))
        ->assertSessionHasErrors('file');

    expect(DigitalProductFile::query()->whereBelongsTo($product)->count())->toBe(5);
});

test('an uploaded file must use an accepted format and be at most five megabytes', function (UploadedFile $file) {
    $product = DigitalProduct::factory()->create();

    $this->actingAs($product->store->user)
        ->from(route('digital-products.edit', $product))
        ->post(route('digital-product-files.store', $product), ['file' => $file])
        ->assertRedirect(route('digital-products.edit', $product))
        ->assertSessionHasErrors('file');
})->with([
    'unsupported format' => fn () => UploadedFile::fake()->create('program.exe', 10, 'application/octet-stream'),
    'oversized file' => fn () => UploadedFile::fake()->create('large.pdf', 5121, 'application/pdf'),
]);

test('a physical store provider cannot manage digital product files', function () {
    $store = Store::factory()->create(['type' => 'physical']);
    $product = DigitalProduct::factory()->create();

    $this->actingAs($store->user)
        ->post(route('digital-product-files.store', $product), [
            'file' => UploadedFile::fake()->create('guide.pdf', 256, 'application/pdf'),
        ])
        ->assertForbidden();
});

test('a provider cannot manage files of a product from another store', function () {
    $ownedStore = Store::factory()->create(['type' => 'digital']);
    $otherProduct = DigitalProduct::factory()->create();

    $this->actingAs($ownedStore->user)
        ->post(route('digital-product-files.store', $otherProduct), [
            'file' => UploadedFile::fake()->create('guide.pdf', 256, 'application/pdf'),
        ])
        ->assertNotFound();
});

test('a provider can replace a current file', function () {
    Storage::fake('local');
    $product = DigitalProduct::factory()->create();
    $productFile = DigitalProductFile::factory()->for($product, 'digitalProduct')->create([
        'original_name' => 'version-one.pdf',
        'path' => 'digital-product-files/version-one.pdf',
    ]);
    Storage::disk('local')->put($productFile->path, 'version one');

    $this->actingAs($product->store->user)
        ->post(route('digital-product-files.update', [$product, $productFile]), [
            '_method' => 'PUT',
            'file' => UploadedFile::fake()->create('version-two.pdf', 256, 'application/pdf'),
        ])
        ->assertRedirect(route('digital-products.edit', $product));

    expect($productFile->refresh())
        ->original_name->toBe('version-two.pdf')
        ->path->not->toBe('digital-product-files/version-one.pdf');

    Storage::disk('local')->assertMissing('digital-product-files/version-one.pdf');
    Storage::disk('local')->assertExists($productFile->path);
});

test('retiring a file preserves its stored file for purchase history', function () {
    Storage::fake('local');
    $product = DigitalProduct::factory()->create();
    $productFile = DigitalProductFile::factory()->for($product, 'digitalProduct')->create();
    Storage::disk('local')->put($productFile->path, 'purchased content');

    $this->actingAs($product->store->user)
        ->delete(route('digital-product-files.destroy', [$product, $productFile]))
        ->assertRedirect(route('digital-products.edit', $product));

    expect($productFile->refresh()->removed_at)->not->toBeNull();
    Storage::disk('local')->assertExists($productFile->path);
});
