# tienda-ucjc-compra-b

Segunda versión de la pieza **Compra** de la Tienda UCJC (prueba A/B del shell). La mantiene el equipo Identidad.
Compra A es [`tienda-ucjc-compra/tienda-ucjc-compra`](https://github.com/tienda-ucjc-compra/tienda-ucjc-compra).

**Release vigente: `v0.5.1`** · para el shell: https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-compra-b/v0.5.1/remote.js · página propia: https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-compra-b/v0.5.1/

`v0.5.0` aplica la norma de la mesa del 14/12 (Opción A, carrito mono-moneda): al cambiar la moneda vuelve a mandar el carrito, emite `carrito-cambiado@2` y escucha `anadir-al-carrito@2` y `lista-pedidos-cambiada@2`. `v0.5.1` cubre el paso 6 de la secuencia del 16/12: al cerrar sesión (o entrar otro usuario) vacía el carrito y lo anuncia. `v0.4.1` fue el rediseño (solo aspecto) de la `v0.4.0`.

Custom element: `<ucjc-compra>` (el mismo que Compra A, para que el shell pueda cambiar una por otra sin romper nada).

## Qué cambia respecto a Compra A

Compra B **parte del código de Compra A** (lo que la tienda carga hoy: `gh-pages`, `v0.2.0/remote.js`, rediseño del 17/11; ver el primer commit de este repo) y lo mejora con la misma etiqueta y los mismos contratos:

| Compra A | Compra B |
|---|---|
| Confirmar desactivado sin explicación | Texto que dice por qué no se puede confirmar (carrito vacío o sin sesión) |
| El mismo producto repetido ocupa varias filas | Se agrupa en una fila y suma cantidad |
| Sin forma de cambiar cantidades | Botones + y − y «Quitar» por línea |
| Botón «+ Producto demo» en la tienda real | Quitado |
| Nombre del producto metido en HTML sin escapar | Escapado (un nombre con `<img>` se ve como texto) |
| `attachShadow` en cada `connectedCallback`: falla si el shell mueve el elemento | Se crea una sola vez |
| Tras cerrar sesión sigue visible el pedido del usuario anterior | Se limpia al cambiar de usuario |
| — | Pasos Carrito · Pago · Confirmado, foco visible y avisos con `role="status"` |

## Equipo

| Nombre | Correo | GitHub |
|---|---|---|
| Sebastián Blanco (responsable) | sebastianmarcelo.blanco@alumno.ucjc.edu | [@sebasxblanco](https://github.com/sebasxblanco) |
| Olivia Troitiño Frydrych | olivia.troitinofrydrych@alumno.ucjc.edu | [@oliviatroitino](https://github.com/oliviatroitino) |
| Ingrid Carvalhais Silva | ingrid.carvalhaissilva@alumno.ucjc.edu | |
| Fernando Melero Muñoz | fmeleromunoz@gmail.com | [@FerMelero](https://github.com/FerMelero) |
| Giordano Fabio Castilla García | giordano.fcg@gmail.com | [@Giordano-jpg](https://github.com/Giordano-jpg) |

## Eventos (todos `firmado` en [tienda-ucjc-contratos](https://github.com/cesar-andress/tienda-ucjc-contratos) `v0.2.17`)

### Emite

| Evento | Cuándo | `detail` |
|---|---|---|
| `ucjc:compra:pedido-confirmado@2` | Al pulsar «Confirmar pedido» (se manda antes que el `@1`) | `pedidoId`, `usuarioId`, `creadoEn`, `total` y `lineas[]` en la moneda del catálogo, `moneda`, y `campaña` si hay una encendida |
| `ucjc:compra:pedido-confirmado@1` | A la vez que el `@2`, para quien solo escuche este | Igual que antes: importes en euros, sin `moneda` |
| `ucjc:compra:carrito-cambiado@1` | Al cargar la pieza, tras añadir, cambiar cantidad, quitar, vaciar o confirmar, al cambiar la moneda y al cerrar sesión con productos en el carrito | `lineas[]` (`productoId`, `nombre`, `precio` en euros, `cantidad`), `totalLineas`, `momento` |
| `ucjc:compra:carrito-cambiado@2` | A la vez que el `@1` (también al cambiar la moneda) | Como el `@1` más `moneda`; los `precio` van en esa moneda; una línea por producto |
| `ucjc:compra:checkout-iniciado@1` | Al pulsar «Ir a pagar» con al menos un producto (nunca con el carrito vacío; no hace falta sesión) | `totalLineas`, `totalImporte`, `moneda`, `momento` |

### Escucha

| Evento | Qué se ve en Compra B |
|---|---|
| `ucjc:identidad:sesion-cambiada@1` | Chip «Sesión: …» / «Sin sesión»; solo deja confirmar si `autenticado === true` y usa `usuario.id`. Al cerrar sesión (o entrar otro usuario) vacía el carrito de ese usuario; el carrito de antes de iniciar sesión se conserva |
| `ucjc:descubrimiento:anadir-al-carrito@1` | Añade la línea (o suma cantidad si el producto ya está) |
| `ucjc:descubrimiento:anadir-al-carrito@2` | Igual, con el precio en su `moneda` (se pasa a euros por dentro). Si el catálogo manda `@1` y `@2` por el mismo clic, cuenta una vez |
| `ucjc:descubrimiento:campana-cambiada@1` | Con `activa: true` muestra `etiqueta` en un aviso sobre el carrito; con `false` lo quita. Si `activa` no es booleano, se ignora |
| `ucjc:descubrimiento:moneda-cambiada@1` | Chip «Moneda: USD» y todos los importes convertidos (EUR, USD o GBP); vuelve a mandar `carrito-cambiado@1` y `@2`; otra moneda se ignora |
| `ucjc:identidad:preferencias-cambiadas@1` | Textos en español o inglés (otros idiomas: textos en español e importes al estilo de ese idioma) y modo compacto con `densidad: "compacta"` |
| `ucjc:descubrimiento:seleccion-cambiada@1` | Bloque «Estás viendo: …» con el botón «Añadir {producto} · {precio}»; con `productoId: null` desaparece |
| `ucjc:datos:lista-pedidos-cambiada@1` | Tras confirmar: «Tu pedido ya está en Mis pedidos (N pedidos)»; con logout (`usuarioId: null`) se quita |
| `ucjc:datos:lista-pedidos-cambiada@2` | Lo mismo; ignora un anuncio con `revision` igual o menor que la última vista de ese usuario (eco viejo) |

Todos los listeners se ponen en `window` al montar la pieza y se quitan en `disconnectedCallback`. Con el shell se emite con `ucjcCampus.emitir`; sin él, con `window.dispatchEvent`.

### Supuestos y lo que falta

- **Tipo de cambio.** `anadir-al-carrito@1` manda el precio en euros aunque el catálogo esté en otra moneda, y ningún contrato fija el tipo. Compra B usa USD 1,10 (el de los catálogos de Descubrimiento: 19,99 € → 21,99 US$) y GBP 0,85 (provisional). `carrito-cambiado@1` manda los precios en euros; `carrito-cambiado@2`, en la moneda del catálogo.
- **`@2` en la tienda.** Desde el 15/12, Descubrimiento A y C emiten `anadir-al-carrito@2` y Datos B emite `lista-pedidos-cambiada@2` (con `causa` y `revision`): la secuencia del 16/12 está probada en la tienda, no solo con tests.
- **Lo que falta (deuda).** El carrito no se guarda entre sesiones: al cerrar sesión se vacía y al volver a entrar empieza vacío. El aviso «Se ha cerrado la sesión: el carrito se ha vaciado» solo lo lee el lector de pantalla; en pantalla se ve «Sin sesión» y el carrito vacío.
- **Orden de carga.** El shell carga Compra después de Identidad y Descubrimiento, así que Compra B no oye la moneda, la campaña ni las preferencias que esas piezas mandan al cargar: arranca en EUR, sin campaña y en español hasta el primer cambio.
- Solo hay textos en español e inglés.

## Cómo arrancarlo

```bash
npm install
npm run dev
npm test
```

## Cómo se publica

Igual que el resto de piezas: `npm run build` genera `dist/remote.js`; al empujar un tag `vX.Y.Z` el workflow `release.yml` lo publica en la rama `gh-pages` bajo `vX.Y.Z/`.

- Para el shell: `https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-compra-b/vX.Y.Z/remote.js`
- Página propia: `https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-compra-b/vX.Y.Z/`

Un tag no se mueve nunca: si hay que corregir algo, se publica una versión nueva. Exporta `{ nombre: 'compra', version }`.
