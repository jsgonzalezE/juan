/* Juanito — Menú y buscador móvil · v1.0.0
   ☰ → menú (panel suave bajo el header) · lupa → buscador pro independiente.
   Solo ≤767px. Si algo falla, no marca html.jmb-on y el menú viejo sigue vivo.

   COPIA PARA EL PROTOTIPO de Comercio directo. Cambios frente al script del sitio:
   1. Idioma en vivo (enlaces data-dt-lang y JMB_relang) e imágenes locales.
   2. Sección nueva «Comercio directo / Direct Trade» (tercera), con su tarjeta, el enlace
      para caficultores y sus palabras en el buscador.
   3. En los resultados del buscador el nombre va en un solo <span> (ver nombre()).
   4. Ganchos JMB_relang y JMB_close para el prototipo.
   5. La tarjeta de Trazabilidad usa otra foto del sitio: la del menú real lleva la marca
      de agua de un tercero y no se copia aquí. */
(function () {
  "use strict";
  var mq = window.matchMedia ? window.matchMedia("(max-width: 767.98px)") : null;
  if (!mq) return;
  var booted = false;

  /* ───────── idioma ───────── */
  var esMode = window.DT_LANG === "es";
  function href(path) { if (path.charAt(0) === "#") return path; return "https://juanitocoffee.com" + (esMode ? "/es" : "") + path; }
  function mkT() { return esMode ? {
    cuenta: "Entrar o crear cuenta", buscar: "Buscar", pista: "Pon una palabra clave",
    cafes: "Cafés", secciones: "Secciones", dentro: "Dentro del menú",
    inicial: "Escribe y te muestro todo lo parecido.",
    nada: "Nada parecido a", prueba: "Prueba «verde», «escuela» o «trazabilidad»."
  } : {
    cuenta: "Log in or sign up", buscar: "Search", pista: "Type a keyword",
    cafes: "Coffees", secciones: "Sections", dentro: "In the menu",
    inicial: "Type and I will show everything similar.",
    nada: "Nothing like", prueba: "Try “green”, “academy” or “traceability”."
  }; }
  var T = mkT();

  /* ───────── datos reales ───────── */
  var UP = "img/";
  /* sin lotes ni precios en el menú/buscador hasta que la tienda abra (pedido 2026-08-27) */
  var CAFES = [];
  var SECS = [
    { en: "Roasted Coffee", es: "Café tostado", path: "/roasted-coffee/",
      img: UP + "m/roaster-drum.jpg",
      subEn: "Roasted to order", subEs: "Tostado a pedido",
      btnEn: "See all", btnEs: "Ver todo",
      alias: "cafe tostado roasted coffee comprar shop microlote microlot" },
    { en: "Green Coffee", es: "Café verde", path: "/green-coffee/",
      img: UP + "m/green-basket.jpg",
      subEn: "Unroasted · Huila", subEs: "Sin tostar · Huila",
      btnEn: "See the section", btnEs: "Ver la sección",
      alias: "cafe verde green coffee sin tostar unroasted exportacion" },
    { en: "Direct Trade", es: "Comercio directo", path: "#dt-lots",
      img: UP + "m/grower-dusk.jpg",
      subEn: "Straight from the grower", subEs: "Directo del caficultor",
      btnEn: "See the lots", btnEs: "Ver los lotes",
      links: [{ en: "Do you grow coffee? Offer your lots", es: "¿Cultivas café? Ofrece tus lotes", path: "#", join: true }],
      alias: "direct trade comercio directo caficultor grower productor producer lotes lots finca farm" },
    { en: "The Academy", es: "Escuela de Café", path: "/the-academy/", plain: true,
      alias: "academy escuela cafe curso clase course class aprender learn barista academia" },
    { en: "Accessories", es: "Accesorios", path: "/accessories/", plain: true,
      alias: "accessories accesorios equipo gear" },
    { en: "Traceability", es: "Trazabilidad", path: "/trazabilidad/",
      img: UP + "m/mountains.jpg",
      subEn: "Acevedo · Gigante · Huila", subEs: "Acevedo · Gigante · Huila",
      btnEn: "See traceability", btnEs: "Ver trazabilidad",
      links: [{ en: "Our Producers", es: "Nuestros productores", path: "/productores/" }],
      alias: "traceability trazabilidad origen origin finca farm lote lot familia family" },
    { en: "News & Events", es: "Noticias y eventos", path: "/news-events/", plain: true,
      alias: "news noticias eventos events blog cosecha harvest" },
    { en: "About us", es: "Nosotros", path: "/quienes-somos/",
      img: UP + "m/harvest-pair.jpg",
      subEn: "Huila · Colombia", subEs: "Huila · Colombia",
      btnEn: "Virtual tour", btnEs: "Recorrido virtual",
      btnPath: "/recorrido-virtual-finca-juanito-coffee/",
      links: [
        { en: "Our Producers", es: "Nuestros productores", path: "/productores/" },
        { en: "Contact", es: "Contacto", path: "/contact-us/" },
        { en: "Microlots", es: "Microlotes", path: "/microlots/" }
      ],
      alias: "about nosotros quienes somos historia story contacto contact productores producers recorrido tour" }
  ];
  var EXTRA = [
    { en: "Your account", es: "Tu cuenta", path: "/my-account/", alias: "account cuenta login entrar registro sign" },
    { en: "Cart", es: "Carrito", path: "/cart/", alias: "cart carrito bolsa bag" }
  ];

  /* ───────── motor pro ───────── */
  function norm(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    var prev = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      var cur = [i];
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }
  function scoreWord(hw, qw) {
    if (hw === qw) return 5;
    if (hw.indexOf(qw) === 0) return 4;
    if (qw.length >= 3 && hw.indexOf(qw) > -1) return 2;
    if (qw.length >= 4) { var d = lev(hw, qw); if (d <= 1) return 3; if (qw.length >= 6 && d <= 2) return 1; }
    return 0;
  }
  function scoreItem(hay, q) {
    var hws = norm(hay).split(/[^a-z0-9ñ]+/).filter(Boolean);
    var qws = norm(q).split(/[^a-z0-9ñ]+/).filter(Boolean);
    if (!qws.length) return 0;
    var total = 0, k, w, best, s;
    for (k = 0; k < qws.length; k++) {
      best = 0;
      for (w = 0; w < hws.length; w++) { s = scoreWord(hws[w], qws[k]); if (s > best) best = s; if (best === 5) break; }
      if (!best) return 0;
      total += best;
    }
    return total;
  }
  var IDX = [];
  function buildIdx() {
  IDX = [];
  CAFES.forEach(function (x) {
    IDX.push({ tipo: "cafe", n: x.n, p: x.p, url: href("/roasted-coffee/"), hay: x.n + " cafe tostado roasted coffee 250g 1kg $" + x.p });
  });
  SECS.forEach(function (s) {
    IDX.push({ tipo: "sec", n: esMode ? s.es : s.en, url: href(s.path), hay: s.en + " " + s.es + " " + (s.alias || "") });
    (s.links || []).forEach(function (l) {
      IDX.push({ tipo: "link", n: esMode ? l.es : l.en, parent: esMode ? s.es : s.en, url: href(l.path), join: !!l.join, hay: l.en + " " + l.es + (l.join ? " vender sell registro register caficultor grower finca farm" : "") });
    });
  });
  EXTRA.forEach(function (l) {
    IDX.push({ tipo: "link", n: esMode ? l.es : l.en, parent: "", url: href(l.path), hay: l.en + " " + l.es + " " + (l.alias || "") });
  });
    }
  buildIdx();
  function buscarPro(q) {
    var vistos = {};
    return IDX.map(function (it) { return { it: it, sc: scoreItem(it.hay, q) }; })
      .filter(function (r) { return r.sc > 0; })
      .sort(function (a, b) { return b.sc - a.sc; })
      .filter(function (r) {
        var k = r.it.tipo + "|" + r.it.n + "|" + r.it.url;
        if (vistos[k]) return false;
        vistos[k] = 1;
        return true;
      });
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function marca(txt, q) {
    var qws = norm(q).split(/[^a-z0-9ñ]+/).filter(Boolean);
    var out = esc(txt), w, low, i;
    for (w = 0; w < qws.length; w++) {
      low = norm(out); i = low.indexOf(qws[w]); if (i < 0) continue;
      out = out.slice(0, i) + "<mark>" + out.slice(i, i + qws[w].length) + "</mark>" + out.slice(i + qws[w].length);
    }
    return out;
  }
  /* Prototipo: el nombre va en un solo <span>. La fila es flex con space-between (nombre a la
     izquierda, precio o sección a la derecha) y sin esto la palabra resaltada (<mark>) quedaba
     como pieza aparte, lejos del resto del nombre («Comercio ········ directo»). */
  function nombre(txt, q) { return '<span class="jmb-n">' + marca(txt, q) + "</span>"; }
  function money(n) { return "$" + n.toFixed(2); }

  /* ───────── iconos ───────── */
  var LUPA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  var EQUIS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>';
  var CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>';

  /* ───────── construir HTML ───────── */
  function cardHTML(s) {
    if (!s.img) return "";
    var url = href(s.btnPath || s.path);
    return '<a class="jmb-card" href="' + url + '">' +
      '<img src="' + s.img + '" alt="" loading="eager" decoding="async">' +
      '<span class="jmb-card-ov"><h4>' + esc(esMode ? s.es : s.en) + '</h4>' +
      '<p>' + esc(esMode ? s.subEs : s.subEn) + '</p>' +
      '<span class="jmb-card-b">' + esc(esMode ? s.btnEs : s.btnEn) + '</span></span></a>';
  }
  function seccionesHTML() {
    var h = "", delay = 80;
    SECS.forEach(function (s) {
      var label = esc(esMode ? s.es : s.en);
      if (s.plain) {
        h += '<div class="jmb-sec jmb-anim" style="animation-delay:' + delay + 'ms">' +
          '<a class="jmb-directo" href="' + href(s.path) + '"><span class="jmb-tt">' + label + '</span>' +
          '<span class="jmb-chev">' + CHEV + '</span></a></div>';
      } else {
        var inner = cardHTML(s);
        if (s.cafes) {
          inner += '<ul class="jmb-sub">' + CAFES.map(function (x) {
            return '<li><a href="' + href("/roasted-coffee/") + '">' + esc(x.n) +
              '<span class="jmb-pr">' + money(x.p) + '</span></a></li>';
          }).join("") + "</ul>";
        }
        if (s.links) {
          inner += '<ul class="jmb-sub">' + s.links.map(function (l) {
            return '<li><a href="' + href(l.path) + '"' + (l.join ? " data-dt-join" : "") + ">" + esc(esMode ? l.es : l.en) + "</a></li>";
          }).join("") + "</ul>";
        }
        h += '<div class="jmb-sec jmb-anim" style="animation-delay:' + delay + 'ms">' +
          '<button type="button" aria-expanded="false"><span class="jmb-tt">' + label + '</span>' +
          '<span class="jmb-mas"></span></button>' +
          '<div class="jmb-pan"><div class="jmb-pan-in">' + inner + "</div></div></div>";
      }
      delay += 40;
    });
    return h;
  }
  function panelHTML() {
    return '<div class="jmb-cuenta jmb-anim" style="animation-delay:40ms">' +
      '<a href="' + href("/my-account/") + '">' + esc(T.cuenta) + "</a>" +
      '<span class="jmb-dcha"><span class="jmb-idio">' +
      '<a href="#" data-dt-lang="en" class="' + (esMode ? "" : "jmb-on") + '" ' + (esMode ? "" : 'aria-current="true"') + ">EN</a>" +
      "<i>·</i>" +
      '<a href="#" data-dt-lang="es" class="' + (esMode ? "jmb-on" : "") + '" ' + (esMode ? 'aria-current="true"' : "") + ">ES</a>" +
      "</span>" +
      '<button type="button" class="jmb-lupita jmb-abrebus" aria-label="' + esc(T.buscar) + '">' + LUPA + "</button></span></div>" +
      '<div class="jmb-body">' + seccionesHTML() + "</div>";
  }
  function buscadorHTML() {
    return '<div class="jmb-busbox"><div class="jmb-bus">' + LUPA +
      '<input type="search" autocomplete="off" placeholder="' + esc(T.buscar) + '" aria-label="' + esc(T.buscar) + '">' +
      '<button type="button" class="jmb-limpia" aria-label="&times;">' + EQUIS + "</button></div></div>" +
      '<div class="jmb-pista">' + esc(T.pista) + "</div>" +
      '<div class="jmb-resu"><p class="jmb-nada">' + esc(T.inicial) + "</p></div>";
  }
  /* La ruta sale de la barra de direcciones: se deja siempre con UNA sola barra al
     inicio (nada de //otro-sitio ni \otro-sitio) y se escapa al pintarla (esc). */
  function soloRuta(p) { return "/" + String(p).replace(/^[\/\\]+/, ""); }
  function sinEs() {
    var p = location.pathname.replace(/^\/es(\/|$)/, "/") || "/";
    return soloRuta(p) + location.search;
  }
  function conEs() {
    if (esMode) return soloRuta(location.pathname) + location.search;
    return "/es" + (location.pathname === "/" ? "/" : soloRuta(location.pathname)) + location.search;
  }

  /* ───────── resultados ───────── */
  function pintaResultados(cont, q) {
    var rs = buscarPro(q);
    if (!rs.length) {
      cont.innerHTML = '<p class="jmb-nada">' + esc(T.nada) + " «" + esc(q) + "». " + esc(T.prueba) + "</p>";
      return;
    }
    var cafes = rs.filter(function (r) { return r.it.tipo === "cafe"; });
    var secs = rs.filter(function (r) { return r.it.tipo === "sec"; });
    var links = rs.filter(function (r) { return r.it.tipo === "link"; });
    var h = "";
    if (cafes.length) {
      h += '<span class="jmb-rot">' + esc(T.cafes) + '</span><ul class="jmb-sub">' + cafes.map(function (r) {
        return '<li><a href="' + r.it.url + '">' + nombre(r.it.n, q) + '<span class="jmb-pr">' + money(r.it.p) + "</span></a></li>";
      }).join("") + "</ul>";
    }
    if (secs.length) {
      h += '<span class="jmb-rot">' + esc(T.secciones) + '</span><ul class="jmb-sub">' + secs.map(function (r) {
        return '<li><a href="' + r.it.url + '">' + nombre(r.it.n, q) + "</a></li>";
      }).join("") + "</ul>";
    }
    if (links.length) {
      h += '<span class="jmb-rot">' + esc(T.dentro) + '</span><ul class="jmb-sub">' + links.map(function (r) {
        return '<li><a href="' + r.it.url + '"' + (r.it.join ? " data-dt-join" : "") + ">" + nombre(r.it.n, q) +
          (r.it.parent ? '<span class="jmb-mini">' + esc(r.it.parent) + "</span>" : "") + "</a></li>";
      }).join("") + "</ul>";
    }
    cont.innerHTML = h;
  }

  /* ───────── arranque ───────── */
  function boot() {
    if (booted || !mq.matches) return;
    var header = document.querySelector(".elementor-element-678c9fa0");
    if (!header) return;
    var toggle = header.querySelector(".elementor-element-8b3a646 .elementor-menu-toggle");
    var lupaLink = null;
    header.querySelectorAll('.jc-header-icons a[href="#"], .jc-header-icons a[href$="#"]').forEach(function (a) {
      var r = a.getBoundingClientRect();
      if (r.width > 5 && r.height > 5) lupaLink = lupaLink || a;
    });
    if (!toggle) return;
    booted = true;

    var html = document.documentElement;
    html.classList.add("jmb-on");

    /* glifos nuevos */
    var brg = document.createElement("span");
    brg.className = "jmb-brg";
    brg.innerHTML = "<i></i><i></i><i></i>";
    toggle.appendChild(brg);
    if (lupaLink) {
      lupaLink.innerHTML = '<span class="jmb-dual"><span class="jmb-ico-lupa">' + LUPA + '</span><span class="jmb-ico-x">' + EQUIS + "</span></span>";
      lupaLink.setAttribute("aria-label", T.buscar);
    }

    /* capas */
    var velo = document.createElement("div"); velo.className = "jmb-velo";
    var panel = document.createElement("div"); panel.className = "jmb-capa jmb-panel"; panel.innerHTML = panelHTML();
    var buscar = document.createElement("div"); buscar.className = "jmb-capa jmb-buscar"; buscar.innerHTML = buscadorHTML();
    document.body.appendChild(velo);
    document.body.appendChild(panel);
    document.body.appendChild(buscar);

    var input, bus, limpia, resu, RESU0;
    function grab() { input = buscar.querySelector("input"); bus = buscar.querySelector(".jmb-bus"); limpia = buscar.querySelector(".jmb-limpia"); resu = buscar.querySelector(".jmb-resu"); RESU0 = resu.innerHTML; }
    grab();

    var estado = null; /* null | "menu" | "bus" */
    function setTop() {
      var r = header.getBoundingClientRect();
      var top = r.bottom > 0 && r.bottom < 200 ? r.bottom : 88;
      html.style.setProperty("--jmb-top", top + "px");
    }
    function pinta() {
      panel.classList.toggle("jmb-abierta", estado === "menu");
      buscar.classList.toggle("jmb-abierta", estado === "bus");
      html.classList.toggle("jmb-menu-open", estado === "menu");
      html.classList.toggle("jmb-bus-open", estado === "bus");
      html.classList.toggle("jmb-lock", estado === "menu");
      toggle.setAttribute("aria-expanded", estado === "menu" ? "true" : "false");
    }
    function abreMenu() { setTop(); estado = "menu"; pinta(); }
    function abreBus() {
      setTop(); estado = "bus"; pinta();
      setTimeout(function () { try { input.focus(); } catch (e) {} }, 180);
    }
    function cierra() { estado = null; pinta(); }

    /* ☰ — capturamos antes que Elementor y matamos su handler */
    toggle.addEventListener("click", function (e) {
      e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation();
      if (estado === "menu") { cierra(); } else { abreMenu(); }
    }, true);
    toggle.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault(); e.stopImmediatePropagation();
        if (estado === "menu") { cierra(); } else { abreMenu(); }
      }
    }, true);

    if (lupaLink) {
      lupaLink.addEventListener("click", function (e) {
        e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation();
        if (estado === "bus") { cierra(); } else { abreBus(); }
      }, true);
    }
    velo.addEventListener("click", cierra);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && estado) cierra(); });

    function bindInner() {
    /* lupita disimulada del menú */
    panel.querySelector(".jmb-abrebus").addEventListener("click", function (e) {
      e.preventDefault(); abreBus();
    });

    /* acordeón */
    panel.querySelector(".jmb-body").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".jmb-sec > button") : null;
      if (!b) return;
      var sec = b.parentElement, pan = sec.querySelector(".jmb-pan");
      var abierto = sec.classList.contains("jmb-on");
      panel.querySelectorAll(".jmb-sec.jmb-on").forEach(function (o) {
        o.classList.remove("jmb-on");
        var p = o.querySelector(".jmb-pan"); if (p) p.style.maxHeight = "0px";
        var bt = o.querySelector("button"); if (bt) bt.setAttribute("aria-expanded", "false");
      });
      if (!abierto) {
        sec.classList.add("jmb-on");
        pan.style.maxHeight = pan.scrollHeight + "px";
        b.setAttribute("aria-expanded", "true");
      }
    });

    /* buscador */
    function upd() {
      var t = input.value.replace(/^\s+|\s+$/g, "");
      bus.classList.toggle("jmb-lleno", !!t);
      if (!t) { resu.innerHTML = RESU0; return; }
      pintaResultados(resu, t);
    }
    input.addEventListener("input", upd);
    limpia.addEventListener("click", function () { input.value = ""; upd(); input.focus(); });

    }
    bindInner();
    window.JMB_relang = function () {
      esMode = window.DT_LANG === "es"; T = mkT(); buildIdx();
      panel.innerHTML = panelHTML(); buscar.innerHTML = buscadorHTML(); grab(); bindInner();
      if (lupaLink) lupaLink.setAttribute("aria-label", T.buscar);
    };
    window.JMB_close = function () { if (estado) cierra(); };
    window.addEventListener("resize", function () { if (estado) setTop(); }, { passive: true });
    window.addEventListener("scroll", function () { if (estado) setTop(); }, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
  if (mq.addEventListener) { mq.addEventListener("change", boot); }
  else if (mq.addListener) { mq.addListener(boot); }
})();
