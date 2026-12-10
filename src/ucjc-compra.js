// Compra B: parte del código de Compra A (tienda-ucjc-compra/tienda-ucjc-compra, gh-pages v0.2.0/remote.js)
// y lo mejora. Misma etiqueta y mismos contratos firmados; cambia el aspecto y se corrigen fallos.

// Escucha (firmados en tienda-ucjc-contratos)
const EVT_ADD = 'ucjc:descubrimiento:anadir-al-carrito@1';
const EVT_SES = 'ucjc:identidad:sesion-cambiada@1';
const EVT_CAMP = 'ucjc:descubrimiento:campana-cambiada@1';
const EVT_MONEDA = 'ucjc:descubrimiento:moneda-cambiada@1';
const EVT_PREF = 'ucjc:identidad:preferencias-cambiadas@1';
const EVT_SEL = 'ucjc:descubrimiento:seleccion-cambiada@1';
const EVT_LISTA = 'ucjc:datos:lista-pedidos-cambiada@1';
// Emite
const EVT_PED = 'ucjc:compra:pedido-confirmado@1';
const EVT_PED2 = 'ucjc:compra:pedido-confirmado@2';
const EVT_CARRITO = 'ucjc:compra:carrito-cambiado@1';
const EVT_CHECKOUT = 'ucjc:compra:checkout-iniciado@1';

// moneda-cambiada@1 solo dice en qué moneda está el catálogo: anadir-al-carrito@1 sigue mandando el precio
// en euros. Compra convierte para enseñar los importes y para el pedido @2. Ningún contrato fija el tipo:
// USD 1,10 es el que usan los catálogos de Descubrimiento (19,99 € -> 21,99 US$); GBP 0,85 es provisional.
export const TASAS = { EUR: 1, USD: 1.1, GBP: 0.85 };
const redondear = (n) => Math.round(n * 100) / 100;

// Textos de la pieza. preferencias-cambiadas@1 elige el idioma; los que no están aquí usan el español,
// pero los importes se escriben siempre al estilo del idioma recibido (Intl).
const TEXTOS = {
  es: {
    titulo: 'UCJC Compra',
    sinSesion: 'Sin sesión',
    sesion: (id) => `Sesión: ${id}`,
    monedaChip: (m) => `Moneda: ${m}`,
    progreso: 'Progreso de la compra',
    pasos: ['1. Carrito', '2. Pago', '3. Sesión', '4. Confirmar'],
    carrito: 'Carrito',
    sub: 'Revisa los productos antes de pagar.',
    subPago: 'Pago iniciado: revisa el pedido y confírmalo.',
    cab: ['Producto', 'Cantidad', 'Precio', 'Acciones'],
    porUd: '/ ud.',
    vacio: 'Tu carrito está vacío. Añade productos desde el catálogo.',
    total: 'Total',
    vaciar: 'Vaciar',
    pagar: 'Ir a pagar',
    volver: 'Volver al carrito',
    confirmar: 'Confirmar pedido',
    quitar: 'Quitar',
    menosUna: (n) => `Quitar una unidad de ${n}`,
    masUna: (n) => `Añadir una unidad de ${n}`,
    quitarTodo: (n) => `Quitar ${n} del carrito`,
    motivoVacio: 'El carrito está vacío: añade un producto del catálogo para poder pagar.',
    motivoSesion: 'Inicia sesión en Identidad para confirmar el pedido.',
    anadido: (n) => `Añadido: ${n}`,
    vaciado: 'Carrito vacío',
    confirmado: (id, t) => `Pedido ${id} confirmado (${t})`,
    viendo: 'Estás viendo',
    anadirSel: (n, p) => `Añadir ${n} · ${p}`,
    enLista: (n) => `Tu pedido ya está en Mis pedidos (${n} ${n === 1 ? 'pedido' : 'pedidos'}).`,
    tienes: (n) => `Tienes ${n} ${n === 1 ? 'pedido' : 'pedidos'} en Mis pedidos.`,
    campana: 'Campaña activa',
  },
  en: {
    titulo: 'UCJC Checkout',
    sinSesion: 'Not signed in',
    sesion: (id) => `Signed in: ${id}`,
    monedaChip: (m) => `Currency: ${m}`,
    progreso: 'Checkout progress',
    pasos: ['1. Cart', '2. Checkout', '3. Sign in', '4. Confirm'],
    carrito: 'Cart',
    sub: 'Review your items before checking out.',
    subPago: 'Checkout started: review your order and place it.',
    cab: ['Product', 'Quantity', 'Price', 'Actions'],
    porUd: 'each',
    vacio: 'Your cart is empty. Add products from the catalogue.',
    total: 'Total',
    vaciar: 'Empty cart',
    pagar: 'Go to checkout',
    volver: 'Back to cart',
    confirmar: 'Place order',
    quitar: 'Remove',
    menosUna: (n) => `Remove one ${n}`,
    masUna: (n) => `Add one more ${n}`,
    quitarTodo: (n) => `Remove ${n} from the cart`,
    motivoVacio: 'Your cart is empty: add a product from the catalogue to check out.',
    motivoSesion: 'Sign in with Identity to place the order.',
    anadido: (n) => `Added: ${n}`,
    vaciado: 'Cart emptied',
    confirmado: (id, t) => `Order ${id} placed (${t})`,
    viendo: 'You are viewing',
    anadirSel: (n, p) => `Add ${n} · ${p}`,
    enLista: (n) => `Your order is now in My orders (${n} ${n === 1 ? 'order' : 'orders'}).`,
    tienes: (n) => `You have ${n} ${n === 1 ? 'order' : 'orders'} in My orders.`,
    campana: 'Campaign on',
  },
};

