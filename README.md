# NEXO COLOMBIA · Tienda ficticia para el laboratorio de GA4

Sitio **académico de simulación** del Diplomado en E-commerce y Negocios Internacionales Digitales.
No procesa pagos, no tiene servidor ni base de datos y no pide ni guarda datos personales.
Solo HTML, CSS y JavaScript puros (sin npm ni compilación).

## 1. Configuración (único archivo que editas)

Abre `js/config.js` y pega tu ID de medición de GA4:

```js
window.TIENDA_CONFIG = { GA_MEASUREMENT_ID: "G-XXXXXXXXXX", DEBUG_MODE: true };
```

- Mientras el ID sea `G-XXXXXXXXXX`, **no se carga gtag.js** y el monitor muestra el aviso rojo.
- Con `DEBUG_MODE: true` los eventos aparecen en GA4 > Administrar > **DebugView**.
- Con `DEBUG_MODE: false` no se envía `debug_mode`.

## 2. Estructura

| Archivo | Función |
|---|---|
| `index.html` + `js/index.js` | Catálogo, banner del cupón |
| `producto.html?id=NEX-001` + `js/producto.js` | Detalle y agregar al carrito |
| `carrito.html` + `js/carrito-pagina.js` | Carrito y cupón |
| `checkout.html` + `js/checkout.js` | Checkout en dos pasos |
| `gracias.html` + `js/gracias.js` | Confirmación y `purchase` |
| `js/config.js` | ID de GA4 y modo depuración |
| `js/productos.js` | Los 8 productos |
| `js/carrito.js` | Carrito (localStorage), cupón e ítems GA4 |
| `js/analytics.js` | Carga de gtag.js y funciones `enviarEvento` / `enviarYNavegar` |
| `js/monitor.js` | Monitor de eventos (panel derecho) |
| `js/comun.js` | Encabezado, pie de página y avisos |
| `css/estilos.css` | Estilos |

## 3. Productos (precios en COP)

| ID | Producto | Categoría | Precio |
|---|---|---|---|
| NEX-001 | Diagnóstico de Madurez Exportadora | Diagnósticos | 450.000 |
| NEX-002 | Inteligencia de Mercados con IA | Inteligencia de mercados | 1.200.000 |
| NEX-003 | Automatización e Integración de Procesos | Automatización | 2.800.000 |
| NEX-004 | NEXO Compliance · Suscripción mensual | Suscripciones | 290.000 |
| NEX-005 | NEXO Compliance · Suscripción anual | Suscripciones | 2.900.000 |
| NEX-006 | Global360 · Módulo Logística y Aduanas | Suite Global360 | 780.000 |
| NEX-007 | Global360 · Módulo Marketing Internacional | Suite Global360 | 650.000 |
| NEX-008 | Capacitación y Soporte Premium (20 h) | Soporte y capacitación | 520.000 |

Los precios son una propuesta; se cambian en `js/productos.js`.

## 4. Reglas de negocio

- **Cupón** `BIENVENIDA10`: 10 % de descuento por unidad. Se aplica en el carrito o con el banner del inicio.
- **Envío (COP):** Nacional Estándar 12.000 · Nacional Express 25.000 · Internacional Estándar 95.000 · Internacional Express 160.000.
  Nacional Estándar es **gratis** cuando el valor de los productos (ya con descuento) llega a 150.000.
- **Países:** Colombia (Nacional) y México, Perú, Chile, Ecuador, Estados Unidos y España (Internacional).
- **Pago simulado:** Tarjeta de crédito, PSE, Nequi o PayPal. No se piden datos de pago.

## 5. Contrato de medición

Todos los eventos llevan `currency: "COP"`. Cada ítem lleva `item_id`, `item_name`, `item_brand` ("NEXO"),
`item_category`, `price`, `quantity` e `index` (desde 0).

