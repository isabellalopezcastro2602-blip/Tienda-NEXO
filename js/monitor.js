/* Monitor de eventos GA4 (ayuda didáctica). Panel fijo a la derecha. */
(function () {
  "use strict";
  var CK = "nexo_eventos", OK = "nexo_origen", EK = "nexo_monitor_oculto", MOSTRAR = 12, GUARDAR = 60;

  function sget(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sset(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  function lget(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function dos(n) { return (n < 10 ? "0" : "") + n; }
  function hora(t) { var d = new Date(t); return dos(d.getHours()) + ":" + dos(d.getMinutes()) + ":" + dos(d.getSeconds()); }

  function leer() {
    try { var a = JSON.parse(sget(CK)); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  }
  function limpiar(p) {
    return JSON.parse(JSON.stringify(p || {}, function (k, v) { return typeof v === "function" ? undefined : v; }));
  }

  function resumen(nombre, p) {
    p = p || {};
    var o = [];
    if (nombre === "page_view") return (p.page_title || "") + " · " + (p.page_path || "");
    if (p.promotion_id) o.push("promo " + p.promotion_id);
    if (p.item_list_id) o.push("lista " + p.item_list_id);
    if (Array.isArray(p.items)) {
      var its = p.items.slice(0, 3).map(function (i) { return i.item_id + " ×" + i.quantity; }).join(", ");
      if (p.items.length > 3) its += " +" + (p.items.length - 3);
      o.push(p.items.length + (p.items.length === 1 ? " ítem" : " ítems") + " (" + its + ")");
    }
    if (typeof p.value === "number") o.push("valor $" + fmt(p.value));
    if (typeof p.shipping === "number") o.push("envío $" + fmt(p.shipping));
    if (p.coupon) o.push("cupón " + p.coupon);
    if (p.shipping_tier) o.push(p.shipping_tier);
    if (p.payment_type) o.push(p.payment_type);
    if (p.tipo_cliente) o.push("cliente " + p.tipo_cliente);
    if (p.transaction_id) o.push(p.transaction_id);
    return o.join(" · ");
  }

  function origen() {
    var o = sget(OK);
    if (!o) {
      var q = new URLSearchParams(location.search);
      var s = q.get("utm_source"), m = q.get("utm_medium"), c = q.get("utm_campaign");
      o = (s || m || c) ? (s || "—") + " / " + (m || "—") + " · " + (c || "—") : "directo (sin UTM)";
      sset(OK, o);
    }
    return o;
  }

  function borrarCookiesGA() {
    var partes = location.hostname.split("."), doms = [null];
    for (var i = 0; i < partes.length - 1; i++) {
      var d = partes.slice(i).join(".");
      doms.push(d); doms.push("." + d);
    }
    document.cookie.split(";").forEach(function (c) {
      var nom = c.split("=")[0].trim();
      if (!/^_ga/.test(nom)) return;
      doms.forEach(function (d) {
        document.cookie = nom + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
      });
    });
  }

  function simularVisitante() {
    borrarCookiesGA();
    try { localStorage.removeItem("nexo_carrito"); } catch (e) {}
    try { sessionStorage.clear(); } catch (e) {}
    window.location.href = "index.html";
  }

  /* ---------- Panel ---------- */
  var panel = document.createElement("aside");
  panel.id = "monitor";
  panel.setAttribute("aria-label", "Monitor de eventos GA4");
  panel.innerHTML =
    '<div class="mon-cab"><strong>Monitor de eventos GA4</strong><button type="button" id="mon-toggle" class="mon-btn"></button></div>' +
    '<div class="mon-cuerpo">' +
    '<div id="mon-estado" class="mon-estado"></div>' +
    '<div class="mon-bloque"><span class="mon-et">Origen de la visita</span><div id="mon-origen"></div></div>' +
    '<div class="mon-et mon-et-lista">Últimos 12 eventos</div>' +
    '<ol id="mon-lista" class="mon-lista"></ol>' +
    '<button type="button" id="mon-reset" class="mon-reset">Simular nuevo visitante</button>' +
    '</div>';
  document.body.appendChild(panel);

  var elEstado = panel.querySelector("#mon-estado"),
      elOrigen = panel.querySelector("#mon-origen"),
      elLista = panel.querySelector("#mon-lista"),
      btn = panel.querySelector("#mon-toggle");

  function estado() {
    var A = window.Analytics;
    if (A && A.idValido) {
      elEstado.className = "mon-estado ok";
      elEstado.textContent = "Conectado a " + A.id + (A.debug ? " · modo depuración" : "");
    } else {
      elEstado.className = "mon-estado err";
      elEstado.textContent = "Sin ID de medición: los eventos solo se muestran aquí. Edita js/config.js.";
    }
  }

  function pintar() {
    var lista = leer().slice(-MOSTRAR).reverse();
    elLista.innerHTML = "";
    lista.forEach(function (e) {
      var li = document.createElement("li");
      li.title = e.j || "";
      var h = document.createElement("span"); h.className = "mon-hora"; h.textContent = hora(e.t);
      var n = document.createElement("b"); n.className = "mon-nombre"; n.textContent = e.n;
      var r = document.createElement("span"); r.className = "mon-res"; r.textContent = e.r || "";
      li.appendChild(h); li.appendChild(n); li.appendChild(r);
      elLista.appendChild(li);
    });
  }

  function registrar(nombre, params) {
    var lista = leer();
    var p = limpiar(params);
    lista.push({ t: Date.now(), n: nombre, r: resumen(nombre, p), j: JSON.stringify(p) });
    if (lista.length > GUARDAR) lista = lista.slice(-GUARDAR);
    sset(CK, JSON.stringify(lista));
    pintar();
  }

  function aplicarVisibilidad(oculto) {
    panel.classList.toggle("oculto", oculto);
    document.body.classList.toggle("mon-activo", !oculto);
    btn.textContent = oculto ? "Mostrar" : "Ocultar";
    btn.setAttribute("aria-expanded", String(!oculto));
  }
  btn.addEventListener("click", function () {
    var oculto = !panel.classList.contains("oculto");
    lset(EK, oculto ? "1" : "0");
    aplicarVisibilidad(oculto);
  });
  panel.querySelector("#mon-reset").addEventListener("click", simularVisitante);

  elOrigen.textContent = origen();
  estado();
  aplicarVisibilidad(lget(EK) === "1");
  window.Monitor = { registrar: registrar };
  registrar("page_view", { page_title: document.title, page_location: location.href, page_path: location.pathname });
})();