// El nombre del producto viene de otra pieza: se escapa antes de meterlo en innerHTML.
const esc = (t) =>
  String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// presentacion-campus@1 (regla 6): con campus se emite con ucjcCampus.emitir; sin él, window.dispatchEvent.
const emitir = (nombre, detail) => {
  if (window.ucjcCampus?.version === '1') window.ucjcCampus.emitir(nombre, detail);
  else window.dispatchEvent(new CustomEvent(nombre, { detail }));
};

// Estilo común de campus (presentacion-campus@1): solo variables --ucjc-* (llegan por herencia al Shadow DOM)
// y clases .ucjc-* (las entrega ucjcCampus.adoptar). Los valores tras la coma son por si el shell no las carga.
const css = `
  :host { display:block; font-family:var(--ucjc-font-sans, "Figtree","Segoe UI",sans-serif); font-size:16px; line-height:1.5; color:var(--ucjc-ink, #1a242c); }
  header { background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); padding:var(--ucjc-space-lg, 1.25rem) 1.5rem; display:flex; justify-content:space-between; align-items:center; gap:0.5rem 1rem; flex-wrap:wrap; }
  header h1 { margin:0; font:700 1.4rem var(--ucjc-font-display, Georgia,serif); letter-spacing:-0.02em; }
  .chips { display:flex; gap:6px; flex-wrap:wrap; }
  .chip { font-size:0.8rem; padding:2px 10px; border-radius:999px; background:color-mix(in srgb, var(--ucjc-leaf, #2f6f4e) 18%, var(--ucjc-panel, #fbfcfb)); color:var(--ucjc-leaf, #2f6f4e); font-weight:700; }
  .chip.sin { background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-warn, #8a3a3a); }
  .chip.moneda { background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-brand, #0b3d4a); }
  main { max-width:var(--ucjc-max, 72rem); margin:var(--ucjc-space-lg, 1.25rem) auto; padding:0 1rem; }
  .carrito { max-width:42rem; margin:0 auto; }
  ol.pasos { display:flex; gap:6px; list-style:none; padding:0; margin:0 0 1rem; font-size:0.8rem; }
  ol.pasos li { flex:1; text-align:center; padding:4px; border-radius:var(--ucjc-radius, 6px); background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-muted, #5a6a76); }
  ol.pasos li.hecho { background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); font-weight:700; }
  h2 { font:700 1.4rem var(--ucjc-font-display, Georgia,serif); color:var(--ucjc-brand, #0b3d4a); letter-spacing:-0.02em; margin:0 0 4px; }
  .sub { margin:0 0 1rem; color:var(--ucjc-muted, #5a6a76); font-size:0.9rem; }
  .box { background:var(--ucjc-panel, #fbfcfb); border:1px solid var(--ucjc-edge, #d3dcdf); border-radius:var(--ucjc-radius, 6px); padding:var(--ucjc-space-lg, 1.25rem); }
  .lista { max-height:240px; overflow-y:auto; border-bottom:1px solid var(--ucjc-edge, #d3dcdf); }
  table { width:100%; border-collapse:collapse; }
  th { position:sticky; top:0; background:var(--ucjc-panel, #fbfcfb); text-align:left; font-size:0.78rem; letter-spacing:0.04em; text-transform:uppercase; color:var(--ucjc-muted, #5a6a76); border-bottom:1px solid var(--ucjc-edge, #d3dcdf); padding:6px 4px; }
  td { padding:8px 4px; border-bottom:1px solid var(--ucjc-mist, #e6ece8); vertical-align:middle; }
  .r { text-align:right; }
  .ud { display:block; font-size:0.78rem; color:var(--ucjc-muted, #5a6a76); }
  .cant { display:inline-flex; align-items:center; gap:6px; }
  .cant button { width:30px; height:30px; padding:0; border-radius:50%; font-size:1rem; line-height:1; }
  .quitar { padding:2px 8px; font-size:0.8rem; }
  .vacio { color:var(--ucjc-muted, #5a6a76); font-style:italic; text-align:center; padding:18px 4px; }
  .total { text-align:right; font-size:1.1rem; margin:14px 0; color:var(--ucjc-brand, #0b3d4a); }
  .row { display:flex; flex-wrap:wrap; gap:var(--ucjc-space, 0.75rem); align-items:center; }
  button { font:inherit; font-size:0.9rem; }
  button.main { margin-left:auto; }
  button:disabled { opacity:0.55; cursor:not-allowed; }
  .motivo { margin:10px 0 0; font-size:0.9rem; color:var(--ucjc-warn, #8a3a3a); text-align:right; }
  .campana { margin:0 0 14px; padding:10px 14px; border-radius:var(--ucjc-radius, 6px); background:var(--ucjc-ink, #1a242c); color:var(--ucjc-panel, #fbfcfb); font-weight:700; text-align:center; }
  .seleccion { display:flex; flex-wrap:wrap; gap:var(--ucjc-space, 0.75rem); align-items:center; justify-content:space-between; margin:0 0 14px; padding:10px 14px; border:1px dashed var(--ucjc-brand-bright, #146b7a); border-radius:var(--ucjc-radius, 6px); background:var(--ucjc-fog, #f4f6f4); font-size:0.9rem; }
  .ok { margin:12px 0 0; font-size:0.9rem; color:var(--ucjc-leaf, #2f6f4e); min-height:1.2em; }
  .en-lista { margin:6px 0 0; font-size:0.9rem; color:var(--ucjc-brand-bright, #146b7a); }
  /* preferencias-cambiadas@1: densidad compacta. */
  :host([data-densidad="compacta"]) { font-size:14px; }
  :host([data-densidad="compacta"]) header { padding:var(--ucjc-space, 0.75rem) 1rem; }
  :host([data-densidad="compacta"]) .box { padding:var(--ucjc-space, 0.75rem); }
  :host([data-densidad="compacta"]) td { padding:3px 4px; }
  :host([data-densidad="compacta"]) .cant button { width:24px; height:24px; }
  /* Respaldo si campus.css no se ha cargado: los botones siguen siendo legibles. */
  button:not(.ucjc-btn) { padding:0.45rem 0.9rem; border:1px solid var(--ucjc-edge, #c4c4c4); border-radius:var(--ucjc-radius, 6px); background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-brand, #0b3d4a); cursor:pointer; }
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
  #lista = null; // { n, esElUltimo } según lista-pedidos-cambiada@1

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

  #onAdd = (e) => {
    const d = e.detail || {};
    if (!d.productoId) return;
    this.#anadir({
      productoId: String(d.productoId),
      nombre: String(d.nombre ?? 'Producto'),
      precio: Number(d.precio) || 0,
      cantidad: Math.max(1, Number(d.cantidad) || 1),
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
    if (!Object.hasOwn(TASAS, m)) {
      console.warn(`[compra] ${EVT_MONEDA} con una moneda que no está en el contrato; se ignora`, e.detail);
      return;
    }
    this.#moneda = m;
    this.#pintar();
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
    [EVT_SES, this.#onSes],
    [EVT_CAMP, this.#onCamp],
    [EVT_MONEDA, this.#onMoneda],
    [EVT_PREF, this.#onPref],
    [EVT_SEL, this.#onSel],
    [EVT_LISTA, this.#onLista],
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
    emitir(EVT_CARRITO, {
      lineas: this.#lineas.map(({ productoId, nombre, precio, cantidad }) => ({ productoId, nombre, precio, cantidad })),
      totalLineas: this.#totalLineas(),
      momento: new Date().toISOString(),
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
    const lineas = this.#lineas.map(({ productoId, nombre, precio, cantidad }) => ({ productoId, nombre, precio, cantidad }));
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

  #pintar() {
    if (!this.shadowRoot) return;
    const t = this.#t;
    const motivo = this.#motivo();
    const hay = this.#lineas.length > 0;
    if (this.#densidad === 'compacta') this.setAttribute('data-densidad', 'compacta');
    else this.removeAttribute('data-densidad');

    const filas = hay
      ? this.#lineas
          .map((l) => {
            const n = esc(l.nombre);
            const id = esc(l.productoId);
            const ud = this.#unidad(l.precio);
            return `<tr>
              <td>${n}<span class="ud">${this.#importe(ud)} ${t.porUd}</span></td>
              <td class="r"><span class="cant">
                <button type="button" class="ucjc-btn" data-menos="${id}" aria-label="${esc(t.menosUna(l.nombre))}">−</button>
                <span>${l.cantidad}</span>
                <button type="button" class="ucjc-btn" data-mas="${id}" aria-label="${esc(t.masUna(l.nombre))}">+</button>
              </span></td>
              <td class="r">${this.#importe(redondear(ud * l.cantidad))}</td>
              <td class="r"><button type="button" class="ucjc-btn quitar" data-quitar="${id}" aria-label="${esc(t.quitarTodo(l.nombre))}">${t.quitar}</button></td>
            </tr>`;
          })
          .join('')
      : `<tr><td colspan="4" class="vacio">${t.vacio}</td></tr>`;

    const sel = this.#seleccion;
    const bloqueSel = sel
      ? `<div class="seleccion" data-seleccion="${esc(sel.productoId)}"><span>${t.viendo}: <b>${esc(sel.nombre)}</b></span>
          <button type="button" class="ucjc-btn" data-a="sel">${esc(t.anadirSel(sel.nombre, this.#importe(this.#unidad(sel.precio))))}</button></div>`
      : '';

    const botones = this.#enPago
      ? `<button type="button" class="ucjc-btn" data-a="volver">${t.volver}</button>
         <button type="button" data-a="ok" class="ucjc-btn ucjc-btn-primary main" ${motivo ? 'disabled aria-describedby="motivo"' : ''}>${t.confirmar}</button>`
      : `<button type="button" class="ucjc-btn" data-a="vaciar" ${hay ? '' : 'disabled'}>${t.vaciar}</button>
         <button type="button" data-a="pagar" class="ucjc-btn ucjc-btn-primary main" ${motivo ? 'disabled aria-describedby="motivo"' : ''}>${t.pagar}</button>`;

    const lista = this.#lista ? (this.#lista.esElUltimo ? t.enLista(this.#lista.n) : t.tienes(this.#lista.n)) : '';
    const [p1, p2, p3, p4] = t.pasos;
    this.shadowRoot.innerHTML = `
      <style>${css}</style>
      <header>
        <h1>${t.titulo}</h1>
        <span class="chips">
          <span class="chip ${this.#usuarioId ? '' : 'sin'}" data-sesion>${this.#usuarioId ? esc(t.sesion(this.#usuarioId)) : t.sinSesion}</span>
          <span class="chip moneda" data-moneda="${this.#moneda}">${t.monedaChip(this.#moneda)}</span>
        </span>
      </header>
      <main lang="${esc(this.#idioma)}"><div class="carrito">
        ${this.#campana ? `<p class="campana" role="status" data-campana="${esc(this.#campana.codigo)}">${esc(this.#campana.etiqueta || t.campana)}</p>` : ''}
        ${bloqueSel}
        <ol class="pasos" aria-label="${t.progreso}">
          <li class="${hay || this.#enPago ? 'hecho' : ''}">${p1}</li>
          <li class="${this.#enPago ? 'hecho' : ''}">${p2}</li>
          <li class="${this.#usuarioId ? 'hecho' : ''}">${p3}</li>
          <li class="${this.#enPago && !motivo ? 'hecho' : ''}">${p4}</li>
        </ol>
        <h2>${t.carrito}</h2>
        <p class="sub">${this.#enPago ? t.subPago : t.sub}</p>
        <div class="box">
          <div class="lista"><table>
            <tr>${t.cab.map((c, i) => (i === 3 ? `<th><span hidden>${c}</span></th>` : `<th${i ? ' class="r"' : ''}>${c}</th>`)).join('')}</tr>
            ${filas}
          </table></div>
          <p class="total"><b>${t.total}: <span data-total>${this.#importe(this.#totalEnMoneda())}</span></b></p>
          <div class="row">${botones}</div>
          ${motivo ? `<p id="motivo" class="motivo">${motivo}</p>` : ''}
          <p class="ok" role="status">${esc(this.#flash())}</p>
          ${lista ? `<p class="en-lista" role="status" data-lista>${esc(lista)}</p>` : ''}
        </div>
      </div></main>`;

    const r = this.shadowRoot;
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
  }
}

if (!customElements.get('ucjc-compra')) {
  customElements.define('ucjc-compra', UcjcCompra);
}
