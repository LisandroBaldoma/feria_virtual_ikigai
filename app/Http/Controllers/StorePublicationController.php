<?php

namespace App\Http\Controllers;

use App\Models\Store;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class StorePublicationController extends Controller
{
    public function approve(Request $request, Store $store): RedirectResponse
    {
        $this->ensurePaymentMethod($store);

        if ($store->deactivated_at !== null) {
            throw ValidationException::withMessages([
                'store' => 'Una tienda desactivada no puede aprobarse.',
            ]);
        }

        $store->approved_at = now();
        $store->save();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Tienda aprobada.']);

        return to_route('platform-stores.index');
    }

    public function suspend(Request $request, Store $store): RedirectResponse
    {
        if ($store->approved_at === null || $store->deactivated_at !== null) {
            throw ValidationException::withMessages([
                'store' => 'Solo puede suspenderse una tienda aprobada y activa.',
            ]);
        }

        $store->suspended_at = now();
        $store->save();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Tienda suspendida.']);

        return to_route('platform-stores.index');
    }

    public function restore(Request $request, Store $store): RedirectResponse
    {
        if ($store->suspended_at === null || $store->deactivated_at !== null) {
            throw ValidationException::withMessages([
                'store' => 'Solo puede reactivarse una tienda suspendida y no desactivada.',
            ]);
        }

        $store->suspended_at = null;
        $store->save();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Suspensión de tienda retirada.']);

        return to_route('platform-stores.index');
    }

    public function deactivate(Request $request, Store $store): RedirectResponse
    {
        $store->deactivated_at = now();
        $store->save();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Tienda desactivada.']);

        return to_route('platform-stores.index');
    }

    public function activate(Request $request, Store $store): RedirectResponse
    {
        $store->deactivated_at = null;
        $store->save();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Tienda activada.']);

        return to_route('platform-stores.index');
    }

    private function ensurePaymentMethod(Store $store): void
    {
        if (! $store->hasPaymentMethod()) {
            throw ValidationException::withMessages([
                'store' => 'La tienda debe configurar un alias de transferencia antes de aprobarse.',
            ]);
        }
    }
}
