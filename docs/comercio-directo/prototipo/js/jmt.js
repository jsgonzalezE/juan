/* Juanito — Menú tablet v2 (copia para el prototipo).
   Es el script del sitio (plugin juanito-menu-tablet, menu-tablet.js) con cuatro cambios:
   1. Los textos y rutas, que en el sitio llegan de PHP en window.JCMT_CFG, viven aquí en ES y EN.
   2. Sección nueva «Comercio directo / Direct Trade», abierta por defecto en esta página.
   3. El idioma cambia en vivo (data-dt-lang) y las fotos son locales.
   4. Los enlaces que se quedan en esta página (#…) cierran el panel.
   La franja pasa de 768–1024 a 768–1279 px: eso se cambia en el CSS (bloque menu-tablet de css/site.css),
   no aquí. Fuera de la franja, hamburguesa y panel quedan display:none por CSS. */
(function () {
	'use strict';

	var FLECHA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
	var HAMB = '<svg class="jcmt-ico-m" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
	var EQUIS = '<svg class="jcmt-ico-x" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
	var IMG = 'img/m/';

	/* ---- lo que en el sitio arma PHP: mismas secciones, mismos textos, más la sección nueva ---- */
	function config(es) {
		var base = 'https://juanitocoffee.com' + (es ? '/es' : '');
		function u(p) { return base + p; }
		return {
			es: es,
			inicial: 'directo',
			secciones: [
				{ id: 'verde', t: es ? 'Café verde' : 'Green Coffee', k: es ? 'Café verde' : 'Green coffee',
					subs: [{ t: es ? 'Ver café verde' : 'See green coffee', u: u('/green-coffee/') }, { t: es ? 'Avísame cuando llegue' : 'Tell me when it lands', u: u('/green-coffee/#avisame'), p: true }],
					card: { k: es ? 'Del Huila, en grano' : 'From Huila, unroasted', h: es ? 'Café verde' : 'Green coffee', c: es ? 'Ver café verde' : 'See green coffee', u: u('/green-coffee/'), i: IMG + 'valley.jpg' } },
				{ id: 'tostado', t: es ? 'Café tostado' : 'Roasted Coffee', k: es ? 'La tienda' : 'Shop',
					subs: [{ t: es ? 'Ver todo el café' : 'Shop all coffee', u: u('/shop/') }, { t: es ? 'Avísame cuando llegue' : 'Tell me when it lands', u: u('/shop/#avisame'), p: true }],
					card: { k: es ? 'Microlotes del Huila' : 'Huila microlots', h: es ? 'Nuestro café' : 'Our coffee', c: es ? 'Ver todo el café' : 'Shop all coffee', u: u('/shop/'), i: IMG + 'roaster-hand.jpg' } },
				{ id: 'directo', t: es ? 'Comercio directo' : 'Direct Trade', k: es ? 'Comercio directo' : 'Direct trade',
					subs: [{ t: es ? 'Ver los lotes' : 'See the lots', u: '#dt-lots' }, { t: es ? '¿Cultivas café? Ofrece tus lotes' : 'Do you grow coffee? Offer your lots', u: '#', p: true, join: true }],
					card: { k: es ? 'Directo del caficultor' : 'Straight from the grower', h: es ? 'Comercio directo' : 'Direct Trade', c: es ? 'Ver los lotes' : 'See the lots', u: '#dt-lots', i: IMG + 'grower-dusk.jpg' } },
				{ id: 'academy', t: es ? 'Escuela de Café' : 'The Academy', k: es ? 'Escuela de Café' : 'The Academy',
					subs: [{ t: es ? 'La escuela de café' : 'Escuela de café', u: u('/escuela-de-cafe/') }, { t: 'Compara tus cafés', u: u('/herramientas/comparar/') }, { t: 'Escanea tu bolsa', u: u('/herramientas/bolsa/') }, { t: 'Tu diario de taza', u: u('/herramientas/diario/') }],
					card: { k: es ? 'Aprende con nosotros' : 'Learn with us', h: es ? 'La escuela' : 'The Academy', c: es ? 'Ir a la escuela' : 'Go to the Academy', u: u('/the-academy/'), i: IMG + 'mountains.jpg' } },
				{ id: 'acces', t: es ? 'Accesorios' : 'Accessories', k: es ? 'Accesorios' : 'Accessories',
					subs: [{ t: es ? 'Ver accesorios' : 'See accessories', u: u('/accessories/') }],
					card: { k: es ? 'Para tu método' : 'For your brew method', h: es ? 'Accesorios' : 'Accessories', c: es ? 'Ver accesorios' : 'See accessories', u: u('/accessories/'), i: IMG + 'bag-gigante-honey.jpg' } },
				{ id: 'news', t: es ? 'Noticias y eventos' : 'News & Events', k: es ? 'Noticias' : 'News & events',
					subs: [{ t: es ? 'Ver las noticias' : 'Read the news', u: u('/category/news-events/') }],
					card: { k: es ? 'La comunidad del café' : 'The coffee community', h: es ? 'Noticias y eventos' : 'News & events', c: es ? 'Ver las noticias' : 'Read the news', u: u('/category/news-events/'), i: IMG + 'bag-villa-betulia.jpg' } }
			],
			contacto: { t: es ? 'Contáctanos' : 'Contact us', u: u('/contact-us/') },
			cuenta: { t: es ? 'Tu cuenta' : 'My account', u: u('/my-account/') },
			marca: 'Juanito Coffee · Huila, Colombia',
			lang: { lab: 'Language' },
			abrir: es ? 'Abrir el menú' : 'Open menu',
			cerrar: es ? 'Cerrar el menú' : 'Close menu'
		};
	}

	function el(tag, cls) {
		var e = document.createElement(tag);
		if (cls) { e.className = cls; }
		return e;
	}

	function texto(tag, cls, t) {
		var e = el(tag, cls);
		e.textContent = t;
		return e;
	}

	function montar() {
		if (document.querySelector('.jcmt-capa')) { return; }
		var cfg = config(window.DT_LANG === 'es');

		/* ---- la capa (el panel) ---- */
		var capa = el('div', 'jcmt-capa');
		capa.id = 'jcmt-capa';
		var riel, zona;

		function llenar() {
			capa.textContent = '';
			var inner = el('div', 'jcmt-inner');
			riel = el('nav', 'jcmt-riel');
			riel.setAttribute('aria-label', cfg.es ? 'Secciones' : 'Sections');
			zona = el('div', 'jcmt-paneles');

			cfg.secciones.forEach(function (s) {
				var activa = s.id === cfg.inicial;

				// Enlaces REALES: tocar el nombre grande NAVEGA a la sección.
				// El panel derecho cambia con el mouse encima (pointerover).
				var b = el('a', 'jcmt-sec' + (activa ? ' on' : ''));
				b.href = (s.card && s.card.u) || '#';
				b.setAttribute('data-p', s.id);
				if (activa) { b.setAttribute('aria-current', 'page'); }
				b.appendChild(texto('span', '', s.t));
				b.insertAdjacentHTML('beforeend', FLECHA);
				riel.appendChild(b);

				var pan = el('div', 'jcmt-pan' + (activa ? ' on' : ''));
				pan.setAttribute('data-p', s.id);

				var subs = el('div', 'jcmt-subs');
				subs.appendChild(texto('p', 'jcmt-k', s.k));
				s.subs.forEach(function (l) {
					var a = texto('a', l.p ? 'jcmt-peque' : '', l.t);
					a.href = l.u;
					if (l.join) { a.setAttribute('data-dt-join', ''); }
					subs.appendChild(a);
				});
				pan.appendChild(subs);

				var card = el('a', 'jcmt-card');
				card.href = s.card.u;
				var ph = el('span', 'jcmt-ph');
				ph.style.backgroundImage = 'url("' + s.card.i + '")';
				card.appendChild(ph);
				card.appendChild(el('span', 'jcmt-scrim'));
				var tx = el('span', 'jcmt-tx');
				tx.appendChild(texto('span', 'jcmt-k2', s.card.k));
				tx.appendChild(texto('span', 'jcmt-h3', s.card.h));
				tx.appendChild(texto('span', 'jcmt-cta', s.card.c));
				card.appendChild(tx);
				pan.appendChild(card);

				zona.appendChild(pan);
			});

			// Contacto: el botón "+ CONTACT US" del header queda oculto en la
			// franja tablet (tapaba la hamburguesa), así que la vía vive acá.
			var contacto = el('div', 'jcmt-cuenta jcmt-contacto');
			var cta = texto('a', '', cfg.contacto.t);
			cta.href = cfg.contacto.u;
			contacto.appendChild(cta);
			riel.appendChild(contacto);

			var cuenta = el('div', 'jcmt-cuenta');
			var ca = texto('a', '', cfg.cuenta.t);
			ca.href = cfg.cuenta.u;
			cuenta.appendChild(ca);
			riel.appendChild(cuenta);

			inner.appendChild(riel);
			inner.appendChild(zona);
			capa.appendChild(inner);

			var pie = el('div', 'jcmt-pie');
			pie.appendChild(texto('span', 'jcmt-marca', cfg.marca));
			var lang = el('span', 'jcmt-lang');
			lang.appendChild(texto('span', '', cfg.lang.lab));
			[['es', 'ES'], ['en', 'EN']].forEach(function (x) {
				var on = (x[0] === 'es') === cfg.es;
				var a = texto('a', on ? 'on' : '', x[1]);
				a.href = '#';
				a.setAttribute('data-dt-lang', x[0]);
				a.setAttribute('lang', x[0]);
				if (on) { a.setAttribute('aria-current', 'true'); }
				lang.appendChild(a);
			});
			pie.appendChild(lang);
			capa.appendChild(pie);
		}
		llenar();

		/* ---- nuestra hamburguesa ---- */
		var tg = el('button', 'jcmt-toggle');
		tg.type = 'button';
		tg.setAttribute('aria-label', cfg.abrir);
		tg.setAttribute('aria-controls', 'jcmt-capa');
		tg.setAttribute('aria-expanded', 'false');
		tg.innerHTML = HAMB + EQUIS;

		// El velo: la página se ve detrás del panel, atenuada; tocarlo cierra.
		var velo = el('div', 'jcmt-velo');
		// Prototipo: van al INICIO del body (en el sitio cuelgan al final) para que el
		// teclado llegue primero a la hamburguesa y de ahí al panel; la posición es fija.
		var primero = document.body.firstChild;
		document.body.insertBefore(velo, primero);
		document.body.insertBefore(tg, primero);
		document.body.insertBefore(capa, primero);

		/* ---- abrir y cerrar (nuestro, sin Elementor) ---- */
		function abierta() { return capa.classList.contains('jcmt-abierta'); }
		function abrir() {
			// Solo si hay scrollbar clásica: reservar su espacio (sin saltito).
			if (window.innerWidth - document.documentElement.clientWidth > 0) {
				document.documentElement.classList.add('jcmt-consb');
			}
			velo.classList.add('on');
			capa.classList.add('jcmt-abierta');
			capa.classList.remove('jcmt-anim');
			void capa.offsetWidth;
			capa.classList.add('jcmt-anim');
			tg.classList.add('on');
			tg.setAttribute('aria-expanded', 'true');
			tg.setAttribute('aria-label', cfg.cerrar);
			document.documentElement.classList.add('jcmt-quieta');
		}
		function cerrar(devolverFoco) {
			if (!abierta()) { return; }
			document.documentElement.classList.remove('jcmt-consb');
			velo.classList.remove('on');
			capa.classList.remove('jcmt-abierta');
			tg.classList.remove('on');
			tg.setAttribute('aria-expanded', 'false');
			tg.setAttribute('aria-label', cfg.abrir);
			document.documentElement.classList.remove('jcmt-quieta');
			if (devolverFoco) { try { tg.focus(); } catch (e) {} }
		}
		tg.addEventListener('click', function () {
			if (abierta()) { cerrar(); } else { abrir(); }
		});
		velo.addEventListener('click', function () { cerrar(); });
		document.addEventListener('keydown', function (ev) {
			if ('Escape' === ev.key && abierta()) { cerrar(true); }
		});
		// Prototipo: un enlace que se queda en esta página (#…) cierra el panel.
		capa.addEventListener('click', function (ev) {
			var a = ev.target.closest ? ev.target.closest('a') : null;
			if (a && (a.getAttribute('href') || '').charAt(0) === '#' && !a.hasAttribute('data-dt-lang')) { cerrar(); }
		});
		// El foco no se queda detrás del velo: si sale del panel con el teclado, el panel se cierra.
		capa.addEventListener('focusout', function (ev) {
			var a = ev.relatedTarget;
			if (a && abierta() && !capa.contains(a) && a !== tg) { cerrar(); }
		});
		// Si la ventana sale de la franja con el panel abierto, se cierra (el CSS ya lo esconde).
		var franja = window.matchMedia ? window.matchMedia('(min-width: 768px) and (max-width: 1279.98px)') : null;
		function fuera() { if (franja && !franja.matches) { cerrar(); } }
		if (franja) { if (franja.addEventListener) { franja.addEventListener('change', fuera); } else if (franja.addListener) { franja.addListener(fuera); } }

		/* ---- el panel derecho acompaña: cambia con el mouse encima o con el foco del
		   teclado; el TAP navega (las filas son <a> de verdad) ---- */
		function activar(b) {
			riel.querySelectorAll('.jcmt-sec[data-p]').forEach(function (x) {
				x.classList.toggle('on', x === b);
			});
			zona.querySelectorAll('.jcmt-pan').forEach(function (p) {
				p.classList.toggle('on', p.getAttribute('data-p') === b.getAttribute('data-p'));
			});
		}
		capa.addEventListener('pointerover', function (ev) {
			if (ev.pointerType !== 'mouse') { return; }
			var b = ev.target.closest('.jcmt-sec[data-p]');
			if (b) { activar(b); }
		});
		capa.addEventListener('focusin', function (ev) {
			var b = ev.target.closest ? ev.target.closest('.jcmt-sec[data-p]') : null;
			if (b) { activar(b); }
		});

		/* ---- el color del toggle sigue al header real ----
		   Esta página es de tienda: arriba el header va transparente sobre la foto
		   (toggle blanco); al bajar se pone blanco (.elementor-sticky--effects) y el
		   toggle pasa a tinta. */
		function vigilarHeader() {
			document.body.classList.toggle('jcmt-clara', !!document.querySelector('.elementor-sticky--effects'));
		}
		vigilarHeader();
		// En el sitio la clase la pone Elementor antes de este aviso; aquí la pone el prototipo
		// en su propio aviso de scroll, así que se mira un cuadro después.
		window.addEventListener('scroll', function () { window.requestAnimationFrame(vigilarHeader); }, { passive: true });

		/* ---- ganchos del prototipo ---- */
		window.JMT_relang = function () {
			var es = window.DT_LANG === 'es';
			if (es === cfg.es) { return; }
			var vista = riel.querySelector('.jcmt-sec.on');
			var id = vista ? vista.getAttribute('data-p') : cfg.inicial;
			// El panel se vuelve a pintar: si el foco estaba adentro (teclado), vuelve al idioma elegido.
			var teniaFoco = capa.contains(document.activeElement);
			cfg = config(es);
			llenar();
			var b = riel.querySelector('.jcmt-sec[data-p="' + id + '"]');
			if (b) { activar(b); }
			tg.setAttribute('aria-label', abierta() ? cfg.cerrar : cfg.abrir);
			if (teniaFoco && abierta()) {
				var elegido = capa.querySelector('.jcmt-lang a[aria-current]');
				if (elegido) { try { elegido.focus({ preventScroll: true }); } catch (e) {} }
			}
		};
		window.JMT_close = function () { cerrar(); };
	}

	if ('loading' === document.readyState) {
		document.addEventListener('DOMContentLoaded', montar);
	} else {
		montar();
	}
})();
