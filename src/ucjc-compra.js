// Compra B: parte del código de Compra A (tienda-ucjc-compra/tienda-ucjc-compra, gh-pages v0.2.0/remote.js)
// y lo mejora. Misma etiqueta y mismos contratos firmados; cambia el aspecto y se corrigen fallos.

// Escucha (firmados en tienda-ucjc-contratos)
const EVT_ADD = 'ucjc:descubrimiento:anadir-al-carrito@1';
const EVT_ADD2 = 'ucjc:descubrimiento:anadir-al-carrito@2';
const EVT_SES = 'ucjc:identidad:sesion-cambiada@1';
const EVT_CAMP = 'ucjc:descubrimiento:campana-cambiada@1';
const EVT_MONEDA = 'ucjc:descubrimiento:moneda-cambiada@1';
const EVT_PREF = 'ucjc:identidad:preferencias-cambiadas@1';
const EVT_SEL = 'ucjc:descubrimiento:seleccion-cambiada@1';
const EVT_LISTA = 'ucjc:datos:lista-pedidos-cambiada@1';
const EVT_LISTA2 = 'ucjc:datos:lista-pedidos-cambiada@2';
// Emite
const EVT_PED = 'ucjc:compra:pedido-confirmado@1';
const EVT_PED2 = 'ucjc:compra:pedido-confirmado@2';
const EVT_CARRITO = 'ucjc:compra:carrito-cambiado@1';
const EVT_CARRITO2 = 'ucjc:compra:carrito-cambiado@2';
const EVT_CHECKOUT = 'ucjc:compra:checkout-iniciado@1';

// moneda-cambiada@1 solo dice en qué moneda está el catálogo: anadir-al-carrito@1 sigue mandando el precio
// en euros. Compra convierte para enseñar los importes y para el pedido @2. Ningún contrato fija el tipo:
// USD 1,10 es el que usan los catálogos de Descubrimiento (19,99 € -> 21,99 US$); GBP 0,85 es provisional.
// Norma de la mesa del 14/12 (Opción A, carrito-cambiado@2): el carrito es mono-moneda. Por dentro se guarda en
// euros; al cambiar la moneda del catálogo se reexpresa todo y se vuelve a anunciar (carrito-cambiado@1 y @2).
export const TASAS = { EUR: 1, USD: 1.1, GBP: 0.85 };
const redondear = (n) => Math.round(n * 100) / 100;

// Textos de la pieza. preferencias-cambiadas@1 elige el idioma; los que no están aquí usan el español,
// pero los importes se escriben siempre al estilo del idioma recibido (Intl).
// Ningún texto habla de «arriba» o «abajo»: la pieza no sabe dónde la pone la tienda.
const TEXTOS = {
  es: {
    titulo: 'UCJC Compra',
    sinSesion: 'Sin sesión',
    sesion: (id) => `Sesión: ${id}`,
    monedaChip: (m) => `Moneda: ${m}`,
    progreso: 'Progreso de la compra',
    pasos: ['Carrito', 'Pago', 'Confirmado'],
    pasoHecho: 'hecho',
    carrito: 'Carrito',
    revisar: 'Revisa tu pedido',
    sub: 'Revisa los productos y las cantidades antes de pagar.',
    subPago: 'Comprueba los productos y el total. Si todo está bien, confirma el pedido.',
    cab: ['Producto', 'Cantidad', 'Importe', 'Acciones'],
    tabla: 'Productos del carrito',
    porUd: '/ ud.',
    porUnidad: (c, u) => `${c} × ${u}`,
    articulos: (n) => `${n} ${n === 1 ? 'artículo' : 'artículos'}`,
    articulosEtq: 'Artículos',
    vacioTitulo: 'Tu carrito está vacío',
    vacio: 'Añade productos desde el catálogo y aparecerán aquí.',
    resumen: 'Resumen',
    total: 'Total',
    cambio: (de, a) => `Importes convertidos desde euros (${de} = ${a}).`,
    vaciar: 'Vaciar carrito',
    pagar: 'Ir a pagar',
    volver: 'Volver al carrito',
    confirmar: 'Confirmar pedido',
    quitar: 'Quitar',
    menosUna: (n) => `Quitar una unidad de ${n}`,
    masUna: (n) => `Añadir una unidad de ${n}`,
    quitarTodo: (n) => `Quitar ${n} del carrito`,
    motivoVacio: 'El carrito está vacío: añade un producto del catálogo para poder pagar.',
    motivoSesion: 'Inicia sesión para poder confirmar el pedido.',
    falta: 'Falta iniciar sesión',
    listo: 'Todo listo',
    conSesion: (id) => `Sesión iniciada como ${id}. Ya puedes confirmar el pedido.`,
    avisoSesion: 'Para confirmar el pedido tendrás que iniciar sesión.',
    recien: 'Añadido',
    anadido: (n) => `Añadido: ${n}`,
    quitado: (n) => `Quitado: ${n}`,
    cantidad: (n, c) => `${n}: ${c} ${c === 1 ? 'unidad' : 'unidades'}`,
    conTotal: (m, t) => `${m}. Total: ${t}.`,
    vaciado: 'Carrito vacío',
    vaciadoSesion: 'Se ha cerrado la sesión: el carrito se ha vaciado',
    confirmado: (id, t) => `Pedido ${id} confirmado (${t})`,
    hecho: 'Pedido confirmado',
    numero: 'Número de pedido',
    dondeVer: 'Lo encontrarás en Mis pedidos.',
    seguir: 'Tu carrito vuelve a estar vacío: puedes seguir añadiendo productos desde el catálogo.',
    viendo: 'Estás viendo',
    anadirSel: (n, p) => `Añadir ${n} · ${p}`,
    yaTienes: (c) => `Ya tienes ${c} en el carrito`,
    enLista: (n) => `Tu pedido ya está en Mis pedidos (${n} ${n === 1 ? 'pedido' : 'pedidos'}).`,
    tienes: (n) => `Tienes ${n} ${n === 1 ? 'pedido' : 'pedidos'} en Mis pedidos.`,
    campana: 'Campaña activa',
    campanaAyuda: 'Tu pedido quedará registrado con esta campaña.',
  },
  en: {
    titulo: 'UCJC Checkout',
    sinSesion: 'Not signed in',
    sesion: (id) => `Signed in: ${id}`,
    monedaChip: (m) => `Currency: ${m}`,
    progreso: 'Checkout progress',
    pasos: ['Cart', 'Checkout', 'Confirmed'],
    pasoHecho: 'done',
    carrito: 'Cart',
    revisar: 'Review your order',
    sub: 'Check your items and quantities before checking out.',
    subPago: 'Check the items and the total. If everything looks right, place the order.',
    cab: ['Product', 'Quantity', 'Amount', 'Actions'],
    tabla: 'Items in your cart',
    porUd: 'each',
    porUnidad: (c, u) => `${c} × ${u}`,
    articulos: (n) => `${n} ${n === 1 ? 'item' : 'items'}`,
    articulosEtq: 'Items',
    vacioTitulo: 'Your cart is empty',
    vacio: 'Add products from the catalogue and they will show up here.',
    resumen: 'Summary',
    total: 'Total',
    cambio: (de, a) => `Amounts converted from euros (${de} = ${a}).`,
    vaciar: 'Empty cart',
    pagar: 'Go to checkout',
    volver: 'Back to cart',
    confirmar: 'Place order',
    quitar: 'Remove',
    menosUna: (n) => `Remove one ${n}`,
    masUna: (n) => `Add one more ${n}`,
    quitarTodo: (n) => `Remove ${n} from the cart`,
    motivoVacio: 'Your cart is empty: add a product from the catalogue to check out.',
    motivoSesion: 'Sign in to place the order.',
    falta: 'Sign-in needed',
    listo: 'All set',
    conSesion: (id) => `Signed in as ${id}. You can place the order now.`,
    avisoSesion: 'You will need to sign in to place the order.',
    recien: 'Added',
    anadido: (n) => `Added: ${n}`,
    quitado: (n) => `Removed: ${n}`,
    cantidad: (n, c) => `${n}: ${c} ${c === 1 ? 'unit' : 'units'}`,
    conTotal: (m, t) => `${m}. Total: ${t}.`,
    vaciado: 'Cart emptied',
    vaciadoSesion: 'Signed out: the cart has been emptied',
    confirmado: (id, t) => `Order ${id} placed (${t})`,
    hecho: 'Order placed',
    numero: 'Order number',
    dondeVer: 'You will find it in My orders.',
    seguir: 'Your cart is empty again: you can keep adding products from the catalogue.',
    viendo: 'You are viewing',
    anadirSel: (n, p) => `Add ${n} · ${p}`,
    yaTienes: (c) => `${c} already in your cart`,
    enLista: (n) => `Your order is now in My orders (${n} ${n === 1 ? 'order' : 'orders'}).`,
    tienes: (n) => `You have ${n} ${n === 1 ? 'order' : 'orders'} in My orders.`,
    campana: 'Campaign on',
    campanaAyuda: 'Your order will be recorded under this campaign.',
  },
};

// Iconos en SVG con currentColor (presentacion-campus@1). Sin espacios entre etiquetas: un icono dentro de un botón
// no añade texto, así el nombre accesible y el texto del botón siguen siendo solo las palabras.
const ICONOS = {
  bolsa: '<path d="M5.5 8.5h13l-1.1 12h-10.8z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  atras: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  menos: '<path d="M6 12h12"/>',
  mas: '<path d="M12 6v12M6 12h12"/>',
  papelera: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  candado: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  etiqueta: '<path d="M3 12V3h9l9 9-9 9z"/><path d="M7.5 7.5h.01"/>',
  lista: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
};
const ico = (n, clase = 'ico') => `<svg class="${clase}" viewBox="0 0 24 24" aria-hidden="true">${ICONOS[n]}</svg>`;

// Sello del pedido confirmado: dos halos y un rizo de 14 ondas con la marca de visto, todo con currentColor.
const SELLO =
  '<svg viewBox="0 0 64 64" aria-hidden="true"><circle class="halo halo-a" cx="32" cy="32" r="31"/><circle class="halo halo-b" cx="32" cy="32" r="27"/>' +
  '<path class="rizo" d="M32 11.8Q37.4 8.4 40.8 13.8Q47.1 13.1 47.8 19.4Q53.8 21.5 51.7 27.5Q56.2 32 51.7 36.5Q53.8 42.5 47.8 44.6Q47.1 50.9 40.8 50.2Q37.4 55.6 32 52.2Q26.6 55.6 23.2 50.2Q16.9 50.9 16.2 44.6Q10.2 42.5 12.3 36.5Q7.8 32 12.3 27.5Q10.2 21.5 16.2 19.4Q16.9 13.1 23.2 13.8Q26.6 8.4 32 11.8Z"/>' +
  '<path class="marca-ok" d="M23.5 32.5l6 6 11-12"/></svg>';

