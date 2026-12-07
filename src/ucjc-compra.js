// Compra B: parte del código de Compra A (tienda-ucjc-compra/tienda-ucjc-compra, gh-pages v0.2.0/remote.js)
// y lo mejora. Misma etiqueta y mismos eventos @1; cambia el aspecto y se corrigen fallos.
const EVT_ADD = 'ucjc:descubrimiento:anadir-al-carrito@1';
const EVT_SES = 'ucjc:identidad:sesion-cambiada@1';
const EVT_PED = 'ucjc:compra:pedido-confirmado@1';
// Black Friday (contrato en `propuesto` desde el 23/11): solo se escucha para mostrar un aviso.
// No cambia el carrito, los precios ni el pedido-confirmado@1.
const EVT_CAMP = 'ucjc:descubrimiento:campana-cambiada@1';

const euros = (n) => `${n.toFixed(2).replace('.', ',')} €`;
// El nombre del producto viene de otra pieza: se escapa antes de meterlo en innerHTML.
const esc = (t) =>
  String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Estilo común de campus (presentacion-campus@1): solo variables --ucjc-* (llegan por herencia al Shadow DOM)
// y clases .ucjc-* (las entrega ucjcCampus.adoptar). Los valores tras la coma son por si el shell no las carga.
const css = `
  :host { display:block; font:16px/1.5 var(--ucjc-font-sans, "Figtree","Segoe UI",sans-serif); color:var(--ucjc-ink, #1a242c); }
  header { background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); padding:var(--ucjc-space-lg, 1.25rem) 1.5rem; display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap; }
  header h1 { margin:0; font:700 1.4rem var(--ucjc-font-display, Georgia,serif); letter-spacing:-0.02em; }
  .chip { font-size:0.8rem; padding:2px 10px; border-radius:999px; background:color-mix(in srgb, var(--ucjc-leaf, #2f6f4e) 18%, var(--ucjc-panel, #fbfcfb)); color:var(--ucjc-leaf, #2f6f4e); font-weight:700; }
  .chip.sin { background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-warn, #8a3a3a); }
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
  .ok { margin:12px 0 0; font-size:0.9rem; color:var(--ucjc-leaf, #2f6f4e); min-height:1.2em; }
  /* Respaldo si campus.css no se ha cargado: los botones siguen siendo legibles. */
  button:not(.ucjc-btn) { padding:0.45rem 0.9rem; border:1px solid var(--ucjc-edge, #c4c4c4); border-radius:var(--ucjc-radius, 6px); background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-brand, #0b3d4a); cursor:pointer; }
`;

class UcjcCompra extends HTMLElement {
  #lineas = [];
  #usuarioId = null;
  #flash = '';
  #campana = null; // { codigo, etiqueta } mientras haya una campaña encendida