| Evento | Cuándo se envía |
|---|---|
| `view_item_list` | Al cargar el catálogo (`catalogo_principal`) |
| `view_promotion` | Al mostrarse el banner del cupón (`BIENVENIDA10`) |
| `select_promotion` | Clic en el banner: aplica el cupón y lleva al carrito |
| `select_item` | Clic en un producto, antes de navegar |
| `view_item` | Al abrir el detalle |
| `add_to_cart` | Al agregar o aumentar unidades |
| `remove_from_cart` | Al quitar o disminuir unidades |
| `view_cart` | Al abrir el carrito con productos |
| `begin_checkout` | Al abrir `checkout.html` |
| `add_shipping_info` | Clic en "Continuar al pago" (con `shipping_tier`) |
| `add_payment_info` | Clic en "Pagar (simulado)" (con `payment_type`) |
| `purchase` | Al cargar `gracias.html`, una sola vez por pedido |

`shipping_tier`: `Nacional - Estándar`, `Nacional - Express`, `Internacional - Estándar`, `Internacional - Express`.
La propiedad de usuario `tipo_cliente` ("Nacional" o "Internacional") se fija con `gtag('set','user_properties')`
al confirmar el envío y otra vez en `gracias.html`, justo antes de `purchase`
(en GA4 la propiedad dura solo mientras la página está abierta, por eso se repite).

**Cómo se aplica el cupón en los ítems:** en los eventos del embudo de compra (`add_to_cart`, `remove_from_cart`,
`view_cart`, `begin_checkout`, `add_shipping_info`, `add_payment_info` y `purchase`), si hay cupón activo, cada ítem
lleva `price` con descuento, `discount` por unidad y `coupon`. Los eventos de exploración (`view_item_list`,
`select_item`, `view_item`, `view_promotion`, `select_promotion`) usan el precio de lista.

`purchase`: `value` = suma de `price × quantity` de los ítems (sin envío); `shipping` aparte; `transaction_id` único.
El pedido se guarda en `sessionStorage` antes de ir a `gracias.html` y se marca como enviado después de `purchase`,
de modo que recargar la página no lo repite. Al pagar, el carrito (y el cupón) se vacían.

## 6. Monitor de eventos (ayuda didáctica)

Panel fijo a la derecha (380 px; en pantallas menores de 820 px pasa abajo con 300 px de alto):
estado de conexión, origen de la visita (`utm_source / utm_medium · utm_campaign` de la primera página de la sesión),
los últimos 12 eventos (pasa el cursor sobre uno para ver sus parámetros completos), botón Ocultar/Mostrar
(recuerda el estado) y **Simular nuevo visitante** (borra cookies `_ga*`, carrito y sessionStorage, y vuelve al inicio).

Prueba de UTM: `https://TU-SITIO.vercel.app/?utm_source=newsletter&utm_medium=email&utm_campaign=lab_ga4`

## 7. Publicar

### Subir a GitHub desde el navegador
1. Entra a github.com e inicia sesión. Pulsa **New repository**, ponle un nombre (por ejemplo `nexo-colombia`), déjalo en **Public** y crea el repositorio.
2. En el repositorio nuevo pulsa **uploading an existing file**.
3. Descomprime el `.zip` en tu computador y arrastra **el contenido de la carpeta** (`index.html`, `css/`, `js/`, etc., con `index.html` en la raíz del repositorio, no dentro de otra carpeta).
4. Pulsa **Commit changes**.

### Publicar en Vercel
1. Entra a vercel.com e inicia sesión con tu cuenta de GitHub.
2. Pulsa **Add New… > Project** e importa el repositorio.
3. En **Framework Preset** elige **Other**. Deja vacíos Build Command y Output Directory.
4. Pulsa **Deploy**. Vercel te dará una URL pública `https://...vercel.app`.

Para cambiar el ID de GA4 después: edita `js/config.js` en GitHub (ícono del lápiz) y confirma el cambio; Vercel republica solo.
