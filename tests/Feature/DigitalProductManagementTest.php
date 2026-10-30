<?php

use App\Models\DigitalProduct;
use App\Models\Store;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to login when managing digital products', function () {
    $this->get(route('digital-products.index'))
        ->assertRedirect(route('login'));
});

test('users without a store are redirected to store creation', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('digital-products.index'))
        ->assertRedirect(route('stores.create'));
});

test('a physical store sees the digital products unavailable state and cannot create products', function () {
    $store = Store::factory()->create(['type' => 'physical']);

    $this->actingAs($store->user)
        ->get(route('digital-products.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('digital-products/index')
            ->where('canManageProducts', false)
            ->has('products', 0)
        );

    $this->actingAs($store->user)
        ->post(route('digital-products.store'), [
            'name' => 'Guía digital',
            'price' => '10.00',
        ])
        ->assertForbidden();
});

test('a digital store provider can create and update products', function () {
    $store = Store::factory()->create(['type' => 'digital']);

    $this->actingAs($store->user)
        ->post(route('digital-products.store'), [
            'name' => 'Guía de bordado',
            'description' => 'Primeros puntos y materiales.',
            'price' => '12.50',
            'is_active' => '1',
            'is_featured' => '1',
        ])
        ->assertRedirect(route('digital-products.index'));

    $product = DigitalProduct::query()->whereBelongsTo($store)->firstOrFail();

    expect($product)
        ->name->toBe('Guía de bordado')
        ->price_in_cents->toBe(1250)
        ->is_active->toBeTrue()
        ->is_featured->toBeTrue();

    $this->actingAs($store->user)
        ->patch(route('digital-products.update', $product), [
            'name' => 'Guía de bordado avanzada',
            'description' => 'Nuevos puntos y técnicas.',
            'price' => '20.00',
        ])
        ->assertRedirect(route('digital-products.index'));

    expect($product->refresh())
        ->name->toBe('Guía de bordado avanzada')
        ->price_in_cents->toBe(2000)
        ->is_active->toBeFalse()
        ->is_featured->toBeFalse();
});

test('a digital product price must be greater than zero and use no more than two decimal places', function (string $price) {
    $store = Store::factory()->create(['type' => 'digital']);

    $this->actingAs($store->user)
        ->from(route('digital-products.create'))
        ->post(route('digital-products.store'), [
            'name' => 'Guía digital',
            'price' => $price,
        ])
        ->assertRedirect(route('digital-products.create'))
        ->assertSessionHasErrors('price');
})->with(['0', '1.999']);

test('a provider can only access products belonging to their own digital store', function () {
    $ownedStore = Store::factory()->create(['type' => 'digital']);
    $otherProduct = DigitalProduct::factory()->create();

    $this->actingAs($ownedStore->user)
        ->get(route('digital-products.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('digital-products/index')
            ->has('products', 0)
        );

    $this->actingAs($ownedStore->user)
        ->get(route('digital-products.edit', $otherProduct))
        ->assertNotFound();

    $this->actingAs($ownedStore->user)
        ->patch(route('digital-products.update', $otherProduct), [
            'name' => 'Producto ajeno',
            'price' => '20.00',
        ])
        ->assertNotFound();

    expect($otherProduct->refresh()->name)->not->toBe('Producto ajeno');
});
