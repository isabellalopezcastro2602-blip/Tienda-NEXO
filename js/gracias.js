/* Confirmación: purchase una sola vez por pedido. */
(function () {
  "use strict";
  var cont = document.getElementById("contenido"), pedido = null;
  try { pedido = JSON.parse(sessionStorage.getItem("nexo_pedido")); } catch (e) {}
  if (!pedido || !pedido.transaction_id) {
    cont.innerHTML = '<div class="vacio panel"><h1>No hay un pedido reciente</h1><p>Haz una compra simulada desde el catálogo.</p><a class="btn" href="index.html">Ir al catálogo</a></div>';
    return;
  }

  var yaEnviado = pedido.enviado === true;
  if (!yaEnviado) {
    window.gtag("set", "user_properties", { tipo_cliente: pedido.tipo_cliente });
    var params = {
      transaction_id: pedido.transaction_id, affiliation: pedido.affiliation,
      value: pedido.value, shipping: pedido.shipping, tipo_cliente: pedido.tipo_cliente, items: pedido.items
    };
    if (pedido.coupon) params.coupon = pedido.coupon;
    Analytics.enviarEvento("purchase", params);
    pedido.enviado = true;
    try { sessionStorage.setItem("nexo_pedido", JSON.stringify(pedido)); } catch (e) {}
  }

  var filas = pedido.items.map(function (i) {
    return '<tr><td>' + i.item_name + '<br><small class="sub">' + i.item_id + '</small></td><td>' + i.quantity + '</td><td class="num">' + Productos.formatoCOP(i.price * i.quantity) + '</td></tr>';
  }).join("");
  cont.innerHTML = '<div class="hero"><h1>¡Gracias por tu <span class="grad">compra simulada</span>!</h1>' +
    '<p class="sub">Pedido <strong>' + pedido.transaction_id + '</strong> · cliente ' + pedido.tipo_cliente + '. No se realizó ningún cobro.</p></div>' +
    (yaEnviado ? '<div class="aviso">El evento purchase ya se envió para este pedido; recargar la página no lo repite.</div>' : '') +
    '<div class="panel"><table class="tabla"><thead><tr><th>Producto</th><th>Cant.</th><th class="num">Subtotal</th></tr></thead><tbody>' + filas + '</tbody></table>' +
    '<div class="fila"><span>Productos' + (pedido.coupon ? ' (cupón ' + pedido.coupon + ')' : '') + '</span><span>' + Productos.formatoCOP(pedido.value) + '</span></div>' +
    '<div class="fila"><span>Envío</span><span>' + (pedido.shipping === 0 ? "Gratis" : Productos.formatoCOP(pedido.shipping)) + '</span></div>' +
    '<div class="fila total"><span>Total</span><span>' + Productos.formatoCOP(pedido.value + pedido.shipping) + '</span></div></div>' +
    '<p style="margin-top:20px"><a class="btn" href="index.html">Volver al catálogo</a></p>';
})();
