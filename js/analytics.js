/* Envoltorio de Google Analytics 4 (gtag.js). */
(function () {
  "use strict";
  var cfg = window.TIENDA_CONFIG || {};
  var id = String(cfg.GA_MEASUREMENT_ID || "").trim();
  var valido = /^G-[A-Z0-9]{4,}$/i.test(id) && id.toUpperCase() !== "G-XXXXXXXXXX";
  var debug = cfg.DEBUG_MODE === true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };

  if (valido) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
    window.gtag("js", new Date());
    if (debug) window.gtag("config", id, { debug_mode: true });
    else window.gtag("config", id);
  }

  function aMonitor(nombre, params) {
    if (window.Monitor && typeof window.Monitor.registrar === "function") window.Monitor.registrar(nombre, params);
  }

  function construir(params) {
    var p = { currency: "COP" };
    for (var k in (params || {})) if (Object.prototype.hasOwnProperty.call(params, k)) p[k] = params[k];
    return p;
  }

  /* Envía un evento (todos llevan currency COP). */
  function enviarEvento(nombre, params) {
    var p = construir(params);
    aMonitor(nombre, p);
    if (valido) window.gtag("event", nombre, p);
    return p;
  }

  /* Envía un evento y luego navega (event_callback, event_timeout 1000 ms, respaldo 1200 ms). */
  function enviarYNavegar(nombre, params, url) {
    var yaFue = false;
    function ir() { if (yaFue) return; yaFue = true; window.location.href = url; }
    var p = construir(params);
    aMonitor(nombre, p);                     // el monitor guarda el evento en sessionStorage
    if (!valido) { ir(); return; }           // sin gtag.js no habría callback: navega ya
    var conCb = construir(params);
    conCb.event_callback = ir;
    conCb.event_timeout = 1000;
    window.gtag("event", nombre, conCb);
    setTimeout(ir, 1200);
  }

  window.Analytics = { id: id, idValido: valido, debug: debug, enviarEvento: enviarEvento, enviarYNavegar: enviarYNavegar };
})();
