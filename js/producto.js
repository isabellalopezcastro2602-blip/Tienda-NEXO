/* Detalle de producto: view_item y add_to_cart. */
(function () {
  "use strict";
  var id = new URLSearchParams(location.search).get("id");
  var p = Productos.porId(id);
  var cont = document.getElementById("detalle");
  if (!p) {
    cont.innerHTML = '<div class="aviso err">Producto no encontrado. <a href="index.html">Volver al catálogo</a></div>';
    return;
  }
  document.title = p.nombre + " · NEXO COLOMBIA";
  var qty = 1;
  cont.innerHTML = '<div class="detalle"><div class="visor-3d"><div class="visor-3d-marco">' + Productos.svg(p) + '</div><div class="pedestal-3d" aria-hidden="true"></div></div><div>' +
    '<span class="tag">' + p.categoria + '</span><h1>' + p.nombre + '</h1>' +
    '<div class="precio">' + Productos.formatoCOP(p.precio) + '</div><p class="sub">' + p.descripcion + '</p>' +
    '<p style="margin:22px 0"><span class="cant"><button type="button" id="menos" aria-label="Menos">−</button><span id="qty">1</span><button type="button" id="mas" aria-label="Más">+</button></span>' +
    '<button type="button" class="btn" id="agregar">Agregar al carrito</button></p>' +
    '<p><a href="carrito.html">Ver carrito →</a></p></div></div>';

  var elQty = document.getElementById("qty");
  document.getElementById("menos").addEventListener("click", function () { if (qty > 1) { qty--; elQty.textContent = qty; } });
  document.getElementById("mas").addEventListener("click", function () { if (qty < 99) { qty++; elQty.textContent = qty; } });
  document.getElementById("agregar").addEventListener("click", function () {
    Carrito.agregar(p.id, qty);
    var items = [Carrito.itemGA(p, qty, 0, true)];
    Analytics.enviarEvento("add_to_cart", { value: Carrito.valor(items), items: items });
    UI.toast(qty + (qty === 1 ? " unidad agregada" : " unidades agregadas") + " al carrito");
    qty = 1; elQty.textContent = "1";
  });

  Analytics.enviarEvento("view_item", { value: p.precio, items: [Carrito.itemGA(p, 1, 0, false)] });
})();
