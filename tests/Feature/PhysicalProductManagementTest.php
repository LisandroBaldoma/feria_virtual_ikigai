<?php

use App\Models\PhysicalProduct;
use App\Models\Store;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to login when managing physical products', function () {
    $this->get(route('physical-products.index'))
        ->assertRedirect(route('login'));
});

test('users without a store are redirected to store creation', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('physical-products.index'))
        ->assertRedirect(route('stores.create'));
});

test('a digital store sees the physical products unavailable state and cannot create products', function () {
    $store = Store::factory()->create(['type' => 'digital']);

    $this->actingAs($store->user)
        ->get(route('physical-products.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('physical-products/index')
            ->where('canManageProducts', false)
            ->has('products', 0)
        );

    $this->actingAs($store->user)
        ->post(route('physical-products.store'), [
            'name' => 'Cuenco',
            'price' => 12000,
            'stock' => 3,
        ])
        ->assertForbidden();
});

test('a physical store provider can create and update products', function () {
    $store = Store::factory()->create(['type' => 'physical']);

    $this->actingAs($store->user)
        ->post(route('physical-products.store'), [
            'name' => 'Cuenco de cerámica',
            'description' => 'Hecho a mano.',
            'price' => 12000,
            'stock' => 4,
            'is_active' => '1',
            'is_featured' => '1',
        ])
        ->assertRedirect(route('physical-products.index'));

    $product = PhysicalProduct::query()->whereBelongsTo($store)->firstOrFail();

    expect($product)
        ->name->toBe('Cuenco de cerámica')
        ->price->toBe(12000)
        ->stock->toBe(4)
        ->is_active->toBeTrue()
        ->is_featured->toBeTrue();

    $this->actingAs($store->user)
        ->patch(route('physical-products.update', $product), [
            'name' => 'Cuenco esmaltado',
            'description' => 'Hecho y esmaltado a mano.',
            'price' => 15000,
            'stock' => 0,
        ])
        ->assertRedirect(route('physical-products.index'));

    expect($product->refresh())
        ->name->toBe('Cuenco esmaltado')
        ->price->toBe(15000)
        ->stock->toBe(0)
        ->is_active->toBeFalse()
        ->is_featured->toBeFalse();
});

test('a physical store provider sees product stock and image counts in their list', function () {
    $store = Store::factory()->create(['type' => 'physical']);
    $product = PhysicalProduct::factory()->for($store)->create([
        'price' => 12000,
        'stock' => 4,
        'is_featured' => true,
    ]);
    $product->images()->createMany([
        ['path' => 'physical-product-images/cuenco-1.jpg'],
        ['path' => 'physical-product-images/cuenco-2.jpg'],
    ]);

    $this->actingAs($store->user)
        ->get(route('physical-products.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('physical-products/index')
            ->where('canManageProducts', true)
            ->has('products', 1)
            ->where('products.0.id', $product->id)
            ->where('products.0.price', 12000)
            ->where('products.0.stock', 4)
            ->where('products.0.images_count', 2)
        );
});

test('a physical product price and stock must be valid integers', function (mixed $price, mixed $stock, string $field) {
    $store = Store::factory()->create(['type' => 'physical']);

    $this->actingAs($store->user)
        ->from(route('physical-products.create'))
        ->post(route('physical-products.store'), [
            'name' => 'Cuenco',
            'price' => $price,
            'stock' => $stock,
        ])
        ->assertRedirect(route('physical-products.create'))
        ->assertSessionHasErrors($field);
})->with([
    'price cannot be zero' => [0, 1, 'price'],
    'price cannot have decimals' => ['12.50', 1, 'price'],
    'stock cannot be negative' => [100, -1, 'stock'],
    'stock cannot have decimals' => [100, '1.5', 'stock'],
]);

test('a provider can only access products belonging to their own physical store', function () {
    $ownedStore = Store::factory()->create(['type' => 'physical']);
    $otherProduct = PhysicalProduct::factory()->create();

    $this->actingAs($ownedStore->user)
        ->get(route('physical-products.edit', $otherProduct))
        ->assertNotFound();

    $this->actingAs($ownedStore->user)
        ->patch(route('physical-products.update', $otherProduct), [
            'name' => 'Producto ajeno',
            'price' => 100,
            'stock' => 1,
        ])
        ->assertNotFound();

    expect($otherProduct->refresh()->name)->not->toBe('Producto ajeno');
});