// El nombre del producto viene de otra pieza: se escapa antes de meterlo en innerHTML.
const esc = (t) =>
  String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// presentacion-campus@1 (regla 6): con campus se emite con ucjcCampus.emitir; sin él, window.dispatchEvent.
const emitir = (nombre, detail) => {
  if (window.ucjcCampus?.version === '1') window.ucjcCampus.emitir(nombre, detail);
  else window.dispatchEvent(new CustomEvent(nombre, { detail }));
};

// Monograma de cada producto: la inicial del nombre, o dos si tiene dos palabras o más (sin contar «de», «con»...).
// Sirve para cualquier nombre que llegue en anadir-al-carrito@1: no depende de qué productos tenga hoy el catálogo.
// El tono sale del id, para que cada producto conserve el suyo aunque cambie de sitio en la lista.
const PEQUENAS = new Set(['de', 'del', 'la', 'las', 'el', 'los', 'con', 'y', 'e', 'en', 'para', 'a', 'of', 'the', 'and', 'with', 'for']);
const iniciales = (nombre) => {
  const letras = String(nombre)
    .split(/\s+/)
    .filter((p) => p && !PEQUENAS.has(p.toLowerCase()))
    .map((p) => p.match(/[\p{L}\p{N}]/u)?.[0])
    .filter(Boolean);
  return (letras.slice(0, 2).join('') || '·').toLocaleUpperCase('es');
};
const tono = (id) => [...String(id)].reduce((s, c) => (s * 31 + c.codePointAt(0)) % 997, 7) % 3;
const tile = ({ productoId, nombre }) =>
  `<span class="tile" data-tono="${tono(productoId)}" data-txt aria-hidden="true">${esc(iniciales(nombre))}</span>`;

// Cifra que cambia: el texto va dentro de un hueco recortado para que el valor nuevo entre rodando (hacia arriba si
// sube, hacia abajo si baja). El gancho de los tests (data-total) va en el span de dentro, que solo tiene el valor.
const num = (valor, texto, gancho = '') =>
  `<span class="num" data-num data-valor="${valor}"><span${gancho}>${texto}</span></span>`;

