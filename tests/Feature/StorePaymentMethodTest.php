<?php

use App\Models\Store;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to login when configuring payment methods', function () {
    $this->get(route('payment-methods.edit'))
        ->assertRedirect(route('login'));
});

test('users without a store are redirected to store creation', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('payment-methods.edit'))
        ->assertRedirect(route('stores.create'));
});

test('a provider can configure and clear their transfer alias', function () {
    $store = Store::factory()->create();

    $this->actingAs($store->user)
        ->patch(route('payment-methods.update'), ['transfer_alias' => 'feria.ikigai'])
        ->assertRedirect(route('payment-methods.edit'));

    expect($store->refresh()->transfer_alias)->toBe('feria.ikigai');
    expect($store->hasPaymentMethod())->toBeTrue();
    expect($store->isPublishable())->toBeFalse();

    $this->actingAs($store->user)
        ->patch(route('payment-methods.update'), ['transfer_alias' => ''])
        ->assertRedirect(route('payment-methods.edit'));

    expect($store->refresh()->transfer_alias)->toBeNull();
});

test('the payment method page shares the provider publication status', function () {
    $store = Store::factory()->create([
        'transfer_alias' => 'feria.ikigai',
        'approved_at' => now(),
    ]);

    $this->actingAs($store->user)
        ->get(route('payment-methods.edit'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('payment-methods/edit')
            ->where('store.transferAlias', 'feria.ikigai')
            ->where('store.isPublishable', true)
        );
});

test('a transfer alias may not exceed one hundred characters', function () {
    $store = Store::factory()->create();

    $this->actingAs($store->user)
        ->from(route('payment-methods.edit'))
        ->patch(route('payment-methods.update'), ['transfer_alias' => str_repeat('a', 101)])
        ->assertRedirect(route('payment-methods.edit'))
        ->assertSessionHasErrors('transfer_alias');
});
