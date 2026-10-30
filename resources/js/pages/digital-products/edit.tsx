import { Form, Head } from '@inertiajs/react';
import DigitalProductController from '@/actions/App/Http/Controllers/DigitalProductController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import digitalProducts from '@/routes/digital-products';
import vendor from '@/routes/vendor';

type Props = {
    product: {
        id: number;
        name: string;
        description: string | null;
        priceInCents: number;
        isActive: boolean;
        isFeatured: boolean;
    };
};

export default function EditDigitalProduct({ product }: Props) {
    return (
        <>
            <Head title={`Editar ${product.name}`} />

            <div className="mx-auto w-full max-w-2xl space-y-8 p-4 md:p-6">
                <div>
                    <p className="text-sm font-medium text-primary">
                        Productos digitales
                    </p>
                    <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                        Editar producto
                    </h1>
                    <p className="text-muted-foreground mt-2">
                        Actualizá la información y disponibilidad de tu
                        producto.
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>{product.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Form
                            {...DigitalProductController.update.form(
                                product.id,
                            )}
                            className="space-y-6"
                        >
                            {({ errors, processing }) => (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="name">Nombre</Label>
                                        <Input
                                            id="name"
                                            name="name"
                                            required
                                            maxLength={120}
                                            defaultValue={product.name}
                                        />
                                        <InputError message={errors.name} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="description">
                                            Descripción
                                        </Label>
                                        <textarea
                                            id="description"
                                            name="description"
                                            maxLength={2000}
                                            rows={5}
                                            defaultValue={
                                                product.description ?? ''
                                            }
                                            className="border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 w-full rounded-md border bg-background px-3 py-2 text-sm shadow-xs outline-none focus-visible:ring-[3px]"
                                        />
                                        <InputError
                                            message={errors.description}
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="price">Precio</Label>
                                        <Input
                                            id="price"
                                            name="price"
                                            type="number"
                                            min="0.01"
                                            step="0.01"
                                            required
                                            defaultValue={(
                                                product.priceInCents / 100
                                            ).toFixed(2)}
                                        />
                                        <InputError message={errors.price} />
                                    </div>
                                    <div className="grid gap-3">
                                        <label className="flex items-start gap-3 rounded-lg border p-4">
                                            <input
                                                name="is_active"
                                                type="checkbox"
                                                defaultChecked={
                                                    product.isActive
                                                }
                                                className="mt-1"
                                            />
                                            <span>
                                                <span className="block font-medium">
                                                    Producto activo
                                                </span>
                                                <span className="text-muted-foreground text-sm">
                                                    Podrá mostrarse en las áreas
                                                    públicas cuando estén
                                                    disponibles.
                                                </span>
                                            </span>
                                        </label>
                                        <label className="flex items-start gap-3 rounded-lg border p-4">
                                            <input
                                                name="is_featured"
                                                type="checkbox"
                                                defaultChecked={
                                                    product.isFeatured
                                                }
                                                className="mt-1"
                                            />
                                            <span>
                                                <span className="block font-medium">
                                                    Producto destacado
                                                </span>
                                                <span className="text-muted-foreground text-sm">
                                                    Permití que la plataforma lo
                                                    considere para la sección de
                                                    destacados.
                                                </span>
                                            </span>
                                        </label>
                                    </div>
                                    <Button disabled={processing} size="lg">
                                        Guardar cambios
                                    </Button>
                                </>
                            )}
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

EditDigitalProduct.layout = {
    breadcrumbs: [
        {
            title: 'Panel de proveedor',
            href: vendor.dashboard(),
        },
        {
            title: 'Productos digitales',
            href: digitalProducts.index(),
        },
        {
            title: 'Editar producto',
            href: digitalProducts.index(),
        },
    ],
};
