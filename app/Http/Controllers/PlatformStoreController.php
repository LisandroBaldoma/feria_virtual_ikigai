<?php

namespace App\Http\Controllers;

use App\Models\Store;
use Inertia\Inertia;
use Inertia\Response;

class PlatformStoreController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('platform-stores/index', [
            'stores' => Store::query()
                ->with('user:id,name,last_name,email')
                ->latest()
                ->get()
                ->map(fn (Store $store) => [
                    'id' => $store->id,
                    'title' => $store->title,
                    'subdomain' => $store->subdomain,
                    'providerName' => trim("{$store->user->name} {$store->user->last_name}"),
                    'providerEmail' => $store->user->email,
                    'hasPaymentMethod' => $store->hasPaymentMethod(),
                    'isApproved' => $store->approved_at !== null,
                    'isSuspended' => $store->suspended_at !== null,
                    'isDeactivated' => $store->deactivated_at !== null,
                    'isPublishable' => $store->isPublishable(),
                ]),
        ]);
    }
}
