/* Página del carrito: view_cart, add_to_cart, remove_from_cart y cupón. */
(function () {
  "use strict";
  var cont = document.getElementById("contenido");
  var mensaje = "";

  function evento(nombre, producto, cantidad) {
    var items = [Carrito.itemGA(producto, cantidad, 0, true)];
    Analytics.enviarEvento(nombre, { value: Carrito.valor(items), items: items });
  }

  function render() {
    var ls = Carrito.lineas(), t = Carrito.totales(), cup = Carrito.cupon();
    if (!ls.length) {
      cont.innerHTML = '<div class="vacio panel"><p>Tu carrito está vacío.</p><a class="btn" href="index.html">Ver catálogo</a></div>';
      return;
    }
    var filas = ls.map(function (l) {
      var p = l.producto, d = Carrito.descUnit(p.precio), unit = p.precio - d;
      return '<tr><td><strong>' + p.nombre + '</strong><br><small class="sub">' + p.id + ' · ' + p.categoria + '</small></td>' +
        '<td class="num">' + (d ? '<span class="precio-ant">' + Productos.numero(p.precio) + '</span>' : '') + Productos.formatoCOP(unit) + '</td>' +
        '<td><span class="mini"><button type="button" data-a="menos" data-id="' + p.id + '" aria-label="Quitar una unidad">−</button><span>' + l.cantidad +
        '</span><button type="button" data-a="mas" data-id="' + p.id + '" aria-label="Agregar una unidad">+</button></span></td>' +
        '<td class="num">' + Productos.formatoCOP(unit * l.cantidad) + '</td>' +
        '<td><button type="button" class="btn-link" data-a="quitar" data-id="' + p.id + '">Quitar</button></td></tr>';
    }).join("");
    cont.innerHTML = '<div class="dos-col"><div class="panel"><table class="tabla"><thead><tr><th>Producto</th><th class="num">Precio</th><th>Cant.</th><th class="num">Subtotal</th><th></th></tr></thead><tbody>' + filas + '</tbody></table></div>' +
      '<aside class="panel"><h2>Resumen</h2>' +
      '<div class="cupon"><input type="text" id="cod" placeholder="Código de cupón" aria-label="Código de cupón" autocomplete="off"><button type="button" class="btn btn-sec" id="aplicar">Aplicar</button></div>' +
      '<div class="error" id="msg" role="status">' + mensaje + '</div>' +
      (cup ? '<div class="aviso ok" style="margin:6px 0 10px">Cupón ' + cup + ' aplicado · <button type="button" class="btn-link" id="quitar-cup">Quitar</button></div>' : '') +
      '<div class="fila"><span>Subtotal</span><span>' + Productos.formatoCOP(t.subtotal) + '</span></div>' +
      (t.descuento ? '<div class="fila"><span>Descuento (10 %)</span><span class="dto">− ' + Productos.formatoCOP(t.descuento) + '</span></div>' : '') +
      '<div class="fila total"><span>Total productos</span><span>' + Productos.formatoCOP(t.valor) + '</span></div>' +
      '<p class="sub" style="font-size:.85rem">El envío se calcula en el checkout.</p>' +
      '<a class="btn" href="checkout.html" style="width:100%;text-align:center">Ir al checkout</a></aside></div>';
  }

  cont.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    var p, id = b.getAttribute("data-id"), a = b.getAttribute("data-a");
    if (a) {
      p = Productos.porId(id);
      mensaje = "";
      if (a === "mas") { Carrito.agregar(id, 1); evento("add_to_cart", p, 1); }
      else if (a === "menos") { var q = Carrito.restar(id, 1); if (q) evento("remove_from_cart", p, q); }
      else if (a === "quitar") { var n = Carrito.eliminar(id); if (n) evento("remove_from_cart", p, n); }
      render();
    } else if (b.id === "aplicar") {
      var ok = Carrito.aplicarCupon(document.getElementById("cod").value);
      mensaje = ok ? "" : "Cupón no válido. Prueba con BIENVENIDA10.";
      render();
    } else if (b.id === "quitar-cup") {
      Carrito.quitarCupon(); mensaje = ""; render();
    }
  });

  render();
  var ls = Carrito.lineas();
  if (ls.length) {
    var items = Carrito.itemsCarrito();
    var params = { value: Carrito.valor(items), items: items };
    if (Carrito.cupon()) params.coupon = Carrito.cupon();
    Analytics.enviarEvento("view_cart", params);
  }
})();
