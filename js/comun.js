/* Encabezado, pie de página y utilidades comunes a todas las páginas. */
(function () {
  "use strict";
  var logo = '<span class="marca-3d"><svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true"><defs>' +
    '<linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#A78BFA"/><stop offset=".5" stop-color="#38BDF8"/><stop offset="1" stop-color="#2DD4BF"/></linearGradient>' +
    '</defs>' +
    '<polygon points="20,3 34,11 20,19 6,11" fill="rgba(167,139,250,.18)"/>' +
    '<polygon points="6,11 20,19 20,37 6,29" fill="rgba(56,189,248,.12)"/>' +
    '<polygon points="34,11 20,19 20,37 34,29" fill="rgba(45,212,191,.16)"/>' +
    '<path d="M20 3l14 8v18l-14 8-14-8V11z" fill="none" stroke="url(#lg)" stroke-width="2.2" stroke-linejoin="round"/>' +
    '<path d="M13 27V13l14 14V13" fill="none" stroke="url(#lg)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';

  var cab = document.getElementById("cab");
  if (cab) {
    cab.className = "cab";
    cab.innerHTML = '<div class="contenedor cab-in"><a class="marca" href="index.html">' + logo +
      '<span class="marca-txt"><span><b>NEXO</b> COLOMBIA</span><small>Herramientas para el crecimiento internacional</small></span></a>' +
      '<nav class="nav" aria-label="Principal"><a href="index.html">Catálogo</a>' +
      '<a href="carrito.html">Carrito <span id="cuenta" class="badge">0</span></a></nav></div>';
  }

  var pie = document.getElementById("pie");
  if (pie) {
    pie.className = "pie";
    pie.innerHTML = '<div class="contenedor"><p><strong>NEXO COLOMBIA S.A.S.</strong> · Ibagué, Tolima, Colombia</p>' +
      '<p>Sitio académico de simulación: no procesa pagos reales ni guarda datos personales. Usa Google Analytics 4 con fines didácticos (laboratorio del Diplomado en E-commerce y Negocios Internacionales Digitales).</p></div>';
  }

  function actualizarCuenta() {
    var c = document.getElementById("cuenta");
    if (c) c.textContent = window.Carrito.cantidadTotal();
  }
  actualizarCuenta();
  window.addEventListener("carrito:cambio", actualizarCuenta);

  /* Interacción 3D sutil con el puntero (sin alterar flujo ni accesibilidad). */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var activo3D = null;
  function limpiar3D(el) {
    if (!el) return;
    el.style.removeProperty("--rx");
    el.style.removeProperty("--ry");
    el.style.removeProperty("--gx");
    el.style.removeProperty("--gy");
  }
  if (!reduce) {
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var el = e.target && e.target.closest ? e.target.closest(".tarjeta, .visor-3d, .hero-escena") : null;
      if (activo3D && activo3D !== el) { limpiar3D(activo3D); activo3D = null; }
      if (!el) return;
      activo3D = el;
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      var py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      var amp = el.classList.contains("hero-escena") ? 22 : (el.classList.contains("visor-3d") ? 16 : 12);
      el.style.setProperty("--rx", ((0.5 - py) * amp).toFixed(2) + "deg");
      el.style.setProperty("--ry", ((px - 0.5) * amp).toFixed(2) + "deg");
      el.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
      el.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
    });
    document.addEventListener("pointerleave", function () {
      limpiar3D(activo3D);
      activo3D = null;
    });
  }

  window.UI = {
    toast: function (msg) {
      var t = document.createElement("div");
      t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
      document.body.appendChild(t);
      setTimeout(function () { t.classList.add("sale"); }, 1800);
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2400);
    }
  };
})();
