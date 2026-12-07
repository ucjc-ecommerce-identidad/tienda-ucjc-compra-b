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
  const confirmar = () => $('[data-a="ok"]');

  beforeEach(() => {
    document.body.innerHTML = '';
    el = document.createElement('ucjc-compra');
    document.body.appendChild(el);
  });

  it('exporta los metadatos de carga de Compra', () => {
    expect(mod).toEqual({ nombre: 'compra', version: '0.3.2' });
    expect(customElements.get('ucjc-compra')).toBeDefined();
  });

  it('con el carrito vacío, confirmar está desactivado y explica por qué', () => {
    entrar();
    expect(confirmar().disabled).toBe(true);
    expect($('#motivo').textContent).toContain('carrito está vacío');
    expect(confirmar().getAttribute('aria-describedby')).toBe('motivo');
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

  it('al cerrar sesión vuelve a bloquear la confirmación', () => {
    entrar();
    emitir(ADD, camiseta);
    expect(confirmar().disabled).toBe(false);
    salir();
    expect(confirmar().disabled).toBe(true);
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
