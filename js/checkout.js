/* Checkout en dos pasos: begin_checkout, add_shipping_info, add_payment_info. */
(function () {
  "use strict";
  if (!Carrito.lineas().length) { window.location.replace("carrito.html"); return; }

  var TARIFAS = { Nacional: { "Estándar": 12000, "Express": 25000 }, Internacional: { "Estándar": 95000, "Express": 160000 } };
  var GRATIS_DESDE = 150000;
  var PAISES = ["Colombia", "México", "Perú", "Chile", "Ecuador", "Estados Unidos", "España"];

  var $ = function (id) { return document.getElementById(id); };
  var selPais = $("pais"), tipoElegido = null, tierElegido = null;
  PAISES.forEach(function (p) { var o = document.createElement("option"); o.value = p; o.textContent = p; selPais.appendChild(o); });

  function tipo() { return selPais.value === "Colombia" ? "Nacional" : "Internacional"; }
  function servicio() { return document.querySelector('input[name="servicio"]:checked').value; }
  function costo(t, s) {
    if (t === "Nacional" && s === "Estándar" && Carrito.totales().valor >= GRATIS_DESDE) return 0;
    return TARIFAS[t][s];
  }
  function txtCosto(n) { return n === 0 ? "Gratis" : Productos.formatoCOP(n); }

  function pintar() {
    var t = Carrito.totales(), env = costo(tipo(), servicio());
    $("p-est").textContent = txtCosto(costo(tipo(), "Estándar"));
    $("p-exp").textContent = txtCosto(costo(tipo(), "Express"));
    var filas = Carrito.lineas().map(function (l) {
      var u = l.producto.precio - Carrito.descUnit(l.producto.precio);
      return '<div class="fila"><span>' + l.cantidad + ' × ' + l.producto.nombre + '</span><span>' + Productos.formatoCOP(u * l.cantidad) + '</span></div>';
    }).join("");
    $("resumen").innerHTML = '<h2>Tu pedido</h2>' + filas + '<hr style="border:0;border-top:1px solid var(--borde)">' +
      '<div class="fila"><span>Productos</span><span>' + Productos.formatoCOP(t.subtotal) + '</span></div>' +
      (t.descuento ? '<div class="fila"><span>Cupón ' + Carrito.cupon() + '</span><span class="dto">− ' + Productos.formatoCOP(t.descuento) + '</span></div>' : '') +
      '<div class="fila"><span>Envío (' + tipo() + ' · ' + servicio() + ')</span><span>' + txtCosto(env) + '</span></div>' +
      '<div class="fila total"><span>Total</span><span>' + Productos.formatoCOP(t.valor + env) + '</span></div>';
  }
  selPais.addEventListener("change", pintar);
  Array.prototype.forEach.call(document.querySelectorAll('input[name="servicio"]'), function (r) { r.addEventListener("change", pintar); });
  pintar();

  function paramsBase() {
    var items = Carrito.itemsCarrito();
    var p = { value: Carrito.valor(items), items: items };
    if (Carrito.cupon()) p.coupon = Carrito.cupon();
    return p;
  }

  function paso(n) {
    $("sec-envio").hidden = n !== 1; $("sec-pago").hidden = n !== 2;
    $("paso-1").className = "paso" + (n === 1 ? " act" : "");
    $("paso-2").className = "paso" + (n === 2 ? " act" : "");
  }

  Analytics.enviarEvento("begin_checkout", paramsBase());

  $("btn-continuar").addEventListener("click", function () {
    var nombre = $("nombre").value.trim(), err = $("err-envio");
    if (!nombre) { err.textContent = "Escribe un nombre o razón social ficticio."; return; }
    if (/@/.test(nombre) || nombre.replace(/\D/g, "").length >= 6) {
      err.textContent = "Usa un nombre ficticio: sin correos ni números de teléfono o documento."; return;
    }
    err.textContent = "";
    tipoElegido = tipo();
    tierElegido = tipoElegido + " - " + servicio();
    window.gtag("set", "user_properties", { tipo_cliente: tipoElegido });
    var p = paramsBase();
    p.shipping_tier = tierElegido;
    Analytics.enviarEvento("add_shipping_info", p);
    paso(2);
  });
  $("btn-volver").addEventListener("click", function () { paso(1); });

  $("btn-pagar").addEventListener("click", function () {
    var btn = $("btn-pagar");
    btn.disabled = true;
    var pago = document.querySelector('input[name="pago"]:checked').value;
    var p = paramsBase();
    p.payment_type = pago;
    var envio = costo(tipoElegido, tierElegido.split(" - ")[1]);
    var pedido = {
      transaction_id: "NEXO-" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase(),
      affiliation: "NEXO COLOMBIA", value: p.value, shipping: envio,
      tipo_cliente: tipoElegido, items: p.items, enviado: false
    };
    if (p.coupon) pedido.coupon = p.coupon;
    try { sessionStorage.setItem("nexo_pedido", JSON.stringify(pedido)); } catch (e) {}
    Carrito.vaciar();
    Analytics.enviarYNavegar("add_payment_info", p, "gracias.html");
  });
})();
