<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateStorePaymentMethodRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StorePaymentMethodController extends Controller
{
    public function edit(Request $request): Response|RedirectResponse
    {
        $store = $request->user()->store()->first();

        if ($store === null) {
            return to_route('stores.create');
        }

        return Inertia::render('payment-methods/edit', [
            'store' => [
                'transferAlias' => $store->transfer_alias,
                'isApproved' => $store->approved_at !== null,
                'isSuspended' => $store->suspended_at !== null,
                'isDeactivated' => $store->deactivated_at !== null,
                'isPublishable' => $store->isPublishable(),
            ],
        ]);
    }

    public function update(UpdateStorePaymentMethodRequest $request): RedirectResponse
    {
        $request->user()->store()->firstOrFail()->update(
            $request->safe()->only('transfer_alias'),
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Configuración de cobros actualizada.']);

        return to_route('payment-methods.edit');
    }
}
