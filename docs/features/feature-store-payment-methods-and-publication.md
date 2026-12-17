# Configuración de medios de cobro y publicación de tiendas

## Objetivo

Permitir que un proveedor configure un alias para recibir transferencias y que
el dueño de la plataforma controle manualmente la aprobación, suspensión o
desactivación de una tienda.

## Alcance

- Un proveedor con tienda puede registrar y actualizar su alias para
  transferencias.
- Una tienda tiene un medio de cobro configurado cuando tiene un alias no vacío.
- El proveedor puede consultar el estado de configuración de cobros y de
  publicación de su tienda desde su panel.
- El dueño de la plataforma puede consultar tiendas pendientes de aprobación y
  aprobarlas, suspenderlas, desactivarlas o activarlas nuevamente.
- La condición de publicación se centraliza para las futuras superficies
  públicas: tienda aprobada, con medio de cobro configurado, no suspendida y no
  desactivada.
- Las áreas públicas futuras solo podrán considerar visibles las tiendas que
  cumplan la condición de publicación.

## Fuera de alcance

- Integración real con Mercado Libre, OAuth, almacenamiento de credenciales,
  sincronización de cuentas o confirmaciones de pagos.
- Configuración de datos adicionales para coordinar comprobantes de
  transferencias.
- Checkout, pedidos, carga de comprobantes y confirmación de pagos de
  compradores.
- Suspensión por vencimiento de suscripciones, que requiere la funcionalidad de
  suscripciones.
- Resolución de subdominios y páginas públicas de tiendas.
- Gestión de métodos de entrega, Andreani, reseñas o productos.

## Reglas de negocio

- Solo el proveedor propietario puede configurar el alias de su tienda.
- El alias es opcional, pero una tienda sin alias no tiene un medio de cobro
  configurado durante esta etapa.
- Solo el dueño de la plataforma puede aprobar, suspender, reactivar una
  suspensión, desactivar o activar nuevamente una tienda.
- Aprobar una tienda no configura por sí solo un medio de cobro.
- Una tienda solo cumple la condición de publicación si está aprobada, tiene un
  alias configurado y no está suspendida ni desactivada.
- Una tienda suspendida o desactivada deja de cumplir la condición de
  publicación, pero el proveedor conserva acceso a su panel.
- Reactivar una tienda suspendida elimina su suspensión; no modifica su
  aprobación ni su alias.
- Activar una tienda desactivada elimina su desactivación; no modifica su
  aprobación, alias ni una posible suspensión existente.
- Mercado Libre no se presenta como configurado ni como un medio de cobro hasta
  que su integración real esté definida e implementada.

## Interfaz

- El panel del proveedor incorpora una sección de cobros con un campo de alias
  y una explicación de que las transferencias requieren coordinación posterior
  de comprobantes.
- El panel informa claramente si el alias está configurado y si la tienda
  cumple o no la condición de publicación.
- El panel del dueño incluye una administración de tiendas con sus estados de
  cobro y publicación, junto con acciones de aprobar, suspender, reactivar una
  suspensión, desactivar o activar cuando correspondan.
- Las acciones administrativas no se muestran a usuarios que no sean dueños de
  la plataforma.
- Mercado Libre se identifica como una integración futura, sin enlaces ni
  controles que simulen su habilitación.

## Criterios de aceptación

- Un proveedor puede guardar y actualizar el alias de su propia tienda.
- Un usuario sin tienda no puede configurar un alias.
- Un proveedor no puede modificar el alias de otra tienda.
- Un dueño puede aprobar una tienda que tenga un alias configurado.
- Un dueño puede suspender y reactivar una tienda aprobada.
- Un dueño puede desactivar una tienda.
- Un dueño puede activar nuevamente una tienda desactivada.
- Un usuario que no sea dueño no puede ejecutar acciones administrativas sobre
  la publicación de tiendas.
- Una tienda sin alias, no aprobada, suspendida o desactivada no cumple la
  condición de publicación.
- Una tienda aprobada con alias, sin suspensión ni desactivación, cumple la
  condición de publicación.
- La interfaz no habilita ni simula una integración con Mercado Libre.

## Decisión de implementación propuesta

La tienda conservará `approved_at` y agregará `transfer_alias`,
`suspended_at` y `deactivated_at`. El alias se validará como texto no vacío de
hasta 100 caracteres. La condición de publicación se calculará a partir de
estos valores, sin persistir un estado derivado adicional. Mercado Libre queda
fuera de esta etapa hasta resolver las decisiones pendientes de la
especificación técnica.