  #onAdd = (e) => {
    const d = e.detail || {};
    if (!d.productoId) return;
    const cantidad = Math.max(1, Number(d.cantidad) || 1);
    // Mejora: el mismo producto suma cantidad en su línea en vez de repetir filas.
    const existente = this.#lineas.find((l) => l.productoId === String(d.productoId));
    if (existente) existente.cantidad += cantidad;
    else
      this.#lineas.push({
        productoId: String(d.productoId),
        nombre: String(d.nombre ?? 'Producto'),
        precio: Number(d.precio) || 0,
        cantidad,
      });
    this.#flash = `Añadido: ${d.nombre || d.productoId}`;
    this.#pintar();
  };

  #onSes = (e) => {
    const d = e.detail || {};
    const antes = this.#usuarioId;
    this.#usuarioId = d.autenticado === true && d.usuario ? d.usuario.id ?? null : null;
    // Corrección: al cambiar de usuario no se deja a la vista el pedido confirmado por el anterior.
    if (antes !== this.#usuarioId) this.#flash = '';
    this.#pintar();
  };

  #onCamp = (e) => {
    const d = e.detail || {};
    // Payload que no cumple el contrato (activa no booleana): se ignora y se queda como estaba.
    if (typeof d.activa !== 'boolean') return;
    this.#campana = d.activa
      ? { codigo: String(d.codigo ?? ''), etiqueta: String(d.etiqueta || d.codigo || 'Campaña activa') }
      : null;
    this.#pintar();
  };

  connectedCallback() {
    // Corrección: el shell puede quitar y volver a poner el elemento; attachShadow dos veces lanza error.
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    // Contrato presentacion-campus@1 (regla 7): sin campus (demo, tests) sigue con los valores de reserva.
    if (window.ucjcCampus?.version !== '1') console.warn('[compra] sin campus: uso los valores de reserva y window.dispatchEvent');
    // Contrato presentacion-campus@1: las clases .ucjc-* se entregan una vez; sobreviven a innerHTML.
    window.ucjcCampus?.adoptar?.(this.shadowRoot);
    window.addEventListener(EVT_ADD, this.#onAdd);
    window.addEventListener(EVT_SES, this.#onSes);
    window.addEventListener(EVT_CAMP, this.#onCamp);
    this.#pintar();
  }

  disconnectedCallback() {
    window.removeEventListener(EVT_ADD, this.#onAdd);
    window.removeEventListener(EVT_SES, this.#onSes);
    window.removeEventListener(EVT_CAMP, this.#onCamp);
  }

  #total() {
    return this.#lineas.reduce((s, l) => s + l.precio * l.cantidad, 0);
  }

  // Mejora: el botón desactivado dice por qué (null si se puede confirmar).
  #motivo() {
    if (!this.#lineas.length) return 'El carrito está vacío: añade un producto del catálogo para poder confirmar.';
    if (!this.#usuarioId) return 'Inicia sesión en Identidad para confirmar el pedido.';
    return null;
  }

  #confirmar() {
    if (this.#motivo()) return;
    const pedidoId = `PED-${Date.now()}`;
    const lineas = this.#lineas.map(({ productoId, nombre, precio, cantidad }) => ({ productoId, nombre, precio, cantidad }));
    const detail = {
      pedidoId,
      usuarioId: this.#usuarioId,
      creadoEn: new Date().toISOString(),
      total: Number(this.#total().toFixed(2)),
      lineas,
    };
    if (window.ucjcCampus) window.ucjcCampus.emitir(EVT_PED, detail);
    else window.dispatchEvent(new CustomEvent(EVT_PED, { detail }));
    this.#lineas = [];
    this.#flash = `Pedido ${pedidoId} confirmado (${euros(detail.total)})`;
    this.#pintar();
  }

  #cambiar(productoId, delta) {
    const l = this.#lineas.find((x) => x.productoId === productoId);
    if (!l) return;
    l.cantidad += delta;
    if (l.cantidad < 1) this.#lineas = this.#lineas.filter((x) => x !== l);
    this.#flash = '';
    this.#pintar();
  }

  #pintar() {
    const motivo = this.#motivo();
    const hay = this.#lineas.length > 0;
    const filas = hay
      ? this.#lineas
          .map((l) => {
            const n = esc(l.nombre);
            const id = esc(l.productoId);
            return `<tr>
              <td>${n}<span class="ud">${euros(l.precio)} / ud.</span></td>
              <td class="r"><span class="cant">
                <button type="button" class="ucjc-btn" data-menos="${id}" aria-label="Quitar una unidad de ${n}">−</button>
                <span>${l.cantidad}</span>
                <button type="button" class="ucjc-btn" data-mas="${id}" aria-label="Añadir una unidad de ${n}">+</button>
              </span></td>
              <td class="r">${euros(l.precio * l.cantidad)}</td>
              <td class="r"><button type="button" class="ucjc-btn quitar" data-quitar="${id}" aria-label="Quitar ${n} del carrito">Quitar</button></td>
            </tr>`;
          })
          .join('')
      : '<tr><td colspan="4" class="vacio">Tu carrito está vacío. Añade productos desde el catálogo.</td></tr>';

    this.shadowRoot.innerHTML = `
      <style>${css}</style>
      <header>
        <h1>UCJC Compra</h1>
        <span class="chip ${this.#usuarioId ? '' : 'sin'}">${this.#usuarioId ? `Sesión: ${esc(this.#usuarioId)}` : 'Sin sesión'}</span>
      </header>
      <main><div class="carrito">
        ${this.#campana ? `<p class="campana" role="status" data-campana="${esc(this.#campana.codigo)}">${esc(this.#campana.etiqueta)}</p>` : ''}
        <ol class="pasos" aria-label="Progreso de la compra">
          <li class="${hay ? 'hecho' : ''}">1. Carrito</li>
          <li class="${this.#usuarioId ? 'hecho' : ''}">2. Sesión</li>
          <li class="${motivo ? '' : 'hecho'}">3. Confirmar</li>
        </ol>
        <h2>Carrito</h2>
        <p class="sub">Revisa los productos antes de confirmar el pedido.</p>
        <div class="box">
          <div class="lista"><table>
            <tr><th>Producto</th><th class="r">Cantidad</th><th class="r">Precio</th><th><span hidden>Acciones</span></th></tr>
            ${filas}
          </table></div>
          <p class="total"><b>Total: <span data-total>${euros(this.#total())}</span></b></p>
          <div class="row">
            <button type="button" class="ucjc-btn" data-a="vaciar" ${hay ? '' : 'disabled'}>Vaciar</button>
            <button type="button" data-a="ok" class="ucjc-btn ucjc-btn-primary main" ${motivo ? 'disabled aria-describedby="motivo"' : ''}>Confirmar pedido</button>
          </div>
          ${motivo ? `<p id="motivo" class="motivo">${motivo}</p>` : ''}
          <p class="ok" role="status">${esc(this.#flash)}</p>
        </div>
      </div></main>`;

    const r = this.shadowRoot;
    r.querySelector('[data-a="ok"]').onclick = () => this.#confirmar();
    r.querySelector('[data-a="vaciar"]').onclick = () => {
      this.#lineas = [];
      this.#flash = 'Carrito vacío';
      this.#pintar();
    };
    r.querySelectorAll('[data-mas]').forEach((b) => (b.onclick = () => this.#cambiar(b.dataset.mas, +1)));
    r.querySelectorAll('[data-menos]').forEach((b) => (b.onclick = () => this.#cambiar(b.dataset.menos, -1)));
    r.querySelectorAll('[data-quitar]').forEach((b) => (b.onclick = () => this.#cambiar(b.dataset.quitar, -Infinity)));
  }
}

if (!customElements.get('ucjc-compra')) {
  customElements.define('ucjc-compra', UcjcCompra);
}
