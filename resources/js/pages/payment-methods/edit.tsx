import { Form, Head } from '@inertiajs/react';
import { CircleCheck, Clock3, Landmark } from 'lucide-react';
import StorePaymentMethodController from '@/actions/App/Http/Controllers/StorePaymentMethodController';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import paymentMethods from '@/routes/payment-methods';
import vendor from '@/routes/vendor';

type Props = {
    store: {
        transferAlias: string | null;
        isApproved: boolean;
        isSuspended: boolean;
        isDeactivated: boolean;
        isPublishable: boolean;
    };
};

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

    if (!store.transferAlias) {
        return 'Falta configurar un alias';
    }

    return store.isApproved
        ? 'Pendiente de publicación'
        : 'Pendiente de aprobación';
}

export default function EditPaymentMethods({ store }: Props) {
    return (
        <>
            <Head title="Cobros y publicación" />

            <div className="mx-auto w-full max-w-2xl space-y-8 p-4 md:p-6">
                <div>
                    <p className="text-sm font-medium text-primary">
                        Panel de proveedor
                    </p>
                    <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                        Cobros y publicación
                    </h1>
                    <p className="text-muted-foreground mt-2">
                        Configurá cómo recibir transferencias y consultá el
                        estado de publicación de tu tienda.
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                                <Landmark className="size-5 text-primary" />
                            </div>
                            <Badge
                                variant={
                                    store.isPublishable
                                        ? 'secondary'
                                        : 'outline'
                                }
                            >
                                {store.isPublishable ? (
                                    <CircleCheck />
                                ) : (
                                    <Clock3 />
                                )}
                                {publicationStatus(store)}
                            </Badge>
                        </div>
                        <CardTitle className="mt-2">Transferencias</CardTitle>
                        <CardDescription>
                            Ingresá el alias que verán los compradores al elegir
                            transferencia. La coordinación de comprobantes se
                            incorporará más adelante.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form
                            {...StorePaymentMethodController.update.form()}
                            className="space-y-6"
                        >
                            {({ errors, processing }) => (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="transfer_alias">
                                            Alias de transferencia
                                        </Label>
                                        <Input
                                            id="transfer_alias"
                                            name="transfer_alias"
                                            maxLength={100}
                                            defaultValue={
                                                store.transferAlias ?? ''
                                            }
                                            placeholder="Ej.: feria.ikigai"
                                        />
                                        <InputError
                                            message={errors.transfer_alias}
                                        />
                                    </div>
                                    <Button disabled={processing} size="lg">
                                        Guardar configuración
                                    </Button>
                                </>
                            )}
                        </Form>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Mercado Libre</CardTitle>
                        <CardDescription>
                            La integración con Mercado Libre estará disponible
                            en una próxima etapa. No es necesaria para publicar
                            una tienda que tenga un alias configurado.
                        </CardDescription>
                    </CardHeader>
                </Card>
            </div>
        </>
    );
}

EditPaymentMethods.layout = {
    breadcrumbs: [
        {
            title: 'Panel de proveedor',
            href: vendor.dashboard(),
        },
        {
            title: 'Cobros y publicación',
            href: paymentMethods.edit(),
        },
    ],
};
