import { Form, Head } from '@inertiajs/react';
import { ImagePlus, Info, Trash2 } from 'lucide-react';
import PhysicalProductController from '@/actions/App/Http/Controllers/PhysicalProductController';
import PhysicalProductImageController from '@/actions/App/Http/Controllers/PhysicalProductImageController';
import InputError from '@/components/input-error';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import physicalProducts from '@/routes/physical-products';
import vendor from '@/routes/vendor';

type Props = {
    product: {
        id: number;
        name: string;
        description: string | null;
        price: number;
        stock: number;
        isActive: boolean;
        isFeatured: boolean;
        images: {
            id: number;
            url: string;
        }[];
    };
};

export default function EditPhysicalProduct({ product }: Props) {
    return (
        <>
            <Head title={`Editar ${product.name}`} />

            <div className="mx-auto w-full max-w-2xl space-y-8 p-4 md:p-6">
                <div>
                    <p className="text-sm font-medium text-primary">
                        Productos físicos
                    </p>
                    <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                        Editar producto
                    </h1>
                    <p className="text-muted-foreground mt-2">
                        Actualizá la información, stock e imágenes de
                        publicación.
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>{product.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Form
                            {...PhysicalProductController.update.form(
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
                                    <div className="grid gap-6 sm:grid-cols-2">
                                        <div className="grid gap-2">
                                            <Label htmlFor="price">
                                                Precio
                                            </Label>
                                            <Input
                                                id="price"
                                                name="price"
                                                type="number"
                                                min="1"
                                                step="1"
                                                required
                                                defaultValue={product.price}
                                            />
                                            <InputError
                                                message={errors.price}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="stock">Stock</Label>
                                            <Input
                                                id="stock"
                                                name="stock"
                                                type="number"
                                                min="0"
                                                step="1"
                                                required
                                                defaultValue={product.stock}
                                            />
                                            <InputError
                                                message={errors.stock}
                                            />
                                        </div>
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
                                                    Estará disponible para
                                                    futuras compras cuando
                                                    también tenga stock.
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

                <Card>
                    <CardHeader>
                        <CardTitle>Imágenes de publicación</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <Alert>
                            <Info />
                            <AlertTitle>
                                Hasta cinco imágenes de 2 MB
                            </AlertTitle>
                            <AlertDescription>
                                Admitimos JPG, JPEG, PNG y WEBP. Las imágenes se
                                usarán al publicar el producto.
                            </AlertDescription>
                        </Alert>

                        {product.images.length > 0 && (
                            <div className="grid gap-4 sm:grid-cols-2">
                                {product.images.map((image) => (
                                    <div
                                        key={image.id}
                                        className="overflow-hidden rounded-lg border"
                                    >
                                        <img
                                            src={image.url}
                                            alt={`Imagen de ${product.name}`}
                                            className="aspect-square w-full object-cover"
                                        />
                                        <div className="p-3">
                                            <Form
                                                {...PhysicalProductImageController.destroy.form(
                                                    [product.id, image.id],
                                                )}
                                            >
                                                {({ processing }) => (
                                                    <Button
                                                        type="submit"
                                                        variant="outline"
                                                        size="sm"
                                                        disabled={processing}
                                                        onClick={(event) => {
                                                            if (
                                                                !window.confirm(
                                                                    '¿Querés retirar esta imagen de la publicación?',
                                                                )
                                                            ) {
                                                                event.preventDefault();
                                                            }
                                                        }}
                                                    >
                                                        <Trash2 />
                                                        Retirar
                                                    </Button>
                                                )}
                                            </Form>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {product.images.length < 5 ? (
                            <Form
                                {...PhysicalProductImageController.store.form(
                                    product.id,
                                )}
                                encType="multipart/form-data"
                                className="grid gap-3 rounded-lg border border-dashed p-4"
                            >
                                {({ errors, processing }) => (
                                    <>
                                        <div className="grid gap-2">
                                            <Label htmlFor="image">
                                                Agregar imagen (
                                                {product.images.length}/5)
                                            </Label>
                                            <Input
                                                id="image"
                                                name="image"
                                                type="file"
                                                required
                                                accept=".jpg,.jpeg,.png,.webp"
                                            />
                                            <InputError
                                                message={errors.image}
                                            />
                                        </div>
                                        <Button
                                            type="submit"
                                            variant="outline"
                                            disabled={processing}
                                            className="w-full sm:w-fit"
                                        >
                                            <ImagePlus />
                                            Agregar imagen
                                        </Button>
                                    </>
                                )}
                            </Form>
                        ) : (
                            <p className="text-muted-foreground text-sm">
                                Este producto ya alcanzó el máximo de cinco
                                imágenes. Retirá una para agregar otra.
                            </p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

EditPhysicalProduct.layout = {
    breadcrumbs: [
        {
            title: 'Panel de proveedor',
            href: vendor.dashboard(),
        },
        {
            title: 'Productos físicos',
            href: physicalProducts.index(),
        },
        {
            title: 'Editar producto',
            href: physicalProducts.index(),
        },
    ],
};
