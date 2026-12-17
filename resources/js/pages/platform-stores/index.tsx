import { Form, Head } from '@inertiajs/react';
import { Check, CircleOff, Pause, Play, Store } from 'lucide-react';
import StorePublicationController from '@/actions/App/Http/Controllers/StorePublicationController';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import owner from '@/routes/owner';
import platformStores from '@/routes/platform-stores';

type StoreItem = {
    id: number;
    title: string;
    subdomain: string;
    providerName: string;
    providerEmail: string;
    hasPaymentMethod: boolean;
    isApproved: boolean;
    isSuspended: boolean;
    isDeactivated: boolean;
    isPublishable: boolean;
};

type Props = {
    stores: StoreItem[];
};

function StoreActions({ store }: { store: StoreItem }) {
    if (store.isDeactivated) {
        return (
            <Form {...StorePublicationController.activate.form(store.id)}>
                {({ processing }) => (
                    <Button size="sm" disabled={processing}>
                        <Play />
                        Activar
                    </Button>
                )}
            </Form>
        );
    }

    return (
        <div className="flex flex-wrap gap-2">
            {!store.isApproved && store.hasPaymentMethod && (
                <Form {...StorePublicationController.approve.form(store.id)}>
                    {({ processing }) => (
                        <Button size="sm" disabled={processing}>
                            <Check />
                            Aprobar
                        </Button>
                    )}
                </Form>
            )}
            {store.isSuspended ? (
                <Form {...StorePublicationController.restore.form(store.id)}>
                    {({ processing }) => (
                        <Button
                            size="sm"
                            variant="outline"
                            disabled={processing}
                        >
                            <Play />
                            Reactivar
                        </Button>
                    )}
                </Form>
            ) : (
                <Form {...StorePublicationController.suspend.form(store.id)}>
                    {({ processing }) => (
                        <Button
                            size="sm"
                            variant="outline"
                            disabled={processing}
                        >
                            <Pause />
                            Suspender
                        </Button>
                    )}
                </Form>
            )}
            <Form {...StorePublicationController.deactivate.form(store.id)}>
                {({ processing }) => (
                    <Button
                        size="sm"
                        variant="destructive"
                        disabled={processing}
                        onClick={(event) => {
                            if (
                                !window.confirm(
                                    '¿Querés desactivar esta tienda? Podrás activarla nuevamente más adelante.',
                                )
                            ) {
                                event.preventDefault();
                            }
                        }}
                    >
                        <CircleOff />
                        Desactivar
                    </Button>
                )}
            </Form>
        </div>
    );
}

function StoreStatus({ store }: { store: StoreItem }) {
    if (store.isDeactivated) {
        return <Badge variant="destructive">Desactivada</Badge>;
    }

    if (store.isSuspended) {
        return <Badge variant="outline">Suspendida</Badge>;
    }

    if (store.isPublishable) {
        return <Badge variant="secondary">Lista para publicación</Badge>;
    }

    if (!store.hasPaymentMethod) {
        return <Badge variant="outline">Sin alias configurado</Badge>;
    }

    return <Badge variant="outline">Pendiente de aprobación</Badge>;
}

export default function PlatformStoresIndex({ stores }: Props) {
    return (
        <>
            <Head title="Administración de tiendas" />

            <div className="mx-auto w-full max-w-6xl space-y-8 p-4 md:p-6">
                <div>
                    <p className="text-sm font-medium text-primary">
                        Administración global
                    </p>
                    <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                        Tiendas y publicación
                    </h1>
                    <p className="text-muted-foreground mt-2">
                        Revisá los medios de cobro y el estado de publicación de
                        cada tienda.
                    </p>
                </div>

                {stores.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
                            <div className="bg-muted flex size-12 items-center justify-center rounded-xl">
                                <Store className="text-muted-foreground size-6" />
                            </div>
                            <div>
                                <p className="font-medium">
                                    Todavía no hay tiendas registradas
                                </p>
                                <p className="text-muted-foreground mt-1 text-sm">
                                    Las tiendas aparecerán aquí para su revisión
                                    cuando los proveedores las creen.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {stores.map((store) => (
                            <Card key={store.id}>
                                <CardHeader className="gap-4">
                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                        <div>
                                            <CardTitle>{store.title}</CardTitle>
                                            <CardDescription className="mt-1">
                                                {store.subdomain}
                                            </CardDescription>
                                        </div>
                                        <StoreStatus store={store} />
                                    </div>
                                    <div className="text-muted-foreground grid gap-1 text-sm">
                                        <p>
                                            Proveedor: {store.providerName} (
                                            {store.providerEmail})
                                        </p>
                                        <p>
                                            Transferencias:{' '}
                                            {store.hasPaymentMethod
                                                ? 'alias configurado'
                                                : 'sin alias'}
                                        </p>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <StoreActions store={store} />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

PlatformStoresIndex.layout = {
    breadcrumbs: [
        {
            title: 'Panel de la plataforma',
            href: owner.dashboard(),
        },
        {
            title: 'Tiendas y publicación',
            href: platformStores.index(),
        },
    ],
};
