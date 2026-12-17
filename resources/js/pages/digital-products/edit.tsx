import { Form, Head } from '@inertiajs/react';
import { FileUp, Info, RefreshCw, Trash2 } from 'lucide-react';
import DigitalProductController from '@/actions/App/Http/Controllers/DigitalProductController';
import DigitalProductFileController from '@/actions/App/Http/Controllers/DigitalProductFileController';
import InputError from '@/components/input-error';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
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
        files: {
            id: number;
            original_name: string;
            mime_type: string;
            size_in_bytes: number;
        }[];
    };
};

const acceptedFileTypes =
    '.pdf,.epub,.jpg,.jpeg,.png,.gif,.webp,.mp4,.webm,.mov,.avi,.mkv,.zip';

function formatFileSize(sizeInBytes: number): string {
    if (sizeInBytes < 1024 * 1024) {
        return `${Math.ceil(sizeInBytes / 1024)} KB`;
    }

    return `${(sizeInBytes / (1024 * 1024)).toFixed(2)} MB`;
}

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

                <Card>
                    <CardHeader>
                        <CardTitle>Archivos descargables</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <Alert>
                            <Info />
                            <AlertTitle>
                                Hasta cinco archivos de 5 MB
                            </AlertTitle>
                            <AlertDescription>
                                Admitimos PDF, EPUB, imágenes, videos y ZIP. Los
                                archivos se entregarán por descarga cuando las
                                compras estén habilitadas.
                            </AlertDescription>
                        </Alert>

                        {product.files.length > 0 && (
                            <div className="divide-y rounded-lg border">
                                {product.files.map((file) => (
                                    <div
                                        key={file.id}
                                        className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between"
                                    >
                                        <div className="min-w-0">
                                            <p className="truncate font-medium">
                                                {file.original_name}
                                            </p>
                                            <p className="text-muted-foreground mt-1 text-sm">
                                                {file.mime_type} ·{' '}
                                                {formatFileSize(
                                                    file.size_in_bytes,
                                                )}
                                            </p>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            <Form
                                                {...DigitalProductFileController.update.form(
                                                    [product.id, file.id],
                                                )}
                                                encType="multipart/form-data"
                                            >
                                                {({ errors, processing }) => (
                                                    <label>
                                                        <input
                                                            name="file"
                                                            type="file"
                                                            required
                                                            accept={
                                                                acceptedFileTypes
                                                            }
                                                            className="sr-only"
                                                            onChange={(
                                                                event,
                                                            ) => {
                                                                if (
                                                                    event
                                                                        .currentTarget
                                                                        .files
                                                                        ?.length
                                                                ) {
                                                                    event.currentTarget.form?.requestSubmit();
                                                                }
                                                            }}
                                                        />
                                                        <Button
                                                            type="button"
                                                            variant="outline"
                                                            size="sm"
                                                            disabled={
                                                                processing
                                                            }
                                                            asChild
                                                        >
                                                            <span>
                                                                <RefreshCw />
                                                                Reemplazar
                                                            </span>
                                                        </Button>
                                                        <InputError
                                                            message={
                                                                errors.file
                                                            }
                                                        />
                                                    </label>
                                                )}
                                            </Form>
                                            <Form
                                                {...DigitalProductFileController.destroy.form(
                                                    [product.id, file.id],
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
                                                                    'Si este archivo ya fue adquirido, se conservará para las compras anteriores. ¿Querés retirarlo de la publicación actual?',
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

                        {product.files.length < 5 ? (
                            <Form
                                {...DigitalProductFileController.store.form(
                                    product.id,
                                )}
                                encType="multipart/form-data"
                                className="grid gap-3 rounded-lg border border-dashed p-4"
                            >
                                {({ errors, processing }) => (
                                    <>
                                        <div className="grid gap-2">
                                            <Label htmlFor="file">
                                                Agregar archivo (
                                                {product.files.length}
                                                /5)
                                            </Label>
                                            <Input
                                                id="file"
                                                name="file"
                                                type="file"
                                                required
                                                accept={acceptedFileTypes}
                                            />
                                            <InputError message={errors.file} />
                                        </div>
                                        <Button
                                            type="submit"
                                            variant="outline"
                                            disabled={processing}
                                            className="w-full sm:w-fit"
                                        >
                                            <FileUp />
                                            Agregar archivo
                                        </Button>
                                    </>
                                )}
                            </Form>
                        ) : (
                            <p className="text-muted-foreground text-sm">
                                Este producto ya alcanzó el máximo de cinco
                                archivos. Reemplazá o retirá uno para modificar
                                la publicación.
                            </p>
                        )}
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
