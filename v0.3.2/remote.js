// src/ucjc-compra.js
var e = "ucjc:descubrimiento:anadir-al-carrito@1", t = "ucjc:identidad:sesion-cambiada@1", n = "ucjc:compra:pedido-confirmado@1", r = "ucjc:descubrimiento:campana-cambiada@1", i = (e) => `${e.toFixed(2).replace(".", ",")} €`, a = (e) => String(e).replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), o = "\n  :host { display:block; font:16px/1.5 var(--ucjc-font-sans, \"Figtree\",\"Segoe UI\",sans-serif); color:var(--ucjc-ink, #1a242c); }\n  header { background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); padding:var(--ucjc-space-lg, 1.25rem) 1.5rem; display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap; }\n  header h1 { margin:0; font:700 1.4rem var(--ucjc-font-display, Georgia,serif); letter-spacing:-0.02em; }\n  .chip { font-size:0.8rem; padding:2px 10px; border-radius:999px; background:color-mix(in srgb, var(--ucjc-leaf, #2f6f4e) 18%, var(--ucjc-panel, #fbfcfb)); color:var(--ucjc-leaf, #2f6f4e); font-weight:700; }\n  .chip.sin { background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-warn, #8a3a3a); }\n  main { max-width:var(--ucjc-max, 72rem); margin:var(--ucjc-space-lg, 1.25rem) auto; padding:0 1rem; }\n  .carrito { max-width:42rem; margin:0 auto; }\n  ol.pasos { display:flex; gap:6px; list-style:none; padding:0; margin:0 0 1rem; font-size:0.8rem; }\n  ol.pasos li { flex:1; text-align:center; padding:4px; border-radius:var(--ucjc-radius, 6px); background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-muted, #5a6a76); }\n  ol.pasos li.hecho { background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); font-weight:700; }\n  h2 { font:700 1.4rem var(--ucjc-font-display, Georgia,serif); color:var(--ucjc-brand, #0b3d4a); letter-spacing:-0.02em; margin:0 0 4px; }\n  .sub { margin:0 0 1rem; color:var(--ucjc-muted, #5a6a76); font-size:0.9rem; }\n  .box { background:var(--ucjc-panel, #fbfcfb); border:1px solid var(--ucjc-edge, #d3dcdf); border-radius:var(--ucjc-radius, 6px); padding:var(--ucjc-space-lg, 1.25rem); }\n  .lista { max-height:240px; overflow-y:auto; border-bottom:1px solid var(--ucjc-edge, #d3dcdf); }\n  table { width:100%; border-collapse:collapse; }\n  th { position:sticky; top:0; background:var(--ucjc-panel, #fbfcfb); text-align:left; font-size:0.78rem; letter-spacing:0.04em; text-transform:uppercase; color:var(--ucjc-muted, #5a6a76); border-bottom:1px solid var(--ucjc-edge, #d3dcdf); padding:6px 4px; }\n  td { padding:8px 4px; border-bottom:1px solid var(--ucjc-mist, #e6ece8); vertical-align:middle; }\n  .r { text-align:right; }\n  .ud { display:block; font-size:0.78rem; color:var(--ucjc-muted, #5a6a76); }\n  .cant { display:inline-flex; align-items:center; gap:6px; }\n  .cant button { width:30px; height:30px; padding:0; border-radius:50%; font-size:1rem; line-height:1; }\n  .quitar { padding:2px 8px; font-size:0.8rem; }\n  .vacio { color:var(--ucjc-muted, #5a6a76); font-style:italic; text-align:center; padding:18px 4px; }\n  .total { text-align:right; font-size:1.1rem; margin:14px 0; color:var(--ucjc-brand, #0b3d4a); }\n  .row { display:flex; flex-wrap:wrap; gap:var(--ucjc-space, 0.75rem); align-items:center; }\n  button { font:inherit; font-size:0.9rem; }\n  button.main { margin-left:auto; }\n  button:disabled { opacity:0.55; cursor:not-allowed; }\n  .motivo { margin:10px 0 0; font-size:0.9rem; color:var(--ucjc-warn, #8a3a3a); text-align:right; }\n  .campana { margin:0 0 14px; padding:10px 14px; border-radius:var(--ucjc-radius, 6px); background:var(--ucjc-ink, #1a242c); color:var(--ucjc-panel, #fbfcfb); font-weight:700; text-align:center; }\n  .ok { margin:12px 0 0; font-size:0.9rem; color:var(--ucjc-leaf, #2f6f4e); min-height:1.2em; }\n  /* Respaldo si campus.css no se ha cargado: los botones siguen siendo legibles. */\n  button:not(.ucjc-btn) { padding:0.45rem 0.9rem; border:1px solid var(--ucjc-edge, #c4c4c4); border-radius:var(--ucjc-radius, 6px); background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-brand, #0b3d4a); cursor:pointer; }\n", s = class extends HTMLElement {
	#e = [];
	#t = null;
	#n = "";
	#r = null;
	#i = (e) => {
		let t = e.detail || {};
		if (!t.productoId) return;
		let n = Math.max(1, Number(t.cantidad) || 1), r = this.#e.find((e) => e.productoId === String(t.productoId));
		r ? r.cantidad += n : this.#e.push({
			productoId: String(t.productoId),
			nombre: String(t.nombre ?? "Producto"),
			precio: Number(t.precio) || 0,
			cantidad: n
		}), this.#n = `Añadido: ${t.nombre || t.productoId}`, this.#d();
	};
	#a = (e) => {
		let t = e.detail || {}, n = this.#t;
		this.#t = t.autenticado === !0 && t.usuario ? t.usuario.id ?? null : null, n !== this.#t && (this.#n = ""), this.#d();
	};
	#o = (e) => {
		let t = e.detail || {};
		typeof t.activa == "boolean" && (this.#r = t.activa ? {
			codigo: String(t.codigo ?? ""),
			etiqueta: String(t.etiqueta || t.codigo || "Campaña activa")
		} : null, this.#d());
	};
	connectedCallback() {
		this.shadowRoot || this.attachShadow({ mode: "open" }), window.ucjcCampus?.version !== "1" && console.warn("[compra] sin campus: uso los valores de reserva y window.dispatchEvent"), window.ucjcCampus?.adoptar?.(this.shadowRoot), window.addEventListener(e, this.#i), window.addEventListener(t, this.#a), window.addEventListener(r, this.#o), this.#d();
	}
	disconnectedCallback() {
		window.removeEventListener(e, this.#i), window.removeEventListener(t, this.#a), window.removeEventListener(r, this.#o);
	}
	#s() {
		return this.#e.reduce((e, t) => e + t.precio * t.cantidad, 0);
	}
	#c() {
		return this.#e.length ? this.#t ? null : "Inicia sesión en Identidad para confirmar el pedido." : "El carrito está vacío: añade un producto del catálogo para poder confirmar.";
	}
	#l() {
		if (this.#c()) return;
		let e = `PED-${Date.now()}`, t = this.#e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
			productoId: e,
			nombre: t,
			precio: n,
			cantidad: r
		})), r = {
			pedidoId: e,
			usuarioId: this.#t,
			creadoEn: (/* @__PURE__ */ new Date()).toISOString(),
			total: Number(this.#s().toFixed(2)),
			lineas: t
		};
		window.ucjcCampus ? window.ucjcCampus.emitir(n, r) : window.dispatchEvent(new CustomEvent(n, { detail: r })), this.#e = [], this.#n = `Pedido ${e} confirmado (${i(r.total)})`, this.#d();
	}
	#u(e, t) {
		let n = this.#e.find((t) => t.productoId === e);
		n && (n.cantidad += t, n.cantidad < 1 && (this.#e = this.#e.filter((e) => e !== n)), this.#n = "", this.#d());
	}
	#d() {
		let e = this.#c(), t = this.#e.length > 0, n = t ? this.#e.map((e) => {
			let t = a(e.nombre), n = a(e.productoId);
			return `<tr>
              <td>${t}<span class="ud">${i(e.precio)} / ud.</span></td>
              <td class="r"><span class="cant">
                <button type="button" class="ucjc-btn" data-menos="${n}" aria-label="Quitar una unidad de ${t}">−</button>
                <span>${e.cantidad}</span>
                <button type="button" class="ucjc-btn" data-mas="${n}" aria-label="Añadir una unidad de ${t}">+</button>
              </span></td>
              <td class="r">${i(e.precio * e.cantidad)}</td>
              <td class="r"><button type="button" class="ucjc-btn quitar" data-quitar="${n}" aria-label="Quitar ${t} del carrito">Quitar</button></td>
            </tr>`;
		}).join("") : "<tr><td colspan=\"4\" class=\"vacio\">Tu carrito está vacío. Añade productos desde el catálogo.</td></tr>";
		this.shadowRoot.innerHTML = `
      <style>${o}</style>
      <header>
        <h1>UCJC Compra</h1>
        <span class="chip ${this.#t ? "" : "sin"}">${this.#t ? `Sesión: ${a(this.#t)}` : "Sin sesión"}</span>
      </header>
      <main><div class="carrito">
        ${this.#r ? `<p class="campana" role="status" data-campana="${a(this.#r.codigo)}">${a(this.#r.etiqueta)}</p>` : ""}
        <ol class="pasos" aria-label="Progreso de la compra">
          <li class="${t ? "hecho" : ""}">1. Carrito</li>
          <li class="${this.#t ? "hecho" : ""}">2. Sesión</li>
          <li class="${e ? "" : "hecho"}">3. Confirmar</li>
        </ol>
        <h2>Carrito</h2>
        <p class="sub">Revisa los productos antes de confirmar el pedido.</p>
        <div class="box">
          <div class="lista"><table>
            <tr><th>Producto</th><th class="r">Cantidad</th><th class="r">Precio</th><th><span hidden>Acciones</span></th></tr>
            ${n}
          </table></div>
          <p class="total"><b>Total: <span data-total>${i(this.#s())}</span></b></p>
          <div class="row">
            <button type="button" class="ucjc-btn" data-a="vaciar" ${t ? "" : "disabled"}>Vaciar</button>
            <button type="button" data-a="ok" class="ucjc-btn ucjc-btn-primary main" ${e ? "disabled aria-describedby=\"motivo\"" : ""}>Confirmar pedido</button>
          </div>
          ${e ? `<p id="motivo" class="motivo">${e}</p>` : ""}
          <p class="ok" role="status">${a(this.#n)}</p>
        </div>
      </div></main>`;
		let r = this.shadowRoot;
		r.querySelector("[data-a=\"ok\"]").onclick = () => this.#l(), r.querySelector("[data-a=\"vaciar\"]").onclick = () => {
			this.#e = [], this.#n = "Carrito vacío", this.#d();
		}, r.querySelectorAll("[data-mas]").forEach((e) => e.onclick = () => this.#u(e.dataset.mas, 1)), r.querySelectorAll("[data-menos]").forEach((e) => e.onclick = () => this.#u(e.dataset.menos, -1)), r.querySelectorAll("[data-quitar]").forEach((e) => e.onclick = () => this.#u(e.dataset.quitar, -Infinity));
	}
};
customElements.get("ucjc-compra") || customElements.define("ucjc-compra", s);
// src/main.js
var c = {
	nombre: "compra",
	version: "0.3.2"
};
export { c as default };
