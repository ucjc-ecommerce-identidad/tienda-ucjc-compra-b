import { beforeEach, describe, expect, it, vi } from 'vitest';
import mod from './main.js';

const SES = 'ucjc:identidad:sesion-cambiada@1';
const ADD = 'ucjc:descubrimiento:anadir-al-carrito@1';
const PED = 'ucjc:compra:pedido-confirmado@1';
const CAMP = 'ucjc:descubrimiento:campana-cambiada@1';
const bf = { codigo: 'black-friday-2026', etiqueta: 'Black Friday UCJC', momento: '2026-11-27T09:00:00+01:00' };

const emitir = (tipo, detail) => window.dispatchEvent(new CustomEvent(tipo, { detail }));
const entrar = () => emitir(SES, { autenticado: true, usuario: { id: 'u-demo', email: 'demo@alumno.ucjc.edu' } });
const salir = () => emitir(SES, { autenticado: false, usuario: null });
const camiseta = { productoId: 'p-1', nombre: 'Camiseta', precio: 19.99, cantidad: 1 };

describe('ucjc-compra (Compra B, sobre el código de Compra A)', () => {
  let el;
  const $ = (s) => el.shadowRoot.querySelector(s);
  // Desde v0.4.0 se confirma en dos pasos: «Ir a pagar» (checkout-iniciado@1) y «Confirmar pedido».
  const confirmar = () => {
    $('[data-a="pagar"]')?.click();
    return $('[data-a="ok"]');
  };

  beforeEach(() => {
    document.body.innerHTML = '';
    el = document.createElement('ucjc-compra');
    document.body.appendChild(el);
  });

  it('exporta los metadatos de carga de Compra', () => {
    expect(mod).toEqual({ nombre: 'compra', version: '0.5.1' });
    expect(customElements.get('ucjc-compra')).toBeDefined();
  });

  it('con el carrito vacío, ir a pagar está desactivado y explica por qué', () => {
    entrar();
    expect($('[data-a="pagar"]').disabled).toBe(true);
    expect($('#motivo').textContent).toContain('carrito está vacío');
    expect($('[data-a="pagar"]').getAttribute('aria-describedby')).toBe('motivo');
    expect($('[data-a="ok"]')).toBeNull();
  });

  it('sin sesión no deja confirmar aunque haya productos', () => {
    emitir(ADD, camiseta);
    expect(confirmar().disabled).toBe(true);
    expect($('#motivo').textContent).toContain('Inicia sesión');
  });

  it('suma cantidades del mismo producto y calcula el total', () => {
    emitir(ADD, camiseta);
    emitir(ADD, { ...camiseta, cantidad: 2 });
    expect(el.shadowRoot.querySelectorAll('[data-quitar]').length).toBe(1);
    expect($('[data-total]').textContent).toBe('59,97 €');
  });

  it('confirma con el contrato pedido-confirmado@1 y el usuario de Identidad', () => {
    const spy = vi.fn();
    window.addEventListener(PED, spy);
    entrar();
    emitir(ADD, camiseta);
    emitir(ADD, { productoId: 'p-2', nombre: 'Taza', precio: 7.5, cantidad: 2 });
    confirmar().click();
    const d = spy.mock.calls.at(-1)[0].detail;
    expect(Object.keys(d).sort()).toEqual(['creadoEn', 'lineas', 'pedidoId', 'total', 'usuarioId']);
    expect(d).toMatchObject({ usuarioId: 'u-demo', total: 34.99 });
    expect(d.lineas[1]).toEqual({ productoId: 'p-2', nombre: 'Taza', precio: 7.5, cantidad: 2 });
    expect(new Date(d.creadoEn).toISOString()).toBe(d.creadoEn);
    expect(el.shadowRoot.querySelectorAll('[data-quitar]').length).toBe(0);
    window.removeEventListener(PED, spy);
  });

  it('al cerrar sesión vuelve a bloquear la confirmación (y desde v0.5.1 vacía el carrito)', () => {
    entrar();
    emitir(ADD, camiseta);
    expect(confirmar().disabled).toBe(false);
    salir();
    expect($('[data-a="ok"]')).toBeNull();
    expect($('[data-a="pagar"]').disabled).toBe(true);
    expect($('.chip').textContent).toBe('Sin sesión');
  });

  it('los botones + y − cambian la cantidad y quitan la línea al llegar a 0', () => {
    emitir(ADD, camiseta);
    $('[data-mas="p-1"]').click();
    expect($('[data-total]').textContent).toBe('39,98 €');
    $('[data-menos="p-1"]').click();
    $('[data-menos="p-1"]').click();
    expect($('.vacio')).not.toBeNull();
  });

  it('el nombre del producto se muestra como texto, no como HTML', () => {
    emitir(ADD, { ...camiseta, nombre: '<img src=x>' });
    expect(el.shadowRoot.querySelector('table img')).toBeNull();
  });

  it('no muestra el botón de producto demo de Compra A', () => {
    expect($('[data-a="demo"]')).toBeNull();
  });

  it('el botón Quitar elimina la línea entera', () => {
    emitir(ADD, { ...camiseta, cantidad: 3 });
    $('[data-quitar="p-1"]').click();
    expect($('.vacio')).not.toBeNull();
  });

  it('al cambiar de usuario no deja a la vista el pedido del anterior', () => {
    entrar();
    emitir(ADD, camiseta);
    confirmar().click();
    expect($('.ok').textContent).toContain('confirmado');
    salir();
    expect($('.ok').textContent).toBe('');
  });

  it('se puede quitar y volver a poner sin errores (attachShadow una sola vez)', () => {
    const errores = vi.fn((e) => e.preventDefault());
    window.addEventListener('error', errores);
    el.remove();
    document.body.appendChild(el);
    window.removeEventListener('error', errores);
    expect(errores).not.toHaveBeenCalled();
    expect($('h1').textContent).toBe('UCJC Compra');
  });

  it('al quitarlo del DOM deja de escuchar eventos', () => {
    el.remove();
    emitir(ADD, camiseta);
    document.body.appendChild(el);
    expect($('.vacio')).not.toBeNull();
  });

  it('campana-cambiada@1: muestra el aviso al encender y lo quita al apagar', () => {
    expect($('.campana')).toBeNull();
    emitir(CAMP, { ...bf, activa: true });
    expect($('.campana').textContent).toBe('Black Friday UCJC');
    expect($('.campana').dataset.campana).toBe('black-friday-2026');
    emitir(CAMP, { ...bf, activa: false });
    expect($('.campana')).toBeNull();
  });

  it('campana-cambiada@1: ignora un payload sin activa booleana y escapa la etiqueta', () => {
    emitir(CAMP, { ...bf, activa: 'si' });
    expect($('.campana')).toBeNull();
    emitir(CAMP, { ...bf, activa: true, etiqueta: '<img src=x onerror=alert(1)>' });
    expect($('.campana img')).toBeNull();
    expect($('.campana').textContent).toBe('<img src=x onerror=alert(1)>');
  });

  it('campana-cambiada@1: no cambia el carrito ni el pedido-confirmado@1', () => {
    const spy = vi.fn();
    window.addEventListener(PED, spy);
    entrar();
    emitir(ADD, camiseta);
    emitir(CAMP, { ...bf, activa: true });
    expect($('[data-total]').textContent).toBe('19,99 €');
    confirmar().click();
    const d = spy.mock.calls.at(-1)[0].detail;
    expect(Object.keys(d).sort()).toEqual(['creadoEn', 'lineas', 'pedidoId', 'total', 'usuarioId']);
    expect(d.total).toBe(19.99);
    window.removeEventListener(PED, spy);
    emitir(CAMP, { ...bf, activa: false });
  });
});

