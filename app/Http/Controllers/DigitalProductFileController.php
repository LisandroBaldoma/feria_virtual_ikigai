<?php

namespace App\Http\Controllers;

use App\Http\Requests\ReplaceDigitalProductFileRequest;
use App\Http\Requests\StoreDigitalProductFileRequest;
use App\Models\DigitalProduct;
use App\Models\DigitalProductFile;
use App\Models\Store;
use App\Support\PrivateFileStorage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class DigitalProductFileController extends Controller
{
    public function __construct(private PrivateFileStorage $privateFileStorage) {}

    public function store(StoreDigitalProductFileRequest $request, DigitalProduct $product): RedirectResponse
    {
        $store = $this->digitalStore($request);
        $this->ensureProductBelongsToStore($product, $store);

        DB::transaction(function () use ($request, $product, $store): void {
            $lockedProduct = DigitalProduct::query()->lockForUpdate()->findOrFail($product->id);
            $this->ensureProductBelongsToStore($lockedProduct, $store);

            if ($lockedProduct->files()->whereNull('removed_at')->count() >= 5) {
                throw ValidationException::withMessages([
                    'file' => 'El producto ya tiene el máximo de cinco archivos.',
                ]);
            }

            $uploadedFile = $request->file('file');
            $path = $this->privateFileStorage->store($uploadedFile, 'digital-product-files');

            $lockedProduct->files()->create([
                'original_name' => $uploadedFile->getClientOriginalName(),
                'path' => $path,
                'mime_type' => $uploadedFile->getMimeType() ?? 'application/octet-stream',
                'size_in_bytes' => $uploadedFile->getSize(),
            ]);
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Archivo agregado.']);

        return to_route('digital-products.edit', $product);
    }

    public function update(ReplaceDigitalProductFileRequest $request, DigitalProduct $product, DigitalProductFile $file): RedirectResponse
    {
        $store = $this->digitalStore($request);
        $this->ensureProductBelongsToStore($product, $store);
        $this->ensureFileBelongsToProduct($file, $product);

        $uploadedFile = $request->file('file');
        $path = $this->privateFileStorage->store($uploadedFile, 'digital-product-files');
        $previousPath = $file->path;

        $file->update([
            'original_name' => $uploadedFile->getClientOriginalName(),
            'path' => $path,
            'mime_type' => $uploadedFile->getMimeType() ?? 'application/octet-stream',
            'size_in_bytes' => $uploadedFile->getSize(),
        ]);

        Storage::disk('local')->delete($previousPath);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Archivo reemplazado.']);

        return to_route('digital-products.edit', $product);
    }

    public function destroy(Request $request, DigitalProduct $product, DigitalProductFile $file): RedirectResponse
    {
        $store = $this->digitalStore($request);
        $this->ensureProductBelongsToStore($product, $store);
        $this->ensureFileBelongsToProduct($file, $product);

        $file->update(['removed_at' => now()]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Archivo retirado de la publicación.']);

        return to_route('digital-products.edit', $product);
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

    private function ensureFileBelongsToProduct(DigitalProductFile $file, DigitalProduct $product): void
    {
        abort_unless($file->digital_product_id === $product->id && $file->removed_at === null, 404);
    }
}
