<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreDigitalProductRequest;
use App\Http\Requests\UpdateDigitalProductRequest;
use App\Models\DigitalProduct;
use App\Models\Store;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DigitalProductController extends Controller
{
    public function index(Request $request): Response|RedirectResponse
    {
        $store = $request->user()->store()->first();

        if ($store === null) {
            return to_route('stores.create');
        }

        if ($store->type !== 'digital') {
            return Inertia::render('digital-products/index', [
                'canManageProducts' => false,
                'products' => [],
            ]);
        }

        return Inertia::render('digital-products/index', [
            'canManageProducts' => true,
            'products' => $store->digitalProducts()
                ->select(['id', 'name', 'price_in_cents', 'is_active', 'is_featured'])
                ->withCount([
                    'files as files_count' => fn ($query) => $query->whereNull('removed_at'),
                ])
                ->latest()
                ->get(),
        ]);
    }

    public function create(Request $request): Response
    {
        $this->digitalStore($request);

        return Inertia::render('digital-products/create');
    }

    public function store(StoreDigitalProductRequest $request): RedirectResponse
    {
        $store = $this->digitalStore($request);

        $store->digitalProducts()->create(
            $this->productAttributes($request->safe()->only([
                'name',
                'description',
                'price',
                'is_active',
                'is_featured',
            ])),
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Producto digital creado.']);

        return to_route('digital-products.index');
    }

    public function edit(Request $request, DigitalProduct $product): Response
    {
        $store = $this->digitalStore($request);
        $this->ensureProductBelongsToStore($product, $store);

        return Inertia::render('digital-products/edit', [
            'product' => [
                'id' => $product->id,
                'name' => $product->name,
                'description' => $product->description,
                'priceInCents' => $product->price_in_cents,
                'isActive' => $product->is_active,
                'isFeatured' => $product->is_featured,
                'files' => $product->files()
                    ->whereNull('removed_at')
                    ->oldest()
                    ->get(['id', 'original_name', 'mime_type', 'size_in_bytes']),
            ],
        ]);
    }

    public function update(UpdateDigitalProductRequest $request, DigitalProduct $product): RedirectResponse
    {
        $store = $this->digitalStore($request);
        $this->ensureProductBelongsToStore($product, $store);

        $product->update(
            $this->productAttributes($request->safe()->only([
                'name',
                'description',
                'price',
                'is_active',
                'is_featured',
            ])),
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Producto digital actualizado.']);

        return to_route('digital-products.index');
    }

    private function digitalStore(Request $request): Store
    {
        $store = $request->user()->store()->firstOrFail();

        abort_unless($store->type === 'digital', 403);

        return $store;
    }

    private function ensureProductBelongsToStore(DigitalProduct $product, Store $store): void
    {
        abort_unless($product->store_id === $store->id, 404);
    }

    /**
     * @param  array{name: string, description: string|null, price: string, is_active: bool, is_featured: bool}  $attributes
     * @return array{name: string, description: string|null, price_in_cents: int, is_active: bool, is_featured: bool}
     */
    private function productAttributes(array $attributes): array
    {
        [$whole, $decimal] = array_pad(explode('.', $attributes['price'], 2), 2, '');

        return [
            'name' => $attributes['name'],
            'description' => $attributes['description'],
            'price_in_cents' => ((int) $whole * 100) + (int) str_pad($decimal, 2, '0'),
            'is_active' => $attributes['is_active'],
            'is_featured' => $attributes['is_featured'],
        ];
    }
}
