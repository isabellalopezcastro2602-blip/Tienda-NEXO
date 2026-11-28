/* Catálogo: view_item_list, banner de cupón (view/select_promotion) y select_item. */
(function () {
  "use strict";
  var LISTA_ID = "catalogo_principal", LISTA_NOMBRE = "Catálogo principal";
  var lista = Productos.lista;
  var grid = document.getElementById("grid");

  lista.forEach(function (p, i) {
    var a = document.createElement("a");
    a.className = "tarjeta";
    a.href = "producto.html?id=" + encodeURIComponent(p.id);
    a.innerHTML = Productos.svg(p) +
      '<div class="tarjeta-cuerpo"><span class="tag">' + p.categoria + '</span><h3>' + p.nombre + '</h3>' +
      '<p>' + p.descripcion + '</p><div class="precio">' + Productos.formatoCOP(p.precio) + '</div></div>';
    a.addEventListener("click", function (e) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      Analytics.enviarYNavegar("select_item", {
        item_list_id: LISTA_ID, item_list_name: LISTA_NOMBRE,
        items: [Carrito.itemGA(p, 1, i, false)]
      }, a.href);
    });
    grid.appendChild(a);
  });

  Analytics.enviarEvento("view_item_list", {
    item_list_id: LISTA_ID, item_list_name: LISTA_NOMBRE,
    items: lista.map(function (p, i) { return Carrito.itemGA(p, 1, i, false); })
  });

  /* Banner del cupón */
  var banner = document.getElementById("banner");
  if (Carrito.cupon()) {
    banner.innerHTML = '<div class="aviso ok">Cupón BIENVENIDA10 aplicado: 10 % de descuento en tu carrito.</div>';
    return;
  }
  var destacado = lista[0];
  function paramsPromo() {
    return {
      promotion_id: "BIENVENIDA10", promotion_name: "Cupón de bienvenida 10 %",
      creative_name: "banner_bienvenida", creative_slot: "hero_inicio",
      items: [Carrito.itemGA(destacado, 1, 0, false)]
    };
  }
  banner.innerHTML = '<button type="button" class="promo" id="promo"><span><strong>BIENVENIDA10 · 10 % de descuento</strong>' +
    '<small>Aplica el cupón con un clic y ve directo a tu carrito.</small></span><span class="flecha">Aplicar cupón →</span></button>';
  Analytics.enviarEvento("view_promotion", paramsPromo());
  document.getElementById("promo").addEventListener("click", function () {
    Carrito.aplicarCupon("BIENVENIDA10");
    Analytics.enviarYNavegar("select_promotion", paramsPromo(), "carrito.html");
  });
})();