// Estilo (presentacion-campus@1). Colores, fuentes, radios y espacios salen de las variables --ucjc-*, que llegan por
// herencia al Shadow DOM. Cada color escrito a mano aparece UNA sola vez, como valor de reserva, en los alias de :host
// (como en Identidad A); el resto de reglas usan esos alias. Los radios y espacios son múltiplos de --ucjc-radius y
// --ucjc-space. Sin fuentes propias ni descargadas, sin prioridades forzadas, sin imágenes ni nada externo.
//
// Criterio: un checkout no es un login. Manda que se lea de un vistazo qué llevo, cuánto cuesta y qué falta para pagar.
//   - Productos: cada uno con su monograma, el nombre y el precio por unidad; cantidad e importe en columnas de ancho
//     fijo (los importes de hasta 9.999,99 no mueven nada).
//   - Resumen con forma de ticket (muescas y línea de corte): arriba las cifras, abajo lo que se hace con ellas. La
//     confirmación usa el mismo ticket, ya sellado.
//   - Colores con significado: verde, hecho; rojo apagado, lo que bloquea; gris, información.
//
// Disposición: container queries sobre la propia pieza (vive en la columna que le da la tienda, no en la ventana).
//   >= 56rem de pieza: productos a la izquierda y ticket a la derecha (se queda a la vista al bajar).
//   Fila de producto según el ancho de SU tarjeta: desde 38rem, en una línea con columnas fijas; con menos, en dos
//   líneas (nombre e importe; cantidad y «Quitar»), sin scroll lateral.
//   La tabla lleva sus roles escritos para no perder la semántica al cambiarle el display.
// Movimiento (solo con prefers-reduced-motion: no-preference): lo que aparece o desaparece cambia de alto en vez de
// saltar, las cifras ruedan, la barra de pasos se llena, los botones cambian de color al activarse, la fila de un
// producto nuevo se ilumina un momento y el sello del pedido se dibuja. Nada rebota.
// Objetivos táctiles: 36-52 px (30 px en densidad compacta, por encima de los 24 px de WCAG 2.5.8).
const css = `
:host{--tinta:var(--ucjc-ink,#1a242c);--suave:var(--ucjc-muted,#5a6a76);--niebla:var(--ucjc-fog,#f3f6f4);--bruma:var(--ucjc-mist,#e6ece8);
--panel:var(--ucjc-panel,#fbfcfb);--marca:var(--ucjc-brand,#0b3d4a);--marca2:var(--ucjc-brand-bright,#146b7a);--hoja:var(--ucjc-leaf,#2f6f4e);
--aviso:var(--ucjc-warn,#8a3a3a);--borde:var(--ucjc-edge,color-mix(in srgb,var(--marca) 14%,transparent));
--control:color-mix(in srgb,var(--marca) 30%,var(--panel));--filo:color-mix(in srgb,var(--marca) 55%,transparent);
--radio:var(--ucjc-radius,6px);--r2:calc(var(--radio)*2);--pildora:calc(var(--radio)*5);--muesca:calc(var(--radio)*1.5);
--curva:var(--ucjc-ease,cubic-bezier(.2,.8,.2,1));
--e:var(--ucjc-space,.75rem);--e-lg:var(--ucjc-space-lg,1.25rem);--e0:calc(var(--e)/6);--e1:calc(var(--e)/3);--e2:calc(var(--e)*2/3);--e-xl:calc(var(--e-lg)*1.6);
--letra:var(--ucjc-font-sans,"Figtree","Segoe UI",sans-serif);--titulos:var(--ucjc-font-display,"Fraunces",Georgia,serif);
--sombra:0 1px 2px color-mix(in srgb,var(--marca) 6%,transparent),0 22px 40px -30px color-mix(in srgb,var(--marca) 55%,transparent);
--tile:3rem;--col-imp:7.25rem;
display:block;font:16px/1.5 var(--letra);color:var(--tinta)}
*,*::before,*::after{box-sizing:border-box}
h1,h2,h3,p,dl,dd,ol{margin:0}
.sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}
.compra{container:compra/inline-size}
.ico{width:1.15em;height:1.15em;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
button{font:inherit;color:inherit;margin:0;scroll-margin-block:10rem 2rem}
button:focus-visible{outline:2px solid var(--marca2);outline-offset:2px}
[tabindex="-1"]{scroll-margin-block:10rem 2rem}
[tabindex="-1"]:focus{outline:none}
.fantasma,.fantasma *{animation:none}

.cab{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--e2) var(--e);padding-bottom:var(--e);border-bottom:1px solid var(--borde)}
h1{display:flex;align-items:center;gap:var(--e2);font:600 1.15rem/1.2 var(--titulos);letter-spacing:-.01em;color:var(--marca)}
.logo{display:grid;place-items:center;width:2.1rem;height:2.1rem;border-radius:50%;background:var(--marca);color:var(--panel)}
.logo .ico{width:1.05rem;height:1.05rem}
.chips{display:flex;flex-wrap:wrap;gap:var(--e2)}
.chip{display:inline-flex;align-items:center;gap:var(--e2);padding:var(--e1) var(--e);border:1px solid var(--borde);border-radius:var(--pildora);background:var(--panel);color:var(--marca);font-size:.8rem;font-weight:600;line-height:1.35;white-space:nowrap}
.luz{flex:none;width:.5rem;height:.5rem;border-radius:50%;background:currentColor}
.chip.sin{color:var(--aviso);background:color-mix(in srgb,var(--aviso) 6%,var(--panel));border-color:color-mix(in srgb,var(--aviso) 22%,transparent)}
.chip.con{color:var(--hoja);background:color-mix(in srgb,var(--hoja) 8%,var(--panel));border-color:color-mix(in srgb,var(--hoja) 26%,transparent)}
.chip.con .luz{box-shadow:0 0 0 3px color-mix(in srgb,var(--hoja) 22%,transparent)}

.bf{display:flex;align-items:center;gap:var(--e);margin-top:var(--e);padding:var(--e2) var(--e-lg) var(--e2) var(--e2);border-radius:var(--r2);color:var(--panel);background:repeating-linear-gradient(-45deg,transparent 0 12px,color-mix(in srgb,var(--panel) 6%,transparent) 12px 24px),var(--tinta)}
.bf-ico{display:grid;place-items:center;flex:none;width:2.25rem;height:2.25rem;border-radius:var(--r2);background:color-mix(in srgb,var(--panel) 14%,transparent)}
.bf p{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 var(--e)}
.campana{font-weight:700;letter-spacing:.01em}
.bf-ayuda{font-size:.86rem;color:color-mix(in srgb,var(--panel) 82%,var(--tinta))}

.sel{display:flex;flex-wrap:wrap;align-items:center;gap:var(--e2) var(--e);margin-top:var(--e);padding:var(--e2);border:1px dashed color-mix(in srgb,var(--marca2) 45%,transparent);border-radius:var(--r2);background:color-mix(in srgb,var(--marca2) 5%,var(--panel))}
.sel .tile{--tile:2.5rem}
.sel-txt{display:flex;flex:1 1 12rem;flex-direction:column;min-width:0;line-height:1.3}
.sel-txt b{overflow-wrap:anywhere}
.etq{font-size:.72rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--suave)}
.ya{font-size:.8rem;font-weight:600;color:var(--hoja)}
.btn-sec{display:inline-flex;align-items:center;gap:var(--e2);min-height:2.75rem;padding:var(--e1) var(--e-lg) var(--e1) var(--e);border:1px solid var(--control);border-radius:var(--pildora);background:var(--panel);color:var(--marca);font-weight:600;font-size:.92rem;line-height:1.25;text-align:left}
.btn-sec:hover{border-color:var(--marca);background:var(--marca);color:var(--panel)}

.pasos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--e);margin-top:var(--e-lg);padding:0;list-style:none}
.pasos li{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:var(--e2);font-size:.86rem;line-height:1.25;color:var(--suave)}
.p-n{display:grid;place-items:center;width:1.65rem;height:1.65rem;border:1.5px solid var(--control);border-radius:50%;background:var(--panel);font-size:.76rem;font-weight:700;font-variant-numeric:tabular-nums}
.p-n>*{grid-area:1/1}
.p-n .ico{width:.85rem;height:.85rem;stroke-width:3;opacity:0;transform:scale(.3)}
.p-t{min-width:0;overflow-wrap:anywhere}
.p-barra{grid-column:1/-1;height:3px;border-radius:var(--radio);background:var(--bruma);overflow:hidden}
.p-barra::after{content:"";display:block;height:100%;background:var(--marca2);transform:scaleX(0);transform-origin:left center}
.pasos .actual{color:var(--tinta);font-weight:700}
.actual .p-n{border-color:var(--marca2);color:var(--marca2);box-shadow:0 0 0 4px color-mix(in srgb,var(--marca2) 14%,transparent)}
.actual .p-barra::after{transform:scaleX(1)}
.pasos .hecho{color:var(--marca)}
.hecho .p-n{border-color:var(--marca);background:var(--marca);color:var(--panel);box-shadow:none}
.hecho .p-num{opacity:0;transform:scale(.3)}
.hecho .p-n .ico{opacity:1;transform:none}
.hecho .p-barra::after{transform:scaleX(1);background:var(--marca)}

h2{margin-top:var(--e-xl);font:600 1.6rem/1.15 var(--titulos);letter-spacing:-.02em;color:var(--marca)}
.sub{margin-top:var(--e1);color:var(--suave);font-size:.95rem}
.cuerpo{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--e-lg);align-items:start;margin-top:var(--e-lg)}
@container compra (min-width:56rem){.cuerpo{grid-template-columns:minmax(0,1fr) 21rem}.cuerpo .ticket{position:sticky;top:6rem}}

.productos{container:lista/inline-size;padding:0 var(--e-lg) var(--e1);border:1px solid var(--borde);border-radius:var(--r2);background:var(--panel);box-shadow:var(--sombra)}
.lc-cab{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--e1) var(--e);min-height:3.25rem;border-bottom:1px solid var(--borde)}
.cuenta{font-size:.74rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--suave)}
.lc-cab .btn-txt{margin-right:calc(var(--e2)*-1)}
.tabla{display:block;width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
.tabla thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.tabla tbody{display:grid;grid-template-columns:var(--tile) minmax(0,1fr) minmax(5.75rem,max-content);column-gap:var(--e)}
.tabla tbody tr{position:relative;isolation:isolate;display:grid;grid-column:1/-1;grid-template-columns:subgrid;align-items:center;row-gap:var(--e2);padding:var(--e) 0;border-bottom:1px solid var(--borde)}
.tabla tbody tr:last-child{border-bottom:0}
.tabla tbody tr::before{content:"";position:absolute;inset:var(--e1) calc(var(--e2)*-1);z-index:-1;border-radius:var(--r2)}
.tabla td{display:block;min-width:0;padding:0}
:where(.tabla td){grid-row:1}
.c-tile{grid-column:1;grid-row:1/3;align-self:start}
.c-prod{grid-column:2;align-self:start;display:grid;gap:var(--e0)}
.c-imp{grid-column:3;align-self:start;text-align:right;font-weight:700}
.c-cant{grid-column:2;grid-row:2;justify-self:start}
.c-acc{grid-column:3;grid-row:2;justify-self:end}
.c-acc .btn-txt{margin-right:calc(var(--e2)*-1)}
.lectura .c-tile{grid-row:1}
.lectura .c-cant{grid-column:1;grid-row:1;align-self:start;justify-self:end;z-index:1;translate:40% -40%}
@container lista (min-width:38rem){
.tabla tbody{grid-template-columns:var(--tile) minmax(0,1fr) auto minmax(var(--col-imp),max-content) auto;column-gap:var(--e-lg)}
.tabla.lectura tbody{grid-template-columns:var(--tile) minmax(0,1fr) minmax(var(--col-imp),max-content)}
.tabla tbody tr{row-gap:0}
.c-tile{grid-row:1;align-self:center}
.c-prod,.c-imp{align-self:center}
.c-cant{grid-column:3;grid-row:1}
.c-imp{grid-column:4}
.c-acc{grid-column:5;grid-row:1}
.lectura .c-imp{grid-column:3}
}
.linea1{display:flex;flex-wrap:wrap;align-items:center;gap:var(--e1) var(--e2)}
.nombre{font-weight:600;line-height:1.3;overflow-wrap:anywhere}
.ud{font-size:.84rem;color:var(--suave)}
.tile{--c:var(--marca2);display:grid;place-items:center;flex:none;width:var(--tile);height:var(--tile);border-radius:var(--r2);background:color-mix(in srgb,var(--c) 11%,var(--panel));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 18%,transparent);color:var(--c);font:600 calc(var(--tile)*.36)/1 var(--titulos);letter-spacing:.03em}
.tile[data-tono="1"]{--c:var(--hoja)}
.tile[data-tono="2"]{--c:var(--marca)}
.insignia{display:grid;place-items:center;min-width:1.45rem;height:1.45rem;padding:0 var(--e1);border-radius:var(--pildora);background:var(--marca);color:var(--panel);font-size:.75rem;font-weight:700;box-shadow:0 0 0 2px var(--panel)}
.pill{display:inline-flex;align-items:center;padding:var(--e0) var(--e2);border-radius:var(--pildora);background:color-mix(in srgb,var(--hoja) 13%,var(--panel));color:var(--hoja);font-size:.72rem;font-weight:700;line-height:1.4;letter-spacing:.02em}
.cant{display:inline-flex;align-items:center;gap:var(--e0);padding:var(--e0);border:1px solid var(--borde);border-radius:var(--pildora);background:var(--niebla)}
.cant button{display:grid;place-items:center;width:2.25rem;height:2.25rem;padding:0;border:0;border-radius:50%;background:var(--panel);color:var(--marca);box-shadow:0 1px 2px color-mix(in srgb,var(--marca) 18%,transparent)}
.cant button:hover{background:var(--marca);color:var(--panel)}
.cant .num{min-width:3.6ch;justify-items:center;font-weight:700;font-variant-numeric:tabular-nums}
.num{display:inline-grid;vertical-align:top;overflow:clip}
.num>*{grid-area:1/1}
.c-imp .num,.fila dd .num{justify-items:end}
.btn-txt{display:inline-flex;align-items:center;gap:var(--e1);min-height:2.5rem;padding:0 var(--e2);border:0;border-radius:var(--radio);background:none;color:var(--suave);font-size:.88rem;font-weight:600;white-space:nowrap}
.btn-txt:hover{color:var(--marca);background:color-mix(in srgb,var(--marca2) 8%,var(--panel))}
.btn-txt.peligro:hover{color:var(--aviso);background:color-mix(in srgb,var(--aviso) 7%,var(--panel))}

.vacio{display:grid;justify-items:center;gap:var(--e);padding:var(--e-xl) var(--e);text-align:center}
.vacio-ico{display:grid;place-items:center;width:4.5rem;height:4.5rem;border:1.5px dashed var(--control);border-radius:50%;background:color-mix(in srgb,var(--marca2) 5%,var(--panel));color:var(--marca2)}
.vacio-ico .ico{width:1.75rem;height:1.75rem;stroke-width:1.6}
.vacio p{display:grid;justify-items:center;gap:var(--e1)}
.vacio strong{font:600 1.2rem/1.25 var(--titulos);color:var(--marca)}
.vacio p span{max-width:30ch;color:var(--suave);font-size:.92rem}

.ticket{display:grid;filter:drop-shadow(0 0 .6px var(--filo)) drop-shadow(0 14px 18px color-mix(in srgb,var(--marca) 11%,transparent))}
.t-a,.t-b{display:flex;flex-direction:column;padding:calc(var(--e-lg) - var(--e)) var(--e-lg) var(--e-lg);background:var(--panel)}
.t-a>*,.t-b>*{margin-top:var(--e)}
.t-a{border-radius:var(--r2) var(--r2) 0 0;mask:radial-gradient(circle at 0 100%,transparent var(--muesca),var(--tinta) calc(var(--muesca) + .5px)) 0 0/51% 100% no-repeat,radial-gradient(circle at 100% 100%,transparent var(--muesca),var(--tinta) calc(var(--muesca) + .5px)) 100% 0/51% 100% no-repeat}
.t-b{position:relative;border-radius:0 0 var(--r2) var(--r2);mask:radial-gradient(circle at 0 0,transparent var(--muesca),var(--tinta) calc(var(--muesca) + .5px)) 0 0/51% 100% no-repeat,radial-gradient(circle at 100% 0,transparent var(--muesca),var(--tinta) calc(var(--muesca) + .5px)) 100% 0/51% 100% no-repeat}
.t-b::before{content:"";position:absolute;top:0;left:calc(var(--muesca) + var(--e1));right:calc(var(--muesca) + var(--e1));border-top:2px dashed var(--bruma)}
.t-b .btn-txt{align-self:center}
.cifras{display:grid;gap:var(--e2)}
.fila{display:flex;align-items:baseline;gap:var(--e2)}
.fila dt{display:flex;flex:1;align-items:baseline;gap:var(--e2);min-width:0;color:var(--suave)}
.fila dt::after{content:"";flex:1;min-width:var(--e);border-bottom:2px dotted var(--bruma)}
.fila dd{font-weight:700;font-variant-numeric:tabular-nums;text-align:right}
.fila.tot{flex-wrap:wrap;align-items:center;justify-content:space-between;column-gap:var(--e);margin-top:var(--e1)}
.fila.tot dt{flex:0 1 auto;color:var(--tinta);font-weight:700}
.fila.tot dt::after{content:none}
.fila.tot dd{font:600 2rem/1.15 var(--titulos);font-variant-numeric:tabular-nums;letter-spacing:-.02em;color:var(--marca)}
.nota,.motivo,.lista{display:flex;align-items:flex-start;gap:var(--e2);font-size:.85rem;line-height:1.4;color:var(--suave)}
.nota .ico,.motivo .ico,.lista .ico{margin-top:.1em}
.lista{color:var(--marca2);font-weight:600}
.estado{display:grid;grid-template-columns:auto minmax(0,1fr);gap:var(--e2) var(--e);align-items:center;padding:var(--e2) var(--e);border:1px solid;border-radius:var(--r2);font-size:.85rem;line-height:1.4}
.estado p{display:grid}
.estado strong{font-size:.95rem}
.estado.bloqueo{color:var(--aviso);background:color-mix(in srgb,var(--aviso) 6%,var(--panel));border-color:color-mix(in srgb,var(--aviso) 24%,transparent)}
.estado.listo{color:var(--hoja);background:color-mix(in srgb,var(--hoja) 7%,var(--panel));border-color:color-mix(in srgb,var(--hoja) 28%,transparent)}
.estado-ico{display:grid;place-items:center;width:2rem;height:2rem;border-radius:50%;background:currentColor}
.estado-ico .ico{width:1rem;height:1rem;color:var(--panel)}
.btn{display:flex;align-items:center;justify-content:center;gap:var(--e2);width:100%;min-height:3.25rem;padding:var(--e2) var(--e-lg);border:0;border-radius:var(--pildora);background:var(--marca);color:var(--panel);font-weight:700;font-size:1rem;line-height:1.2;text-align:center;box-shadow:0 10px 20px -12px color-mix(in srgb,var(--marca) 80%,transparent)}
.btn:hover:not(:disabled){background:var(--marca2)}
.btn:disabled{background:var(--bruma);color:var(--suave);box-shadow:none;cursor:not-allowed}
.btn>span{white-space:nowrap}
.btn.con-importe{flex-wrap:wrap;justify-content:space-between;column-gap:var(--e)}
.btn .importe{font-variant-numeric:tabular-nums}

.fin{display:grid;justify-items:center;max-width:32rem;margin:var(--e-xl) auto 0;text-align:center}
.sello{width:5.5rem;height:5.5rem;color:var(--hoja)}
.sello svg{display:block;width:100%;height:100%;overflow:visible}
.halo,.rizo{fill:currentColor}
.halo-a{opacity:.07}
.halo-b{opacity:.13}
.marca-ok{fill:none;stroke:var(--panel);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.fin h2{margin-top:var(--e)}
.fin .lista{justify-content:center;margin-top:var(--e1);font-size:.92rem}
.fin .ticket{width:100%;margin-top:var(--e-lg);text-align:left}
.pedido-n{overflow-wrap:anywhere;letter-spacing:.02em}
.seguir{max-width:38ch;margin-top:var(--e-lg);font-size:.88rem;color:var(--suave)}

@container compra (max-width:33.99rem){
.productos{padding:0 var(--e) var(--e1)}
.t-a,.t-b{padding:0 var(--e) var(--e)}
h2{font-size:1.35rem;margin-top:var(--e-lg)}
.pasos{gap:var(--e2)}
.pasos li{font-size:.78rem;gap:calc(var(--e0)*2.5)}
.p-n{width:1.45rem;height:1.45rem;font-size:.7rem}
.bf{padding:var(--e2)}
.fila.tot dd{font-size:1.75rem}
}
/* Pieza muy estrecha (320 px de pantalla o menos): los pasos ponen el número encima del nombre, para que quepa entero,
   y el total y la cifra de cada fila bajan un punto. Nada se sale de la pieza (WCAG 1.4.10). */
@container compra (max-width:21rem){
.pasos li{grid-template-columns:1fr;justify-items:start;row-gap:var(--e0)}
.p-barra{justify-self:stretch}
.p-t{overflow-wrap:normal}
.tabla tbody{grid-template-columns:var(--tile) minmax(0,1fr) auto;column-gap:var(--e2)}
.c-imp{font-size:.92rem}
.fila.tot dd{font-size:1.5rem}
.btn{padding-inline:var(--e)}
}
:host([data-densidad="compacta"]){font-size:14px;--tile:2.4rem;--col-imp:6.5rem}
:host([data-densidad="compacta"]) h2{margin-top:var(--e-lg);font-size:1.35rem}
:host([data-densidad="compacta"]) .pasos{margin-top:var(--e)}
:host([data-densidad="compacta"]) .tabla tbody tr{padding:var(--e2) 0}
:host([data-densidad="compacta"]) .cant button{width:1.9rem;height:1.9rem}
:host([data-densidad="compacta"]) .btn{min-height:2.6rem}
:host([data-densidad="compacta"]) .btn-txt,:host([data-densidad="compacta"]) .btn-sec{min-height:2rem}
:host([data-densidad="compacta"]) .t-a,:host([data-densidad="compacta"]) .t-b{padding:0 var(--e) var(--e)}
:host([data-densidad="compacta"]) .fila.tot dd{font-size:1.6rem}
:host([data-densidad="compacta"]) .vacio{padding:var(--e-lg) var(--e)}
@media (forced-colors:active){
.actual .p-n{border-width:3px}
.p-barra,.productos,.t-a,.t-b,.tile,.estado,.insignia{border:1px solid}
.btn:disabled{border:1px dashed}
}
@media (prefers-reduced-motion:no-preference){
.chip,.btn,.btn-sec,.btn-txt,.estado,.cant button,.p-n,.pasos li{transition:background-color .3s var(--curva),color .3s var(--curva),border-color .3s var(--curva),box-shadow .3s var(--curva),transform .15s var(--curva)}
.luz{transition:box-shadow .3s var(--curva)}
.p-n>*{transition:opacity .25s var(--curva),transform .35s var(--curva)}
.p-barra::after{transition:transform .55s var(--curva),background-color .3s var(--curva)}
.btn .flecha{transition:transform .2s var(--curva)}
.btn:hover:not(:disabled) .flecha{transform:translateX(3px)}
.btn:active:not(:disabled),.btn-sec:active{transform:translateY(1px)}
.cant button:active{transform:scale(.9)}
.tabla tbody tr[data-nuevo]::before{animation:resalta 1.8s var(--curva)}
.pill{animation:pill 3s var(--curva) both}
.insignia{animation:aparece .35s var(--curva) both}
.fin .halo{transform-box:fill-box;transform-origin:center;animation:halo .7s var(--curva) both}
.fin .halo-a{animation-delay:.1s}
.fin .rizo{transform-box:fill-box;transform-origin:center;animation:sello .55s var(--curva) both}
.fin .marca-ok{stroke-dasharray:26;stroke-dashoffset:26;animation:traza .4s .35s var(--curva) forwards}
.fin .ticket{animation:sube .5s .15s var(--curva) both}
}
@keyframes resalta{0%,35%{background-color:color-mix(in srgb,var(--hoja) 11%,transparent)}}
@keyframes pill{0%{opacity:0;transform:translateX(-4px)}10%,78%{opacity:1;transform:none}100%{opacity:0}}
@keyframes aparece{from{opacity:0;transform:scale(.5)}}
@keyframes halo{from{opacity:0;transform:scale(.55)}}
@keyframes sello{from{opacity:0;transform:scale(.5) rotate(-50deg)}}
@keyframes traza{to{stroke-dashoffset:0}}
@keyframes sube{from{opacity:0;transform:translateY(var(--e))}}
`;

