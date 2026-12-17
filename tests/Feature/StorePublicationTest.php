<?php

use App\Models\Store;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to login when managing store publication', function () {
    $this->get(route('platform-stores.index'))
        ->assertRedirect(route('login'));
});

test('users who do not own the platform cannot manage store publication', function () {
    $store = Store::factory()->create(['transfer_alias' => 'feria.ikigai']);
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get(route('platform-stores.index'))
        ->assertForbidden();

    $this->actingAs($user)
        ->post(route('platform-stores.approve', $store))
        ->assertForbidden();
});

test('the platform owner sees store payment methods and publication status', function () {
    $store = Store::factory()->create([
        'title' => 'Taller Raíz',
        'subdomain' => 'taller-raiz',
        'transfer_alias' => 'feria.ikigai',
        'approved_at' => now(),
    ]);

    $this->actingAs(User::factory()->platformOwner()->create())
        ->get(route('platform-stores.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('platform-stores/index')
            ->has('stores', 1)
            ->where('stores.0.id', $store->id)
            ->where('stores.0.hasPaymentMethod', true)
            ->where('stores.0.isPublishable', true)
        );
});

test('the platform owner can approve suspend restore deactivate and activate a store', function () {
    $owner = User::factory()->platformOwner()->create();
    $store = Store::factory()->create(['transfer_alias' => 'feria.ikigai']);

    $this->actingAs($owner)
        ->post(route('platform-stores.approve', $store))
        ->assertRedirect(route('platform-stores.index'));

    expect($store->refresh()->isPublishable())->toBeTrue();

    $this->actingAs($owner)
        ->post(route('platform-stores.suspend', $store))
        ->assertRedirect(route('platform-stores.index'));

    expect($store->refresh()->suspended_at)->not->toBeNull();
    expect($store->isPublishable())->toBeFalse();

    $this->actingAs($owner)
        ->post(route('platform-stores.restore', $store))
        ->assertRedirect(route('platform-stores.index'));

    expect($store->refresh()->isPublishable())->toBeTrue();

    $this->actingAs($owner)
        ->post(route('platform-stores.deactivate', $store))
        ->assertRedirect(route('platform-stores.index'));

    expect($store->refresh()->deactivated_at)->not->toBeNull();
    expect($store->isPublishable())->toBeFalse();

    $this->actingAs($owner)
        ->post(route('platform-stores.activate', $store))
        ->assertRedirect(route('platform-stores.index'));

    expect($store->refresh()->deactivated_at)->toBeNull();
    expect($store->isPublishable())->toBeTrue();
});

test('a store without an alias cannot be approved', function () {
    $owner = User::factory()->platformOwner()->create();
    $store = Store::factory()->create();

    $this->actingAs($owner)
        ->from(route('platform-stores.index'))
        ->post(route('platform-stores.approve', $store))
        ->assertRedirect(route('platform-stores.index'))
        ->assertSessionHasErrors('store');

    expect($store->refresh()->approved_at)->toBeNull();
});

test('only an approved active store can be suspended or restored', function () {
    $owner = User::factory()->platformOwner()->create();
    $store = Store::factory()->create(['transfer_alias' => 'feria.ikigai']);

    $this->actingAs($owner)
        ->from(route('platform-stores.index'))
        ->post(route('platform-stores.suspend', $store))
        ->assertRedirect(route('platform-stores.index'))
        ->assertSessionHasErrors('store');

    $store->update(['approved_at' => now(), 'deactivated_at' => now()]);

    $this->actingAs($owner)
        ->from(route('platform-stores.index'))
        ->post(route('platform-stores.restore', $store))
        ->assertRedirect(route('platform-stores.index'))
        ->assertSessionHasErrors('store');
});
