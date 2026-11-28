/* Carrito en localStorage + cupón + construcción de ítems GA4. */
(function () {
  "use strict";
  var CLAVE = "nexo_carrito", CUPON = "BIENVENIDA10", PCT = 0.10;

  function leer() {
    try {
      var d = JSON.parse(localStorage.getItem(CLAVE));
      if (d && Array.isArray(d.items)) return d;
    } catch (e) {}
    return { items: [], cupon: null };
  }
  function guardar(d) {
    try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch (e) {}
    window.dispatchEvent(new Event("carrito:cambio"));
  }
  function buscar(d, id) {
    for (var i = 0; i < d.items.length; i++) if (d.items[i].id === id) return d.items[i];
    return null;
  }
  function cupon() { return leer().cupon === CUPON ? CUPON : null; }
  function descUnit(precio) { return cupon() ? Math.round(precio * PCT) : 0; }

  function agregar(id, n) {
    var d = leer(), it = buscar(d, id);
    if (it) it.cantidad += n; else d.items.push({ id: id, cantidad: n });
    guardar(d);
  }
  function restar(id, n) {
    var d = leer(), it = buscar(d, id);
    if (!it) return 0;
    var q = Math.min(n, it.cantidad);
    it.cantidad -= q;
    if (it.cantidad <= 0) d.items = d.items.filter(function (x) { return x.id !== id; });
    guardar(d);
    return q;
  }
  function eliminar(id) {
    var d = leer(), it = buscar(d, id), q = it ? it.cantidad : 0;
    d.items = d.items.filter(function (x) { return x.id !== id; });
    guardar(d);
    return q;
  }
  function vaciar() { guardar({ items: [], cupon: null }); }
  function aplicarCupon(codigo) {
    if (String(codigo || "").trim().toUpperCase() !== CUPON) return false;
    var d = leer(); d.cupon = CUPON; guardar(d); return true;
  }
  function quitarCupon() { var d = leer(); d.cupon = null; guardar(d); }

  function lineas() {
    var out = [];
    leer().items.forEach(function (it) {
      var p = window.Productos.porId(it.id);
      if (p && it.cantidad > 0) out.push({ producto: p, cantidad: it.cantidad });
    });
    return out;
  }
  function cantidadTotal() {
    return lineas().reduce(function (s, l) { return s + l.cantidad; }, 0);
  }
  function totales() {
    var sub = 0, desc = 0, u = 0;
    lineas().forEach(function (l) {
      sub += l.producto.precio * l.cantidad;
      desc += descUnit(l.producto.precio) * l.cantidad;
      u += l.cantidad;
    });
    return { unidades: u, subtotal: sub, descuento: desc, valor: sub - desc };
  }

  /* Ítem GA4. Con cupón: price = precio con descuento, discount = descuento por unidad, coupon. */
  function itemGA(p, cantidad, indice, aplicaCupon) {
    var o = {
      item_id: p.id, item_name: p.nombre, item_brand: window.Productos.marca,
      item_category: p.categoria, price: p.precio, quantity: cantidad, index: indice
    };
    if (aplicaCupon && cupon()) {
      var d = Math.round(p.precio * PCT);
      o.price = p.precio - d; o.discount = d; o.coupon = CUPON;
    }
    return o;
  }
  function itemsCarrito() {
    return lineas().map(function (l, i) { return itemGA(l.producto, l.cantidad, i, true); });
  }
  function valor(items) {
    return items.reduce(function (s, i) { return s + i.price * i.quantity; }, 0);
  }

  window.Carrito = {
    CUPON: CUPON, agregar: agregar, restar: restar, eliminar: eliminar, vaciar: vaciar,
    aplicarCupon: aplicarCupon, quitarCupon: quitarCupon, cupon: cupon, descUnit: descUnit,
    lineas: lineas, cantidadTotal: cantidadTotal, totales: totales,
    itemGA: itemGA, itemsCarrito: itemsCarrito, valor: valor
  };
})();