class UcjcCompra extends HTMLElement {
  #lineas = []; // precios en euros, como llegan de anadir-al-carrito@1
  #usuarioId = null;
  #flash = () => ''; // función: el aviso se escribe en el idioma actual al pintar
  #campana = null; // { codigo, etiqueta } mientras haya una campaña encendida
  #moneda = 'EUR';
  #idioma = 'es';
  #densidad = 'comoda';
  #seleccion = null; // { productoId, nombre, precio } mientras haya una ficha abierta en Descubrimiento
  #enPago = false; // checkout-iniciado@1 ya emitido y el pedido sin confirmar
  #ultimoPedidoId = null;
  #lista = null; // { n, esElUltimo } según lista-pedidos-cambiada@1/@2
  #revisiones = new Map(); // lista-pedidos-cambiada@2: última revision vista por usuarioId (null = tras logout)
  #ultimoAdd = null; // anadir-al-carrito @1 y @2 del mismo clic: solo cuenta el primero (ver #onAdd)

  get #t() {
    return TEXTOS[this.#idioma] ?? TEXTOS.es;
  }

  #importe(n, moneda = this.#moneda) {
    const formato = (idioma) => new Intl.NumberFormat(idioma, { style: 'currency', currency: moneda }).format(n);
    let texto;
    try {
      texto = formato(this.#idioma);
    } catch {
      texto = formato('es');
    }
    return texto.replace(/ /g, ' ');
  }

  #unidad(euros) {
    return redondear(euros * TASAS[this.#moneda]);
  }

  #anadir({ productoId, nombre, precio, cantidad }) {
    // Mejora: el mismo producto suma cantidad en su línea en vez de repetir filas.
    const existente = this.#lineas.find((l) => l.productoId === productoId);
    if (existente) existente.cantidad += cantidad;
    else this.#lineas.push({ productoId, nombre, precio, cantidad });
    this.#flash = () => this.#t.anadido(nombre);
    this.#carritoCambiado();
  }

