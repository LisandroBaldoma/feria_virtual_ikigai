import { Head, Link } from '@inertiajs/react';
import {
    Boxes,
    CircleCheck,
    CircleOff,
    Paperclip,
    Plus,
    Star,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import digitalProducts from '@/routes/digital-products';
import vendor from '@/routes/vendor';

type DigitalProduct = {
    id: number;
    name: string;
    price_in_cents: number;
    is_active: boolean;
    is_featured: boolean;
    files_count: number;
};

type Props = {
    canManageProducts: boolean;
    products: DigitalProduct[];
};

function formatPrice(priceInCents: number): string {
    return `$ ${new Intl.NumberFormat('es-AR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(priceInCents / 100)}`;
}

export default function DigitalProductsIndex({
    canManageProducts,
    products,
}: Props) {
    return (
        <>
            <Head title="Productos digitales" />

            <div className="mx-auto w-full max-w-5xl space-y-8 p-4 md:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-sm font-medium text-primary">
                            Panel de proveedor
                        </p>
                        <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                            Productos digitales
                        </h1>
                        <p className="text-muted-foreground mt-2">
                            Administrá los productos descargables de tu
                            catálogo.
                        </p>
                    </div>
                    {canManageProducts && (
                        <Button asChild>
                            <Link href={digitalProducts.create()}>
                                <Plus />
                                Nuevo producto
                            </Link>
                        </Button>
                    )}
                </div>

                {!canManageProducts ? (
                    <Card>
                        <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
                            <div className="bg-muted flex size-12 items-center justify-center rounded-xl">
                                <Boxes className="text-muted-foreground size-6" />
                            </div>
                            <div>
                                <p className="font-medium">
                                    Tu tienda no comercializa productos
                                    digitales
                                </p>
                                <p className="text-muted-foreground mt-1 max-w-md text-sm">
                                    El tipo de tienda se definió al crearla y no
                                    puede modificarse. Los productos digitales
                                    solo están disponibles para tiendas
                                    digitales.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ) : products.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
                            <div className="bg-muted flex size-12 items-center justify-center rounded-xl">
                                <Boxes className="text-muted-foreground size-6" />
                            </div>
                            <div>
                                <p className="font-medium">
                                    Todavía no tenés productos digitales
                                </p>
                                <p className="text-muted-foreground mt-1 text-sm">
                                    Creá tu primer producto para comenzar a
                                    construir tu catálogo.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="bg-card overflow-hidden rounded-xl border">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="flex flex-col gap-4 border-b p-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div className="min-w-0">
                                    <p className="truncate font-medium">
                                        {product.name}
                                    </p>
                                    <p className="text-muted-foreground mt-1 text-sm">
                                        {formatPrice(product.price_in_cents)}
                                    </p>
                                </div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <Badge
                                        variant={
                                            product.is_active
                                                ? 'secondary'
                                                : 'outline'
                                        }
                                    >
                                        {product.is_active ? (
                                            <CircleCheck />
                                        ) : (
                                            <CircleOff />
                                        )}
                                        {product.is_active
                                            ? 'Activo'
                                            : 'Inactivo'}
                                    </Badge>
                                    {product.is_featured && (
                                        <Badge>
                                            <Star />
                                            Destacado
                                        </Badge>
                                    )}
                                    <Badge variant="outline">
                                        <Paperclip />
                                        {product.files_count}{' '}
                                        {product.files_count === 1
                                            ? 'archivo'
                                            : 'archivos'}
                                    </Badge>
                                    <Button variant="outline" size="sm" asChild>
                                        <Link
                                            href={digitalProducts.edit(
                                                product.id,
                                            )}
                                        >
                                            Editar
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

DigitalProductsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Panel de proveedor',
            href: vendor.dashboard(),
        },
        {
            title: 'Productos digitales',
            href: digitalProducts.index(),
        },
    ],
};
