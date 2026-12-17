import { Head, Link } from '@inertiajs/react';
import {
    Archive,
    ArrowRight,
    Boxes,
    CircleCheck,
    Clock3,
    FileText,
    Landmark,
    Settings,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import digitalProducts from '@/routes/digital-products';
import paymentMethods from '@/routes/payment-methods';
import physicalProducts from '@/routes/physical-products';
import stores from '@/routes/stores';
import vendor from '@/routes/vendor';

type Props = {
    store: {
        title: string;
        subdomain: string;
        type: 'physical' | 'digital';
        category: string;
        isApproved: boolean;
        hasPaymentMethod: boolean;
        isSuspended: boolean;
        isDeactivated: boolean;
        isPublishable: boolean;
        profileImageUrl: string | null;
    };
};

const futureAreas = [
    {
        title: 'Ventas',
        description: 'Consultá pedidos, cobros y ventas de tu tienda.',
        icon: FileText,
    },
];

function publicationStatus(store: Props['store']): string {
    if (store.isDeactivated) {
        return 'Tienda desactivada';
    }

    if (store.isSuspended) {
        return 'Tienda suspendida';
    }

    if (store.isPublishable) {
        return 'Lista para publicación';
    }

    if (!store.hasPaymentMethod) {
        return 'Falta configurar cobros';
    }

    return store.isApproved
        ? 'Pendiente de publicación'
        : 'Pendiente de aprobación';
}

export default function VendorDashboard({ store }: Props) {
    const storeType =
        store.type === 'physical' ? 'Productos físicos' : 'Productos digitales';

    return (
        <>
            <Head title="Panel de proveedor" />

            <div className="mx-auto w-full max-w-6xl space-y-8 p-4 md:p-6">
                <section className="bg-card overflow-hidden rounded-2xl border shadow-sm">
                    <div className="bg-primary px-6 py-8 text-primary-foreground md:px-8">
                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-4">
                                {store.profileImageUrl ? (
                                    <img
                                        src={store.profileImageUrl}
                                        alt="Imagen de perfil de la tienda"
                                        className="size-16 rounded-2xl object-cover ring-2 ring-primary-foreground/30"
                                    />
                                ) : (
                                    <div className="flex size-16 items-center justify-center rounded-2xl bg-primary-foreground/15 text-xl font-semibold">
                                        {store.title.slice(0, 1).toUpperCase()}
                                    </div>
                                )}
                                <div>
                                    <p className="text-sm text-primary-foreground/75">
                                        Panel de proveedor
                                    </p>
                                    <h1 className="text-2xl font-semibold tracking-tight">
                                        {store.title}
                                    </h1>
                                    <p className="text-sm text-primary-foreground/75">
                                        {store.subdomain}
                                    </p>
                                </div>
                            </div>
                            <Badge
                                variant={
                                    store.isPublishable
                                        ? 'secondary'
                                        : 'outline'
                                }
                                className="border-primary-foreground/35 text-primary-foreground"
                            >
                                {store.isPublishable ? (
                                    <CircleCheck />
                                ) : (
                                    <Clock3 />
                                )}
                                {publicationStatus(store)}
                            </Badge>
                        </div>
                    </div>

                    <div className="bg-border grid gap-px sm:grid-cols-3">
                        <div className="bg-card px-6 py-4">
                            <p className="text-muted-foreground text-sm">
                                Tipo de tienda
                            </p>
                            <p className="mt-1 font-medium">{storeType}</p>
                        </div>
                        <div className="bg-card px-6 py-4">
                            <p className="text-muted-foreground text-sm">
                                Categoría
                            </p>
                            <p className="mt-1 font-medium">{store.category}</p>
                        </div>
                        <div className="bg-card px-6 py-4">
                            <p className="text-muted-foreground text-sm">
                                Publicación
                            </p>
                            <p className="mt-1 font-medium">
                                {store.isPublishable
                                    ? 'Lista para compradores'
                                    : 'Aún no pública'}
                            </p>
                        </div>
                    </div>
                </section>

                {!store.isPublishable && (
                    <div className="text-foreground rounded-xl border border-amber-500/40 bg-amber-500/10 px-5 py-4 text-sm">
                        {publicationStatus(store)}. Tu tienda será pública
                        cuando tenga un alias configurado, sea aprobada y no
                        esté suspendida ni desactivada.
                    </div>
                )}

                <section className="space-y-4">
                    <div>
                        <h2 className="text-xl font-semibold">
                            Administración
                        </h2>
                        <p className="text-muted-foreground">
                            Configurá la información pública de tu tienda.
                        </p>
                    </div>
                    <Card className="gap-4">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Settings className="size-5 text-primary" />
                                Configuración de tienda
                            </CardTitle>
                            <CardDescription>
                                Actualizá el título, la descripción y la imagen
                                de perfil de tu tienda.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button asChild>
                                <Link href={stores.edit()}>
                                    Administrar tienda
                                    <ArrowRight />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                    <Card className="gap-4">
                        <CardHeader>
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                                    <Landmark className="size-5 text-primary" />
                                </div>
                                <Badge>Disponible</Badge>
                            </div>
                            <CardTitle className="mt-2">
                                Cobros y publicación
                            </CardTitle>
                            <CardDescription>
                                Configurá tu alias de transferencia y consultá
                                el estado de publicación de tu tienda.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button asChild>
                                <Link href={paymentMethods.edit()}>
                                    Configurar cobros
                                    <ArrowRight />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                    <Card className="gap-4">
                        <CardHeader>
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                                    <Boxes className="size-5 text-primary" />
                                </div>
                                <Badge>Disponible</Badge>
                            </div>
                            <CardTitle className="mt-2">
                                {store.type === 'digital'
                                    ? 'Productos digitales'
                                    : 'Productos físicos'}
                            </CardTitle>
                            <CardDescription>
                                {store.type === 'digital'
                                    ? 'Administrá tu catálogo y destacá tus productos.'
                                    : 'Administrá tu catálogo, stock e imágenes de publicación.'}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button asChild>
                                <Link
                                    href={
                                        store.type === 'digital'
                                            ? digitalProducts.index()
                                            : physicalProducts.index()
                                    }
                                >
                                    Administrar productos
                                    <ArrowRight />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                    {store.type === 'digital' && (
                        <Card className="gap-4">
                            <CardHeader>
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                                        <Archive className="size-5 text-primary" />
                                    </div>
                                    <Badge>Disponible</Badge>
                                </div>
                                <CardTitle className="mt-2">Archivos</CardTitle>
                                <CardDescription>
                                    Gestioná los archivos descargables de cada
                                    producto digital.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button asChild>
                                    <Link href={digitalProducts.index()}>
                                        Gestionar archivos
                                        <ArrowRight />
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    )}
                </section>

                <section className="space-y-4">
                    <div>
                        <h2 className="text-xl font-semibold">Próximamente</h2>
                        <p className="text-muted-foreground">
                            Estas áreas se habilitarán en las siguientes etapas.
                        </p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {futureAreas.map(
                            ({ title, description, icon: Icon }) => (
                                <Card key={title} className="gap-4 opacity-75">
                                    <CardHeader>
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="bg-muted flex size-10 items-center justify-center rounded-lg">
                                                <Icon className="text-muted-foreground size-5" />
                                            </div>
                                            <Badge variant="outline">
                                                Próximamente
                                            </Badge>
                                        </div>
                                        <CardTitle className="mt-2">
                                            {title}
                                        </CardTitle>
                                        <CardDescription>
                                            {description}
                                        </CardDescription>
                                    </CardHeader>
                                </Card>
                            ),
                        )}
                    </div>
                </section>
            </div>
        </>
    );
}

VendorDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Panel de proveedor',
            href: vendor.dashboard(),
        },
    ],
};