describe('presentacion-campus@1', () => {
  it('ningún color escrito a mano fuera de los valores de reserva', async () => {
    const { readFileSync } = await import('node:fs');
    const texto = readFileSync(`${process.cwd()}/src/ucjc-compra.js`, 'utf8');
    const sinReservas = texto.replace(/var\(--ucjc-[a-z-]+,\s*#[0-9a-f]{3,8}\)/gi, '');
    expect(sinReservas.match(/#[0-9a-f]{3,8}\b/gi) ?? []).toEqual([]);
  });

  it('sin campus avisa y sigue funcionando', () => {
    const aviso = vi.spyOn(console, 'warn').mockImplementation(() => {});
    document.body.innerHTML = '';
    document.body.appendChild(document.createElement('ucjc-compra'));
    expect(aviso).toHaveBeenCalledWith(expect.stringContaining('sin campus'));
    aviso.mockRestore();
  });
});

describe('v0.4.0: @2, moneda y los cinco contratos del 09/12', () => {
  const PED2 = 'ucjc:compra:pedido-confirmado@2';
  const MONEDA = 'ucjc:descubrimiento:moneda-cambiada@1';
  const CARRITO = 'ucjc:compra:carrito-cambiado@1';
  const CHECKOUT = 'ucjc:compra:checkout-iniciado@1';
  const PREF = 'ucjc:identidad:preferencias-cambiadas@1';
  const SEL = 'ucjc:descubrimiento:seleccion-cambiada@1';
  const LISTA = 'ucjc:datos:lista-pedidos-cambiada@1';
  const momento = '2026-12-09T16:00:00+01:00';
  const esISO = (t) => new Date(t).toISOString() === t;

  let el;
  let oidos;
  const $ = (s) => el.shadowRoot.querySelector(s);
  const ultimo = (tipo) => oidos.filter((e) => e.type === tipo).at(-1)?.detail;
  const oir = (e) => oidos.push({ type: e.type, detail: e.detail });
  const TIPOS = [PED, PED2, CARRITO, CHECKOUT];

  beforeEach(() => {
    oidos = [];
    TIPOS.forEach((t) => window.addEventListener(t, oir));
    document.body.innerHTML = '';
    el = document.createElement('ucjc-compra');
    document.body.appendChild(el);
    salir();
    emitir(MONEDA, { moneda: 'EUR', momento });
    emitir(PREF, { idioma: 'es', densidad: 'comoda', momento });
    emitir(SEL, { productoId: null, nombre: null, precio: null, momento });
    return () => TIPOS.forEach((t) => window.removeEventListener(t, oir));
  });

  it('moneda-cambiada@1: enseña los importes convertidos en la moneda del catálogo', () => {
    emitir(ADD, camiseta);
    emitir(MONEDA, { moneda: 'USD', momento });
    expect($('[data-moneda]').textContent).toContain('USD');
    expect($('[data-total]').textContent).toBe('21,99 US$');
    emitir(MONEDA, { moneda: 'GBP', momento });
    expect($('[data-total]').textContent).toBe('16,99 GBP');
    emitir(MONEDA, { moneda: 'XXX', momento });
    expect($('[data-total]').textContent).toBe('16,99 GBP');
  });

  it('pedido-confirmado@2: lleva moneda, campaña y el total en esa moneda; el @1 sigue en euros', () => {
    entrar();
    emitir(MONEDA, { moneda: 'USD', momento });
    emitir(CAMP, { ...bf, activa: true });
    emitir(ADD, { ...camiseta, cantidad: 2 });
    $('[data-a="pagar"]').click();
    $('[data-a="ok"]').click();
    const d2 = ultimo(PED2);
    expect(Object.keys(d2).sort()).toEqual(['campaña', 'creadoEn', 'lineas', 'moneda', 'pedidoId', 'total', 'usuarioId']);
    expect(d2).toMatchObject({ usuarioId: 'u-demo', moneda: 'USD', total: 43.98, campaña: 'black-friday-2026' });
    expect(d2.lineas).toEqual([{ productoId: 'p-1', nombre: 'Camiseta', precio: 21.99, cantidad: 2 }]);
    expect(esISO(d2.creadoEn)).toBe(true);
    const d1 = ultimo(PED);
    expect(d1).toMatchObject({ pedidoId: d2.pedidoId, total: 39.98 });
    expect(oidos.findIndex((e) => e.type === PED2)).toBeLessThan(oidos.findIndex((e) => e.type === PED));
    emitir(CAMP, { ...bf, activa: false });
  });

  it('pedido-confirmado@2: sin campaña no manda el campo campaña', () => {
    entrar();
    emitir(ADD, camiseta);
    $('[data-a="pagar"]').click();
    $('[data-a="ok"]').click();
    expect(ultimo(PED2)).not.toHaveProperty('campaña');
    expect(ultimo(PED2).moneda).toBe('EUR');
  });

  it('carrito-cambiado@1: se manda al cargar y tras añadir, cambiar, quitar, vaciar y confirmar', () => {
    const otro = document.createElement('ucjc-compra');
    document.body.appendChild(otro);
    expect(ultimo(CARRITO)).toMatchObject({ lineas: [], totalLineas: 0 });
    otro.remove();
    emitir(ADD, camiseta);
    let d = ultimo(CARRITO);
    expect(Object.keys(d).sort()).toEqual(['lineas', 'momento', 'totalLineas']);
    expect(d.lineas).toEqual([{ productoId: 'p-1', nombre: 'Camiseta', precio: 19.99, cantidad: 1 }]);
    expect(esISO(d.momento)).toBe(true);
    emitir(ADD, { productoId: 'p-2', nombre: 'Taza', precio: 7.5, cantidad: 2 });
    expect(ultimo(CARRITO).totalLineas).toBe(3);
    $('[data-mas="p-1"]').click();
    expect(ultimo(CARRITO).totalLineas).toBe(4);
    $('[data-quitar="p-2"]').click();
    expect(ultimo(CARRITO)).toMatchObject({ totalLineas: 2, lineas: [{ productoId: 'p-1', cantidad: 2 }] });
    $('[data-a="vaciar"]').click();
    expect(ultimo(CARRITO)).toMatchObject({ lineas: [], totalLineas: 0 });
    entrar();
    emitir(ADD, camiseta);
    $('[data-a="pagar"]').click();
    $('[data-a="ok"]').click();
    expect(ultimo(CARRITO)).toMatchObject({ lineas: [], totalLineas: 0 });
  });

  it('checkout-iniciado@1: «Ir a pagar» lo manda con importe y moneda, también sin sesión, y nunca vacío', () => {
    $('[data-a="pagar"]').click();
    expect(ultimo(CHECKOUT)).toBeUndefined();
    emitir(MONEDA, { moneda: 'USD', momento });
    emitir(ADD, { ...camiseta, cantidad: 2 });
    $('[data-a="pagar"]').click();
    const d = ultimo(CHECKOUT);
    expect(Object.keys(d).sort()).toEqual(['momento', 'moneda', 'totalImporte', 'totalLineas']);
    expect(d).toMatchObject({ totalLineas: 2, totalImporte: 43.98, moneda: 'USD' });
    expect(esISO(d.momento)).toBe(true);
    expect($('[data-a="ok"]').disabled).toBe(true);
    expect($('#motivo').textContent).toContain('Inicia sesión');
    entrar();
    expect($('[data-a="ok"]').disabled).toBe(false);
  });

  it('preferencias-cambiadas@1: cambia el idioma de los textos y la densidad', () => {
    emitir(ADD, camiseta);
    emitir(PREF, { idioma: 'en', densidad: 'compacta', momento });
    expect($('h2').textContent).toBe('Cart');
    expect($('[data-a="pagar"]').textContent).toBe('Go to checkout');
    expect($('[data-total]').textContent).toBe('€19.99');
    expect(el.getAttribute('data-densidad')).toBe('compacta');
    emitir(PREF, { idioma: 'es', densidad: 'comoda', momento });
    expect($('h2').textContent).toBe('Carrito');
    expect(el.hasAttribute('data-densidad')).toBe(false);
    emitir(PREF, { idioma: 'en', densidad: 'gigante', momento });
    expect($('h2').textContent).toBe('Carrito');
  });

  it('seleccion-cambiada@1: ofrece añadir el producto de la ficha y lo quita al cerrarla', () => {
    emitir(SEL, { productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 19.99, momento });
    expect($('[data-a="sel"]').textContent).toBe('Añadir Camiseta UCJC · 19,99 €');
    $('[data-a="sel"]').click();
    expect(ultimo(CARRITO).lineas).toEqual([{ productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 19.99, cantidad: 1 }]);
    emitir(SEL, { productoId: null, nombre: null, precio: null, momento });
    expect($('[data-seleccion]')).toBeNull();
  });

  it('lista-pedidos-cambiada@1: tras confirmar avisa de que el pedido ya está en Mis pedidos; con logout lo quita', () => {
    entrar();
    emitir(ADD, camiseta);
    $('[data-a="pagar"]').click();
    $('[data-a="ok"]').click();
    const pedidoId = ultimo(PED2).pedidoId;
    emitir(LISTA, { usuarioId: 'otro', totalPedidos: 5, ultimoPedidoId: 'X', momento });
    expect($('[data-lista]')).toBeNull();
    emitir(LISTA, { usuarioId: 'u-demo', totalPedidos: 3, ultimoPedidoId: pedidoId, momento });
    expect($('[data-lista]').textContent).toBe('Tu pedido ya está en Mis pedidos (3 pedidos).');
    emitir(LISTA, { usuarioId: null, totalPedidos: 0, ultimoPedidoId: null, momento });
    expect($('[data-lista]')).toBeNull();
  });

  it('al quitarlo del DOM deja de escuchar los siete eventos', () => {
    el.remove();
    emitir(MONEDA, { moneda: 'USD', momento });
    emitir(PREF, { idioma: 'en', densidad: 'compacta', momento });
    emitir(SEL, { productoId: 'p-9', nombre: 'X', precio: 1, momento });
    document.body.appendChild(el);
    expect($('[data-moneda]').textContent).toContain('EUR');
    expect($('h2').textContent).toBe('Carrito');
    expect($('[data-seleccion]')).toBeNull();
  });
});

describe('v0.5.0: mesa del 14/12 (carrito mono-moneda, carrito@2, anadir@2, lista@2)', () => {
  const MONEDA = 'ucjc:descubrimiento:moneda-cambiada@1';
  const ADD2 = 'ucjc:descubrimiento:anadir-al-carrito@2';
  const CARRITO = 'ucjc:compra:carrito-cambiado@1';
  const CARRITO2 = 'ucjc:compra:carrito-cambiado@2';
  const LISTA2 = 'ucjc:datos:lista-pedidos-cambiada@2';
  const momento = '2026-12-14T16:00:00+01:00';
  const esISO = (t) => new Date(t).toISOString() === t;

  let el;
  let oidos;
  const $ = (s) => el.shadowRoot.querySelector(s);
  const de = (tipo) => oidos.filter((e) => e.type === tipo).map((e) => e.detail);
  const oir = (e) => oidos.push({ type: e.type, detail: e.detail });
  const TIPOS = [CARRITO, CARRITO2];
  const lista2 = (d) => emitir(LISTA2, { usuarioId: 'u-demo', totalPedidos: 1, ultimoPedidoId: null, momento, causa: 'pedido', ...d });

  beforeEach(() => {
    document.body.innerHTML = '';
    el = document.createElement('ucjc-compra');
    document.body.appendChild(el);
    salir();
    emitir(MONEDA, { moneda: 'EUR', momento });
    oidos = [];
    TIPOS.forEach((t) => window.addEventListener(t, oir));
    return () => TIPOS.forEach((t) => window.removeEventListener(t, oir));
  });

  it('al cambiar la moneda vuelve a mandar carrito-cambiado@1 y @2 (y no si llega la misma moneda)', () => {
    emitir(ADD, camiseta);
    oidos = [];
    emitir(MONEDA, { moneda: 'USD', momento });
    expect(de(CARRITO)).toHaveLength(1);
    expect(de(CARRITO2)).toHaveLength(1);
    emitir(MONEDA, { moneda: 'USD', momento });
    emitir(MONEDA, { moneda: 'XXX', momento });
    expect(de(CARRITO2)).toHaveLength(1);
  });

  it('carrito-cambiado@2: detail con moneda y los precios reexpresados en esa moneda', () => {
    emitir(ADD, { ...camiseta, cantidad: 2 });
    let d = de(CARRITO2).at(-1);
    expect(Object.keys(d).sort()).toEqual(['lineas', 'momento', 'moneda', 'totalLineas']);
    expect(d).toMatchObject({ moneda: 'EUR', totalLineas: 2, lineas: [{ productoId: 'p-1', nombre: 'Camiseta', precio: 19.99, cantidad: 2 }] });
    expect(esISO(d.momento)).toBe(true);
    emitir(MONEDA, { moneda: 'USD', momento });
    d = de(CARRITO2).at(-1);
    expect(d).toMatchObject({ moneda: 'USD', totalLineas: 2, lineas: [{ productoId: 'p-1', precio: 21.99, cantidad: 2 }] });
    // El @1 no cambia de forma: precios en euros y sin moneda.
    expect(de(CARRITO).at(-1)).toEqual({ lineas: [{ productoId: 'p-1', nombre: 'Camiseta', precio: 19.99, cantidad: 2 }], totalLineas: 2, momento: d.momento });
  });

  it('escenario camiseta (Opción A): EUR → USD → EUR añadiendo la misma camiseta da 1 línea con cantidad 3', () => {
    emitir(ADD, camiseta);
    emitir(MONEDA, { moneda: 'USD', momento });
    emitir(ADD2, { ...camiseta, precio: 21.99, moneda: 'USD' });
    emitir(MONEDA, { moneda: 'EUR', momento });
    emitir(ADD, camiseta);
    const d = de(CARRITO2).at(-1);
    expect(d).toMatchObject({ moneda: 'EUR', totalLineas: 3, lineas: [{ productoId: 'p-1', precio: 19.99, cantidad: 3 }] });
    expect(el.shadowRoot.querySelectorAll('tr[data-fila]')).toHaveLength(1);
    expect($('[data-total]').textContent).toBe('59,97 €');
  });

  it('anadir-al-carrito@1 y @2 del mismo clic cuentan una sola vez; dos clics cuentan dos', async () => {
    const clic = () => {
      emitir(ADD, camiseta);
      emitir(ADD2, { ...camiseta, precio: 19.99, moneda: 'EUR' });
    };
    clic();
    expect(de(CARRITO2).at(-1).totalLineas).toBe(1);
    await new Promise((r) => setTimeout(r, 0));
    clic();
    expect(de(CARRITO2).at(-1).totalLineas).toBe(2);
  });

  it('anadir-al-carrito@2 sin una moneda del contrato se ignora', () => {
    emitir(ADD2, { ...camiseta, moneda: 'XXX' });
    expect($('.vacio')).not.toBeNull();
  });

  it('lista-pedidos-cambiada@2: ignora una revision igual o menor (eco viejo) y sigue el aviso visible', () => {
    entrar();
    lista2({ totalPedidos: 3, revision: 5 });
    expect($('[data-lista]').textContent).toContain('3 pedidos');
    lista2({ totalPedidos: 1, revision: 4 });
    lista2({ totalPedidos: 1, revision: 5 });
    expect($('[data-lista]').textContent).toContain('3 pedidos');
    lista2({ totalPedidos: 4, revision: 6 });
    expect($('[data-lista]').textContent).toContain('4 pedidos');
    // Tras logout llega la serie de usuarioId null, con su propio contador: quita el aviso.
    salir();
    lista2({ usuarioId: null, totalPedidos: 0, causa: 'logout', revision: 1 });
    expect($('[data-lista]')).toBeNull();
  });
});

describe('v0.5.1: secuencia del 16/12, paso 6 (logout deja Compra sin las líneas de ese usuario)', () => {
  const CARRITO = 'ucjc:compra:carrito-cambiado@1';
  const CARRITO2 = 'ucjc:compra:carrito-cambiado@2';
  let el;
  let oidos;
  const $ = (s) => el.shadowRoot.querySelector(s);
  const de = (tipo) => oidos.filter((e) => e.type === tipo).map((e) => e.detail);
  const oir = (e) => oidos.push({ type: e.type, detail: e.detail });

  beforeEach(() => {
    document.body.innerHTML = '';
    el = document.createElement('ucjc-compra');
    document.body.appendChild(el);
    salir();
    oidos = [];
    [CARRITO, CARRITO2].forEach((t) => window.addEventListener(t, oir));
    return () => [CARRITO, CARRITO2].forEach((t) => window.removeEventListener(t, oir));
  });

  it('al cerrar sesión vacía el carrito, lo anuncia en @1 y @2 y lo dice en pantalla', () => {
    entrar();
    emitir(ADD, camiseta);
    oidos = [];
    salir();
    expect(el.shadowRoot.querySelectorAll('[data-quitar]').length).toBe(0);
    for (const tipo of [CARRITO, CARRITO2]) {
      const ultimo = de(tipo).at(-1);
      expect(ultimo.lineas).toEqual([]);
      expect(ultimo.totalLineas).toBe(0);
    }
    expect(el.shadowRoot.textContent).toContain('Se ha cerrado la sesión');
  });

  it('al entrar otro usuario sin pasar por logout también vacía el carrito del anterior', () => {
    entrar();
    emitir(ADD, camiseta);
    emitir(SES, { autenticado: true, usuario: { id: 'u-otro', email: 'otro@alumno.ucjc.edu' } });
    expect(el.shadowRoot.querySelectorAll('[data-quitar]').length).toBe(0);
    expect(de(CARRITO).at(-1).totalLineas).toBe(0);
  });

  it('el carrito de antes de iniciar sesión se conserva al entrar', () => {
    emitir(ADD, camiseta);
    oidos = [];
    entrar();
    expect(el.shadowRoot.querySelectorAll('[data-quitar]').length).toBe(1);
    expect(oidos).toEqual([]);
  });

  it('si llega la misma sesión otra vez o un logout sin carrito, no anuncia nada', () => {
    entrar();
    emitir(ADD, camiseta);
    oidos = [];
    entrar();
    expect(oidos).toEqual([]);
    expect(el.shadowRoot.querySelectorAll('[data-quitar]').length).toBe(1);
    $('[data-quitar="p-1"]').click();
    oidos = [];
    salir();
    expect(oidos).toEqual([]);
  });
});
