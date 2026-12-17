<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePhysicalProductRequest;
use App\Http\Requests\UpdatePhysicalProductRequest;
use App\Models\PhysicalProduct;
use App\Models\Store;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PhysicalProductController extends Controller
{
    public function index(Request $request): Response|RedirectResponse
    {
        $store = $request->user()->store()->first();

        if ($store === null) {
            return to_route('stores.create');
        }

        if ($store->type !== 'physical') {
            return Inertia::render('physical-products/index', [
                'canManageProducts' => false,
                'products' => [],
            ]);
        }

        return Inertia::render('physical-products/index', [
            'canManageProducts' => true,
            'products' => $store->physicalProducts()
                ->select(['id', 'name', 'price', 'stock', 'is_active', 'is_featured'])
                ->withCount('images')
                ->latest()
                ->get(),
        ]);
    }

    public function create(Request $request): Response
    {
        $this->physicalStore($request);

        return Inertia::render('physical-products/create');
    }

    public function store(StorePhysicalProductRequest $request): RedirectResponse
    {
        $store = $this->physicalStore($request);

        $store->physicalProducts()->create($request->safe()->only([
            'name',
            'description',
            'price',
            'stock',
            'is_active',
            'is_featured',
        ]));

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Producto físico creado.']);

        return to_route('physical-products.index');
    }

    public function edit(Request $request, PhysicalProduct $product): Response
    {
        $store = $this->physicalStore($request);
        $this->ensureProductBelongsToStore($product, $store);

        return Inertia::render('physical-products/edit', [
            'product' => [
                'id' => $product->id,
                'name' => $product->name,
                'description' => $product->description,
                'price' => $product->price,
                'stock' => $product->stock,
                'isActive' => $product->is_active,
                'isFeatured' => $product->is_featured,
                'images' => $product->images()
                    ->oldest()
                    ->get()
                    ->map(fn ($image) => [
                        'id' => $image->id,
                        'url' => Storage::disk('public')->url($image->path),
                    ]),
            ],
        ]);
    }

    public function update(UpdatePhysicalProductRequest $request, PhysicalProduct $product): RedirectResponse
    {
        $store = $this->physicalStore($request);
        $this->ensureProductBelongsToStore($product, $store);

        $product->update($request->safe()->only([
            'name',
            'description',
            'price',
            'stock',
            'is_active',
            'is_featured',
        ]));

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Producto físico actualizado.']);

        return to_route('physical-products.index');
    }

    private function physicalStore(Request $request): Store
    {
        $store = $request->user()->store()->firstOrFail();

        abort_unless($store->type === 'physical', 403);

        return $store;
    }

    private function ensureProductBelongsToStore(PhysicalProduct $product, Store $store): void
    {
        abort_unless($product->store_id === $store->id, 404);
    }
}