  // anadir-al-carrito@1 manda el precio en euros; el @2 lo manda en su campo moneda y aquí se pasa a euros.
  // Un catálogo puede mandar los dos (@1 y @2) por el mismo clic, uno detrás de otro en la misma tarea: el segundo
  // se descarta para no sumar dos unidades. Dos clics de verdad nunca caen en la misma tarea.
  #onAdd = (e) => {
    const d = e.detail || {};
    if (!d.productoId) return;
    const version = e.type === EVT_ADD2 ? 2 : 1;
    if (version === 2 && !Object.hasOwn(TASAS, d.moneda)) {
      console.warn(`[compra] ${EVT_ADD2} sin una moneda del contrato; se ignora`, d);
      return;
    }
    const productoId = String(d.productoId);
    const cantidad = Math.max(1, Number(d.cantidad) || 1);
    const previo = this.#ultimoAdd;
    if (previo && previo.version !== version && previo.productoId === productoId && previo.cantidad === cantidad) {
      this.#ultimoAdd = null;
      return;
    }
    const clic = { version, productoId, cantidad };
    this.#ultimoAdd = clic;
    setTimeout(() => {
      if (this.#ultimoAdd === clic) this.#ultimoAdd = null;
    }, 0);
    const precio = Number(d.precio) || 0;
    this.#anadir({
      productoId,
      nombre: String(d.nombre ?? 'Producto'),
      precio: version === 2 ? precio / TASAS[d.moneda] : precio,
      cantidad,
    });
  };

  #onSes = (e) => {
    const d = e.detail || {};
    const antes = this.#usuarioId;
    this.#usuarioId = d.autenticado === true && d.usuario ? d.usuario.id ?? null : null;
    // Corrección: al cambiar de usuario no se deja a la vista el pedido confirmado por el anterior.
    if (antes !== this.#usuarioId) {
      this.#flash = () => '';
      this.#lista = null;
      // Secuencia del 16/12, paso 6: al cerrar sesión (o al entrar otro usuario) no quedan a la vista las líneas
      // del usuario anterior. Se vacía y se anuncia (carrito-cambiado @1 y @2). El carrito de antes de iniciar
      // sesión sí se conserva: ahí antes es null.
      if (antes !== null && this.#lineas.length) {
        this.#lineas = [];
        this.#enPago = false;
        this.#flash = () => this.#t.vaciadoSesion;
        this.#carritoCambiado();
        return;
      }
    }
    this.#pintar();
  };

  #onCamp = (e) => {
    const d = e.detail || {};
    // Payload que no cumple el contrato (activa no booleana): se ignora y se queda como estaba.
    if (typeof d.activa !== 'boolean') return;
    this.#campana = d.activa ? { codigo: String(d.codigo ?? ''), etiqueta: String(d.etiqueta || d.codigo || '') } : null;
    this.#pintar();
  };

  #onMoneda = (e) => {
    const m = e.detail?.moneda;
    this.#ultimoAdd = null; // un añadir que llegue después de tocar la moneda ya es otro clic
    if (!Object.hasOwn(TASAS, m)) console.warn(`[compra] ${EVT_MONEDA} con una moneda que no está en el contrato; se ignora`, e.detail);
    // carrito-cambiado@2 (Opción A): con otra moneda cambian los precios del carrito, así que se reexpresa y se
    // vuelve a anunciar (@1 y @2). Si llega la misma moneda, no ha cambiado nada.
    if (Object.hasOwn(TASAS, m) && m !== this.#moneda) {
      this.#moneda = m;
      this.#carritoCambiado();
    }
  };

  #onPref = (e) => {
    const d = e.detail || {};
    if (typeof d.idioma !== 'string' || !d.idioma || !['comoda', 'compacta'].includes(d.densidad)) {
      console.warn(`[compra] ${EVT_PREF} con datos que no cumplen el contrato; se ignora`, d);
      return;
    }
    this.#idioma = d.idioma.toLowerCase().split('-')[0];
    this.#densidad = d.densidad;
    this.#pintar();
  };

  #onSel = (e) => {
    const d = e.detail || {};
    this.#seleccion =
      d.productoId == null
        ? null
        : { productoId: String(d.productoId), nombre: String(d.nombre ?? d.productoId), precio: Number(d.precio) || 0 };
    this.#pintar();
  };

  #onLista = (e) => {
    const d = e.detail || {};
    // lista-pedidos-cambiada@2: una revision menor o igual que la última vista para ese usuario es un eco viejo.
    if (e.type === EVT_LISTA2) {
      const clave = d.usuarioId ?? null;
      if (!Number.isInteger(d.revision) || d.revision < 1) return;
      if (d.revision <= (this.#revisiones.get(clave) ?? 0)) return;
      this.#revisiones.set(clave, d.revision);
    }
    const n = Number(d.totalPedidos) || 0;
    // Solo la lista del usuario que tiene la sesión en Compra; con logout (usuarioId null) se quita el aviso.
    this.#lista =
      d.usuarioId == null || d.usuarioId !== this.#usuarioId || n === 0
        ? null
        : { n, esElUltimo: Boolean(this.#ultimoPedidoId) && d.ultimoPedidoId === this.#ultimoPedidoId };
    this.#pintar();
  };

  #oyentes = [
    [EVT_ADD, this.#onAdd],
    [EVT_ADD2, this.#onAdd],
    [EVT_SES, this.#onSes],
    [EVT_CAMP, this.#onCamp],
    [EVT_MONEDA, this.#onMoneda],
    [EVT_PREF, this.#onPref],
    [EVT_SEL, this.#onSel],
    [EVT_LISTA, this.#onLista],
    [EVT_LISTA2, this.#onLista],
  ];

  connectedCallback() {
    // Corrección: el shell puede quitar y volver a poner el elemento; attachShadow dos veces lanza error.
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    // Contrato presentacion-campus@1 (regla 8): sin campus (demo, tests) sigue con los valores de reserva.
    if (window.ucjcCampus?.version !== '1') console.warn('[compra] sin campus: uso los valores de reserva y window.dispatchEvent');
    // Contrato presentacion-campus@1: las clases .ucjc-* se entregan una vez; sobreviven a innerHTML.
    window.ucjcCampus?.adoptar?.(this.shadowRoot);
    // Regla 7: todo lo que se pone en window se quita en disconnectedCallback.
    for (const [nombre, fn] of this.#oyentes) window.addEventListener(nombre, fn);
    // carrito-cambiado@1 también al cargar, para quien llegue tarde.
    this.#carritoCambiado();
  }

  disconnectedCallback() {
    for (const [nombre, fn] of this.#oyentes) window.removeEventListener(nombre, fn);
  }

  #totalEuros() {
    return redondear(this.#lineas.reduce((s, l) => s + l.precio * l.cantidad, 0));
  }

  #totalEnMoneda() {
    return redondear(this.#lineas.reduce((s, l) => s + this.#unidad(l.precio) * l.cantidad, 0));
  }

  #totalLineas() {
    return this.#lineas.reduce((s, l) => s + l.cantidad, 0);
  }

  // Emite el estado del carrito (tras cada cambio y al cargar) y repinta.
  #carritoCambiado() {
    if (!this.#lineas.length) this.#enPago = false;
    const momento = new Date().toISOString();
    const lineas = this.#lineas.map(({ productoId, nombre, precio, cantidad }) => ({ productoId, nombre, precio, cantidad }));
    // @1: como siempre (precio tal como llegó en euros). @2: una línea por producto, precios en la moneda del catálogo.
    emitir(EVT_CARRITO, { lineas: lineas.map((l) => ({ ...l, precio: redondear(l.precio) })), totalLineas: this.#totalLineas(), momento });
    emitir(EVT_CARRITO2, {
      lineas: lineas.map((l) => ({ ...l, precio: this.#unidad(l.precio) })),
      totalLineas: this.#totalLineas(),
      moneda: this.#moneda,
      momento,
    });
    this.#pintar();
  }

  // Mejora: el botón desactivado dice por qué (null si se puede seguir).
  #motivo() {
    if (!this.#lineas.length) return this.#t.motivoVacio;
    if (this.#enPago && !this.#usuarioId) return this.#t.motivoSesion;
    return null;
  }

  #irAPagar() {
    if (!this.#lineas.length) return; // checkout-iniciado@1: nunca con el carrito vacío
    this.#enPago = true;
    this.#flash = () => '';
    emitir(EVT_CHECKOUT, {
      totalLineas: this.#totalLineas(),
      totalImporte: this.#totalEnMoneda(),
      moneda: this.#moneda,
      momento: new Date().toISOString(),
    });
    this.#pintar();
  }

  #confirmar() {
    if (!this.#enPago || this.#motivo()) return;
    const pedidoId = `PED-${Date.now()}`;
    const creadoEn = new Date().toISOString();
    const lineas = this.#lineas.map(({ productoId, nombre, precio, cantidad }) => ({ productoId, nombre, precio: redondear(precio), cantidad }));
    const moneda = this.#moneda;
    const detail2 = {
      pedidoId,
      usuarioId: this.#usuarioId,
      creadoEn,
      total: this.#totalEnMoneda(),
      lineas: lineas.map((l) => ({ ...l, precio: this.#unidad(l.precio) })),
      moneda,
      ...(this.#campana?.codigo ? { campaña: this.#campana.codigo } : {}),
    };
    // Primero el @2 (con moneda y campaña); el @1 se sigue mandando en euros para quien solo escuche ese.
    emitir(EVT_PED2, detail2);
    emitir(EVT_PED, { pedidoId, usuarioId: this.#usuarioId, creadoEn, total: this.#totalEuros(), lineas });
    this.#ultimoPedidoId = pedidoId;
    this.#lineas = [];
    this.#enPago = false;
    this.#lista = null;
    this.#flash = () => this.#t.confirmado(pedidoId, this.#importe(detail2.total, moneda));
    this.#carritoCambiado();
  }

  #cambiar(productoId, delta) {
    const l = this.#lineas.find((x) => x.productoId === productoId);
    if (!l) return;
    l.cantidad += delta;
    if (l.cantidad < 1) this.#lineas = this.#lineas.filter((x) => x !== l);
    this.#flash = () => '';
    this.#carritoCambiado();
  }


  // ---------------------------------------------------------------------------------------------------------------
  // Pintado. Todo lo de aquí abajo solo dibuja: no emite eventos ni cambia el carrito, la sesión ni el pago.
  //
  // El Shadow DOM tiene un esqueleto fijo (estilo + región viva) y #vista. Cada pintado escribe el HTML nuevo en una
  // plantilla y lo pasa a #vista cambiando solo lo distinto (morfar): los nodos que siguen ahí son los mismos, así que
  // el foco no se pierde y los colores pueden pasar de un estado a otro con una transición. Con movimiento permitido,
  // animarCambios hace que lo que aparece, desaparece o cambia de alto lo haga de forma gradual.
  // #visto recuerda lo último pintado para anunciar el cambio con palabras y devolver el foco si su botón ya no está.
  // #ultimoResumen guarda el total del último carrito pintado con productos: al confirmar, el carrito queda vacío y
  // el ticket de confirmación enseña ese total (el mismo que lleva pedido-confirmado@2).
  // #recientes marca unos segundos los productos que acaban de llegar del catálogo («Añadido» o «+1»).
  #visto = null;
  #ultimoResumen = null;
  #recientes = new Map();

  // Paso en el que está la compra: 1 carrito, 2 pago, 3 pedido confirmado (aviso de confirmación aún a la vista).
  #paso(hay, aviso) {
    if (!hay && !this.#enPago && this.#ultimoPedidoId && aviso.includes(this.#ultimoPedidoId)) return 3;
    return this.#enPago ? 2 : 1;
  }

  // Un producto es «reciente» si es nuevo en el carrito o si el catálogo le ha sumado unidades (aviso de añadido).
  // Las unidades sumadas con «+» no cuentan: ahí la persona ya está mirando la fila.
  #marcarRecientes(antes, aviso) {
    const ahora = Date.now();
    for (const [id, r] of this.#recientes) {
      if (ahora - r.t > 3200 || !this.#lineas.some((l) => l.productoId === id)) this.#recientes.delete(id);
    }
    if (!antes) return;
    for (const l of this.#lineas) {
      const previa = antes.cant.get(l.productoId);
      if (previa == null) this.#recientes.set(l.productoId, { t: ahora, tipo: 'nuevo', n: l.cantidad });
      else if (l.cantidad > previa && aviso) this.#recientes.set(l.productoId, { t: ahora, tipo: 'mas', n: l.cantidad - previa });
    }
  }

  #pintar() {
    if (!this.shadowRoot) return;
    const t = this.#t;
    const motivo = this.#motivo();
    const hay = this.#lineas.length > 0;
    if (this.#densidad === 'compacta') this.setAttribute('data-densidad', 'compacta');
    else this.removeAttribute('data-densidad');

    const r = this.shadowRoot;
    if (!r.getElementById('vista')) {
      r.innerHTML = `<style>${css}</style><div id="raiz" class="compra"><div id="vivo" class="sr" role="status" aria-live="polite"></div><div id="vista"></div></div>`;
    }
    r.getElementById('raiz').lang = this.#idioma;

    const aviso = this.#flash();
    const paso = this.#paso(hay, aviso);
    const total = this.#importe(this.#totalEnMoneda());
    if (hay) this.#ultimoResumen = { total: this.#totalEnMoneda(), moneda: this.#moneda, articulos: this.#totalLineas() };
    const lista = this.#lista ? (this.#lista.esElUltimo ? t.enLista(this.#lista.n) : t.tienes(this.#lista.n)) : '';

    // Qué ha cambiado desde el último pintado (en el primero, nada; si solo cambia el idioma, tampoco).
    const antes = this.#visto?.idioma === this.#idioma ? this.#visto : null;
    this.#marcarRecientes(antes, aviso);

    // Foco: solo si estaba dentro de esta pieza (nunca se le quita a otra pieza de la tienda).
    const activo = r.activeElement;
    const foco = activo ? { clave: claveFoco(activo), fila: filaDe(activo) } : null;

    const sel = this.#seleccion;
    const vista = r.getElementById('vista');
    const foto = this.#visto && conMovimiento(vista) ? fotografiar(vista) : null;
    const molde = document.createElement('template');
    molde.innerHTML =
      this.#htmlCabecera(t) +
      this.#htmlCampana(t) +
      this.#htmlSeleccion(t, sel) +
      this.#htmlPasos(t, paso) +
      (paso === 3 ? this.#htmlConfirmado(t, lista) : this.#htmlCompra(t, { hay, motivo, aviso, total, lista }));
    const cambios = { entran: [], salen: [] };
    morfarHijos(vista, molde.content, cambios);

    const al = (selector, fn) => {
      const b = r.querySelector(selector);
      if (b) b.onclick = fn;
    };
    al('[data-a="pagar"]', () => this.#irAPagar());
    al('[data-a="ok"]', () => this.#confirmar());
    al('[data-a="volver"]', () => {
      this.#enPago = false;
      this.#pintar();
    });
    al('[data-a="vaciar"]', () => {
      this.#lineas = [];
      this.#flash = () => this.#t.vaciado;
      this.#carritoCambiado();
    });
    al('[data-a="sel"]', () => this.#anadir({ ...sel, cantidad: 1 }));
    r.querySelectorAll('[data-mas]').forEach((b) => (b.onclick = () => this.#cambiar(b.dataset.mas, +1)));
    r.querySelectorAll('[data-menos]').forEach((b) => (b.onclick = () => this.#cambiar(b.dataset.menos, -1)));
    r.querySelectorAll('[data-quitar]').forEach((b) => (b.onclick = () => this.#cambiar(b.dataset.quitar, -Infinity)));

    if (foco) this.#devolverFoco(foco);
    this.#anunciar(this.#mensaje(t, { antes, paso, aviso, total, lista }));
    this.#visto = {
      idioma: this.#idioma,
      paso,
      total,
      aviso,
      lista,
      cant: new Map(this.#lineas.map((l) => [l.productoId, l.cantidad])),
      nombres: new Map(this.#lineas.map((l) => [l.productoId, l.nombre])),
    };
    if (foto) animarCambios(foto, cambios);
  }

  // Cabecera de la pieza: nombre y estado (sesión y moneda) siempre a la vista.
  #htmlCabecera(t) {
    const id = this.#usuarioId;
    return `<div class="cab" data-k="cab">
      <h1><span class="logo">${ico('bolsa')}</span>${t.titulo}</h1>
      <p class="chips">
        <span class="chip ${id ? 'con' : 'sin'}" data-sesion data-txt><span class="luz" aria-hidden="true"></span>${id ? esc(t.sesion(id)) : t.sinSesion}</span>
        <span class="chip moneda" data-moneda="${this.#moneda}" data-txt>${t.monedaChip(this.#moneda)}</span>
      </p>
    </div>`;
  }

  // campana-cambiada@1: la etiqueta tal cual y, al lado, para qué sirve en Compra (va en pedido-confirmado@2).
  #htmlCampana(t) {
    const c = this.#campana;
    if (!c) return '';
    return `<div class="bf" data-k="bf" data-b><span class="bf-ico">${ico('etiqueta')}</span><p data-txt><strong class="campana" data-campana="${esc(c.codigo)}">${esc(c.etiqueta || t.campana)}</strong><span class="bf-ayuda">${t.campanaAyuda}</span></p></div>`;
  }

  // seleccion-cambiada@1: acceso rápido para añadir el producto de la ficha abierta (y cuántos hay ya).
  #htmlSeleccion(t, sel) {
    if (!sel) return '';
    const ya = this.#lineas.find((l) => l.productoId === sel.productoId)?.cantidad;
    return `<div class="sel" data-seleccion="${esc(sel.productoId)}" data-k="sel" data-b>
      ${tile(sel)}
      <p class="sel-txt" data-txt><span class="etq">${t.viendo}</span><b>${esc(sel.nombre)}</b>${ya ? `<span class="ya">${esc(t.yaTienes(ya))}</span>` : ''}</p>
      <button type="button" class="btn-sec" data-a="sel">${ico('mas')}${esc(t.anadirSel(sel.nombre, this.#importe(this.#unidad(sel.precio))))}</button>
    </div>`;
  }

  // Pasos: hecho (marca), actual (aria-current="step") y pendiente. Cada paso tiene su barra; al avanzar se llena.
  #htmlPasos(t, paso) {
    const items = t.pasos.map((nombre, i) => {
      const n = i + 1;
      const hecho = n < paso || paso === 3;
      const clase = [hecho ? 'hecho' : '', n === paso ? 'actual' : ''].join(' ').trim();
      return `<li${clase ? ` class="${clase}"` : ''}${n === paso ? ' aria-current="step"' : ''}><span class="p-n" aria-hidden="true"><span class="p-num">${n}</span>${ico('check')}</span><span class="p-t">${nombre}${hecho ? `<span class="sr"> (${t.pasoHecho})</span>` : ''}</span><span class="p-barra" aria-hidden="true"></span></li>`;
    });
    return `<ol class="pasos" aria-label="${t.progreso}" data-k="pasos">${items.join('')}</ol>`;
  }

  // Pasos 1 (carrito, editable) y 2 (pago: revisión sin editar, sesión y confirmar). Productos a un lado y ticket al otro.
  #htmlCompra(t, { hay, motivo, aviso, total, lista }) {
    const pago = this.#enPago;
    const articulos = this.#totalLineas();
    const cabecera = `<h2 id="paso-t" tabindex="-1" data-k="h2" data-b data-txt>${pago ? t.revisar : t.carrito}</h2>
      ${hay ? `<p class="sub" data-k="sub" data-b data-txt>${pago ? t.subPago : t.sub}</p>` : ''}`;

    const productos = `<div class="productos" data-k="productos">
      ${
        hay
          ? `<div class="lc-cab" data-k="lc-cab" data-b><span class="cuenta">${num(articulos, t.articulos(articulos))}</span>${
              pago ? '' : `<button type="button" class="btn-txt peligro" data-a="vaciar">${ico('papelera')}${t.vaciar}</button>`
            }</div>${this.#htmlTabla(t, !pago)}`
          : `<div class="vacio" data-k="vacio" data-b><span class="vacio-ico">${ico('bolsa')}</span><p><strong>${t.vacioTitulo}</strong><span>${t.vacio}</span></p></div>`
      }
      <p class="ok" hidden>${esc(aviso)}</p>
    </div>`;

    const cambio =
      this.#moneda === 'EUR'
        ? ''
        : `<p class="nota" data-k="cambio" data-b data-txt>${ico('info')}<span>${esc(t.cambio(this.#importe(1, 'EUR'), this.#importe(TASAS[this.#moneda])))}</span></p>`;
    const desactivar = motivo ? ' disabled aria-describedby="motivo"' : '';
    const id = this.#usuarioId;

    const acciones = pago
      ? `<div class="estado ${id ? 'listo' : 'bloqueo'}" data-k="estado" data-b>
           <span class="estado-ico" data-txt>${ico(id ? 'check' : 'candado')}</span>
           <p data-txt><strong>${id ? t.listo : t.falta}</strong>${id ? `<span>${esc(t.conSesion(id))}</span>` : `<span id="motivo">${motivo}</span>`}</p>
         </div>
         <button type="button" data-a="ok" class="btn con-importe" data-k="ok" data-b${desactivar}><span>${t.confirmar}</span><span class="importe">${total}</span></button>
         <button type="button" class="btn-txt" data-a="volver" data-k="volver" data-b>${ico('atras')}${t.volver}</button>`
      : `<button type="button" data-a="pagar" class="btn" data-k="pagar" data-b${desactivar}>${t.pagar}${ico('flecha', 'ico flecha')}</button>
         ${motivo ? `<p id="motivo" class="motivo" data-k="motivo" data-b>${ico('info')}<span>${motivo}</span></p>` : ''}
         ${hay && !id ? `<p class="nota" data-k="aviso-ses" data-b>${ico('candado')}<span>${t.avisoSesion}</span></p>` : ''}`;

    const ticket = `<section class="ticket" data-k="ticket" aria-labelledby="resumen-t">
      <div class="t-a">
        <h3 id="resumen-t" class="etq">${t.resumen}</h3>
        <dl class="cifras">
          <div class="fila"><dt>${t.articulosEtq}</dt><dd>${num(articulos, articulos)}</dd></div>
          <div class="fila tot"><dt>${t.total}</dt><dd>${num(this.#totalEnMoneda(), total, ' data-total')}</dd></div>
        </dl>
        ${cambio}
      </div>
      <div class="t-b">
        ${acciones}
        ${lista ? `<p class="lista" data-k="lista" data-b data-txt>${ico('lista')}<span data-lista>${esc(lista)}</span></p>` : ''}
      </div>
    </section>`;

    return `${cabecera}<div class="cuerpo" data-k="cuerpo" data-b>${productos}${ticket}</div>`;
  }

  // Tabla de productos. Editable en el carrito (− cantidad +, Quitar); solo lectura al revisar el pago, con la cantidad
  // como insignia sobre el monograma y «2 × precio» debajo del nombre.
  #htmlTabla(t, editable) {
    const [cProd, cCant, cImp, cAcc] = t.cab;
    const ahora = Date.now();
    const filas = this.#lineas
      .map((l) => {
        const n = esc(l.nombre);
        const id = esc(l.productoId);
        const ud = this.#unidad(l.precio);
        const imp = redondear(ud * l.cantidad);
        const rec = this.#recientes.get(l.productoId);
        const marca = rec ? `<span class="pill" data-k="p${rec.t}" aria-hidden="true">${rec.tipo === 'nuevo' ? t.recien : `+${rec.n}`}</span>` : '';
        const nuevo = rec?.tipo === 'nuevo' && ahora - rec.t < 1800 ? ' data-nuevo' : '';
        const cantidad = editable
          ? `<span class="cant" data-k="cant"><button type="button" data-menos="${id}" aria-label="${esc(t.menosUna(l.nombre))}">${ico('menos')}</button>${num(l.cantidad, l.cantidad)}<button type="button" data-mas="${id}" aria-label="${esc(t.masUna(l.nombre))}">${ico('mas')}</button></span>`
          : `<span class="insignia" data-k="ins">${l.cantidad}</span>`;
        return `<tr role="row" data-fila="${id}" data-k="f-${id}" data-b${nuevo}>
          <td role="cell" class="c-tile" aria-hidden="true">${tile(l)}</td>
          <td role="cell" class="c-prod"><span class="linea1"><span class="nombre">${n}</span>${marca}</span><span class="ud" data-txt>${
            editable ? `${this.#importe(ud)} ${t.porUd}` : t.porUnidad(l.cantidad, this.#importe(ud))
          }</span></td>
          <td role="cell" class="c-cant">${cantidad}</td>
          <td role="cell" class="c-imp" data-flip>${num(imp, this.#importe(imp))}</td>
          ${editable ? `<td role="cell" class="c-acc"><button type="button" class="btn-txt peligro" data-quitar="${id}" aria-label="${esc(t.quitarTodo(l.nombre))}">${ico('papelera')}${t.quitar}</button></td>` : ''}
        </tr>`;
      })
      .join('');
    return `<table class="tabla${editable ? '' : ' lectura'}" role="table" data-k="tabla" data-b><caption class="sr">${t.tabla}</caption>
      <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">${cProd}</th><th role="columnheader" scope="col">${cCant}</th><th role="columnheader" scope="col">${cImp}</th>${editable ? `<th role="columnheader" scope="col">${cAcc}</th>` : ''}</tr></thead>
      <tbody role="rowgroup">${filas}</tbody></table>`;
  }

  // Paso 3: confirmación breve (sello, pedido, número, total y dónde verlo). El detalle y el estado son de «Mis pedidos».
  #htmlConfirmado(t, lista) {
    const res = this.#ultimoResumen;
    const donde = lista ? `<span data-lista>${esc(lista)}</span>` : `<span>${t.dondeVer}</span>`;
    return `<div class="fin ok" data-k="fin" data-b>
      <div class="sello">${SELLO}</div>
      <h2 id="paso-t" tabindex="-1">${t.hecho}</h2>
      <p class="lista" data-txt>${ico('lista')}${donde}</p>
      <div class="ticket">
        <div class="t-a"><dl class="cifras">
          <div class="fila"><dt>${t.numero}</dt><dd class="pedido-n">${esc(this.#ultimoPedidoId)}</dd></div>
          ${res ? `<div class="fila"><dt>${t.articulosEtq}</dt><dd>${res.articulos}</dd></div>` : ''}
        </dl></div>
        ${res ? `<div class="t-b"><dl class="cifras"><div class="fila tot"><dt>${t.total}</dt><dd>${this.#importe(res.total, res.moneda)}</dd></div></dl></div>` : ''}
      </div>
      <p class="seguir">${t.seguir}</p>
    </div>`;
  }


  // Devuelve el foco al botón equivalente tras repintar; si ya no existe (se quitó la fila o cambió el paso), a la
  // fila vecina o al título del paso, para que el teclado no vuelva al principio de la página.
  #devolverFoco({ clave, fila }) {
    const r = this.shadowRoot;
    const [tipo, valor] = clave ?? [];
    const atributo = tipo === 'a' ? 'a' : tipo;
    const buscar = (raiz) =>
      tipo ? [...raiz.querySelectorAll(`[data-${atributo}]`)].find((b) => b.dataset[atributo] === valor && !b.disabled) : null;
    let destino = buscar(r);
    if (!destino && ['mas', 'menos', 'quitar'].includes(tipo)) {
      const filas = [...r.querySelectorAll('tr[data-fila]')];
      const vecina = filas[fila] ?? filas[fila - 1];
      destino = vecina?.querySelector(`[data-${tipo}]`) ?? null;
    }
    if (destino) destino.focus({ preventScroll: true });
    else {
      // El título del paso recibe el foco; si hay que desplazar la página para verlo, se hace con suavidad.
      const titulo = r.getElementById('paso-t');
      titulo?.focus({ preventScroll: true });
      titulo?.scrollIntoView?.({ block: 'nearest', behavior: conMovimiento(titulo) ? 'smooth' : 'auto' });
    }
  }

  // Lo que se lee en la región viva tras un cambio (cadena vacía si no hay nada nuevo que contar).
  #mensaje(t, { antes, paso, aviso, total, lista }) {
    if (!antes) return '';
    if (paso === 3 && antes.paso !== 3) return aviso;
    if (aviso && aviso !== antes.aviso) return this.#lineas.length ? t.conTotal(aviso, total) : aviso;
    for (const [id, c] of antes.cant) {
      const ahora = this.#lineas.find((l) => l.productoId === id)?.cantidad ?? 0;
      if (ahora === c) continue;
      const nombre = antes.nombres.get(id);
      const texto = ahora ? t.cantidad(nombre, ahora) : t.quitado(nombre);
      return this.#lineas.length ? t.conTotal(texto, total) : `${texto}. ${t.vaciado}.`;
    }
    for (const l of this.#lineas) if (!antes.cant.has(l.productoId)) return t.conTotal(t.anadido(l.nombre), total);
    if (lista && lista !== antes.lista) return lista;
    return '';
  }

  #anunciar(mensaje) {
    if (!mensaje) return;
    const vivo = this.shadowRoot.getElementById('vivo');
    // Si el mensaje es el mismo que el anterior, se cambia un poco para que se vuelva a leer.
    vivo.textContent = vivo.textContent === mensaje ? `${mensaje} ` : mensaje;
  }
}

// Qué botón tenía el foco: [tipo, valor] según sus atributos data-* (los mismos que usan los tests y los manejadores).
const claveFoco = (el) => {
  const d = el.dataset ?? {};
  if (d.a) return ['a', d.a];
  for (const tipo of ['mas', 'menos', 'quitar']) if (d[tipo] != null) return [tipo, d[tipo]];
  return null;
};
const filaDe = (el) => {
  const fila = el.closest?.('tr[data-fila]');
  // Solo cuentan las filas de verdad: una fila que se acaba de quitar puede seguir un momento como fantasma.
  return fila ? [...fila.parentNode.querySelectorAll(':scope > tr[data-fila]')].indexOf(fila) : -1;
};

// ---------------------------------------------------------------------------------------------------------------------
// Pasar el HTML nuevo a #vista cambiando solo lo distinto. Los nodos con data-k se emparejan por su clave; el resto,
// por orden y etiqueta. Los atributos se igualan (salvo style, que solo usan las animaciones). Devuelve en «cambios»
// los nodos que entran y los que salen (los que salen con data-b, para poder plegarlos).
const esFantasma = (n) => n.nodeType === 1 && n.classList.contains('fantasma');
const claveDe = (n) => (n.nodeType === 1 ? n.getAttribute('data-k') : null);

function morfar(viejo, nuevo, cambios) {
  for (const { name } of [...viejo.attributes]) if (name !== 'style' && !nuevo.hasAttribute(name)) viejo.removeAttribute(name);
  for (const { name, value } of [...nuevo.attributes]) if (viejo.getAttribute(name) !== value) viejo.setAttribute(name, value);
  morfarHijos(viejo, nuevo, cambios);
}

function morfarHijos(padre, molde, cambios) {
  const viejos = [...padre.childNodes].filter((n) => !esFantasma(n));
  const porClave = new Map();
  for (const n of viejos) if (claveDe(n) != null) porClave.set(claveDe(n), n);
  const usados = new Set();
  const orden = [];
  let i = 0;
  for (const n of [...molde.childNodes]) {
    const k = claveDe(n);
    let par = null;
    if (k != null) {
      const c = porClave.get(k);
      if (c && c.nodeName === n.nodeName && !usados.has(c)) par = c;
    } else {
      for (let j = i; j < viejos.length; j++) {
        const v = viejos[j];
        if (!usados.has(v) && claveDe(v) == null && v.nodeName === n.nodeName) {
          par = v;
          i = j + 1;
          break;
        }
      }
    }
    if (par) {
      usados.add(par);
      if (n.nodeType === 1) morfar(par, n, cambios);
      else if (par.nodeValue !== n.nodeValue) par.nodeValue = n.nodeValue;
      orden.push(par);
    } else {
      orden.push(n);
      if (n.nodeType === 1) cambios.entran.push(n);
    }
  }
  let previo = null;
  for (const v of viejos) {
    if (usados.has(v)) {
      previo = v;
      continue;
    }
    if (v.nodeType === 1 && v.hasAttribute('data-b')) cambios.salen.push({ nodo: v, padre, previo });
    v.remove();
  }
  let ref = null;
  for (const n of orden) {
    let sitio = ref ? ref.nextSibling : padre.firstChild;
    while (sitio && esFantasma(sitio)) sitio = sitio.nextSibling;
    if (sitio !== n) padre.insertBefore(n, sitio);
    ref = n;
  }
}

// ---------------------------------------------------------------------------------------------------------------------
// Movimiento. Solo con prefers-reduced-motion: no-preference y con Web Animations (en los tests no hay: se salta).
// Antes de cambiar el DOM se toma una foto (alto, posición y texto de lo marcado); después se anima la diferencia:
//   data-b    bloque que entra (crece desde 0), sale (se pliega hasta 0) o cambia de alto (va de un alto al otro).
//             Lo que sale se queda un momento como «fantasma»: sin ids ni data-*, inerte y oculto a los lectores.
//             Si en un mismo sitio sale un bloque y entra otro (cambio de paso, carrito vacío ↔ con productos), no se
//             empujan: lo viejo se funde encima de lo nuevo y el contenedor va de un alto al otro.
//   data-num  cifra que rueda al cambiar (sube si el valor crece, baja si decrece).
//   data-txt  texto que cambia: aparece con un fundido corto.
//   data-flip celda que cambia de columna: se desliza a su sitio.
const DURACION = 300;
const CURVA = 'cubic-bezier(.2,.8,.2,1)';
// Los cambios de alto usan una curva más pareja (sin arrancar de golpe) y duran algo más cuanto más grandes son.
const CURVA_ALTO = 'cubic-bezier(.35,0,.15,1)';
const durAlto = (px) => Math.round(Math.min(420, 260 + Math.abs(px) * 0.35));
const conMovimiento = (el) =>
  typeof el.animate === 'function' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
const recorte = 'inset(-2px -100vw)';

function fotografiar(vista) {
  const foto = new Map();
  foto.padres = new Map();
  for (const el of vista.querySelectorAll('[data-b],[data-num],[data-txt],[data-flip]')) {
    if (el.closest('.fantasma')) continue;
    const caja = el.getBoundingClientRect();
    const ref = el.hasAttribute('data-flip') ? el.parentElement.closest('[data-k]') : null;
    const padre = el.parentElement;
    const pc = padre.getBoundingClientRect();
    if (el.hasAttribute('data-b')) foto.padres.set(padre, pc.height);
    foto.set(el, {
      h: caja.height,
      w: caja.width,
      arriba: caja.top - pc.top - padre.clientTop,
      izq: caja.left - pc.left - padre.clientLeft,
      x: ref ? caja.left - ref.getBoundingClientRect().left : 0,
      html: el.hasAttribute('data-txt') ? el.innerHTML : null,
      num: el.hasAttribute('data-num') ? { valor: Number(el.dataset.valor), texto: textoCifra(el) } : null,
    });
  }
  return foto;
}
const textoCifra = (el) => [...el.children].find((c) => !esFantasma(c))?.textContent ?? '';

const CERO = { minHeight: '0px', paddingTop: '0px', paddingBottom: '0px', marginTop: '0px', marginBottom: '0px', borderTopWidth: '0px', borderBottomWidth: '0px' };
const caja = (cs, h) => ({
  height: `${h}px`,
  minHeight: cs.minHeight,
  paddingTop: cs.paddingTop,
  paddingBottom: cs.paddingBottom,
  marginTop: cs.marginTop,
  marginBottom: cs.marginBottom,
  borderTopWidth: cs.borderTopWidth,
  borderBottomWidth: cs.borderBottomWidth,
});
const parar = (el) => el.getAnimations().forEach((a) => a.id === 'compra' && a.cancel());
const soltar = (el) => () => {
  if (!el.getAnimations().some((a) => a.id === 'compra' && a.playState === 'running')) el.style.removeProperty('clip-path');
};
const mover = (el, frames, opciones = {}) => el.animate(frames, { duration: DURACION, easing: CURVA, id: 'compra', ...opciones });

function animarCambios(foto, { entran, salen }) {
  const ocupados = [];

  // 0. Contenedores donde un bloque sale y otro entra a la vez: se cruzan en el sitio en lugar de empujarse.
  const conSalida = new Set(salen.filter((s) => s.nodo.hasAttribute?.('data-b') && foto.get(s.nodo)?.h >= 1).map((s) => s.padre));
  const cruce = new Set(
    entran.filter((el) => el.isConnected && el.hasAttribute('data-b') && conSalida.has(el.parentElement)).map((el) => el.parentElement),
  );
  for (const padre of cruce) {
    const h0 = foto.padres.get(padre);
    if (h0 == null || !padre.isConnected) {
      cruce.delete(padre);
      continue;
    }
    parar(padre);
    if (getComputedStyle(padre).position === 'static') padre.style.position = 'relative';
    const h1 = padre.getBoundingClientRect().height;
    padre.style.clipPath = recorte;
    const a = mover(padre, [{ height: `${h0}px` }, { height: `${h1}px` }], { duration: durAlto(h1 - h0), easing: CURVA_ALTO });
    a.onfinish = a.oncancel = () => {
      soltar(padre)();
      if (!padre.getAnimations().some((x) => x.id === 'compra' && x.playState === 'running')) padre.style.removeProperty('position');
    };
    ocupados.push(padre);
  }

  // 1. Lo que sale vuelve a su sitio como fantasma y se pliega (o, en un cruce, se funde encima de lo nuevo).
  const tras = new Map();
  for (const { nodo, padre, previo } of salen) {
    const f = foto.get(nodo);
    if (!f || f.h < 1 || !padre.isConnected) continue;
    const cruza = cruce.has(padre) && nodo.hasAttribute('data-b');
    for (const n of [nodo, ...nodo.querySelectorAll('*')]) {
      for (const { name } of [...n.attributes]) if (name === 'id' || name.startsWith('data-')) n.removeAttribute(name);
      n.classList.remove('ok', 'campana');
    }
    nodo.classList.add('fantasma');
    nodo.inert = true;
    nodo.setAttribute('aria-hidden', 'true');
    const despues = tras.get(previo) ?? previo;
    padre.insertBefore(nodo, despues && despues.parentNode === padre ? despues.nextSibling : padre.firstChild);
    tras.set(previo, nodo);
    if (cruza) {
      Object.assign(nodo.style, {
        position: 'absolute',
        top: `${f.arriba}px`,
        left: `${f.izq}px`,
        width: `${f.w}px`,
        height: `${f.h}px`,
        boxSizing: 'border-box',
        margin: '0',
        zIndex: '1',
      });
      mover(nodo, [{ opacity: 1 }, { opacity: 0, transform: 'translateY(-4px)' }], { duration: 200, easing: 'ease-out', fill: 'forwards' }).onfinish =
        () => nodo.remove();
      continue;
    }
    const cs = getComputedStyle(nodo);
    nodo.style.clipPath = recorte;
    mover(nodo, [{ ...caja(cs, f.h), opacity: 1 }, { opacity: 0, offset: 0.4 }, { height: '0px', ...CERO, opacity: 0 }], {
      duration: durAlto(f.h),
      easing: CURVA_ALTO,
    }).onfinish = () => nodo.remove();
    ocupados.push(nodo);
  }

  // 2. Lo que entra crece desde 0 (los bloques) o aparece con un fundido (lo demás).
  for (const el of entran) {
    if (!el.isConnected) continue;
    if (el.hasAttribute('data-b') && cruce.has(el.parentElement)) {
      mover(el, [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 280, delay: 90, fill: 'backwards' });
    } else if (el.hasAttribute('data-b')) {
      const h = el.getBoundingClientRect().height;
      if (h < 1) continue;
      const cs = getComputedStyle(el);
      el.style.clipPath = recorte;
      const a = mover(el, [{ height: '0px', ...CERO, opacity: 0 }, { opacity: 0, offset: 0.3 }, { ...caja(cs, h), opacity: 1 }], {
        duration: durAlto(h),
        easing: CURVA_ALTO,
      });
      a.onfinish = a.oncancel = soltar(el);
      ocupados.push(el);
    } else {
      mover(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 220 });
    }
  }

  // 3. Los bloques que siguen y cambian de alto van de un alto al otro. De dentro hacia fuera: si un bloque de dentro
  //    ya se anima, el de fuera le sigue solo.
  const hondura = (el) => {
    let n = 0;
    for (let p = el; p; p = p.parentElement) n++;
    return n;
  };
  const siguen = [...foto.keys()].filter((el) => el.hasAttribute('data-b') && el.isConnected && !el.closest('.fantasma'));
  siguen.sort((a, b) => hondura(b) - hondura(a));
  for (const el of siguen) {
    if (ocupados.some((x) => el.contains(x))) continue;
    parar(el);
    const h0 = foto.get(el).h;
    const h1 = el.getBoundingClientRect().height;
    if (Math.abs(h1 - h0) < 1) continue;
    el.style.clipPath = recorte;
    const a = mover(el, [{ height: `${h0}px` }, { height: `${h1}px` }], { duration: durAlto(h1 - h0), easing: CURVA_ALTO });
    a.onfinish = a.oncancel = soltar(el);
    ocupados.push(el);
  }

  // 4. Celdas que cambian de columna, cifras que ruedan y textos que cambian.
  for (const [el, f] of foto) {
    if (!el.isConnected || el.closest('.fantasma')) continue;
    if (el.hasAttribute('data-flip')) {
      const ref = el.parentElement.closest('[data-k]');
      const dx = f.x - (el.getBoundingClientRect().left - ref.getBoundingClientRect().left);
      if (Math.abs(dx) > 1) mover(el, [{ transform: `translateX(${dx}px)` }, { transform: 'none' }]);
    }
    if (f.num) {
      const actual = [...el.children].find((c) => !esFantasma(c));
      if (!actual || !f.num.texto || actual.textContent === f.num.texto) continue;
      el.querySelectorAll(':scope > .fantasma').forEach((g) => g.remove());
      const dir = Math.sign(Number(el.dataset.valor) - f.num.valor);
      if (!dir) {
        mover(actual, [{ opacity: 0 }, { opacity: 1 }], { duration: 220 });
        continue;
      }
      const viejo = document.createElement('span');
      viejo.className = 'fantasma';
      viejo.setAttribute('aria-hidden', 'true');
      viejo.textContent = f.num.texto;
      el.append(viejo);
      mover(viejo, [{ transform: 'none', opacity: 1 }, { transform: `translateY(${-dir * 80}%)`, opacity: 0 }], { duration: 260 }).onfinish = () => viejo.remove();
      mover(actual, [{ transform: `translateY(${dir * 80}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260 });
    }
    if (f.html != null && el.innerHTML !== f.html && !ocupados.includes(el)) {
      mover(el, [{ opacity: 0, transform: 'translateY(.2em)' }, { opacity: 1, transform: 'none' }], { duration: 240 });
    }
  }
}

if (!customElements.get('ucjc-compra')) {
  customElements.define('ucjc-compra', UcjcCompra);
}
