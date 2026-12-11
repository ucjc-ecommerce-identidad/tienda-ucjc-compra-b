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
			"Carrito",
			"Pago",
			"Confirmado"
		],
		pasoHecho: "hecho",
		carrito: "Carrito",
		revisar: "Revisa tu pedido",
		sub: "Revisa los productos y las cantidades antes de pagar.",
		subPago: "Comprueba los productos y el total. Si todo está bien, confirma el pedido.",
		cab: [
			"Producto",
			"Cantidad",
			"Importe",
			"Acciones"
		],
		tabla: "Productos del carrito",
		porUd: "/ ud.",
		porUnidad: (e, t) => `${e} × ${t}`,
		articulos: (e) => `${e} ${e === 1 ? "artículo" : "artículos"}`,
		articulosEtq: "Artículos",
		vacioTitulo: "Tu carrito está vacío",
		vacio: "Añade productos desde el catálogo y aparecerán aquí.",
		resumen: "Resumen",
		total: "Total",
		cambio: (e, t) => `Importes convertidos desde euros (${e} = ${t}).`,
		vaciar: "Vaciar carrito",
		pagar: "Ir a pagar",
		volver: "Volver al carrito",
		confirmar: "Confirmar pedido",
		quitar: "Quitar",
		menosUna: (e) => `Quitar una unidad de ${e}`,
		masUna: (e) => `Añadir una unidad de ${e}`,
		quitarTodo: (e) => `Quitar ${e} del carrito`,
		motivoVacio: "El carrito está vacío: añade un producto del catálogo para poder pagar.",
		motivoSesion: "Inicia sesión para poder confirmar el pedido.",
		falta: "Falta iniciar sesión",
		listo: "Todo listo",
		conSesion: (e) => `Sesión iniciada como ${e}. Ya puedes confirmar el pedido.`,
		avisoSesion: "Para confirmar el pedido tendrás que iniciar sesión.",
		recien: "Añadido",
		anadido: (e) => `Añadido: ${e}`,
		quitado: (e) => `Quitado: ${e}`,
		cantidad: (e, t) => `${e}: ${t} ${t === 1 ? "unidad" : "unidades"}`,
		conTotal: (e, t) => `${e}. Total: ${t}.`,
		vaciado: "Carrito vacío",
		confirmado: (e, t) => `Pedido ${e} confirmado (${t})`,
		hecho: "Pedido confirmado",
		numero: "Número de pedido",
		dondeVer: "Lo encontrarás en Mis pedidos.",
		seguir: "Tu carrito vuelve a estar vacío: puedes seguir añadiendo productos desde el catálogo.",
		viendo: "Estás viendo",
		anadirSel: (e, t) => `Añadir ${e} · ${t}`,
		yaTienes: (e) => `Ya tienes ${e} en el carrito`,
		enLista: (e) => `Tu pedido ya está en Mis pedidos (${e} ${e === 1 ? "pedido" : "pedidos"}).`,
		tienes: (e) => `Tienes ${e} ${e === 1 ? "pedido" : "pedidos"} en Mis pedidos.`,
		campana: "Campaña activa",
		campanaAyuda: "Tu pedido quedará registrado con esta campaña."
	},
	en: {
		titulo: "UCJC Checkout",
		sinSesion: "Not signed in",
		sesion: (e) => `Signed in: ${e}`,
		monedaChip: (e) => `Currency: ${e}`,
		progreso: "Checkout progress",
		pasos: [
			"Cart",
			"Checkout",
			"Confirmed"
		],
		pasoHecho: "done",
		carrito: "Cart",
		revisar: "Review your order",
		sub: "Check your items and quantities before checking out.",
		subPago: "Check the items and the total. If everything looks right, place the order.",
		cab: [
			"Product",
			"Quantity",
			"Amount",
			"Actions"
		],
		tabla: "Items in your cart",
		porUd: "each",
		porUnidad: (e, t) => `${e} × ${t}`,
		articulos: (e) => `${e} ${e === 1 ? "item" : "items"}`,
		articulosEtq: "Items",
		vacioTitulo: "Your cart is empty",
		vacio: "Add products from the catalogue and they will show up here.",
		resumen: "Summary",
		total: "Total",
		cambio: (e, t) => `Amounts converted from euros (${e} = ${t}).`,
		vaciar: "Empty cart",
		pagar: "Go to checkout",
		volver: "Back to cart",
		confirmar: "Place order",
		quitar: "Remove",
		menosUna: (e) => `Remove one ${e}`,
		masUna: (e) => `Add one more ${e}`,
		quitarTodo: (e) => `Remove ${e} from the cart`,
		motivoVacio: "Your cart is empty: add a product from the catalogue to check out.",
		motivoSesion: "Sign in to place the order.",
		falta: "Sign-in needed",
		listo: "All set",
		conSesion: (e) => `Signed in as ${e}. You can place the order now.`,
		avisoSesion: "You will need to sign in to place the order.",
		recien: "Added",
		anadido: (e) => `Added: ${e}`,
		quitado: (e) => `Removed: ${e}`,
		cantidad: (e, t) => `${e}: ${t} ${t === 1 ? "unit" : "units"}`,
		conTotal: (e, t) => `${e}. Total: ${t}.`,
		vaciado: "Cart emptied",
		confirmado: (e, t) => `Order ${e} placed (${t})`,
		hecho: "Order placed",
		numero: "Order number",
		dondeVer: "You will find it in My orders.",
		seguir: "Your cart is empty again: you can keep adding products from the catalogue.",
		viendo: "You are viewing",
		anadirSel: (e, t) => `Add ${e} · ${t}`,
		yaTienes: (e) => `${e} already in your cart`,
		enLista: (e) => `Your order is now in My orders (${e} ${e === 1 ? "order" : "orders"}).`,
		tienes: (e) => `You have ${e} ${e === 1 ? "order" : "orders"} in My orders.`,
		campana: "Campaign on",
		campanaAyuda: "Your order will be recorded under this campaign."
	}
}, u = {
	bolsa: "<path d=\"M5.5 8.5h13l-1.1 12h-10.8z\"/><path d=\"M9 8.5V7a3 3 0 0 1 6 0v1.5\"/>",
	check: "<path d=\"M5 12.5l4.5 4.5L19 7.5\"/>",
	flecha: "<path d=\"M5 12h14M13 6l6 6-6 6\"/>",
	atras: "<path d=\"M19 12H5M11 6l-6 6 6 6\"/>",
	menos: "<path d=\"M6 12h12\"/>",
	mas: "<path d=\"M12 6v12M6 12h12\"/>",
	papelera: "<path d=\"M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3\"/>",
	candado: "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/>",
	info: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5M12 8h.01\"/>",
	etiqueta: "<path d=\"M3 12V3h9l9 9-9 9z\"/><path d=\"M7.5 7.5h.01\"/>",
	lista: "<path d=\"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01\"/>"
}, d = (e, t = "ico") => `<svg class="${t}" viewBox="0 0 24 24" aria-hidden="true">${u[e]}</svg>`, f = "<svg viewBox=\"0 0 64 64\" aria-hidden=\"true\"><circle class=\"halo halo-a\" cx=\"32\" cy=\"32\" r=\"31\"/><circle class=\"halo halo-b\" cx=\"32\" cy=\"32\" r=\"27\"/><path class=\"rizo\" d=\"M32 11.8Q37.4 8.4 40.8 13.8Q47.1 13.1 47.8 19.4Q53.8 21.5 51.7 27.5Q56.2 32 51.7 36.5Q53.8 42.5 47.8 44.6Q47.1 50.9 40.8 50.2Q37.4 55.6 32 52.2Q26.6 55.6 23.2 50.2Q16.9 50.9 16.2 44.6Q10.2 42.5 12.3 36.5Q7.8 32 12.3 27.5Q10.2 21.5 16.2 19.4Q16.9 13.1 23.2 13.8Q26.6 8.4 32 11.8Z\"/><path class=\"marca-ok\" d=\"M23.5 32.5l6 6 11-12\"/></svg>", p = (e) => String(e).replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), m = (e, t) => {
	window.ucjcCampus?.version === "1" ? window.ucjcCampus.emitir(e, t) : window.dispatchEvent(new CustomEvent(e, { detail: t }));
}, h = /* @__PURE__ */ new Set([
	"de",
	"del",
	"la",
	"las",
	"el",
	"los",
	"con",
	"y",
	"e",
	"en",
	"para",
	"a",
	"of",
	"the",
	"and",
	"with",
	"for"
]), g = (e) => (String(e).split(/\s+/).filter((e) => e && !h.has(e.toLowerCase())).map((e) => e.match(/[\p{L}\p{N}]/u)?.[0]).filter(Boolean).slice(0, 2).join("") || "·").toLocaleUpperCase("es"), _ = (e) => [...String(e)].reduce((e, t) => (e * 31 + t.codePointAt(0)) % 997, 7) % 3, v = ({ productoId: e, nombre: t }) => `<span class="tile" data-tono="${_(e)}" data-txt aria-hidden="true">${p(g(t))}</span>`, y = (e, t, n = "") => `<span class="num" data-num data-valor="${e}"><span${n}>${t}</span></span>`, b = "\n:host{--tinta:var(--ucjc-ink,#1a242c);--suave:var(--ucjc-muted,#5a6a76);--niebla:var(--ucjc-fog,#f3f6f4);--bruma:var(--ucjc-mist,#e6ece8);\n--panel:var(--ucjc-panel,#fbfcfb);--marca:var(--ucjc-brand,#0b3d4a);--marca2:var(--ucjc-brand-bright,#146b7a);--hoja:var(--ucjc-leaf,#2f6f4e);\n--aviso:var(--ucjc-warn,#8a3a3a);--borde:var(--ucjc-edge,color-mix(in srgb,var(--marca) 14%,transparent));\n--control:color-mix(in srgb,var(--marca) 30%,var(--panel));--filo:color-mix(in srgb,var(--marca) 55%,transparent);\n--radio:var(--ucjc-radius,6px);--r2:calc(var(--radio)*2);--pildora:calc(var(--radio)*5);--muesca:calc(var(--radio)*1.5);\n--curva:var(--ucjc-ease,cubic-bezier(.2,.8,.2,1));\n--e:var(--ucjc-space,.75rem);--e-lg:var(--ucjc-space-lg,1.25rem);--e0:calc(var(--e)/6);--e1:calc(var(--e)/3);--e2:calc(var(--e)*2/3);--e-xl:calc(var(--e-lg)*1.6);\n--letra:var(--ucjc-font-sans,\"Figtree\",\"Segoe UI\",sans-serif);--titulos:var(--ucjc-font-display,\"Fraunces\",Georgia,serif);\n--sombra:0 1px 2px color-mix(in srgb,var(--marca) 6%,transparent),0 22px 40px -30px color-mix(in srgb,var(--marca) 55%,transparent);\n--tile:3rem;--col-imp:7.25rem;\ndisplay:block;font:16px/1.5 var(--letra);color:var(--tinta)}\n*,*::before,*::after{box-sizing:border-box}\nh1,h2,h3,p,dl,dd,ol{margin:0}\n.sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}\n.compra{container:compra/inline-size}\n.ico{width:1.15em;height:1.15em;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\nbutton{font:inherit;color:inherit;margin:0;scroll-margin-block:10rem 2rem}\nbutton:focus-visible{outline:2px solid var(--marca2);outline-offset:2px}\n[tabindex=\"-1\"]{scroll-margin-block:10rem 2rem}\n[tabindex=\"-1\"]:focus{outline:none}\n.fantasma,.fantasma *{animation:none}\n\n.cab{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--e2) var(--e);padding-bottom:var(--e);border-bottom:1px solid var(--borde)}\nh1{display:flex;align-items:center;gap:var(--e2);font:600 1.15rem/1.2 var(--titulos);letter-spacing:-.01em;color:var(--marca)}\n.logo{display:grid;place-items:center;width:2.1rem;height:2.1rem;border-radius:50%;background:var(--marca);color:var(--panel)}\n.logo .ico{width:1.05rem;height:1.05rem}\n.chips{display:flex;flex-wrap:wrap;gap:var(--e2)}\n.chip{display:inline-flex;align-items:center;gap:var(--e2);padding:var(--e1) var(--e);border:1px solid var(--borde);border-radius:var(--pildora);background:var(--panel);color:var(--marca);font-size:.8rem;font-weight:600;line-height:1.35;white-space:nowrap}\n.luz{flex:none;width:.5rem;height:.5rem;border-radius:50%;background:currentColor}\n.chip.sin{color:var(--aviso);background:color-mix(in srgb,var(--aviso) 6%,var(--panel));border-color:color-mix(in srgb,var(--aviso) 22%,transparent)}\n.chip.con{color:var(--hoja);background:color-mix(in srgb,var(--hoja) 8%,var(--panel));border-color:color-mix(in srgb,var(--hoja) 26%,transparent)}\n.chip.con .luz{box-shadow:0 0 0 3px color-mix(in srgb,var(--hoja) 22%,transparent)}\n\n.bf{display:flex;align-items:center;gap:var(--e);margin-top:var(--e);padding:var(--e2) var(--e-lg) var(--e2) var(--e2);border-radius:var(--r2);color:var(--panel);background:repeating-linear-gradient(-45deg,transparent 0 12px,color-mix(in srgb,var(--panel) 6%,transparent) 12px 24px),var(--tinta)}\n.bf-ico{display:grid;place-items:center;flex:none;width:2.25rem;height:2.25rem;border-radius:var(--r2);background:color-mix(in srgb,var(--panel) 14%,transparent)}\n.bf p{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 var(--e)}\n.campana{font-weight:700;letter-spacing:.01em}\n.bf-ayuda{font-size:.86rem;color:color-mix(in srgb,var(--panel) 82%,var(--tinta))}\n\n.sel{display:flex;flex-wrap:wrap;align-items:center;gap:var(--e2) var(--e);margin-top:var(--e);padding:var(--e2);border:1px dashed color-mix(in srgb,var(--marca2) 45%,transparent);border-radius:var(--r2);background:color-mix(in srgb,var(--marca2) 5%,var(--panel))}\n.sel .tile{--tile:2.5rem}\n.sel-txt{display:flex;flex:1 1 12rem;flex-direction:column;min-width:0;line-height:1.3}\n.sel-txt b{overflow-wrap:anywhere}\n.etq{font-size:.72rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--suave)}\n.ya{font-size:.8rem;font-weight:600;color:var(--hoja)}\n.btn-sec{display:inline-flex;align-items:center;gap:var(--e2);min-height:2.75rem;padding:var(--e1) var(--e-lg) var(--e1) var(--e);border:1px solid var(--control);border-radius:var(--pildora);background:var(--panel);color:var(--marca);font-weight:600;font-size:.92rem;line-height:1.25;text-align:left}\n.btn-sec:hover{border-color:var(--marca);background:var(--marca);color:var(--panel)}\n\n.pasos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--e);margin-top:var(--e-lg);padding:0;list-style:none}\n.pasos li{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:var(--e2);font-size:.86rem;line-height:1.25;color:var(--suave)}\n.p-n{display:grid;place-items:center;width:1.65rem;height:1.65rem;border:1.5px solid var(--control);border-radius:50%;background:var(--panel);font-size:.76rem;font-weight:700;font-variant-numeric:tabular-nums}\n.p-n>*{grid-area:1/1}\n.p-n .ico{width:.85rem;height:.85rem;stroke-width:3;opacity:0;transform:scale(.3)}\n.p-t{min-width:0;overflow-wrap:anywhere}\n.p-barra{grid-column:1/-1;height:3px;border-radius:var(--radio);background:var(--bruma);overflow:hidden}\n.p-barra::after{content:\"\";display:block;height:100%;background:var(--marca2);transform:scaleX(0);transform-origin:left center}\n.pasos .actual{color:var(--tinta);font-weight:700}\n.actual .p-n{border-color:var(--marca2);color:var(--marca2);box-shadow:0 0 0 4px color-mix(in srgb,var(--marca2) 14%,transparent)}\n.actual .p-barra::after{transform:scaleX(1)}\n.pasos .hecho{color:var(--marca)}\n.hecho .p-n{border-color:var(--marca);background:var(--marca);color:var(--panel);box-shadow:none}\n.hecho .p-num{opacity:0;transform:scale(.3)}\n.hecho .p-n .ico{opacity:1;transform:none}\n.hecho .p-barra::after{transform:scaleX(1);background:var(--marca)}\n\nh2{margin-top:var(--e-xl);font:600 1.6rem/1.15 var(--titulos);letter-spacing:-.02em;color:var(--marca)}\n.sub{margin-top:var(--e1);color:var(--suave);font-size:.95rem}\n.cuerpo{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--e-lg);align-items:start;margin-top:var(--e-lg)}\n@container compra (min-width:56rem){.cuerpo{grid-template-columns:minmax(0,1fr) 21rem}.cuerpo .ticket{position:sticky;top:6rem}}\n\n.productos{container:lista/inline-size;padding:0 var(--e-lg) var(--e1);border:1px solid var(--borde);border-radius:var(--r2);background:var(--panel);box-shadow:var(--sombra)}\n.lc-cab{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--e1) var(--e);min-height:3.25rem;border-bottom:1px solid var(--borde)}\n.cuenta{font-size:.74rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--suave)}\n.lc-cab .btn-txt{margin-right:calc(var(--e2)*-1)}\n.tabla{display:block;width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}\n.tabla thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\n.tabla tbody{display:grid;grid-template-columns:var(--tile) minmax(0,1fr) minmax(5.75rem,max-content);column-gap:var(--e)}\n.tabla tbody tr{position:relative;isolation:isolate;display:grid;grid-column:1/-1;grid-template-columns:subgrid;align-items:center;row-gap:var(--e2);padding:var(--e) 0;border-bottom:1px solid var(--borde)}\n.tabla tbody tr:last-child{border-bottom:0}\n.tabla tbody tr::before{content:\"\";position:absolute;inset:var(--e1) calc(var(--e2)*-1);z-index:-1;border-radius:var(--r2)}\n.tabla td{display:block;min-width:0;padding:0}\n:where(.tabla td){grid-row:1}\n.c-tile{grid-column:1;grid-row:1/3;align-self:start}\n.c-prod{grid-column:2;align-self:start;display:grid;gap:var(--e0)}\n.c-imp{grid-column:3;align-self:start;text-align:right;font-weight:700}\n.c-cant{grid-column:2;grid-row:2;justify-self:start}\n.c-acc{grid-column:3;grid-row:2;justify-self:end}\n.c-acc .btn-txt{margin-right:calc(var(--e2)*-1)}\n.lectura .c-tile{grid-row:1}\n.lectura .c-cant{grid-column:1;grid-row:1;align-self:start;justify-self:end;z-index:1;translate:40% -40%}\n@container lista (min-width:38rem){\n.tabla tbody{grid-template-columns:var(--tile) minmax(0,1fr) auto minmax(var(--col-imp),max-content) auto;column-gap:var(--e-lg)}\n.tabla.lectura tbody{grid-template-columns:var(--tile) minmax(0,1fr) minmax(var(--col-imp),max-content)}\n.tabla tbody tr{row-gap:0}\n.c-tile{grid-row:1;align-self:center}\n.c-prod,.c-imp{align-self:center}\n.c-cant{grid-column:3;grid-row:1}\n.c-imp{grid-column:4}\n.c-acc{grid-column:5;grid-row:1}\n.lectura .c-imp{grid-column:3}\n}\n.linea1{display:flex;flex-wrap:wrap;align-items:center;gap:var(--e1) var(--e2)}\n.nombre{font-weight:600;line-height:1.3;overflow-wrap:anywhere}\n.ud{font-size:.84rem;color:var(--suave)}\n.tile{--c:var(--marca2);display:grid;place-items:center;flex:none;width:var(--tile);height:var(--tile);border-radius:var(--r2);background:color-mix(in srgb,var(--c) 11%,var(--panel));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 18%,transparent);color:var(--c);font:600 calc(var(--tile)*.36)/1 var(--titulos);letter-spacing:.03em}\n.tile[data-tono=\"1\"]{--c:var(--hoja)}\n.tile[data-tono=\"2\"]{--c:var(--marca)}\n.insignia{display:grid;place-items:center;min-width:1.45rem;height:1.45rem;padding:0 var(--e1);border-radius:var(--pildora);background:var(--marca);color:var(--panel);font-size:.75rem;font-weight:700;box-shadow:0 0 0 2px var(--panel)}\n.pill{display:inline-flex;align-items:center;padding:var(--e0) var(--e2);border-radius:var(--pildora);background:color-mix(in srgb,var(--hoja) 13%,var(--panel));color:var(--hoja);font-size:.72rem;font-weight:700;line-height:1.4;letter-spacing:.02em}\n.cant{display:inline-flex;align-items:center;gap:var(--e0);padding:var(--e0);border:1px solid var(--borde);border-radius:var(--pildora);background:var(--niebla)}\n.cant button{display:grid;place-items:center;width:2.25rem;height:2.25rem;padding:0;border:0;border-radius:50%;background:var(--panel);color:var(--marca);box-shadow:0 1px 2px color-mix(in srgb,var(--marca) 18%,transparent)}\n.cant button:hover{background:var(--marca);color:var(--panel)}\n.cant .num{min-width:3.6ch;justify-items:center;font-weight:700;font-variant-numeric:tabular-nums}\n.num{display:inline-grid;vertical-align:top;overflow:clip}\n.num>*{grid-area:1/1}\n.c-imp .num,.fila dd .num{justify-items:end}\n.btn-txt{display:inline-flex;align-items:center;gap:var(--e1);min-height:2.5rem;padding:0 var(--e2);border:0;border-radius:var(--radio);background:none;color:var(--suave);font-size:.88rem;font-weight:600;white-space:nowrap}\n.btn-txt:hover{color:var(--marca);background:color-mix(in srgb,var(--marca2) 8%,var(--panel))}\n.btn-txt.peligro:hover{color:var(--aviso);background:color-mix(in srgb,var(--aviso) 7%,var(--panel))}\n\n.vacio{display:grid;justify-items:center;gap:var(--e);padding:var(--e-xl) var(--e);text-align:center}\n.vacio-ico{display:grid;place-items:center;width:4.5rem;height:4.5rem;border:1.5px dashed var(--control);border-radius:50%;background:color-mix(in srgb,var(--marca2) 5%,var(--panel));color:var(--marca2)}\n.vacio-ico .ico{width:1.75rem;height:1.75rem;stroke-width:1.6}\n.vacio p{display:grid;justify-items:center;gap:var(--e1)}\n.vacio strong{font:600 1.2rem/1.25 var(--titulos);color:var(--marca)}\n.vacio p span{max-width:30ch;color:var(--suave);font-size:.92rem}\n\n.ticket{display:grid;filter:drop-shadow(0 0 .6px var(--filo)) drop-shadow(0 14px 18px color-mix(in srgb,var(--marca) 11%,transparent))}\n.t-a,.t-b{display:flex;flex-direction:column;padding:calc(var(--e-lg) - var(--e)) var(--e-lg) var(--e-lg);background:var(--panel)}\n.t-a>*,.t-b>*{margin-top:var(--e)}\n.t-a{border-radius:var(--r2) var(--r2) 0 0;mask:radial-gradient(circle at 0 100%,transparent var(--muesca),var(--tinta) calc(var(--muesca) + .5px)) 0 0/51% 100% no-repeat,radial-gradient(circle at 100% 100%,transparent var(--muesca),var(--tinta) calc(var(--muesca) + .5px)) 100% 0/51% 100% no-repeat}\n.t-b{position:relative;border-radius:0 0 var(--r2) var(--r2);mask:radial-gradient(circle at 0 0,transparent var(--muesca),var(--tinta) calc(var(--muesca) + .5px)) 0 0/51% 100% no-repeat,radial-gradient(circle at 100% 0,transparent var(--muesca),var(--tinta) calc(var(--muesca) + .5px)) 100% 0/51% 100% no-repeat}\n.t-b::before{content:\"\";position:absolute;top:0;left:calc(var(--muesca) + var(--e1));right:calc(var(--muesca) + var(--e1));border-top:2px dashed var(--bruma)}\n.t-b .btn-txt{align-self:center}\n.cifras{display:grid;gap:var(--e2)}\n.fila{display:flex;align-items:baseline;gap:var(--e2)}\n.fila dt{display:flex;flex:1;align-items:baseline;gap:var(--e2);min-width:0;color:var(--suave)}\n.fila dt::after{content:\"\";flex:1;min-width:var(--e);border-bottom:2px dotted var(--bruma)}\n.fila dd{font-weight:700;font-variant-numeric:tabular-nums;text-align:right}\n.fila.tot{flex-wrap:wrap;align-items:center;justify-content:space-between;column-gap:var(--e);margin-top:var(--e1)}\n.fila.tot dt{flex:0 1 auto;color:var(--tinta);font-weight:700}\n.fila.tot dt::after{content:none}\n.fila.tot dd{font:600 2rem/1.15 var(--titulos);font-variant-numeric:tabular-nums;letter-spacing:-.02em;color:var(--marca)}\n.nota,.motivo,.lista{display:flex;align-items:flex-start;gap:var(--e2);font-size:.85rem;line-height:1.4;color:var(--suave)}\n.nota .ico,.motivo .ico,.lista .ico{margin-top:.1em}\n.lista{color:var(--marca2);font-weight:600}\n.estado{display:grid;grid-template-columns:auto minmax(0,1fr);gap:var(--e2) var(--e);align-items:center;padding:var(--e2) var(--e);border:1px solid;border-radius:var(--r2);font-size:.85rem;line-height:1.4}\n.estado p{display:grid}\n.estado strong{font-size:.95rem}\n.estado.bloqueo{color:var(--aviso);background:color-mix(in srgb,var(--aviso) 6%,var(--panel));border-color:color-mix(in srgb,var(--aviso) 24%,transparent)}\n.estado.listo{color:var(--hoja);background:color-mix(in srgb,var(--hoja) 7%,var(--panel));border-color:color-mix(in srgb,var(--hoja) 28%,transparent)}\n.estado-ico{display:grid;place-items:center;width:2rem;height:2rem;border-radius:50%;background:currentColor}\n.estado-ico .ico{width:1rem;height:1rem;color:var(--panel)}\n.btn{display:flex;align-items:center;justify-content:center;gap:var(--e2);width:100%;min-height:3.25rem;padding:var(--e2) var(--e-lg);border:0;border-radius:var(--pildora);background:var(--marca);color:var(--panel);font-weight:700;font-size:1rem;line-height:1.2;text-align:center;box-shadow:0 10px 20px -12px color-mix(in srgb,var(--marca) 80%,transparent)}\n.btn:hover:not(:disabled){background:var(--marca2)}\n.btn:disabled{background:var(--bruma);color:var(--suave);box-shadow:none;cursor:not-allowed}\n.btn>span{white-space:nowrap}\n.btn.con-importe{flex-wrap:wrap;justify-content:space-between;column-gap:var(--e)}\n.btn .importe{font-variant-numeric:tabular-nums}\n\n.fin{display:grid;justify-items:center;max-width:32rem;margin:var(--e-xl) auto 0;text-align:center}\n.sello{width:5.5rem;height:5.5rem;color:var(--hoja)}\n.sello svg{display:block;width:100%;height:100%;overflow:visible}\n.halo,.rizo{fill:currentColor}\n.halo-a{opacity:.07}\n.halo-b{opacity:.13}\n.marca-ok{fill:none;stroke:var(--panel);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}\n.fin h2{margin-top:var(--e)}\n.fin .lista{justify-content:center;margin-top:var(--e1);font-size:.92rem}\n.fin .ticket{width:100%;margin-top:var(--e-lg);text-align:left}\n.pedido-n{overflow-wrap:anywhere;letter-spacing:.02em}\n.seguir{max-width:38ch;margin-top:var(--e-lg);font-size:.88rem;color:var(--suave)}\n\n@container compra (max-width:33.99rem){\n.productos{padding:0 var(--e) var(--e1)}\n.t-a,.t-b{padding:0 var(--e) var(--e)}\nh2{font-size:1.35rem;margin-top:var(--e-lg)}\n.pasos{gap:var(--e2)}\n.pasos li{font-size:.78rem;gap:calc(var(--e0)*2.5)}\n.p-n{width:1.45rem;height:1.45rem;font-size:.7rem}\n.bf{padding:var(--e2)}\n.fila.tot dd{font-size:1.75rem}\n}\n/* Pieza muy estrecha (320 px de pantalla o menos): los pasos ponen el número encima del nombre, para que quepa entero,\n   y el total y la cifra de cada fila bajan un punto. Nada se sale de la pieza (WCAG 1.4.10). */\n@container compra (max-width:21rem){\n.pasos li{grid-template-columns:1fr;justify-items:start;row-gap:var(--e0)}\n.p-barra{justify-self:stretch}\n.p-t{overflow-wrap:normal}\n.tabla tbody{grid-template-columns:var(--tile) minmax(0,1fr) auto;column-gap:var(--e2)}\n.c-imp{font-size:.92rem}\n.fila.tot dd{font-size:1.5rem}\n.btn{padding-inline:var(--e)}\n}\n:host([data-densidad=\"compacta\"]){font-size:14px;--tile:2.4rem;--col-imp:6.5rem}\n:host([data-densidad=\"compacta\"]) h2{margin-top:var(--e-lg);font-size:1.35rem}\n:host([data-densidad=\"compacta\"]) .pasos{margin-top:var(--e)}\n:host([data-densidad=\"compacta\"]) .tabla tbody tr{padding:var(--e2) 0}\n:host([data-densidad=\"compacta\"]) .cant button{width:1.9rem;height:1.9rem}\n:host([data-densidad=\"compacta\"]) .btn{min-height:2.6rem}\n:host([data-densidad=\"compacta\"]) .btn-txt,:host([data-densidad=\"compacta\"]) .btn-sec{min-height:2rem}\n:host([data-densidad=\"compacta\"]) .t-a,:host([data-densidad=\"compacta\"]) .t-b{padding:0 var(--e) var(--e)}\n:host([data-densidad=\"compacta\"]) .fila.tot dd{font-size:1.6rem}\n:host([data-densidad=\"compacta\"]) .vacio{padding:var(--e-lg) var(--e)}\n@media (forced-colors:active){\n.actual .p-n{border-width:3px}\n.p-barra,.productos,.t-a,.t-b,.tile,.estado,.insignia{border:1px solid}\n.btn:disabled{border:1px dashed}\n}\n@media (prefers-reduced-motion:no-preference){\n.chip,.btn,.btn-sec,.btn-txt,.estado,.cant button,.p-n,.pasos li{transition:background-color .3s var(--curva),color .3s var(--curva),border-color .3s var(--curva),box-shadow .3s var(--curva),transform .15s var(--curva)}\n.luz{transition:box-shadow .3s var(--curva)}\n.p-n>*{transition:opacity .25s var(--curva),transform .35s var(--curva)}\n.p-barra::after{transition:transform .55s var(--curva),background-color .3s var(--curva)}\n.btn .flecha{transition:transform .2s var(--curva)}\n.btn:hover:not(:disabled) .flecha{transform:translateX(3px)}\n.btn:active:not(:disabled),.btn-sec:active{transform:translateY(1px)}\n.cant button:active{transform:scale(.9)}\n.tabla tbody tr[data-nuevo]::before{animation:resalta 1.8s var(--curva)}\n.pill{animation:pill 3s var(--curva) both}\n.insignia{animation:aparece .35s var(--curva) both}\n.fin .halo{transform-box:fill-box;transform-origin:center;animation:halo .7s var(--curva) both}\n.fin .halo-a{animation-delay:.1s}\n.fin .rizo{transform-box:fill-box;transform-origin:center;animation:sello .55s var(--curva) both}\n.fin .marca-ok{stroke-dasharray:26;stroke-dashoffset:26;animation:traza .4s .35s var(--curva) forwards}\n.fin .ticket{animation:sube .5s .15s var(--curva) both}\n}\n@keyframes resalta{0%,35%{background-color:color-mix(in srgb,var(--hoja) 11%,transparent)}}\n@keyframes pill{0%{opacity:0;transform:translateX(-4px)}10%,78%{opacity:1;transform:none}100%{opacity:0}}\n@keyframes aparece{from{opacity:0;transform:scale(.5)}}\n@keyframes halo{from{opacity:0;transform:scale(.55)}}\n@keyframes sello{from{opacity:0;transform:scale(.5) rotate(-50deg)}}\n@keyframes traza{to{stroke-dashoffset:0}}\n@keyframes sube{from{opacity:0;transform:translateY(var(--e))}}\n", x = class extends HTMLElement {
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
		this.#t = t.autenticado === !0 && t.usuario ? t.usuario.id ?? null : null, n !== this.#t && (this.#n = () => "", this.#u = null), this.#I();
	};
	#_ = (e) => {
		let t = e.detail || {};
		typeof t.activa == "boolean" && (this.#r = t.activa ? {
			codigo: String(t.codigo ?? ""),
			etiqueta: String(t.etiqueta || t.codigo || "")
		} : null, this.#I());
	};
	#v = (e) => {
		let t = e.detail?.moneda;
		Object.hasOwn(s, t) ? (this.#i = t, this.#I()) : console.warn(`[compra] ${r} con una moneda que no está en el contrato; se ignora`, e.detail);
	};
	#y = (e) => {
		let t = e.detail || {};
		typeof t.idioma != "string" || !t.idioma || !["comoda", "compacta"].includes(t.densidad) ? console.warn(`[compra] ${i} con datos que no cumplen el contrato; se ignora`, t) : (this.#a = t.idioma.toLowerCase().split("-")[0], this.#o = t.densidad, this.#I());
	};
	#b = (e) => {
		let t = e.detail || {};
		this.#s = t.productoId == null ? null : {
			productoId: String(t.productoId),
			nombre: String(t.nombre ?? t.productoId),
			precio: Number(t.precio) || 0
		}, this.#I();
	};
	#x = (e) => {
		let t = e.detail || {}, n = Number(t.totalPedidos) || 0;
		this.#u = t.usuarioId == null || t.usuarioId !== this.#t || n === 0 ? null : {
			n,
			esElUltimo: !!this.#l && t.ultimoPedidoId === this.#l
		}, this.#I();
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
		this.#e.length || (this.#c = !1), m("ucjc:compra:carrito-cambiado@1", {
			lineas: this.#e.map(({ productoId: e, nombre: t, precio: n, cantidad: r }) => ({
				productoId: e,
				nombre: t,
				precio: n,
				cantidad: r
			})),
			totalLineas: this.#T(),
			momento: (/* @__PURE__ */ new Date()).toISOString()
		}), this.#I();
	}
	#D() {
		return this.#e.length ? this.#c && !this.#t ? this.#d.motivoSesion : null : this.#d.motivoVacio;
	}
	#O() {
		this.#e.length && (this.#c = !0, this.#n = () => "", m("ucjc:compra:checkout-iniciado@1", {
			totalLineas: this.#T(),
			totalImporte: this.#w(),
			moneda: this.#i,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		}), this.#I());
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
		m("ucjc:compra:pedido-confirmado@2", i), m("ucjc:compra:pedido-confirmado@1", {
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
	#j = null;
	#M = null;
	#N = /* @__PURE__ */ new Map();
	#P(e, t) {
		return !e && !this.#c && this.#l && t.includes(this.#l) ? 3 : this.#c ? 2 : 1;
	}
	#F(e, t) {
		let n = Date.now();
		for (let [e, t] of this.#N) (n - t.t > 3200 || !this.#e.some((t) => t.productoId === e)) && this.#N.delete(e);
		if (e) for (let r of this.#e) {
			let i = e.cant.get(r.productoId);
			i == null ? this.#N.set(r.productoId, {
				t: n,
				tipo: "nuevo",
				n: r.cantidad
			}) : r.cantidad > i && t && this.#N.set(r.productoId, {
				t: n,
				tipo: "mas",
				n: r.cantidad - i
			});
		}
	}
	#I() {
		if (!this.shadowRoot) return;
		let e = this.#d, t = this.#D(), n = this.#e.length > 0;
		this.#o === "compacta" ? this.setAttribute("data-densidad", "compacta") : this.removeAttribute("data-densidad");
		let r = this.shadowRoot;
		r.getElementById("vista") || (r.innerHTML = `<style>${b}</style><div id="raiz" class="compra"><div id="vivo" class="sr" role="status" aria-live="polite"></div><div id="vista"></div></div>`), r.getElementById("raiz").lang = this.#a;
		let i = this.#n(), a = this.#P(n, i), o = this.#f(this.#w());
		n && (this.#M = {
			total: this.#w(),
			moneda: this.#i,
			articulos: this.#T()
		});
		let s = this.#u ? this.#u.esElUltimo ? e.enLista(this.#u.n) : e.tienes(this.#u.n) : "", c = this.#j?.idioma === this.#a ? this.#j : null;
		this.#F(c, i);
		let l = r.activeElement, u = l ? {
			clave: S(l),
			fila: C(l)
		} : null, d = this.#s, f = r.getElementById("vista"), p = this.#j && M(f) ? P(f) : null, m = document.createElement("template");
		m.innerHTML = this.#L(e) + this.#R(e) + this.#z(e, d) + this.#B(e, a) + (a === 3 ? this.#U(e, s) : this.#V(e, {
			hay: n,
			motivo: t,
			aviso: i,
			total: o,
			lista: s
		}));
		let h = {
			entran: [],
			salen: []
		};
		D(f, m.content, h);
		let g = (e, t) => {
			let n = r.querySelector(e);
			n && (n.onclick = t);
		};
		g("[data-a=\"pagar\"]", () => this.#O()), g("[data-a=\"ok\"]", () => this.#k()), g("[data-a=\"volver\"]", () => {
			this.#c = !1, this.#I();
		}), g("[data-a=\"vaciar\"]", () => {
			this.#e = [], this.#n = () => this.#d.vaciado, this.#E();
		}), g("[data-a=\"sel\"]", () => this.#m({
			...d,
			cantidad: 1
		})), r.querySelectorAll("[data-mas]").forEach((e) => e.onclick = () => this.#A(e.dataset.mas, 1)), r.querySelectorAll("[data-menos]").forEach((e) => e.onclick = () => this.#A(e.dataset.menos, -1)), r.querySelectorAll("[data-quitar]").forEach((e) => e.onclick = () => this.#A(e.dataset.quitar, -Infinity)), u && this.#W(u), this.#K(this.#G(e, {
			antes: c,
			paso: a,
			aviso: i,
			total: o,
			lista: s
		})), this.#j = {
			idioma: this.#a,
			paso: a,
			total: o,
			aviso: i,
			lista: s,
			cant: new Map(this.#e.map((e) => [e.productoId, e.cantidad])),
			nombres: new Map(this.#e.map((e) => [e.productoId, e.nombre]))
		}, p && V(p, h);
	}
	#L(e) {
		let t = this.#t;
		return `<div class="cab" data-k="cab">
      <h1><span class="logo">${d("bolsa")}</span>${e.titulo}</h1>
      <p class="chips">
        <span class="chip ${t ? "con" : "sin"}" data-sesion data-txt><span class="luz" aria-hidden="true"></span>${t ? p(e.sesion(t)) : e.sinSesion}</span>
        <span class="chip moneda" data-moneda="${this.#i}" data-txt>${e.monedaChip(this.#i)}</span>
      </p>
    </div>`;
	}
	#R(e) {
		let t = this.#r;
		return t ? `<div class="bf" data-k="bf" data-b><span class="bf-ico">${d("etiqueta")}</span><p data-txt><strong class="campana" data-campana="${p(t.codigo)}">${p(t.etiqueta || e.campana)}</strong><span class="bf-ayuda">${e.campanaAyuda}</span></p></div>` : "";
	}
	#z(e, t) {
		if (!t) return "";
		let n = this.#e.find((e) => e.productoId === t.productoId)?.cantidad;
		return `<div class="sel" data-seleccion="${p(t.productoId)}" data-k="sel" data-b>
      ${v(t)}
      <p class="sel-txt" data-txt><span class="etq">${e.viendo}</span><b>${p(t.nombre)}</b>${n ? `<span class="ya">${p(e.yaTienes(n))}</span>` : ""}</p>
      <button type="button" class="btn-sec" data-a="sel">${d("mas")}${p(e.anadirSel(t.nombre, this.#f(this.#p(t.precio))))}</button>
    </div>`;
	}
	#B(e, t) {
		let n = e.pasos.map((n, r) => {
			let i = r + 1, a = i < t || t === 3, o = [a ? "hecho" : "", i === t ? "actual" : ""].join(" ").trim();
			return `<li${o ? ` class="${o}"` : ""}${i === t ? " aria-current=\"step\"" : ""}><span class="p-n" aria-hidden="true"><span class="p-num">${i}</span>${d("check")}</span><span class="p-t">${n}${a ? `<span class="sr"> (${e.pasoHecho})</span>` : ""}</span><span class="p-barra" aria-hidden="true"></span></li>`;
		});
		return `<ol class="pasos" aria-label="${e.progreso}" data-k="pasos">${n.join("")}</ol>`;
	}
	#V(e, { hay: t, motivo: n, aviso: r, total: i, lista: a }) {
		let o = this.#c, c = this.#T(), l = `<h2 id="paso-t" tabindex="-1" data-k="h2" data-b data-txt>${o ? e.revisar : e.carrito}</h2>
      ${t ? `<p class="sub" data-k="sub" data-b data-txt>${o ? e.subPago : e.sub}</p>` : ""}`, u = `<div class="productos" data-k="productos">
      ${t ? `<div class="lc-cab" data-k="lc-cab" data-b><span class="cuenta">${y(c, e.articulos(c))}</span>${o ? "" : `<button type="button" class="btn-txt peligro" data-a="vaciar">${d("papelera")}${e.vaciar}</button>`}</div>${this.#H(e, !o)}` : `<div class="vacio" data-k="vacio" data-b><span class="vacio-ico">${d("bolsa")}</span><p><strong>${e.vacioTitulo}</strong><span>${e.vacio}</span></p></div>`}
      <p class="ok" hidden>${p(r)}</p>
    </div>`, f = this.#i === "EUR" ? "" : `<p class="nota" data-k="cambio" data-b data-txt>${d("info")}<span>${p(e.cambio(this.#f(1, "EUR"), this.#f(s[this.#i])))}</span></p>`, m = n ? " disabled aria-describedby=\"motivo\"" : "", h = this.#t, g = o ? `<div class="estado ${h ? "listo" : "bloqueo"}" data-k="estado" data-b>
           <span class="estado-ico" data-txt>${d(h ? "check" : "candado")}</span>
           <p data-txt><strong>${h ? e.listo : e.falta}</strong>${h ? `<span>${p(e.conSesion(h))}</span>` : `<span id="motivo">${n}</span>`}</p>
         </div>
         <button type="button" data-a="ok" class="btn con-importe" data-k="ok" data-b${m}><span>${e.confirmar}</span><span class="importe">${i}</span></button>
         <button type="button" class="btn-txt" data-a="volver" data-k="volver" data-b>${d("atras")}${e.volver}</button>` : `<button type="button" data-a="pagar" class="btn" data-k="pagar" data-b${m}>${e.pagar}${d("flecha", "ico flecha")}</button>
         ${n ? `<p id="motivo" class="motivo" data-k="motivo" data-b>${d("info")}<span>${n}</span></p>` : ""}
         ${t && !h ? `<p class="nota" data-k="aviso-ses" data-b>${d("candado")}<span>${e.avisoSesion}</span></p>` : ""}`;
		return `${l}<div class="cuerpo" data-k="cuerpo" data-b>${u}${`<section class="ticket" data-k="ticket" aria-labelledby="resumen-t">
      <div class="t-a">
        <h3 id="resumen-t" class="etq">${e.resumen}</h3>
        <dl class="cifras">
          <div class="fila"><dt>${e.articulosEtq}</dt><dd>${y(c, c)}</dd></div>
          <div class="fila tot"><dt>${e.total}</dt><dd>${y(this.#w(), i, " data-total")}</dd></div>
        </dl>
        ${f}
      </div>
      <div class="t-b">
        ${g}
        ${a ? `<p class="lista" data-k="lista" data-b data-txt>${d("lista")}<span data-lista>${p(a)}</span></p>` : ""}
      </div>
    </section>`}</div>`;
	}
	#H(e, t) {
		let [n, r, i, a] = e.cab, o = Date.now(), s = this.#e.map((n) => {
			let r = p(n.nombre), i = p(n.productoId), a = this.#p(n.precio), s = c(a * n.cantidad), l = this.#N.get(n.productoId), u = l ? `<span class="pill" data-k="p${l.t}" aria-hidden="true">${l.tipo === "nuevo" ? e.recien : `+${l.n}`}</span>` : "", f = l?.tipo === "nuevo" && o - l.t < 1800 ? " data-nuevo" : "", m = t ? `<span class="cant" data-k="cant"><button type="button" data-menos="${i}" aria-label="${p(e.menosUna(n.nombre))}">${d("menos")}</button>${y(n.cantidad, n.cantidad)}<button type="button" data-mas="${i}" aria-label="${p(e.masUna(n.nombre))}">${d("mas")}</button></span>` : `<span class="insignia" data-k="ins">${n.cantidad}</span>`;
			return `<tr role="row" data-fila="${i}" data-k="f-${i}" data-b${f}>
          <td role="cell" class="c-tile" aria-hidden="true">${v(n)}</td>
          <td role="cell" class="c-prod"><span class="linea1"><span class="nombre">${r}</span>${u}</span><span class="ud" data-txt>${t ? `${this.#f(a)} ${e.porUd}` : e.porUnidad(n.cantidad, this.#f(a))}</span></td>
          <td role="cell" class="c-cant">${m}</td>
          <td role="cell" class="c-imp" data-flip>${y(s, this.#f(s))}</td>
          ${t ? `<td role="cell" class="c-acc"><button type="button" class="btn-txt peligro" data-quitar="${i}" aria-label="${p(e.quitarTodo(n.nombre))}">${d("papelera")}${e.quitar}</button></td>` : ""}
        </tr>`;
		}).join("");
		return `<table class="tabla${t ? "" : " lectura"}" role="table" data-k="tabla" data-b><caption class="sr">${e.tabla}</caption>
      <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">${n}</th><th role="columnheader" scope="col">${r}</th><th role="columnheader" scope="col">${i}</th>${t ? `<th role="columnheader" scope="col">${a}</th>` : ""}</tr></thead>
      <tbody role="rowgroup">${s}</tbody></table>`;
	}
	#U(e, t) {
		let n = this.#M, r = t ? `<span data-lista>${p(t)}</span>` : `<span>${e.dondeVer}</span>`;
		return `<div class="fin ok" data-k="fin" data-b>
      <div class="sello">${f}</div>
      <h2 id="paso-t" tabindex="-1">${e.hecho}</h2>
      <p class="lista" data-txt>${d("lista")}${r}</p>
      <div class="ticket">
        <div class="t-a"><dl class="cifras">
          <div class="fila"><dt>${e.numero}</dt><dd class="pedido-n">${p(this.#l)}</dd></div>
          ${n ? `<div class="fila"><dt>${e.articulosEtq}</dt><dd>${n.articulos}</dd></div>` : ""}
        </dl></div>
        ${n ? `<div class="t-b"><dl class="cifras"><div class="fila tot"><dt>${e.total}</dt><dd>${this.#f(n.total, n.moneda)}</dd></div></dl></div>` : ""}
      </div>
      <p class="seguir">${e.seguir}</p>
    </div>`;
	}
	#W({ clave: e, fila: t }) {
		let n = this.shadowRoot, [r, i] = e ?? [], a = r === "a" ? "a" : r, o = ((e) => r ? [...e.querySelectorAll(`[data-${a}]`)].find((e) => e.dataset[a] === i && !e.disabled) : null)(n);
		if (!o && [
			"mas",
			"menos",
			"quitar"
		].includes(r)) {
			let e = [...n.querySelectorAll("tr[data-fila]")];
			o = (e[t] ?? e[t - 1])?.querySelector(`[data-${r}]`) ?? null;
		}
		if (o) o.focus({ preventScroll: !0 });
		else {
			let e = n.getElementById("paso-t");
			e?.focus({ preventScroll: !0 }), e?.scrollIntoView?.({
				block: "nearest",
				behavior: M(e) ? "smooth" : "auto"
			});
		}
	}
	#G(e, { antes: t, paso: n, aviso: r, total: i, lista: a }) {
		if (!t) return "";
		if (n === 3 && t.paso !== 3) return r;
		if (r && r !== t.aviso) return this.#e.length ? e.conTotal(r, i) : r;
		for (let [n, r] of t.cant) {
			let a = this.#e.find((e) => e.productoId === n)?.cantidad ?? 0;
			if (a === r) continue;
			let o = t.nombres.get(n), s = a ? e.cantidad(o, a) : e.quitado(o);
			return this.#e.length ? e.conTotal(s, i) : `${s}. ${e.vaciado}.`;
		}
		for (let n of this.#e) if (!t.cant.has(n.productoId)) return e.conTotal(e.anadido(n.nombre), i);
		return a && a !== t.lista ? a : "";
	}
	#K(e) {
		if (!e) return;
		let t = this.shadowRoot.getElementById("vivo");
		t.textContent = t.textContent === e ? `${e} ` : e;
	}
}, S = (e) => {
	let t = e.dataset ?? {};
	if (t.a) return ["a", t.a];
	for (let e of [
		"mas",
		"menos",
		"quitar"
	]) if (t[e] != null) return [e, t[e]];
	return null;
}, C = (e) => {
	let t = e.closest?.("tr[data-fila]");
	return t ? [...t.parentNode.querySelectorAll(":scope > tr[data-fila]")].indexOf(t) : -1;
}, w = (e) => e.nodeType === 1 && e.classList.contains("fantasma"), T = (e) => e.nodeType === 1 ? e.getAttribute("data-k") : null;
function E(e, t, n) {
	for (let { name: n } of [...e.attributes]) n !== "style" && !t.hasAttribute(n) && e.removeAttribute(n);
	for (let { name: n, value: r } of [...t.attributes]) e.getAttribute(n) !== r && e.setAttribute(n, r);
	D(e, t, n);
}
function D(e, t, n) {
	let r = [...e.childNodes].filter((e) => !w(e)), i = /* @__PURE__ */ new Map();
	for (let e of r) T(e) != null && i.set(T(e), e);
	let a = /* @__PURE__ */ new Set(), o = [], s = 0;
	for (let e of [...t.childNodes]) {
		let t = T(e), c = null;
		if (t != null) {
			let n = i.get(t);
			n && n.nodeName === e.nodeName && !a.has(n) && (c = n);
		} else for (let t = s; t < r.length; t++) {
			let n = r[t];
			if (!a.has(n) && T(n) == null && n.nodeName === e.nodeName) {
				c = n, s = t + 1;
				break;
			}
		}
		c ? (a.add(c), e.nodeType === 1 ? E(c, e, n) : c.nodeValue !== e.nodeValue && (c.nodeValue = e.nodeValue), o.push(c)) : (o.push(e), e.nodeType === 1 && n.entran.push(e));
	}
	let c = null;
	for (let t of r) a.has(t) ? c = t : (t.nodeType === 1 && t.hasAttribute("data-b") && n.salen.push({
		nodo: t,
		padre: e,
		previo: c
	}), t.remove());
	let l = null;
	for (let t of o) {
		let n = l ? l.nextSibling : e.firstChild;
		for (; n && w(n);) n = n.nextSibling;
		n !== t && e.insertBefore(t, n), l = t;
	}
}
var O = 300, k = "cubic-bezier(.2,.8,.2,1)", A = "cubic-bezier(.35,0,.15,1)", j = (e) => Math.round(Math.min(420, 260 + Math.abs(e) * .35)), M = (e) => typeof e.animate == "function" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: no-preference)").matches, N = "inset(-2px -100vw)";
function P(e) {
	let t = /* @__PURE__ */ new Map();
	t.padres = /* @__PURE__ */ new Map();
	for (let n of e.querySelectorAll("[data-b],[data-num],[data-txt],[data-flip]")) {
		if (n.closest(".fantasma")) continue;
		let e = n.getBoundingClientRect(), r = n.hasAttribute("data-flip") ? n.parentElement.closest("[data-k]") : null, i = n.parentElement, a = i.getBoundingClientRect();
		n.hasAttribute("data-b") && t.padres.set(i, a.height), t.set(n, {
			h: e.height,
			w: e.width,
			arriba: e.top - a.top - i.clientTop,
			izq: e.left - a.left - i.clientLeft,
			x: r ? e.left - r.getBoundingClientRect().left : 0,
			html: n.hasAttribute("data-txt") ? n.innerHTML : null,
			num: n.hasAttribute("data-num") ? {
				valor: Number(n.dataset.valor),
				texto: F(n)
			} : null
		});
	}
	return t;
}
var F = (e) => [...e.children].find((e) => !w(e))?.textContent ?? "", I = {
	minHeight: "0px",
	paddingTop: "0px",
	paddingBottom: "0px",
	marginTop: "0px",
	marginBottom: "0px",
	borderTopWidth: "0px",
	borderBottomWidth: "0px"
}, L = (e, t) => ({
	height: `${t}px`,
	minHeight: e.minHeight,
	paddingTop: e.paddingTop,
	paddingBottom: e.paddingBottom,
	marginTop: e.marginTop,
	marginBottom: e.marginBottom,
	borderTopWidth: e.borderTopWidth,
	borderBottomWidth: e.borderBottomWidth
}), R = (e) => e.getAnimations().forEach((e) => e.id === "compra" && e.cancel()), z = (e) => () => {
	e.getAnimations().some((e) => e.id === "compra" && e.playState === "running") || e.style.removeProperty("clip-path");
}, B = (e, t, n = {}) => e.animate(t, {
	duration: O,
	easing: k,
	id: "compra",
	...n
});
function V(e, { entran: t, salen: n }) {
	let r = [], i = new Set(n.filter((t) => t.nodo.hasAttribute?.("data-b") && e.get(t.nodo)?.h >= 1).map((e) => e.padre)), a = new Set(t.filter((e) => e.isConnected && e.hasAttribute("data-b") && i.has(e.parentElement)).map((e) => e.parentElement));
	for (let t of a) {
		let n = e.padres.get(t);
		if (n == null || !t.isConnected) {
			a.delete(t);
			continue;
		}
		R(t), getComputedStyle(t).position === "static" && (t.style.position = "relative");
		let i = t.getBoundingClientRect().height;
		t.style.clipPath = N;
		let o = B(t, [{ height: `${n}px` }, { height: `${i}px` }], {
			duration: j(i - n),
			easing: A
		});
		o.onfinish = o.oncancel = () => {
			z(t)(), t.getAnimations().some((e) => e.id === "compra" && e.playState === "running") || t.style.removeProperty("position");
		}, r.push(t);
	}
	let o = /* @__PURE__ */ new Map();
	for (let { nodo: t, padre: i, previo: s } of n) {
		let n = e.get(t);
		if (!n || n.h < 1 || !i.isConnected) continue;
		let c = a.has(i) && t.hasAttribute("data-b");
		for (let e of [t, ...t.querySelectorAll("*")]) {
			for (let { name: t } of [...e.attributes]) (t === "id" || t.startsWith("data-")) && e.removeAttribute(t);
			e.classList.remove("ok", "campana");
		}
		t.classList.add("fantasma"), t.inert = !0, t.setAttribute("aria-hidden", "true");
		let l = o.get(s) ?? s;
		if (i.insertBefore(t, l && l.parentNode === i ? l.nextSibling : i.firstChild), o.set(s, t), c) {
			Object.assign(t.style, {
				position: "absolute",
				top: `${n.arriba}px`,
				left: `${n.izq}px`,
				width: `${n.w}px`,
				height: `${n.h}px`,
				boxSizing: "border-box",
				margin: "0",
				zIndex: "1"
			}), B(t, [{ opacity: 1 }, {
				opacity: 0,
				transform: "translateY(-4px)"
			}], {
				duration: 200,
				easing: "ease-out",
				fill: "forwards"
			}).onfinish = () => t.remove();
			continue;
		}
		let u = getComputedStyle(t);
		t.style.clipPath = N, B(t, [
			{
				...L(u, n.h),
				opacity: 1
			},
			{
				opacity: 0,
				offset: .4
			},
			{
				height: "0px",
				...I,
				opacity: 0
			}
		], {
			duration: j(n.h),
			easing: A
		}).onfinish = () => t.remove(), r.push(t);
	}
	for (let e of t) if (e.isConnected) {
		if (e.hasAttribute("data-b") && a.has(e.parentElement)) B(e, [{
			opacity: 0,
			transform: "translateY(6px)"
		}, {
			opacity: 1,
			transform: "none"
		}], {
			duration: 280,
			delay: 90,
			fill: "backwards"
		});
		else if (e.hasAttribute("data-b")) {
			let t = e.getBoundingClientRect().height;
			if (t < 1) continue;
			let n = getComputedStyle(e);
			e.style.clipPath = N;
			let i = B(e, [
				{
					height: "0px",
					...I,
					opacity: 0
				},
				{
					opacity: 0,
					offset: .3
				},
				{
					...L(n, t),
					opacity: 1
				}
			], {
				duration: j(t),
				easing: A
			});
			i.onfinish = i.oncancel = z(e), r.push(e);
		} else B(e, [{ opacity: 0 }, { opacity: 1 }], { duration: 220 });
	}
	let s = (e) => {
		let t = 0;
		for (let n = e; n; n = n.parentElement) t++;
		return t;
	}, c = [...e.keys()].filter((e) => e.hasAttribute("data-b") && e.isConnected && !e.closest(".fantasma"));
	c.sort((e, t) => s(t) - s(e));
	for (let t of c) {
		if (r.some((e) => t.contains(e))) continue;
		R(t);
		let n = e.get(t).h, i = t.getBoundingClientRect().height;
		if (Math.abs(i - n) < 1) continue;
		t.style.clipPath = N;
		let a = B(t, [{ height: `${n}px` }, { height: `${i}px` }], {
			duration: j(i - n),
			easing: A
		});
		a.onfinish = a.oncancel = z(t), r.push(t);
	}
	for (let [t, n] of e) if (t.isConnected && !t.closest(".fantasma")) {
		if (t.hasAttribute("data-flip")) {
			let e = t.parentElement.closest("[data-k]"), r = n.x - (t.getBoundingClientRect().left - e.getBoundingClientRect().left);
			Math.abs(r) > 1 && B(t, [{ transform: `translateX(${r}px)` }, { transform: "none" }]);
		}
		if (n.num) {
			let e = [...t.children].find((e) => !w(e));
			if (!e || !n.num.texto || e.textContent === n.num.texto) continue;
			t.querySelectorAll(":scope > .fantasma").forEach((e) => e.remove());
			let r = Math.sign(Number(t.dataset.valor) - n.num.valor);
			if (!r) {
				B(e, [{ opacity: 0 }, { opacity: 1 }], { duration: 220 });
				continue;
			}
			let i = document.createElement("span");
			i.className = "fantasma", i.setAttribute("aria-hidden", "true"), i.textContent = n.num.texto, t.append(i), B(i, [{
				transform: "none",
				opacity: 1
			}, {
				transform: `translateY(${-r * 80}%)`,
				opacity: 0
			}], { duration: 260 }).onfinish = () => i.remove(), B(e, [{
				transform: `translateY(${r * 80}%)`,
				opacity: 0
			}, {
				transform: "none",
				opacity: 1
			}], { duration: 260 });
		}
		n.html != null && t.innerHTML !== n.html && !r.includes(t) && B(t, [{
			opacity: 0,
			transform: "translateY(.2em)"
		}, {
			opacity: 1,
			transform: "none"
		}], { duration: 240 });
	}
}
customElements.get("ucjc-compra") || customElements.define("ucjc-compra", x);
// src/main.js
var H = {
	nombre: "compra",
	version: "0.4.1"
};
export { H as default };
