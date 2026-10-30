# Gestión de productos digitales

## Objetivo

Permitir que el proveedor de una tienda digital administre exclusivamente los
productos digitales de su propio catálogo.

## Alcance

- Un proveedor con tienda digital puede consultar el listado de sus productos.
- Puede crear, editar, activar y desactivar productos digitales de su tienda.
- Cada producto pertenece a una sola tienda digital y tiene un precio mayor a
  cero.
- El proveedor puede seleccionar productos de su catálogo como destacados.
- Los productos se administran sin aprobación previa del dueño de la
  plataforma.
- El panel del proveedor incorpora un acceso funcional a la administración de
  productos.

## Fuera de alcance

- Productos físicos, imágenes, stock y métodos de entrega.
- Categorías de productos; las categorías clasifican exclusivamente tiendas.
- Carga, reemplazo o eliminación de archivos descargables, que corresponde a
  la feature de gestión de archivos de productos.
- Página pública de productos, descubrimiento, carrito, checkout y compras.
- Selección de tiendas destacadas por el dueño de la plataforma.

## Reglas de negocio

- Solo una tienda digital puede crear o administrar productos digitales.
- Una tienda física no puede acceder a la administración de productos
  digitales ni crear productos de este tipo.
- Un proveedor solo puede consultar y modificar productos pertenecientes a su
  propia tienda.
- El precio de un producto debe ser mayor a cero; no se admiten productos
  gratuitos.
- Un producto puede estar activo o inactivo.
- Un producto inactivo no estará disponible para nuevas compras cuando se
  incorporen las superficies públicas y de venta.
- Un proveedor puede marcar productos de su propio catálogo como destacados.

## Interfaz

- El proveedor ve un listado de sus productos con nombre, precio, estado y
  condición de destacado.
- Puede acceder a formularios para crear o editar los datos del producto.
- El listado permite cambiar el estado activo o inactivo y la selección como
  destacado.
- La tienda física muestra una explicación de que esta administración solo
  corresponde a tiendas digitales, sin ofrecer acciones de creación.
- Los mensajes de validación se muestran junto a cada campo correspondiente.

## Criterios de aceptación

- Un proveedor con tienda digital puede crear y editar productos de su tienda.
- Un proveedor con tienda física no puede crear ni administrar productos
  digitales.
- Un proveedor no puede acceder a productos de otra tienda.
- Un producto no puede guardarse con un precio igual o menor a cero.
- El proveedor puede activar, desactivar y destacar productos de su propia
  tienda.
- La administración no presenta categorías de productos ni gestión de
  archivos.

## Decisión de implementación confirmada

Cada producto incluirá nombre de hasta 120 caracteres, descripción opcional de
hasta 2000 caracteres, precio almacenado como entero en centavos, estado activo
y condición de destacado. La plataforma usa una sola moneda.
