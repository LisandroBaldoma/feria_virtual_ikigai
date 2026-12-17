<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePhysicalProductImageRequest;
use App\Models\PhysicalProduct;
use App\Models\PhysicalProductImage;
use App\Models\Store;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class PhysicalProductImageController extends Controller
{
    public function store(StorePhysicalProductImageRequest $request, PhysicalProduct $product): RedirectResponse
    {
        $store = $this->physicalStore($request);
        $this->ensureProductBelongsToStore($product, $store);

        DB::transaction(function () use ($request, $product, $store): void {
            $lockedProduct = PhysicalProduct::query()->lockForUpdate()->findOrFail($product->id);
            $this->ensureProductBelongsToStore($lockedProduct, $store);

            if ($lockedProduct->images()->count() >= 5) {
                throw ValidationException::withMessages([
                    'image' => 'El producto ya tiene el máximo de cinco imágenes.',
                ]);
            }

            /** @var UploadedFile $image */
            $image = $request->file('image');
            $path = Storage::disk('public')->putFileAs(
                'physical-product-images',
                $image->getPathname(),
                $image->hashName(),
            );

            $lockedProduct->images()->create(['path' => $path]);
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Imagen agregada.']);

        return to_route('physical-products.edit', $product);
    }

    public function destroy(Request $request, PhysicalProduct $product, PhysicalProductImage $image): RedirectResponse
    {
        $store = $this->physicalStore($request);
        $this->ensureProductBelongsToStore($product, $store);
        $this->ensureImageBelongsToProduct($image, $product);

        Storage::disk('public')->delete($image->path);
        $image->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Imagen retirada.']);

        return to_route('physical-products.edit', $product);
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

    private function ensureImageBelongsToProduct(PhysicalProductImage $image, PhysicalProduct $product): void
    {
        abort_unless($image->physical_product_id === $product->id, 404);
    }
}
