# Gestión de productos físicos

## Objetivo

Permitir que el proveedor de una tienda física administre exclusivamente los
productos físicos de su propio catálogo, incluyendo su stock e imágenes de
publicación.

## Alcance

- Un proveedor con tienda física puede consultar el listado de sus productos.
- Puede crear, editar, activar y desactivar productos físicos de su tienda.
- Cada producto pertenece a una sola tienda física y tiene un precio mayor a
  cero.
- Cada producto registra su stock disponible y puede seleccionarse como
  destacado.
- Cada producto puede incluir hasta cinco imágenes de publicación.
- Las imágenes se almacenan en el disco público de Laravel y admiten los
  formatos JPG, JPEG, PNG y WEBP, con un máximo de 2 MB por imagen.
- El proveedor puede agregar y retirar imágenes de sus propios productos
  mientras se respete el límite de cinco imágenes.
- El panel del proveedor incorpora un acceso funcional a la administración de
  productos físicos para tiendas físicas.

## Fuera de alcance

- Productos digitales y sus archivos descargables.
- Categorías de productos; las categorías clasifican exclusivamente tiendas.
- Variantes, talles, colores, SKU, referencias o límites de unidades por
  pedido.
- Configuración de métodos de entrega, puntos de retiro, Andreani, carrito,
  checkout, pedidos y reservas de stock.
- Página pública de productos, descubrimiento y compras.
- Conservación histórica de imágenes para compras anteriores, que se definirá
  junto con pedidos e historial de compras.

## Reglas de negocio

- Solo una tienda física puede crear o administrar productos físicos.
- Una tienda digital no puede acceder a la administración de productos físicos
  ni crear productos de este tipo.
- Un proveedor solo puede consultar y modificar productos pertenecientes a su
  propia tienda.
- El precio de un producto debe ser mayor a cero; no se admiten productos
  gratuitos.
- El stock debe ser un número entero igual o mayor a cero.
- Un producto solo estará disponible para futuras compras cuando esté activo y
  tenga stock mayor a cero.
- Un proveedor puede marcar productos de su propio catálogo como destacados.
- Un producto puede tener como máximo cinco imágenes de publicación.
- Las imágenes deben ser JPG, JPEG, PNG o WEBP y no pueden superar 2 MB cada
  una.
- Retirar una imagen la elimina de la publicación actual. La conservación para
  compras anteriores se resolverá cuando exista el historial de pedidos.

## Interfaz

- El proveedor ve un listado de sus productos con nombre, precio, stock, estado
  y condición de destacado.
- Puede acceder a formularios para crear o editar los datos del producto.
- La edición permite agregar o retirar imágenes y muestra las imágenes actuales
  del producto.
- El listado permite cambiar el estado activo o inactivo y la selección como
  destacado desde los formularios de creación y edición.
- La tienda digital muestra una explicación de que esta administración solo
  corresponde a tiendas físicas, sin ofrecer acciones de creación.
- Los errores de validación se muestran junto a cada campo o carga
  correspondiente.

## Criterios de aceptación

- Un proveedor con tienda física puede crear y editar productos de su tienda.
- Un proveedor con tienda digital no puede crear ni administrar productos
  físicos.
- Un proveedor no puede acceder a productos de otra tienda.
- Un producto no puede guardarse con un precio igual o menor a cero.
- Un producto no puede guardarse con stock negativo o no entero.
- El proveedor puede activar, desactivar y destacar productos de su propia
  tienda.
- El proveedor puede agregar hasta cinco imágenes válidas por producto y no
  puede superar ese límite.
- No se aceptan imágenes con formatos no admitidos ni superiores a 2 MB.
- El panel del proveedor ofrece el acceso a productos físicos únicamente para
  una tienda física.
- La administración no presenta categorías de productos, variantes, entrega ni
  operaciones de venta.

## Decisión de implementación confirmada

Cada producto incluirá nombre de hasta 120 caracteres, descripción opcional de
hasta 2000 caracteres, precio almacenado como número entero en moneda local,
stock entero, estado activo y condición de destacado. Las imágenes serán
públicas y usarán los mismos formatos y límite de 2 MB definidos para la imagen
de perfil de tienda.
