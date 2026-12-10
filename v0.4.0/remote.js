// src/ucjc-compra.js
var e = "ucjc:descubrimiento:anadir-al-carrito@1", t = "ucjc:identidad:sesion-cambiada@1", n = "ucjc:descubrimiento:campana-cambiada@1", r = "ucjc:descubrimiento:moneda-cambiada@1", i = "ucjc:identidad:preferencias-cambiadas@1", a = "ucjc:descubrimiento:seleccion-cambiada@1", o = "ucjc:datos:lista-pedidos-cambiada@1", s = {
	EUR: 1,
	USD: 1.1,
	GBP: .85
}, c = (e) => Math.round(e * 100) / 100, l = {
	es: {
		titulo: "UCJC Compra",
		sinSesion: "Sin sesión",
		sesion: (e) => `Sesión: ${e}`,
		monedaChip: (e) => `Moneda: ${e}`,
		progreso: "Progreso de la compra",
		pasos: [
			"1. Carrito",
			"2. Pago",
			"3. Sesión",
			"4. Confirmar"
		],
		carrito: "Carrito",
		sub: "Revisa los productos antes de pagar.",
		subPago: "Pago iniciado: revisa el pedido y confírmalo.",
		cab: [
			"Producto",
			"Cantidad",
			"Precio",
			"Acciones"
		],
		porUd: "/ ud.",
		vacio: "Tu carrito está vacío. Añade productos desde el catálogo.",
		total: "Total",
		vaciar: "Vaciar",
		pagar: "Ir a pagar",
		volver: "Volver al carrito",
		confirmar: "Confirmar pedido",
		quitar: "Quitar",
		menosUna: (e) => `Quitar una unidad de ${e}`,
		masUna: (e) => `Añadir una unidad de ${e}`,
		quitarTodo: (e) => `Quitar ${e} del carrito`,
		motivoVacio: "El carrito está vacío: añade un producto del catálogo para poder pagar.",
		motivoSesion: "Inicia sesión en Identidad para confirmar el pedido.",
		anadido: (e) => `Añadido: ${e}`,
		vaciado: "Carrito vacío",
		confirmado: (e, t) => `Pedido ${e} confirmado (${t})`,
		viendo: "Estás viendo",
		anadirSel: (e, t) => `Añadir ${e} · ${t}`,
		enLista: (e) => `Tu pedido ya está en Mis pedidos (${e} ${e === 1 ? "pedido" : "pedidos"}).`,
		tienes: (e) => `Tienes ${e} ${e === 1 ? "pedido" : "pedidos"} en Mis pedidos.`,
		campana: "Campaña activa"
	},
	en: {
		titulo: "UCJC Checkout",
		sinSesion: "Not signed in",
		sesion: (e) => `Signed in: ${e}`,
		monedaChip: (e) => `Currency: ${e}`,
		progreso: "Checkout progress",
		pasos: [
			"1. Cart",
			"2. Checkout",
			"3. Sign in",
			"4. Confirm"
		],
		carrito: "Cart",
		sub: "Review your items before checking out.",
		subPago: "Checkout started: review your order and place it.",
		cab: [
			"Product",
			"Quantity",
			"Price",
			"Actions"
		],
		porUd: "each",
		vacio: "Your cart is empty. Add products from the catalogue.",
		total: "Total",
		vaciar: "Empty cart",
		pagar: "Go to checkout",
		volver: "Back to cart",
		confirmar: "Place order",
		quitar: "Remove",
		menosUna: (e) => `Remove one ${e}`,
		masUna: (e) => `Add one more ${e}`,
		quitarTodo: (e) => `Remove ${e} from the cart`,
		motivoVacio: "Your cart is empty: add a product from the catalogue to check out.",
		motivoSesion: "Sign in with Identity to place the order.",
		anadido: (e) => `Added: ${e}`,
		vaciado: "Cart emptied",
		confirmado: (e, t) => `Order ${e} placed (${t})`,
		viendo: "You are viewing",
		anadirSel: (e, t) => `Add ${e} · ${t}`,
		enLista: (e) => `Your order is now in My orders (${e} ${e === 1 ? "order" : "orders"}).`,
		tienes: (e) => `You have ${e} ${e === 1 ? "order" : "orders"} in My orders.`,
		campana: "Campaign on"
	}
}, u = (e) => String(e).replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), d = (e, t) => {
	window.ucjcCampus?.version === "1" ? window.ucjcCampus.emitir(e, t) : window.dispatchEvent(new CustomEvent(e, { detail: t }));
}, f = "\n  :host { display:block; font-family:var(--ucjc-font-sans, \"Figtree\",\"Segoe UI\",sans-serif); font-size:16px; line-height:1.5; color:var(--ucjc-ink, #1a242c); }\n  header { background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); padding:var(--ucjc-space-lg, 1.25rem) 1.5rem; display:flex; justify-content:space-between; align-items:center; gap:0.5rem 1rem; flex-wrap:wrap; }\n  header h1 { margin:0; font:700 1.4rem var(--ucjc-font-display, Georgia,serif); letter-spacing:-0.02em; }\n  .chips { display:flex; gap:6px; flex-wrap:wrap; }\n  .chip { font-size:0.8rem; padding:2px 10px; border-radius:999px; background:color-mix(in srgb, var(--ucjc-leaf, #2f6f4e) 18%, var(--ucjc-panel, #fbfcfb)); color:var(--ucjc-leaf, #2f6f4e); font-weight:700; }\n  .chip.sin { background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-warn, #8a3a3a); }\n  .chip.moneda { background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-brand, #0b3d4a); }\n  main { max-width:var(--ucjc-max, 72rem); margin:var(--ucjc-space-lg, 1.25rem) auto; padding:0 1rem; }\n  .carrito { max-width:42rem; margin:0 auto; }\n  ol.pasos { display:flex; gap:6px; list-style:none; padding:0; margin:0 0 1rem; font-size:0.8rem; }\n  ol.pasos li { flex:1; text-align:center; padding:4px; border-radius:var(--ucjc-radius, 6px); background:var(--ucjc-mist, #e6ece8); color:var(--ucjc-muted, #5a6a76); }\n  ol.pasos li.hecho { background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); font-weight:700; }\n  h2 { font:700 1.4rem var(--ucjc-font-display, Georgia,serif); color:var(--ucjc-brand, #0b3d4a); letter-spacing:-0.02em; margin:0 0 4px; }\n  .sub { margin:0 0 1rem; color:var(--ucjc-muted, #5a6a76); font-size:0.9rem; }\n  .box { background:var(--ucjc-panel, #fbfcfb); border:1px solid var(--ucjc-edge, #d3dcdf); border-radius:var(--ucjc-radius, 6px); padding:var(--ucjc-space-lg, 1.25rem); }\n  .lista { max-height:240px; overflow-y:auto; border-bottom:1px solid var(--ucjc-edge, #d3dcdf); }\n  table { width:100%; border-collapse:collapse; }\n  th { position:sticky; top:0; background:var(--ucjc-panel, #fbfcfb); text-align:left; font-size:0.78rem; letter-spacing:0.04em; text-transform:uppercase; color:var(--ucjc-muted, #5a6a76); border-bottom:1px solid var(--ucjc-edge, #d3dcdf); padding:6px 4px; }\n  td { padding:8px 4px; border-bottom:1px solid var(--ucjc-mist, #e6ece8); vertical-align:middle; }\n  .r { text-align:right; }\n  .ud { display:block; font-size:0.78rem; color:var(--ucjc-muted, #5a6a76); }\n  .cant { display:inline-flex; align-items:center; gap:6px; }\n  .cant button { width:30px; height:30px; padding:0; border-radius:50%; font-size:1rem; line-height:1; }\n  .quitar { padding:2px 8px; font-size:0.8rem; }\n  .vacio { color:var(--ucjc-muted, #5a6a76); font-style:italic; text-align:center; padding:18px 4px; }\n  .total { text-align:right; font-size:1.1rem; margin:14px 0; color:var(--ucjc-brand, #0b3d4a); }\n  .row { display:flex; flex-wrap:wrap; gap:var(--ucjc-space, 0.75rem); align-items:center; }\n  button { font:inherit; font-size:0.9rem; }\n  button.main { margin-left:auto; }\n  button:disabled { opacity:0.55; cursor:not-allowed; }\n  .motivo { margin:10px 0 0; font-size:0.9rem; color:var(--ucjc-warn, #8a3a3a); text-align:right; }\n  .campana { margin:0 0 14px; padding:10px 14px; border-radius:var(--ucjc-radius, 6px); background:var(--ucjc-ink, #1a242c); color:var(--ucjc-panel, #fbfcfb); font-weight:700; text-align:center; }\n  .seleccion { display:flex; flex-wrap:wrap; gap:var(--ucjc-space, 0.75rem); align-items:center; justify-content:space-between; margin:0 0 14px; padding:10px 14px; border:1px dashed var(--ucjc-brand-bright, #146b7a); border-radius:var(--ucjc-radius, 6px); background:var(--ucjc-fog, #f4f6f4); font-size:0.9rem; }\n  .ok { margin:12px 0 0; font-size:0.9rem; color:var(--ucjc-leaf, #2f6f4e); min-height:1.2em; }\n  .en-lista { margin:6px 0 0; font-size:0.9rem; color:var(--ucjc-brand-bright, #146b7a); }\n  /* preferencias-cambiadas@1: densidad compacta. */\n  :host([data-densidad=\"compacta\"]) { font-size:14px; }\n  :host([data-densidad=\"compacta\"]) header { padding:var(--ucjc-space, 0.75rem) 1rem; }\n  :host([data-densidad=\"compacta\"]) .box { padding:var(--ucjc-space, 0.75rem); }\n  :host([data-densidad=\"compacta\"]) td { padding:3px 4px; }\n  :host([data-densidad=\"compacta\"]) .cant button { width:24px; height:24px; }\n  /* Respaldo si campus.css no se ha cargado: los botones siguen siendo legibles. */\n  button:not(.ucjc-btn) { padding:0.45rem 0.9rem; border:1px solid var(--ucjc-edge, #c4c4c4); border-radius:var(--ucjc-radius, 6px); background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-brand, #0b3d4a); cursor:pointer; }\n", p = class extends HTMLElement {
	#e = [];
	#t = null;
	#n = () => "";
	#r = null;
	#i = "EUR";
	#a = "es";
	#o = "comoda";
	#s = null;
	#c = !1;
	#l = null;
	#u = null;
	get #d() {
		return l[this.#a] ?? l.es;
	}
	#f(e, t = this.#i) {
		let n = (n) => new Intl.NumberFormat(n, {
			style: "currency",
			currency: t
		}).format(e), r;
		try {
			r = n(this.#a);
		} catch {
			r = n("es");
		}
		return r.replace(/ /g, " ");
	}
	#p(e) {
		return c(e * s[this.#i]);
	}
	#m({ productoId: e, nombre: t, precio: n, cantidad: r }) {
		let i = this.#e.find((t) => t.productoId === e);
		i ? i.cantidad += r : this.#e.push({
			productoId: e,
			nombre: t,
			precio: n,
			cantidad: r
		}), this.#n = () => this.#d.anadido(t), this.#E();
	}
	#h = (e) => {
		let t = e.detail || {};
		t.productoId && this.#m({
			productoId: String(t.productoId),
			nombre: String(t.nombre ?? "Producto"),
			precio: Number(t.precio) || 0,
			cantidad: Math.max(1, Number(t.cantidad) || 1)
		});
	};
	#g = (e) => {
		let t = e.detail || {}, n = this.#t;
		this.#t = t.autenticado === !0 && t.usuario ? t.usuario.id ?? null : null, n !== this.#t && (this.#n = () => "", this.#u = null), this.#j();
	};
	#_ = (e) => {
		let t = e.detail || {};
		typeof t.activa == "boolean" && (this.#r = t.activa ? {
			codigo: String(t.codigo ?? ""),
			etiqueta: String(t.etiqueta || t.codigo || "")
		} : null, this.#j());
	};
	#v = (e) => {
		let t = e.detail?.moneda;
		Object.hasOwn(s, t) ? (this.#i = t, this.#j()) : console.warn(`[compra] ${r} con una moneda que no está en el contrato; se ignora`, e.detail);
	};
	#y = (e) => {
		let t = e.detail || {};
		typeof t.idioma != "string" || !t.idioma || !["comoda", "compacta"].includes(t.densidad) ? console.warn(`[compra] ${i} con datos que no cumplen el contrato; se ignora`, t) : (this.#a = t.idioma.toLowerCase().split("-")[0], this.#o = t.densidad, this.#j());
	};
	#b = (e) => {
		let t = e.detail || {};
		this.#s = t.productoId == null ? null : {
			productoId: String(t.productoId),
			nombre: String(t.nombre ?? t.productoId),
			precio: Number(t.precio) || 0
		}, this.#j();
	};
	#x = (e) => {
		let t = e.detail || {}, n = Number(t.totalPedidos) || 0;
		this.#u = t.usuarioId == null || t.usuarioId !== this.#t || n === 0 ? null : {
			n,
			esElUltimo: !!this.#l && t.ultimoPedidoId === this.#l
		}, this.#j();
	};
	#S = [
		[e, this.#h],
		[t, this.#g],
		[n, this.#_],
		[r, this.#v],
		[i, this.#y],
		[a, this.#b],
		[o, this.#x]
	];
	connectedCallback() {
		this.shadowRoot || this.attachShadow({ mode: "open" }), window.ucjcCampus?.version !== "1" && console.warn("[compra] sin campus: uso los valores de reserva y window.dispatchEvent"), window.ucjcCampus?.adoptar?.(this.shadowRoot);
		for (let [e, t] of this.#S) window.addEventListener(e, t);
		this.#E();
	}
	disconnectedCallback() {
		for (let [e, t] of this.#S) window.removeEventListener(e, t);
	}
	#C() {
		return c(this.#e.reduce((e, t) => e + t.precio * t.cantidad, 0));
	}
	#w() {
		return c(this.#e.reduce((e, t) => e + this.#p(t.precio) * t.cantidad, 0));
	}
	#T() {
		return this.#e.reduce((e, t) => e + t.cantidad, 0);
	}
	#E() {
		this.#e.length || (this.#c = !1), d("ucjc:compra:carrito-cambiado@1", {
			lineas: this.#e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
				productoId: e,
				nombre: t,
				precio: n,
				cantidad: r
			})),
			totalLineas: this.#T(),
			momento: (/* @__PURE__ */ new Date()).toISOString()
		}), this.#j();
	}
	#D() {
		return this.#e.length ? this.#c && !this.#t ? this.#d.motivoSesion : null : this.#d.motivoVacio;
	}
	#O() {
		this.#e.length && (this.#c = !0, this.#n = () => "", d("ucjc:compra:checkout-iniciado@1", {
			totalLineas: this.#T(),
			totalImporte: this.#w(),
			moneda: this.#i,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		}), this.#j());
	}
	#k() {
		if (!this.#c || this.#D()) return;
		let e = `PED-${Date.now()}`, t = (/* @__PURE__ */ new Date()).toISOString(), n = this.#e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
			productoId: e,
			nombre: t,
			precio: n,
			cantidad: r
		})), r = this.#i, i = {
			pedidoId: e,
			usuarioId: this.#t,
			creadoEn: t,
			total: this.#w(),
			lineas: n.map((e) => ({
				...e,
				precio: this.#p(e.precio)
			})),
			moneda: r,
			...this.#r?.codigo ? { campaña: this.#r.codigo } : {}
		};
		d("ucjc:compra:pedido-confirmado@2", i), d("ucjc:compra:pedido-confirmado@1", {
			pedidoId: e,
			usuarioId: this.#t,
			creadoEn: t,
			total: this.#C(),
			lineas: n
		}), this.#l = e, this.#e = [], this.#c = !1, this.#u = null, this.#n = () => this.#d.confirmado(e, this.#f(i.total, r)), this.#E();
	}
	#A(e, t) {
		let n = this.#e.find((t) => t.productoId === e);
		n && (n.cantidad += t, n.cantidad < 1 && (this.#e = this.#e.filter((e) => e !== n)), this.#n = () => "", this.#E());
	}
	#j() {
		if (!this.shadowRoot) return;
		let e = this.#d, t = this.#D(), n = this.#e.length > 0;
		this.#o === "compacta" ? this.setAttribute("data-densidad", "compacta") : this.removeAttribute("data-densidad");
		let r = n ? this.#e.map((t) => {
			let n = u(t.nombre), r = u(t.productoId), i = this.#p(t.precio);
			return `<tr>
              <td>${n}<span class="ud">${this.#f(i)} ${e.porUd}</span></td>
              <td class="r"><span class="cant">
                <button type="button" class="ucjc-btn" data-menos="${r}" aria-label="${u(e.menosUna(t.nombre))}">−</button>
                <span>${t.cantidad}</span>
                <button type="button" class="ucjc-btn" data-mas="${r}" aria-label="${u(e.masUna(t.nombre))}">+</button>
              </span></td>
              <td class="r">${this.#f(c(i * t.cantidad))}</td>
              <td class="r"><button type="button" class="ucjc-btn quitar" data-quitar="${r}" aria-label="${u(e.quitarTodo(t.nombre))}">${e.quitar}</button></td>
            </tr>`;
		}).join("") : `<tr><td colspan="4" class="vacio">${e.vacio}</td></tr>`, i = this.#s, a = i ? `<div class="seleccion" data-seleccion="${u(i.productoId)}"><span>${e.viendo}: <b>${u(i.nombre)}</b></span>
          <button type="button" class="ucjc-btn" data-a="sel">${u(e.anadirSel(i.nombre, this.#f(this.#p(i.precio))))}</button></div>` : "", o = this.#c ? `<button type="button" class="ucjc-btn" data-a="volver">${e.volver}</button>
         <button type="button" data-a="ok" class="ucjc-btn ucjc-btn-primary main" ${t ? "disabled aria-describedby=\"motivo\"" : ""}>${e.confirmar}</button>` : `<button type="button" class="ucjc-btn" data-a="vaciar" ${n ? "" : "disabled"}>${e.vaciar}</button>
         <button type="button" data-a="pagar" class="ucjc-btn ucjc-btn-primary main" ${t ? "disabled aria-describedby=\"motivo\"" : ""}>${e.pagar}</button>`, s = this.#u ? this.#u.esElUltimo ? e.enLista(this.#u.n) : e.tienes(this.#u.n) : "", [l, d, p, m] = e.pasos;
		this.shadowRoot.innerHTML = `
      <style>${f}</style>
      <header>
        <h1>${e.titulo}</h1>
        <span class="chips">
          <span class="chip ${this.#t ? "" : "sin"}" data-sesion>${this.#t ? u(e.sesion(this.#t)) : e.sinSesion}</span>
          <span class="chip moneda" data-moneda="${this.#i}">${e.monedaChip(this.#i)}</span>
        </span>
      </header>
      <main lang="${u(this.#a)}"><div class="carrito">
        ${this.#r ? `<p class="campana" role="status" data-campana="${u(this.#r.codigo)}">${u(this.#r.etiqueta || e.campana)}</p>` : ""}
        ${a}
        <ol class="pasos" aria-label="${e.progreso}">
          <li class="${n || this.#c ? "hecho" : ""}">${l}</li>
          <li class="${this.#c ? "hecho" : ""}">${d}</li>
          <li class="${this.#t ? "hecho" : ""}">${p}</li>
          <li class="${this.#c && !t ? "hecho" : ""}">${m}</li>
        </ol>
        <h2>${e.carrito}</h2>
        <p class="sub">${this.#c ? e.subPago : e.sub}</p>
        <div class="box">
          <div class="lista"><table>
            <tr>${e.cab.map((e, t) => t === 3 ? `<th><span hidden>${e}</span></th>` : `<th${t ? " class=\"r\"" : ""}>${e}</th>`).join("")}</tr>
            ${r}
          </table></div>
          <p class="total"><b>${e.total}: <span data-total>${this.#f(this.#w())}</span></b></p>
          <div class="row">${o}</div>
          ${t ? `<p id="motivo" class="motivo">${t}</p>` : ""}
          <p class="ok" role="status">${u(this.#n())}</p>
          ${s ? `<p class="en-lista" role="status" data-lista>${u(s)}</p>` : ""}
        </div>
      </div></main>`;
		let h = this.shadowRoot, g = (e, t) => {
			let n = h.querySelector(e);
			n && (n.onclick = t);
		};
		g("[data-a=\"pagar\"]", () => this.#O()), g("[data-a=\"ok\"]", () => this.#k()), g("[data-a=\"volver\"]", () => {
			this.#c = !1, this.#j();
		}), g("[data-a=\"vaciar\"]", () => {
			this.#e = [], this.#n = () => this.#d.vaciado, this.#E();
		}), g("[data-a=\"sel\"]", () => this.#m({
			...i,
			cantidad: 1
		})), h.querySelectorAll("[data-mas]").forEach((e) => e.onclick = () => this.#A(e.dataset.mas, 1)), h.querySelectorAll("[data-menos]").forEach((e) => e.onclick = () => this.#A(e.dataset.menos, -1)), h.querySelectorAll("[data-quitar]").forEach((e) => e.onclick = () => this.#A(e.dataset.quitar, -Infinity));
	}
};
customElements.get("ucjc-compra") || customElements.define("ucjc-compra", p);
// src/main.js
var m = {
	nombre: "compra",
	version: "0.4.0"
};
export { m as default };
