/* Catálogo de NEXO COLOMBIA (datos ficticios). Precios enteros en COP. */
(function () {
  "use strict";
  var MARCA = "NEXO";
  var lista = [
    { id: "NEX-001", nombre: "Diagnóstico de Madurez Exportadora", categoria: "Diagnósticos", precio: 450000, siglas: "DM", angulo: 20,
      pal: ["#A78BFA", "#7C3AED", "#3B1D7A", "#38BDF8"],
      descripcion: "Evaluación de la preparación exportadora de tu mipyme en seis dimensiones, con puntaje, brechas priorizadas y hoja de ruta a 90 días." },
    { id: "NEX-002", nombre: "Inteligencia de Mercados con IA", categoria: "Inteligencia de mercados", precio: 1200000, siglas: "IM", angulo: 70,
      pal: ["#7DD3FC", "#0284C7", "#0E3A5D", "#2DD4BF"],
      descripcion: "Informe con IA para un país objetivo: demanda, competencia, aranceles, requisitos de ingreso y canales de entrada recomendados." },
    { id: "NEX-003", nombre: "Automatización e Integración de Procesos", categoria: "Automatización", precio: 2800000, siglas: "AP", angulo: 120,
      pal: ["#A5B4FC", "#4F46E5", "#27236B", "#38BDF8"],
      descripcion: "Integramos cotización, facturación y documentos de exportación entre tus sistemas actuales para eliminar tareas manuales." },
    { id: "NEX-004", nombre: "NEXO Compliance · Suscripción mensual", categoria: "Suscripciones", precio: 290000, siglas: "NC", angulo: 170,
      pal: ["#5EEAD4", "#0D9488", "#114242", "#4ADE80"],
      descripcion: "Monitoreo mensual de requisitos regulatorios, certificaciones y alertas de cumplimiento para tus mercados activos." },
    { id: "NEX-005", nombre: "NEXO Compliance · Suscripción anual", categoria: "Suscripciones", precio: 2900000, siglas: "NA", angulo: 220,
      pal: ["#C4B5FD", "#6D28D9", "#371569", "#5EEAD4"],
      descripcion: "El mismo servicio de NEXO Compliance en plan anual. Equivale a dos meses sin costo frente al plan mensual." },
    { id: "NEX-006", nombre: "Global360 · Módulo Logística y Aduanas", categoria: "Suite Global360", precio: 780000, siglas: "LA", angulo: 270,
      pal: ["#38BDF8", "#0369A1", "#0C2D48", "#2DD4BF"],
      descripcion: "Módulo de la suite NEXO Global360 para planear rutas, definir incoterms, estimar costos logísticos y gestionar trámites aduaneros." },
    { id: "NEX-007", nombre: "Global360 · Módulo Marketing Internacional", categoria: "Suite Global360", precio: 650000, siglas: "MI", angulo: 320,
      pal: ["#67E8F9", "#0891B2", "#144254", "#A78BFA"],
      descripcion: "Módulo de la suite NEXO Global360 para campañas, SEO internacional y analítica de resultados por país." },
    { id: "NEX-008", nombre: "Capacitación y Soporte Premium (20 h)", categoria: "Soporte y capacitación", precio: 520000, siglas: "CS", angulo: 345,
      pal: ["#6EE7B7", "#059669", "#0D4233", "#38BDF8"],
      descripcion: "Bolsa de 20 horas de capacitación y soporte experto para tu equipo en comercio exterior y herramientas digitales." }
  ];

  function porId(id) {
    for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i];
    return null;
  }
  function numero(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function formatoCOP(n) { return "$ " + numero(n) + " COP"; }

  /* Helper para prisma isométrico (centro superior cx, cy; semi-ancho dx, semi-prof dy, alto h). */
  function prismaIso(cx, cy, dx, dy, h, cTop, cIzq, cDer, borde) {
    var top = cx + "," + (cy - dy) + " " + (cx + dx) + "," + cy + " " + cx + "," + (cy + dy) + " " + (cx - dx) + "," + cy;
    var izq = (cx - dx) + "," + cy + " " + cx + "," + (cy + dy) + " " + cx + "," + (cy + dy + h) + " " + (cx - dx) + "," + (cy + h);
    var der = cx + "," + (cy + dy) + " " + (cx + dx) + "," + cy + " " + (cx + dx) + "," + (cy + h) + " " + cx + "," + (cy + dy + h);
    var brd = borde || "rgba(255,255,255,.38)";
    return '<polygon points="' + izq + '" fill="' + cIzq + '" stroke="' + brd + '" stroke-width=".9" stroke-linejoin="round"/>' +
      '<polygon points="' + der + '" fill="' + cDer + '" stroke="' + brd + '" stroke-width=".9" stroke-linejoin="round"/>' +
      '<polygon points="' + top + '" fill="' + cTop + '" stroke="rgba(255,255,255,.62)" stroke-width="1" stroke-linejoin="round"/>';
  }

  function figura3D(p) {
    var c = p.pal, l = c[0], m = c[1], s = c[2], a = c[3];
    switch (p.id) {
      case "NEX-001": // Barras isométricas ascendentes de madurez exportadora
        return '<ellipse cx="164" cy="148" rx="64" ry="18" fill="#040711" opacity=".55"/>' +
          prismaIso(124, 112, 22, 11, 30, l, m, s) +
          prismaIso(160, 88, 22, 11, 52, l, m, s) +
          prismaIso(196, 62, 22, 11, 76, a, m, s) +
          '<path d="M124 94 L160 70 L196 42" fill="none" stroke="#F1F5FB" stroke-width="2" stroke-linecap="round"/>' +
          '<circle cx="196" cy="42" r="4.5" fill="' + a + '" stroke="#F1F5FB" stroke-width="1.5"/>';

      case "NEX-002": // Cristal octaédrico IA + nodos orbitales
        return '<ellipse cx="160" cy="154" rx="54" ry="15" fill="#040711" opacity=".58"/>' +
          '<ellipse cx="160" cy="100" rx="68" ry="24" fill="none" stroke="' + a + '" stroke-opacity=".45" stroke-dasharray="4 4" transform="rotate(-14 160 100)"/>' +
          '<polygon points="160,36 120,96 160,114" fill="' + l + '" stroke="rgba(255,255,255,.55)" stroke-linejoin="round"/>' +
          '<polygon points="160,36 200,96 160,114" fill="' + m + '" stroke="rgba(255,255,255,.45)" stroke-linejoin="round"/>' +
          '<polygon points="120,96 160,114 160,148" fill="' + m + '" stroke="rgba(255,255,255,.35)" stroke-linejoin="round"/>' +
          '<polygon points="200,96 160,114 160,148" fill="' + s + '" stroke="rgba(255,255,255,.35)" stroke-linejoin="round"/>' +
          '<circle cx="102" cy="108" r="4.5" fill="' + a + '"/><circle cx="218" cy="84" r="5" fill="' + l + '"/>';

      case "NEX-003": // Módulos isométricos interconectados en flujo
        return '<ellipse cx="160" cy="152" rx="68" ry="17" fill="#040711" opacity=".55"/>' +
          prismaIso(116, 102, 26, 13, 30, l, m, s) +
          prismaIso(204, 102, 26, 13, 30, a, m, s) +
          '<path d="M142 104 L178 104" stroke="' + a + '" stroke-width="4" stroke-linecap="round"/>' +
          prismaIso(160, 74, 24, 12, 24, "#E0E7FF", l, m);

      case "NEX-004": // Prisma hexagonal de cumplimiento mensual
        return '<ellipse cx="160" cy="152" rx="56" ry="16" fill="#040711" opacity=".55"/>' +
          prismaIso(160, 108, 46, 22, 26, m, s, "#0B1626") +
          prismaIso(160, 72, 32, 16, 28, l, m, s) +
          '<path d="M148 72 L157 80 L174 63" fill="none" stroke="#070A14" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>';

      case "NEX-005": // Monolito apilado Compliance anual + halo
        return '<ellipse cx="160" cy="154" rx="60" ry="16" fill="#040711" opacity=".55"/>' +
          prismaIso(160, 114, 42, 20, 22, m, s, "#1A0B3B") +
          prismaIso(160, 86, 34, 17, 22, l, m, s) +
          prismaIso(160, 58, 24, 12, 22, a, l, m) +
          '<ellipse cx="160" cy="52" rx="46" ry="14" fill="none" stroke="' + a + '" stroke-opacity=".6" stroke-width="1.5"/>';

      case "NEX-006": // Contenedores logísticos isométricos + arco de ruta global
        return '<ellipse cx="160" cy="154" rx="66" ry="17" fill="#040711" opacity=".55"/>' +
          prismaIso(144, 106, 30, 15, 30, m, s, "#081C30") +
          prismaIso(184, 96, 26, 13, 28, l, m, s) +
          prismaIso(162, 72, 28, 14, 24, a, m, s) +
          '<path d="M96 116 Q160 22 226 98" fill="none" stroke="#F1F5FB" stroke-width="1.6" stroke-dasharray="4 3" opacity=".8"/>' +
          '<circle cx="226" cy="98" r="4" fill="' + a + '"/>';

      case "NEX-007": // Baliza piramidal 3D + ondas de marketing internacional
        return '<ellipse cx="160" cy="152" rx="60" ry="16" fill="#040711" opacity=".55"/>' +
          '<ellipse cx="160" cy="58" rx="22" ry="8" fill="none" stroke="' + a + '" stroke-opacity=".75" stroke-width="1.5"/>' +
          '<ellipse cx="160" cy="58" rx="42" ry="14" fill="none" stroke="' + l + '" stroke-opacity=".45" stroke-width="1.3"/>' +
          '<polygon points="160,46 114,126 160,144" fill="' + l + '" stroke="rgba(255,255,255,.5)" stroke-linejoin="round"/>' +
          '<polygon points="160,46 206,126 160,144" fill="' + s + '" stroke="rgba(255,255,255,.4)" stroke-linejoin="round"/>' +
          '<circle cx="160" cy="46" r="5" fill="#F1F5FB"/>';

      default: // NEX-008: Podio escalonado de capacitación y soporte
        return '<ellipse cx="160" cy="154" rx="64" ry="17" fill="#040711" opacity=".55"/>' +
          prismaIso(160, 114, 48, 22, 22, m, s, "#072B21") +
          prismaIso(160, 88, 34, 16, 22, l, m, s) +
          prismaIso(160, 62, 20, 10, 22, a, l, m);
    }
  }

  /* Bloque gráfico propio (SVG 3D isométrico): paleta calibrada y geometría por producto. */
  function svg(p) {
    var pal = p.pal || ["#A78BFA", "#7C3AED", "#3B1D7A", "#38BDF8"];
    var g = "g" + p.id, r = "r" + p.id, b = "b" + p.id;
    return '<svg class="prod-svg" viewBox="0 0 320 200" role="img" aria-label="' + p.nombre + '" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
      '<radialGradient id="' + b + '" cx="50%" cy="46%" r="65%"><stop offset="0%" stop-color="' + pal[1] + '" stop-opacity=".42"/><stop offset="65%" stop-color="' + pal[2] + '" stop-opacity=".22"/><stop offset="100%" stop-color="#070A14" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + g + '" gradientTransform="rotate(' + p.angulo + ' .5 .5)"><stop offset="0%" stop-color="' + pal[1] + '" stop-opacity=".28"/><stop offset="100%" stop-color="' + pal[3] + '" stop-opacity=".16"/></linearGradient>' +
      '<pattern id="' + r + '" width="28" height="16" patternUnits="userSpaceOnUse">' +
      '<path d="M14 0L28 8L14 16L0 8Z" fill="none" stroke="' + pal[0] + '" stroke-opacity=".14" stroke-width=".8"/></pattern>' +
      '</defs>' +
      '<rect width="320" height="200" fill="#0A0F1E"/>' +
      '<rect width="320" height="200" fill="url(#' + g + ')"/>' +
      '<rect width="320" height="200" fill="url(#' + r + ')"/>' +
      '<rect width="320" height="200" fill="url(#' + b + ')"/>' +
      figura3D(p) +
      '<g transform="translate(16,16)">' +
      '<rect width="48" height="24" rx="7" fill="rgba(7,10,20,.72)" stroke="' + pal[0] + '" stroke-opacity=".55"/>' +
      '<text x="24" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#F1F5FB" font-family="system-ui,Segoe UI,Arial,sans-serif" letter-spacing="1.5">' + p.siglas + '</text>' +
      '</g>' +
      '<text x="302" y="182" text-anchor="end" font-size="11" font-weight="600" fill="#B4C1DD" font-family="system-ui,Segoe UI,Arial,sans-serif" letter-spacing="2">' + p.id + '</text>' +
      '</svg>';
  }

  window.Productos = { marca: MARCA, lista: lista, porId: porId, numero: numero, formatoCOP: formatoCOP, svg: svg };
})();
