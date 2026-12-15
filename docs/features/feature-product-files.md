# Gestión de archivos de productos digitales

## Objetivo

Permitir que el proveedor de una tienda digital administre los archivos
descargables asociados con los productos digitales de su propio catálogo, sin
perder el acceso histórico que corresponda a compras anteriores.

## Alcance

- Un proveedor con tienda digital puede consultar los archivos asociados a cada
  producto digital de su tienda.
- Puede agregar archivos a un producto que le pertenece.
- Puede reemplazar un archivo actual por una nueva versión.
- Puede retirar un archivo de la publicación actual del producto.
- Cada producto digital puede tener hasta cinco archivos actuales asociados.
- Cada archivo puede tener un tamaño máximo de 5 MB.
- Se admiten archivos PDF, EPUB, imágenes, videos y archivos ZIP.
- Los archivos se entregan exclusivamente mediante descarga; no se visualizan
  ni reproducen dentro de la plataforma.
- El panel del proveedor incorpora el acceso a la gestión de archivos desde
  cada producto digital.

## Fuera de alcance

- Productos físicos y sus imágenes.
- Crear, editar, activar, desactivar o destacar productos digitales, que
  corresponde a la funcionalidad de gestión de productos digitales.
- Página pública de productos, descubrimiento, carrito, checkout y compras.
- Historial de compras y la interfaz de descarga para compradores.
- La autorización técnica de las descargas privadas.
- La eliminación física definitiva de archivos y el versionado técnico de los
  archivos conservados históricamente.

## Reglas de negocio

- Solo un proveedor con tienda digital puede gestionar archivos de productos
  digitales.
- Una tienda física no puede acceder a esta administración ni asociar archivos
  descargables.
- Un proveedor solo puede consultar, agregar, reemplazar o retirar archivos de
  productos pertenecientes a su propia tienda.
- Un producto digital puede tener como máximo cinco archivos actuales.
- Cada archivo debe pesar como máximo 5 MB y pertenecer a uno de los formatos
  admitidos.
- Un archivo reemplazado deja de ser la versión actual del producto. Los
  compradores que ya adquirieron el producto tendrán acceso a la nueva versión
  cuando se implemente la descarga de compras.
- Al retirar un archivo de la publicación actual, este deja de estar incluido
  para la publicación vigente del producto.
- Antes de retirar un archivo que ya forme parte de compras anteriores, el
  sistema debe advertir al proveedor que dichas compras requieren conservar el
  acceso histórico correspondiente.
- Retirar un archivo de la publicación actual no elimina los registros ni los
  archivos necesarios para que compradores anteriores continúen accediendo a
  sus compras.
- La conservación, protección y entrega de los archivos históricos se
  implementarán junto con la funcionalidad de historial de compras y acceso a
  archivos.

## Interfaz

- Desde la edición de un producto digital, el proveedor accede a una sección
  de archivos asociados.
- El listado de productos digitales muestra la cantidad de archivos actuales de
  cada producto, incluido el valor cero cuando aún no tiene archivos cargados.
- La sección muestra los archivos actuales con su nombre, tipo y tamaño.
- El proveedor puede agregar archivos mientras no alcance el límite de cinco.
- Cada archivo actual ofrece las acciones de reemplazar y retirar.
- La interfaz informa el límite de cantidad, el tamaño máximo y los formatos
  admitidos antes de cargar un archivo.
- Los errores de validación de carga se muestran junto al control
  correspondiente.
- Si el proveedor retira un archivo adquirido, se muestra una advertencia y se
  requiere confirmación antes de completar la acción.
- Una tienda física muestra una explicación de que esta administración solo
  corresponde a productos de tiendas digitales, sin acciones de carga.

## Criterios de aceptación

- Un proveedor de una tienda digital puede agregar archivos válidos a un
  producto de su propiedad.
- No puede asociar más de cinco archivos actuales a un mismo producto.
- No puede cargar archivos mayores a 5 MB ni archivos con formatos no
  admitidos.
- Un proveedor de tienda física no puede gestionar archivos de productos
  digitales.
- Un proveedor no puede gestionar archivos de productos de otra tienda.
- El listado de productos muestra la cantidad de archivos actuales por producto
  y no cuenta los archivos retirados de la publicación.
- El proveedor puede reemplazar un archivo actual por una nueva versión.
- El proveedor puede retirar un archivo actual que no tenga compras asociadas.
- Si intenta retirar un archivo con compras asociadas, debe confirmar la
  advertencia antes de retirarlo de la publicación actual.
- El retiro de un archivo adquirido conserva la información necesaria para que
  los compradores anteriores mantengan su acceso histórico cuando se
  implemente la funcionalidad correspondiente.
- La interfaz no incorpora previsualización ni reproducción de archivos.

## Decisiones pendientes de implementación

Los archivos se almacenan en el disco local privado de Laravel. La especificación
no define todavía cómo se protegen técnicamente las descargas privadas, cómo se
conservan técnicamente las versiones históricas ni cuándo se elimina físicamente
un archivo. Estas decisiones siguen pendientes en `docs/technical.md` y deberán
resolverse antes de implementar la entrega de archivos.
