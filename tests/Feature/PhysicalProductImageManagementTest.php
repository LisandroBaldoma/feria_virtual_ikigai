<?php

use App\Models\PhysicalProduct;
use App\Models\PhysicalProductImage;
use App\Models\Store;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

test('a physical store provider can add a valid image to their product', function () {
    Storage::fake('public');
    $product = PhysicalProduct::factory()->create();

    $this->actingAs($product->store->user)
        ->post(route('physical-product-images.store', $product), [
            'image' => UploadedFile::fake()->image('cuenco.jpg'),
        ])
        ->assertRedirect(route('physical-products.edit', $product))
        ->assertSessionHasNoErrors();

    $image = PhysicalProductImage::query()->whereBelongsTo($product, 'physicalProduct')->sole();

    Storage::disk('public')->assertExists($image->path);
});

test('a product cannot have more than five images', function () {
    Storage::fake('public');
    $product = PhysicalProduct::factory()->create();
    PhysicalProductImage::factory()->count(5)->for($product, 'physicalProduct')->create();

    $this->actingAs($product->store->user)
        ->from(route('physical-products.edit', $product))
        ->post(route('physical-product-images.store', $product), [
            'image' => UploadedFile::fake()->image('extra.jpg'),
        ])
        ->assertRedirect(route('physical-products.edit', $product))
        ->assertSessionHasErrors('image');

    expect(PhysicalProductImage::query()->whereBelongsTo($product, 'physicalProduct')->count())->toBe(5);
});

test('an uploaded image must use an accepted format and be at most two megabytes', function (UploadedFile $image) {
    $product = PhysicalProduct::factory()->create();

    $this->actingAs($product->store->user)
        ->from(route('physical-products.edit', $product))
        ->post(route('physical-product-images.store', $product), ['image' => $image])
        ->assertRedirect(route('physical-products.edit', $product))
        ->assertSessionHasErrors('image');
})->with([
    'unsupported format' => fn () => UploadedFile::fake()->image('image.gif'),
    'oversized image' => fn () => UploadedFile::fake()->image('large.jpg')->size(2049),
]);

test('a digital store provider cannot manage physical product images', function () {
    $store = Store::factory()->create(['type' => 'digital']);
    $product = PhysicalProduct::factory()->create();

    $this->actingAs($store->user)
        ->post(route('physical-product-images.store', $product), [
            'image' => UploadedFile::fake()->image('cuenco.jpg'),
        ])
        ->assertForbidden();
});

test('a provider cannot manage images of a product from another store', function () {
    $ownedStore = Store::factory()->create(['type' => 'physical']);
    $otherProduct = PhysicalProduct::factory()->create();

    $this->actingAs($ownedStore->user)
        ->post(route('physical-product-images.store', $otherProduct), [
            'image' => UploadedFile::fake()->image('cuenco.jpg'),
        ])
        ->assertNotFound();
});

test('removing an image deletes it from the public disk', function () {
    Storage::fake('public');
    $product = PhysicalProduct::factory()->create();
    $image = PhysicalProductImage::factory()->for($product, 'physicalProduct')->create([
        'path' => 'physical-product-images/cuenco.jpg',
    ]);
    Storage::disk('public')->put($image->path, 'image content');

    $this->actingAs($product->store->user)
        ->delete(route('physical-product-images.destroy', [$product, $image]))
        ->assertRedirect(route('physical-products.edit', $product));

    $this->assertModelMissing($image);
    Storage::disk('public')->assertMissing('physical-product-images/cuenco.jpg');
});
