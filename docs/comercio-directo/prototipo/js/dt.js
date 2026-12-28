/* Direct Trade prototype runtime: language, data helpers, hero, lot sheet, grower sheet, cart, join form, router, version bar. */
(() => {
'use strict';
const D = window.DT_DATA;
const DT = window.DT = window.DT || {};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
DT.$ = $; DT.$$ = $$;
DT.data = D;
DT.versions = DT.versions || {};
const store = {
  get(k, d) { try { const v = sessionStorage.getItem('dt:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { sessionStorage.setItem('dt:' + k, JSON.stringify(v)); } catch (e) {} },
  lget(k, d) { try { const v = localStorage.getItem('dt:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  lset(k, v) { try { localStorage.setItem('dt:' + k, JSON.stringify(v)); } catch (e) {} }
};

/* ---------------- language + formatting ---------------- */
DT.lang = 'es';
DT.t = (a, b) => {
  if (a && typeof a === 'object' && !Array.isArray(a)) return a[DT.lang] != null ? a[DT.lang] : (a.en != null ? a.en : '');
  return DT.lang === 'es' ? (b != null ? b : a) : a;
};
DT.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
DT.n = (x, d = 0) => Number(x).toLocaleString(DT.lang === 'es' ? 'es-CO' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
DT.money = (x) => { const d = Math.round(x * 100) % 100 ? 2 : 0; return (DT.lang === 'es' ? 'US$' : '$') + DT.n(x, d); };
DT.kg = (x) => DT.n(x, x % 1 ? 1 : 0) + ' kg';

/* ---------------- icons (thin line, like the header icons) ---------------- */
const ICONS = {
  leaf: '<path d="M5 19c8 0 14-5 14-14-8 0-14 5-14 14z"/><path d="M5 19l7-7"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  truck: '<path d="M3 6.5h11v9H3z"/><path d="M14 9.5h3.5l3 3v3H14"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
  shield: '<path d="M12 3.5l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9v-5z"/><path d="M9 12l2 2 4-4"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  mountain: '<path d="M3 19l6.5-11 4 6.5 2.5-3.5L21 19z"/>',
  cup: '<path d="M4.5 9h12v4.5a5 5 0 01-5 5h-2a5 5 0 01-5-5z"/><path d="M16.5 10.5h1.2a2.3 2.3 0 010 4.6h-1.6"/><path d="M8 3.5c-.8 1 .8 2 0 3M12 3.5c-.8 1 .8 2 0 3"/>',
  bag: '<path d="M6 8h12l-1 12H7z"/><path d="M9 8V6.5a3 3 0 016 0V8"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  chev: '<path d="M9 5.5l6.5 6.5L9 18.5"/>',
  chevd: '<path d="M5.5 9l6.5 6.5L18.5 9"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10a4.3 4.3 0 017.5-2.8A4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z"/>',
  bell: '<path d="M6.5 16.5V11a5.5 5.5 0 0111 0v5.5l1.5 1.5h-14z"/><path d="M10 20.5a2.2 2.2 0 004 0"/>',
  arrow: '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
  scale: '<path d="M12 4v16M5 20h14"/><path d="M6 8h12"/><path d="M6 8l-3 6a3 3 0 006 0zM18 8l-3 6a3 3 0 006 0z"/>',
  bean: '<ellipse cx="12" cy="12" rx="6" ry="8.5" transform="rotate(35 12 12)"/><path d="M9 17c3-2 3-8 6-10"/>',
  flame: '<path d="M12 21c-4 0-6.5-2.7-6.5-6.2 0-3.6 3.2-5.4 3.7-9.3 2.4 1.6 3.4 3.6 3.4 5.7 1-.6 1.6-1.7 1.8-3 2 1.6 4.1 4 4.1 6.6 0 3.5-2.5 6.2-6.5 6.2z"/>',
  user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0115 0"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.4"/>',
  cal: '<rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
  star: '<path d="M12 4l2.4 5 5.4.7-4 3.8 1 5.4L12 16.3 7.2 18.9l1-5.4-4-3.8 5.4-.7z"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="M15.5 15.5l4.5 4.5"/>',
  filter: '<path d="M4 7h16M7 12h10M10 17h4"/>',
  up: '<path d="M12 19.5v-15M6 10.5l6-6 6 6"/>'
};
DT.icon = (name, cls = '') => `<svg class="dt-ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.info}</svg>`;

/* ---------------- images ---------------- */
DT.images = ['family-miraflores', 'green-basket', 'green-mist', 'grower-dusk', 'harvest-pair', 'huila-dusk', 'mountains', 'roaster-drum', 'roaster-hand', 'sorting-hands', 'valley'];
DT.img = (name) => `img/${name}.jpg`;
DT.imgM = (name) => `img/m/${name}.jpg`;
DT.pic = (name, alt = '', o = {}) => `<img src="img/m/${name}.jpg" srcset="img/m/${name}.jpg 800w, img/${name}.jpg 1600w" sizes="${o.sizes || '(max-width:767px) 100vw, 600px'}" alt="${DT.esc(alt)}"${o.cls ? ` class="${o.cls}"` : ''}${o.eager ? '' : ' loading="lazy"'} decoding="async">`;

/* ---------------- data helpers ---------------- */
/* Scale test (audit G10): sessionStorage dt:scale = N clones the 5 example farms (and their lots) up to N fictitious farms.
   Only for layout tests (search, filters, paging); names say «prueba» and nothing is real. */
DT.scale = Math.max(0, Math.floor(Number(store.get('scale', 0)) || 0));
if (DT.scale > D.growers.length) {
  const base = D.growers.slice(), baseLots = D.lots.slice();
  for (let k = 1; D.growers.length < DT.scale; k++) {
    for (const g of base) {
      if (D.growers.length >= DT.scale) break;
      const id = `${g.id}~${k}`;
      D.growers.push(Object.assign({}, g, { id, real: false, name: `${g.name} · prueba ${k + 1}` }));
      baseLots.filter((l) => l.grower === g.id).forEach((l, j) => D.lots.push(Object.assign({}, l, { id: `${l.id}~${k}`, grower: id, isNew: false, updated: l.updated ? l.updated.replace(/T(\d\d)/, (m, h) => `T${String((+h + k + j) % 24).padStart(2, '0')}`) : l.updated })));
    }
  }
}
const G = Object.fromEntries(D.growers.map((g) => [g.id, g]));
const L = Object.fromEntries(D.lots.map((l) => [l.id, l]));
DT.growers = D.growers; DT.lots = D.lots; DT.towns = D.towns;
DT.grower = (id) => G[id];
DT.lot = (id) => L[id];
DT.town = (id) => D.towns[id];
DT.lotsOf = (gid) => D.lots.filter((l) => l.grower === gid);
DT.growerOf = (lot) => G[(typeof lot === 'string' ? L[lot] : lot).grower];
const lotOf = (x) => (typeof x === 'string' ? L[x] : x);

/* ---------------- one green-coffee balance per lot, in grams ----------------
   Every format draws from the same balance: green 1/5/10 kg take 1000/5000/10000 g and a roasted bag
   takes ceil(net g / roast yield), so 12 oz = 401 g and 2 lb = 1068 g at the 85 % placeholder yield.
   The ledger plays the store's server: orders on hold or charged, stock the farm reports changing
   outside the store, and example price changes. It lives in this tab only (sessionStorage). */
const RS = D.formats.roasted, GS = D.formats.green;
const gramsOf = DT.gramsOf = (format, size) => {
  if (format === 'green') { const s = GS.sizes.find((x) => x.id === size); return s ? Math.round(s.kg * 1000) : Infinity; }
  const s = RS.sizes.find((x) => x.id === size); return s ? Math.ceil(s.net / RS.yield) : Infinity;
};
const MIN_G = DT.minGrams = Math.min(...RS.sizes.map((s) => gramsOf('roasted', s.id)), ...GS.sizes.map((s) => gramsOf('green', s.id)));
const freshLedger = () => ({ adj: {}, price: {}, paused: {}, orders: [], seq: 0 });
const ledger = DT.ledger = Object.assign(freshLedger(), store.get('ledger', {}));
let stockDirty = false;
const saveLedger = () => { store.set('ledger', ledger); stockDirty = true; document.dispatchEvent(new CustomEvent('dt:stock')); };
D.lots.forEach((l) => {
  l.kg0 = l.kgLeft; // the farm's last reported figure; kgLeft becomes the live balance
  Object.defineProperty(l, 'kgLeft', { get: () => DT.avail(l) / 1000, set: (v) => { l.kg0 = v; }, enumerable: true, configurable: true });
});
const heldG = (id) => ledger.orders.filter((o) => o.lot === id && (o.status === 'held' || o.status === 'captured')).reduce((a, o) => a + o.grams, 0);
DT.avail = (x) => { const l = lotOf(x); if (!l || l.status !== 'open' || ledger.paused[l.id]) return 0; return Math.max(0, Math.round(l.kg0 * 1000) + (ledger.adj[l.id] || 0) - heldG(l.id)); };
DT.isOpen = (l) => l.status === 'open' && DT.avail(l) >= MIN_G;
DT.isSold = (l) => l.status === 'sold' || (l.status === 'open' && DT.avail(l) < MIN_G);
DT.isNext = (l) => l.status === 'next';
DT.isPaused = (x) => { const l = lotOf(x); return !!(l && ledger.paused[l.id]); };
DT.isLow = (l) => DT.isOpen(l) && (l.kgLeft <= 60 || l.kgLeft / l.kgTotal <= 0.25);
DT.openLots = () => D.lots.filter(DT.isOpen);
DT.pctLeft = (l) => Math.max(0, Math.min(100, Math.round((100 * l.kgLeft) / l.kgTotal)));
DT.lotTitle = (l) => `${l.variety} · ${DT.t(l.process)}`;
DT.notes = (l) => DT.t(l.notes);
DT.score = (l) => (l.score == null ? '—' : DT.n(l.score, l.score % 1 ? 1 : 0));
DT.alt = (l) => DT.n(l.altitude) + ' m';
// grower altitude is stored as text ('1,650–1,800 m'): print it with the page's number format
DT.galt = (g) => { const ns = String(g && g.altitude || '').replace(/,/g, '').match(/\d+/g) || []; return ns.length ? ns.map((x) => DT.n(+x)).join('–') + ' m' : ''; };
// notes in sentence case, as version content writes them: 'Panela, manzana roja, nibs de cacao'
DT.notesText = (l) => DT.notes(l).map((x, i) => (i ? x.charAt(0).toLowerCase() + x.slice(1) : x)).join(', ');
DT.price = (l, format = 'roasted', sizeId = 's12') => {
  const up = 1 + ((ledger.price && ledger.price[l.id]) || 0);
  if (format === 'green') { const s = GS.sizes.find((x) => x.id === sizeId) || GS.sizes[0]; return Math.round(s.kg * l.green.perKg * (1 - s.off) * up); }
  return Math.round((l.roasted[sizeId] != null ? l.roasted[sizeId] : l.roasted.s12) * up);
};
DT.fromPrice = (l) => DT.price(l, 'roasted', 's12');
DT.priceFrom = (l) => (DT.isNext(l) ? DT.t({ en: 'Price when it opens', es: 'Precio al abrir' }) : DT.t({ en: `From ${DT.money(DT.fromPrice(l))}`, es: `Desde ${DT.money(DT.fromPrice(l))}` }));
DT.bagsLeft = (l) => Math.floor(DT.avail(l) / gramsOf('roasted', 's12'));
DT.greenSizes = () => GS.sizes;
DT.sizeLabel = (format, sizeId) => {
  if (format === 'green') { const s = GS.sizes.find((x) => x.id === sizeId); return s ? DT.kg(s.kg) : sizeId; }
  const s = RS.sizes.find((x) => x.id === sizeId); return s ? (DT.lang === 'es' ? `${s.es} (${s.en})` : `${s.en} (${s.es})`) : sizeId;
};
/* grams this buyer can still add for a lot: the balance minus what is already in their cart (optionally without one line) */
DT.freeGrams = (x, exceptKey) => { const l = lotOf(x); if (!l) return 0; return DT.avail(l) - cart.items.filter((i) => i.lot === l.id && keyOf(i) !== exceptKey).reduce((a, i) => a + gramsOf(i.format, i.size) * i.qty, 0); };
DT.fits = (x, format, size, qty = 1, exceptKey) => { const l = lotOf(x); return !!l && DT.isOpen(l) && gramsOf(format, size) * qty <= DT.freeGrams(l, exceptKey); };
const kgOf = (g) => DT.kg(Math.floor(g / 100) / 10); // rounded down: never promise more than there is
DT.kgText = kgOf;

/* ---------------- lots as shop products (the five forms built on "Retratos de finca") ---------------- */
/* product photo: the two pouch photos the site already uses; every lot borrows one until it has its own */
DT.prodImg = (l) => (/^vb-/.test(l.id) ? 'bag-villa-betulia' : /^mir-castillo/.test(l.id) ? 'bag-gigante-honey' : ([...l.id.replace(/~.*/, '')].reduce((a, c) => a + c.charCodeAt(0), 0) % 2 ? 'bag-villa-betulia' : 'bag-gigante-honey'));
DT.bag = (l, o = {}) => `<img src="img/m/${DT.prodImg(l)}.jpg" alt="${DT.esc(o.alt || '')}" width="900" height="600" loading="${o.eager ? 'eager' : 'lazy'}" decoding="async"${o.cls ? ` class="${o.cls}"` : ''}>`;
DT.lotHref = (id, o = {}) => `#${currentId}-${DT.lang}/lote/${id}${o.format ? `/${o.format}${o.size ? `/${o.size}` : ''}` : ''}`;
DT.prodTag = (l) => (DT.isNext(l) ? DT.t({ en: 'Next harvest', es: 'Próxima cosecha' }) : ledger.paused[l.id] ? DT.t({ en: 'Paused', es: 'En pausa' }) : !DT.isOpen(l) ? DT.t({ en: 'Sold out', es: 'Agotado' }) : DT.isLow(l) ? DT.t({ en: 'Last kilos', es: 'Últimos kilos' }) : l.isNew ? DT.t({ en: 'New', es: 'Nuevo' }) : '');
DT.prodPrice = (l) => (DT.isOpen(l) ? `${DT.esc(DT.t({ en: 'From', es: 'Desde' }))} ${DT.money(DT.fromPrice(l))} <small>· ${DT.esc(DT.t(RS.sizes[0]))}</small>` : DT.esc(DT.isNext(l) ? DT.t({ en: 'Price when it opens', es: 'Precio al abrir' }) : ledger.paused[l.id] ? DT.t({ en: 'Paused', es: 'En pausa' }) : DT.t({ en: 'Sold out', es: 'Agotado' })));
/* a lot as a product card: photo, name, notes, price and kilos. It opens the lot's own page. o.row = list row, o.farm = name the farm */
DT.prodCard = (l, o = {}) => {
  const g = G[l.grower]; const open = DT.isOpen(l); const tag = DT.prodTag(l);
  const stock = open ? DT.t({ en: `${kgOf(DT.avail(l))} of green available`, es: `${kgOf(DT.avail(l))} de verde disponibles` }) : DT.isNext(l) ? DT.t(l.opens) : '';
  return `<a class="dt-prod${open ? '' : ' is-off'}${o.row ? ' dt-prod--row' : ''}" href="${DT.lotHref(l.id)}" data-lotcard="${DT.esc(l.id)}">
    <span class="dt-prod__media">${DT.bag(l, o)}${tag && !o.row ? `<span class="dt-prod__tag">${DT.esc(tag)}</span>` : ''}</span>
    <span class="dt-prod__body">${tag && o.row ? `<span class="dt-prod__tag">${DT.esc(tag)}</span>` : ''}${o.farm ? `<span class="dt-prod__farm">${DT.esc(g.name)}</span>` : ''}
      <span class="dt-prod__name">${DT.esc(DT.lotTitle(l))}</span>
      <span class="dt-prod__notes">${DT.esc(DT.notesText(l))}</span>
      <span class="dt-prod__price">${DT.prodPrice(l)}</span>
      ${stock ? `<span class="dt-prod__stock">${DT.esc(stock)}</span>` : ''}</span>${o.row ? DT.icon('arrow', 'dt-prod__go') : ''}</a>`;
};

/* ---------------- stock wording: "[X] kg of green coffee available · updated [date] by [farm]" ---------------- */
const CO = (iso) => new Date(`${iso}:00-05:00`); // Colombia keeps UTC-5 all year
DT.dateCO = (iso, o = {}) => CO(iso).toLocaleString(DT.lang === 'es' ? 'es-CO' : 'en-US', Object.assign({ timeZone: 'America/Bogota', day: 'numeric', month: 'short' }, o.time === false ? {} : { hour: 'numeric', minute: '2-digit' }));
DT.isStale = (l) => !!l.updated && (CO(D.asOf) - CO(l.updated)) / 36e5 > D.staleHours;
DT.updatedText = (l) => (l.updated ? DT.t({ en: `updated ${DT.dateCO(l.updated)} by ${G[l.grower].name}`, es: `actualizado el ${DT.dateCO(l.updated)} por ${G[l.grower].name}` }) : '');
DT.staleText = (l) => (DT.isStale(l) ? DT.t({ en: 'This figure is more than 3 days old: the farm reconfirms it before any charge.', es: 'Este dato tiene más de 3 días: la finca lo reconfirma antes de cualquier cobro.' }) : '');
DT.statusText = (l) => {
  if (DT.isNext(l)) return DT.t(l.opens);
  if (ledger.paused[l.id]) return DT.t({ en: 'Paused while the farm checks its balance', es: 'En pausa mientras la finca revisa su saldo' });
  if (DT.isSold(l)) return DT.t(l.status === 'sold' && l.soldOn ? l.soldOn : { en: 'Sold out', es: 'Agotado' });
  const kg = kgOf(DT.avail(l));
  return DT.isLow(l) ? DT.t({ en: `Only ${kg} of green coffee left`, es: `Quedan solo ${kg} de café verde` }) : DT.t({ en: `${kg} of green coffee available`, es: `${kg} de café verde disponibles` });
};
DT.stockText = DT.statusText;
DT.stockLine = (l) => (DT.isOpen(l) && l.updated ? `${DT.statusText(l)} · ${DT.updatedText(l)}` : DT.statusText(l));
DT.statusTag = (l) => {
  if (DT.isNext(l)) return `<span class="dt-tag dt-tag--line">${DT.t({ en: 'Next harvest', es: 'Próxima cosecha' })}</span>`;
  if (ledger.paused[l.id]) return `<span class="dt-tag dt-tag--line">${DT.t({ en: 'Paused', es: 'En pausa' })}</span>`;
  if (DT.isSold(l)) return `<span class="dt-tag dt-tag--line">${DT.t({ en: 'Sold out', es: 'Agotado' })}</span>`;
  if (l.isNew) return `<span class="dt-tag dt-tag--ink">${DT.t({ en: 'New', es: 'Nuevo' })}</span>`;
  if (DT.isLow(l)) return `<span class="dt-tag dt-tag--cream">${DT.t({ en: 'Almost gone', es: 'Últimos kilos' })}</span>`;
  return `<span class="dt-tag">${DT.t({ en: 'Available', es: 'Disponible' })}</span>`;
};
/* no meter without a real starting weight: coming harvests only have an estimate */
DT.meter = (l) => {
  if (DT.isNext(l) || !l.kgTotal) return '';
  const p = DT.pctLeft(l);
  const label = DT.t({ en: `${p}% of the lot left`, es: `Queda el ${p}% del lote` });
  return `<div class="dt-meter" role="img" aria-label="${DT.esc(label)}"><i style="width:${p}%"></i></div>`;
};
DT.sampleNote = () => `<p class="dt-sample">${DT.esc(DT.t(D.sampleNote))}</p>`;
DT.exTag = (label) => `<span class="dt-ex">${DT.esc(label || DT.t({ en: 'Example', es: 'Ejemplo' }))}</span>`;
DT.promise = (o = {}) => `<ul class="dt-promise">${(o.items || D.promise).map((p) => `<li>${DT.icon(p.icon)}<span>${DT.esc(DT.t(p))}</span></li>`).join('')}</ul>`;
DT.steps = () => D.steps.map((s) => ({ title: DT.t(s), text: DT.lang === 'es' ? s.des : s.den }));
DT.joinLink = (label) => `<a href="#" class="dt-join" data-dt-join>${DT.esc(label || DT.t(D.growerCta))}</a>`;
DT.party = (k) => DT.t(D.parties[k]);
DT.following = new Set(store.lget('follow', []));
DT.isFollowing = (gid) => DT.following.has(gid);
DT.toggleFollow = (gid) => {
  const g = G[gid]; if (!g) return false;
  if (DT.following.has(gid)) DT.following.delete(gid); else DT.following.add(gid);
  store.lset('follow', [...DT.following]);
  const on = DT.following.has(gid);
  $$('[data-dt-follow]').forEach((b) => { if (b.getAttribute('data-dt-follow') !== gid) return; b.setAttribute('aria-pressed', String(on)); const s = b.querySelector('[data-dt-flabel]'); if (s) s.textContent = DT.followLabel(gid); });
  DT.toast(on ? DT.t({ en: `Prototype: following ${g.name} in this browser only. In the real store you get an email when they open a lot, with a one-click unsubscribe.`, es: `Prototipo: sigues a ${g.name} solo en este navegador. En la tienda real te llega un correo cuando abra un lote, con baja en un clic.` }) : DT.t({ en: `You stopped following ${g.name}.`, es: `Dejaste de seguir a ${g.name}.` }), 4200);
  document.dispatchEvent(new CustomEvent('dt:follow', { detail: { grower: gid, on } }));
  return on;
};
/* alerts for coming harvests: no purchase, no reservation, no card */
DT.alerts = new Set(store.lget('alerts', []));
DT.hasAlert = (id) => DT.alerts.has(id);
DT.setAlert = (id, on) => {
  if (on) DT.alerts.add(id); else DT.alerts.delete(id);
  store.lset('alerts', [...DT.alerts]);
  $$('[data-dt-albtn]').forEach((b) => { if (b.getAttribute('data-dt-albtn') !== id) return; const s = b.querySelector('[data-dt-alabel]'); if (s) s.textContent = DT.alertLabel(id); });
  document.dispatchEvent(new CustomEvent('dt:alert', { detail: { lot: id, on } }));
  return on;
};
/* small per-version memory so a language switch keeps what the buyer picked */
DT.keep = (k, v) => store.set(`keep:${currentId}:${k}`, v);
DT.kept = (k, d) => store.get(`keep:${currentId}:${k}`, d);

/* ---------------- shared pieces for version content ----------------
   Audit G7: for every lot a buyer finds the producer, the harvest, the kilos of green, who updated them and when.
   Audit C1: who grows, who sells and supports, who roasts and where it ships from. */
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
DT.harvest = (l) => DT.t(l.harvest);
DT.by = (x, o = {}) => {
  const g = typeof x === 'string' ? G[x] : (x && x.grower ? G[x.grower] : x); if (!g) return '';
  const town = D.towns[g.town];
  return `<span class="dt-by${o.cls ? ' ' + o.cls : ''}"><span class="dt-by__ph">${DT.pic(g.photo, '', { sizes: '56px' })}</span><span class="dt-by__t"><b>${DT.esc(g.name)}</b><small>${DT.esc(town.name)}, ${DT.esc(town.dept)}</small></span></span>`;
};
DT.stock = (l, o = {}) => {
  const open = DT.isOpen(l);
  const second = DT.isNext(l) ? DT.t({ en: 'It cannot be bought or reserved yet', es: 'Aún no se puede comprar ni reservar' }) : (open && l.updated ? cap(DT.updatedText(l)) : '');
  return `<div class="dt-stock">${o.meter === false || !open ? '' : DT.meter(l)}<p class="dt-left">${DT.esc(DT.statusText(l))}</p>${second ? `<p class="dt-stock__upd">${DT.esc(second)}</p>` : ''}${open && DT.isStale(l) ? `<p class="dt-stock__upd dt-stock__old">${DT.esc(DT.staleText(l))}</p>` : ''}</div>`;
};
DT.stockNote = () => DT.t({ en: 'Kilos are reported by each farm. Times are Colombia time.', es: 'Los kilos los reporta cada finca. Las horas son de Colombia.' });
DT.roles = () => {
  const R = [
    [{ en: 'Grows', es: 'Cultiva' }, { en: 'The farm named on each lot', es: 'La finca que firma cada lote' }],
    [{ en: 'Sells and supports', es: 'Vende y atiende' }, { en: 'Juanito Coffee', es: 'Juanito Coffee' }],
    [{ en: 'Roasts', es: 'Tuesta' }, { en: 'To order in Huila (roasted only)', es: 'Al pedido en el Huila (solo tostado)' }],
    [{ en: 'Ships', es: 'Despacha' }, { en: 'From Colombia, with tracking', es: 'Desde Colombia, con guía' }]
  ];
  return `<ul class="dt-roles" aria-label="${DT.esc(DT.t({ en: 'Who does what', es: 'Quién hace qué' }))}">${R.map(([k, v]) => `<li><b>${DT.esc(DT.t(k))}</b><span>${DT.esc(DT.t(v))}</span></li>`).join('')}</ul>`;
};
/* how a direct order works: the four audited steps, who does what, the discreet grower link and the single sample note */
DT.howCard = (o = {}) => `<div class="dt-wrap--wide dt-card dt-how">
    <p class="dt-eyebrow">${DT.esc(DT.t({ en: 'No warehouse in between', es: 'Sin bodega de por medio' }))}</p>
    <h2 class="dt-title dt-title--md">${DT.esc(o.title || DT.t({ en: 'How a direct order works', es: 'Cómo funciona un pedido directo' }))}</h2>
    <ol class="dt-how__steps">${DT.steps().map((x) => `<li><b>${DT.esc(x.title)}</b><span class="dt-small">${DT.esc(x.text)}</span></li>`).join('')}</ol>
    ${DT.roles()}
    <div class="dt-how__end">${DT.joinLink()}${DT.sampleNote()}</div></div>`;
DT.followLabel = (gid) => (DT.isFollowing(gid) ? DT.t({ en: 'Following', es: 'Siguiendo' }) : DT.t({ en: 'Follow the farm', es: 'Seguir a la finca' }));
DT.followBtn = (gid, cls = 'dt-btn dt-btn--sm dt-btn--ghost') => { const g = G[gid]; return `<button type="button" class="${cls}" data-dt-follow="${DT.esc(gid)}" aria-pressed="${DT.isFollowing(gid)}"${g ? ` aria-label="${DT.esc(DT.t({ en: `Follow ${g.name}`, es: `Seguir a ${g.name}` }))}"` : ''}>${DT.icon('bell')}<span data-dt-flabel>${DT.esc(DT.followLabel(gid))}</span></button>`; };
DT.alertLabel = (id) => (DT.hasAlert(id) ? DT.t({ en: 'Alert on', es: 'Aviso activo' }) : DT.t({ en: 'Notify me', es: 'Avísame' }));
DT.alertBtn = (l, cls = 'dt-btn dt-btn--sm dt-btn--ghost') => `<button type="button" class="${cls}" data-dt-lot="${DT.esc(l.id)}" data-dt-albtn="${DT.esc(l.id)}">${DT.icon('bell')}<span data-dt-alabel>${DT.esc(DT.alertLabel(l.id))}</span></button>`;
/* accent-insensitive search text */
DT.norm = (s) => String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/* ---------------- toast ---------------- */
let toastEl, toastT;
/* act = { text, run }: a way on from the notice. It waits while the pointer or the focus is on it, and leaves when something opens over the page */
DT.toast = (msg, ms = 3200, act = null) => {
  if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'dt-toast'; toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite'); document.body.appendChild(toastEl); }
  toastEl.textContent = act ? '' : msg; toastEl.classList.toggle('has-act', !!act);
  if (act) { const s = document.createElement('span'); s.textContent = msg; const b = document.createElement('button'); b.type = 'button'; b.textContent = act.text; b.addEventListener('click', () => { toastEl.classList.remove('is-in'); act.run(); }); toastEl.append(s, b); }
  toastEl.classList.add('is-in'); clearTimeout(toastT);
  const off = () => { if (act && toastEl.matches(':hover,:focus-within')) { toastT = setTimeout(off, 1500); return; } toastEl.classList.remove('is-in'); }; toastT = setTimeout(off, ms);
};

/* ---------------- layers (sheet / drawer) ---------------- */
let layer = null, lastFocus = null;
/* in the versions with v.backLayers the browser's Back (or the phone's gesture) closes what is open over the page instead of leaving it.
   Opening adds one entry to the history with the same address; closing in any other way takes it out again */
let panelShut = null;
const mine = () => { try { return !!(history.state && history.state.dtLayer); } catch (e) { return false; } };
const hold = () => { if (!current || !current.backLayers || mine()) return; try { history.scrollRestoration = 'manual'; history.pushState({ dtLayer: 1 }, '', location.href); } catch (e) {} };
const letGo = () => setTimeout(() => { if (!layer && !panelShut && mine()) history.back(); }, 0);
/* the same for a panel that lives inside the page: fn closes it; null when it was closed */
DT.holdBack = (fn, was) => { if (!fn && was && panelShut !== was) return; panelShut = fn || null; if (fn) hold(); else letGo(); }; /* was: only if it is still the one that holds it */
window.addEventListener('popstate', () => { if (mine()) return; try { history.scrollRestoration = 'auto'; } catch (e) {} if (layer) DT.closeLayer(); else if (panelShut) { const f = panelShut; panelShut = null; f(); } });
/* the control of a coffee's card, where the focus goes when the card was drawn again */
/* a coffee can stand in several places of a page (a shelf per flavour): the one that was opened if it is in sight, another in sight, or the first that is drawn */
let cameFrom = null; document.addEventListener('click', (ev) => { const c = ev.target.closest && ev.target.closest('[data-lotcard]'); if (c) { const b = c.closest('[data-x-block]'); cameFrom = b && b.getAttribute('data-x-block'); } }, true);
const cardOf = (id) => { const xs = [...document.querySelectorAll(`#dt-main [data-lotcard="${id}"]`)]; const near = (x) => { const r = x.getBoundingClientRect(); return r.height > 0 && r.bottom > 0 && r.top < window.innerHeight; }; const c = (xs.length > 1 && (xs.find((x) => near(x) && cameFrom && x.closest(`[data-x-block="${CSS.escape(cameFrom)}"]`)) || xs.find(near) || xs.find((x) => x.getClientRects().length))) || xs[0] || document.querySelector(`#dt-main [data-dt-lot="${id}"]`); return c && !c.matches('button,a[href],input,select') ? c.querySelector('button:not([disabled]),a[href]') || c : c; };
const focusOn = (el) => { if (!el) return; if (!el.matches('button,a[href],input,select,textarea') && !el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); try { el.focus({ preventScroll: true }); } catch (e) {} };
DT.closeLayer = () => {
  if (!layer) return;
  const l = layer; layer = null; letGo();
  if (l._onClose) try { l._onClose(); } catch (e) { console.error(e); }
  l.classList.remove('is-in');
  document.documentElement.classList.remove('dt-lock');
  setTimeout(() => l.remove(), 220);
  /* stock changed while a sheet was open (an order, a simulated answer): redraw the page underneath */
  if (stockDirty) {
    stockDirty = false; const y = window.scrollY;
    /* the redraw replaces the control that opened the sheet: remember its lot so focus can return to it */
    const card = lastFocus && lastFocus.closest ? lastFocus.closest('[data-lotcard]') : null;
    const lotId = card ? card.getAttribute('data-lotcard') : (lastFocus && lastFocus.getAttribute ? lastFocus.getAttribute('data-dt-lot') : null);
    DT.refresh(); DT.jump(y);
    if (lotId && !(lastFocus && document.contains(lastFocus))) {
      const again = cardOf(lotId); if (again) { lastFocus = again; if (!again.matches('button,a[href],input,select') && !again.hasAttribute('tabindex')) again.setAttribute('tabindex', '-1'); }
    }
  }
  if (lastFocus && lastFocus.focus && document.contains(lastFocus)) try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
};
DT.layer = (html, o = {}) => {
  if (layer) { if (layer._onClose) try { layer._onClose(); } catch (e) {} layer.remove(); layer = null; } else lastFocus = document.activeElement;
  if (toastEl && toastEl.classList.contains('has-act')) toastEl.classList.remove('is-in');
  const el = document.createElement('div');
  el.className = 'dtv dt-layer' + (o.side ? ' dt-layer--right' : '');
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
  if (o.label) el.setAttribute('aria-label', o.label);
  el.innerHTML = `<div class="dt-panel${o.small ? ' dt-panel--sm' : ''}">${html}</div>`;
  el.addEventListener('click', (e) => {
    if (e.target === el || e.target.closest('[data-dt-close]')) { e.preventDefault(); DT.closeLayer(); return; }
    /* a link to another page takes the place of the entry the layer added, so Back from there is one press */
    const a = e.target.closest('a[href^="#v"]'); if (a && mine() && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); location.replace(a.getAttribute('href')); }
  });
  if (o.onClose) el._onClose = o.onClose;
  document.body.appendChild(el);
  document.documentElement.classList.add('dt-lock');
  layer = el; hold();
  requestAnimationFrame(() => { el.classList.add('is-in'); const f = el.querySelector('[data-dt-autofocus]') || el.querySelector('.dt-x'); if (f) try { f.focus({ preventScroll: true }); } catch (e) {} });
  return el;
};
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && layer) DT.closeLayer(); });
const closeBtn = () => `<button type="button" class="dt-x" data-dt-close aria-label="${DT.esc(DT.t({ en: 'Close', es: 'Cerrar' }))}">${DT.icon('x')}</button>`;

/* ---------------- lot sheet ---------------- */
/* the open sheet's lot and options, mirrored in the address (#v01-es/lote/<id>/<format>/<size>) so links and language switches keep them */
DT.sheet = null;
const sheetHash = (st) => (st ? `/lote/${st.lot}/${st.format}/${st.size}` : '');
const setHash = (suffix) => { if (!currentId) return; try { history.replaceState(null, '', `#${currentId}-${DT.lang}${suffix || ''}`); } catch (e) {} };
const alertBlock = (l, g) => {
  const on = DT.hasAlert(l.id);
  return `<div class="dt-card dt-card--tight dt-alert" style="display:grid;gap:10px">
    <p class="dt-label">${DT.esc(DT.t({ en: 'Next harvest', es: 'Próxima cosecha' }))} · ${DT.esc(DT.t(l.opens))}</p>
    <p class="dt-text">${DT.esc(DT.t({ en: `It cannot be bought or reserved yet. When ${g.name} lists it with kilos and price, we let you know.`, es: `Todavía no se puede comprar ni reservar. Cuando ${g.name} lo publique con kilos y precio, te avisamos.` }))}</p>
    ${on ? `<p class="dt-text" role="status"><b style="color:var(--ink)">${DT.esc(DT.t({ en: 'Alert on.', es: 'Aviso activo.' }))}</b> ${DT.esc(DT.t({ en: 'We will write when it opens.', es: 'Te escribimos cuando abra.' }))}</p><p><button type="button" class="dt-link" data-dt-unalert="${l.id}">${DT.esc(DT.t({ en: 'Remove the alert', es: 'Quitar el aviso' }))}</button></p>`
      : `<form class="dt-alert__form" data-dt-alert="${l.id}" novalidate><label class="dt-field"><span>${DT.esc(DT.t({ en: 'Your email', es: 'Tu correo' }))}</span><input class="dt-input" type="email" name="email" autocomplete="email" inputmode="email" required placeholder="${DT.esc(DT.t({ en: 'you@email.com', es: 'tu@correo.com' }))}"></label><button class="dt-btn" type="submit" data-dt-autofocus>${DT.icon('bell')}${DT.esc(DT.t({ en: 'Notify me', es: 'Avísame' }))}</button><p class="dt-small dt-err" role="alert" hidden></p></form>`}
    <p class="dt-small">${DT.esc(DT.t({ en: 'No payment, no card, no reservation. Unsubscribe in one click.', es: 'Sin pago, sin tarjeta y sin reserva. Te das de baja con un clic.' }))}</p></div>`;
};
/* what the buyer picked on each coffee, for as long as the tab is open: going to see the farm and coming back finds the coffee as it was left.
   picks._ is the last choice on any coffee; only the versions with v.keepPick start the next coffee from it */
let picks = store.get('picks', {}) || {};
const savePick = (st) => { picks[st.lot] = { format: st.format, size: st.size, grind: st.grind }; picks._ = { format: st.format, grind: st.grind }; store.set('picks', picks); };
DT.lastPick = () => Object.assign({ format: 'roasted', grind: 'whole' }, picks._);
DT.keepFormat = (f) => { picks._ = Object.assign({ grind: 'whole' }, picks._, { format: f === 'green' ? 'green' : 'roasted' }); store.set('picks', picks); };
/* what was picked on a coffee, if it is in this format */
DT.pickOf = (id, format) => { const x = picks[id]; return x && x.format === format ? Object.assign({}, x) : null; };
/* o.quick = { head(l), foot(l), done(st) }: the short sheet to buy from a list. Same purchase box, same rules; it does not touch the address,
   remembers what was picked, and calls done() once it is in the cart */
DT.openLot = (id, o = {}) => {
  const quick = o.quick || null; const mark = (x) => { if (!quick) setHash(x); };
  const l = L[id]; if (!l) return;
  const g = G[l.grower]; const town = D.towns[g.town];
  const st = { lot: l.id, format: o.format === 'green' ? 'green' : 'roasted', size: o.size || '', grind: o.grind === 'ground' ? 'ground' : 'whole', qty: Math.max(1, Math.min(20, Number(o.qty) || 1)) };
  const sizesOf = (f) => (f === 'green' ? GS.sizes : RS.sizes);
  if (!sizesOf(st.format).some((x) => x.id === st.size)) st.size = st.format === 'green' ? 'k1' : 's12';
  let notice = o.notice || '';
  if (o.fromLink && !DT.isOpen(l)) notice = DT.isNext(l) ? DT.t({ en: 'You opened a purchase link, but this lot is from a coming harvest: it only takes alerts.', es: 'Abriste un enlace de compra, pero este lote es de una próxima cosecha: solo admite avisos.' }) : DT.t({ en: 'You opened a purchase link, but this lot is sold out.', es: 'Abriste un enlace de compra, pero este lote se agotó.' });
  const facts = () => [
    [DT.t({ en: 'Variety', es: 'Variedad' }), l.variety],
    [DT.t({ en: 'Process', es: 'Proceso' }), DT.t(l.process)],
    [DT.t({ en: 'SCA score', es: 'Puntaje SCA' }), DT.isNext(l) ? DT.t({ en: 'After cupping', es: 'Tras la catación' }) : DT.score(l)],
    [DT.t({ en: 'Altitude', es: 'Altura' }), DT.alt(l)],
    [DT.t({ en: 'Harvest', es: 'Cosecha' }), DT.t(l.harvest)],
    [DT.t({ en: 'Green available', es: 'Verde disponible' }), DT.isNext(l) ? DT.t({ en: 'Not picked yet', es: 'Aún sin recoger' }) : kgOf(DT.avail(l))]
  ];
  const html = quick ? `${closeBtn()}<div class="dt-lot dt-lot--quick">${quick.head(l)}<div data-dt-buy></div>${quick.foot ? quick.foot(l) : ''}</div>` : `${closeBtn()}<div class="dt-lot">
    <div class="dt-lot__img">${DT.pic(g.cover, DT.t(g.coverAlt), { eager: true, sizes: '(max-width:767px) 100vw, 400px' })}</div>
    <div class="dt-lot__body">
      <div><p class="dt-eyebrow">${DT.esc(g.name)}<span class="dt-dot">·</span>${DT.esc(town.name)}, Huila</p>
        <h2 class="dt-title dt-title--md" style="margin-top:6px">${DT.esc(DT.lotTitle(l))}</h2>
        <p class="dt-text" style="margin-top:6px">${DT.esc(DT.notesText(l))}</p></div>
      <dl class="dt-facts" data-dt-facts></dl>
      <div data-dt-stock style="display:grid;gap:8px"></div>
      <div data-dt-buy></div>
      ${DT.promise()}
      <p style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><a href="#" class="dt-link" data-dt-grower="${g.id}">${DT.esc(DT.t({ en: `All lots from ${g.name}`, es: `Todos los lotes de ${g.name}` }))}</a>${DT.sampleNote()}</p>
    </div></div>`;
  const el = DT.layer(html, { label: DT.lotTitle(l), onClose: () => { DT.sheet = null; mark(''); } });
  el._sheet = !quick;
  const buy = el.querySelector('[data-dt-buy]');
  const draw = () => {
    if (!quick) el.querySelector('[data-dt-facts]').innerHTML = facts().map((f) => `<div><dt>${DT.esc(f[0])}</dt><dd>${DT.esc(f[1])}</dd></div>`).join('');
    if (!quick) el.querySelector('[data-dt-stock]').innerHTML = DT.isNext(l) ? '' : `${DT.meter(l)}<p class="dt-left">${DT.esc(DT.statusText(l))}${DT.isOpen(l) && l.updated ? `<span class="dt-upd"> · ${DT.esc(DT.updatedText(l))} ${DT.esc(DT.t({ en: '(Colombia time)', es: '(hora de Colombia)' }))}</span>` : ''}</p>${DT.isOpen(l) && DT.isStale(l) ? `<p class="dt-small">${DT.esc(DT.staleText(l))}</p>` : ''}`;
    const warnP = () => (notice ? `<p class="dt-warn" role="status">${DT.icon('info')}<span>${DT.esc(notice)}</span></p>` : '');
    const note = warnP();
    if (!DT.isOpen(l)) {
      DT.sheet = null; mark('');
      if (DT.isNext(l)) { buy.innerHTML = note + alertBlock(l, g); return; }
      buy.innerHTML = `${note}<div class="dt-card dt-card--tight" style="display:grid;gap:10px"><p class="dt-text"><b style="color:var(--ink)">${DT.esc(DT.isPaused(l) ? DT.t({ en: 'This lot is paused while the farm checks its balance.', es: 'Este lote está en pausa mientras la finca revisa su saldo.' }) : DT.t({ en: 'This lot is sold out.', es: 'Este lote se agotó.' }))}</b> ${DT.esc(DT.t({ en: `Follow ${g.name} and we will tell you when they open the next one.`, es: `Sigue a ${g.name} y te avisamos cuando abra el siguiente.` }))}</p><button type="button" class="dt-btn" data-dt-follow="${g.id}">${DT.icon('bell')}${DT.esc(DT.isFollowing(g.id) ? DT.t({ en: 'Following', es: 'Siguiendo' }) : DT.t({ en: `Follow ${g.name}`, es: `Seguir a ${g.name}` }))}</button></div>`;
      return;
    }
    const free = DT.freeGrams(l);
    const sizes = sizesOf(st.format);
    const fitsSize = (sid) => gramsOf(st.format, sid) <= free;
    if (!fitsSize(st.size)) {
      const want = DT.sizeLabel(st.format, st.size);
      const alt = sizes.find((x) => fitsSize(x.id)) || null;
      notice = alt ? `${leftText(l, free)}${DT.t({ en: `: ${want} is not available, so we picked ${DT.sizeLabel(st.format, alt.id)}.`, es: `: ${want} no está disponible y elegimos ${DT.sizeLabel(st.format, alt.id)}.` })}`
        : `${leftText(l, free)}${DT.t({ en: `: no ${DT.t(D.formats[st.format].label).toLowerCase()} size fits. Try the other format or another lot.`, es: `: no alcanza para ningún tamaño en ${DT.t(D.formats[st.format].label).toLowerCase()}. Prueba el otro formato u otro lote.` })}`;
      if (alt) st.size = alt.id;
      st.qty = 1;
    }
    const need = gramsOf(st.format, st.size);
    const maxQty = Math.max(0, Math.min(20, Math.floor(free / need)));
    if (st.qty > maxQty) {
      /* opened with more units than the lot can give (a card's quantity, a shared link): say what fits */
      if (maxQty >= 1 && !notice) notice = `${leftText(l, free)}${DT.t({ en: `: enough for ${maxQty} × ${DT.sizeLabel(st.format, st.size)}.`, es: `: alcanza para ${maxQty} × ${DT.sizeLabel(st.format, st.size)}.` })}`;
      st.qty = Math.max(1, maxQty);
    }
    const can = fitsSize(st.size) && st.qty * need <= free;
    const sizeOpts = sizes.map((x) => {
      const ok = fitsSize(x.id);
      const p = DT.price(l, st.format, x.id);
      const lab = st.format === 'green' ? DT.kg(x.kg) : DT.t(x);
      const sub = !ok ? DT.t({ en: 'Not enough left', es: 'No alcanza' }) : st.format === 'green' ? (x.off ? DT.t({ en: `${DT.money(p)} · save ${Math.round(x.off * 100)}%`, es: `${DT.money(p)} · ahorra ${Math.round(x.off * 100)}%` }) : DT.money(p)) : `${DT.money(p)} · ${DT.lang === 'es' ? x.en : x.es}`;
      return `<button type="button" class="dt-opt" data-size="${x.id}" aria-pressed="${st.size === x.id}"${ok ? '' : ' disabled'}><b>${DT.esc(lab)}</b><span>${DT.esc(sub)}</span></button>`;
    }).join('');
    const total = DT.price(l, st.format, st.size) * st.qty;
    const note2 = warnP();
    const fmtNote = st.format === 'green' ? DT.t(D.formats.green.sub)
      : DT.t({ en: `Roasted to order in Huila · this bag uses ${DT.n(need)} g of the lot's green coffee`, es: `Tostado al pedido en el Huila · esta bolsa usa ${DT.n(need)} g del verde del lote` });
    buy.innerHTML = `<div style="display:grid;gap:14px">${note2}
      <div class="dt-seg" role="group" aria-label="${DT.esc(DT.t({ en: 'Format', es: 'Formato' }))}">${['roasted', 'green'].map((f) => `<button type="button" data-fmt="${f}" aria-pressed="${st.format === f}">${DT.esc(DT.t(D.formats[f].label))}</button>`).join('')}</div>
      <p class="dt-small" style="margin-top:-6px">${DT.esc(fmtNote)}</p>
      <div class="dt-opts">${sizeOpts}</div>
      ${st.format === 'green' ? `<p class="dt-small" style="margin-top:-4px">${DT.esc(DT.t({ en: `${GS.boxKg} kg boxes are quoted separately.`, es: `Las cajas de ${GS.boxKg} kg se cotizan aparte.` }))} <button type="button" class="dt-link" data-dt-quote="${l.id}">${DT.esc(DT.t({ en: 'Ask for a quote', es: 'Pedir cotización' }))}</button></p>` : ''}
      ${st.format === 'roasted' ? `<div class="dt-seg" role="group" aria-label="${DT.esc(DT.t({ en: 'Grind', es: 'Molienda' }))}">${RS.grinds.map((x) => `<button type="button" data-grind="${x.id}" aria-pressed="${st.grind === x.id}">${DT.esc(DT.t(x))}</button>`).join('')}</div>` : ''}
      <div class="dt-buy"><div class="dt-stepper"><button type="button" data-q="-1" aria-label="${DT.esc(DT.t({ en: 'One less', es: 'Uno menos' }))}"${st.qty <= 1 ? ' disabled' : ''}>${DT.icon('minus')}</button><output aria-live="polite">${st.qty}</output><button type="button" data-q="1" aria-label="${DT.esc(DT.t({ en: 'One more', es: 'Uno más' }))}"${(st.qty + 1) * need > free || st.qty >= 20 ? ' disabled' : ''}>${DT.icon('plus')}</button></div>
      <button type="button" class="dt-btn" data-add data-dt-autofocus${can ? '' : ' disabled'}>${DT.esc(DT.t({ en: 'Add to cart', es: 'Añadir al carrito' }))} · ${DT.money(total)}</button></div>
      <p class="dt-small">${DT.exTag(DT.t({ en: 'Example prices', es: 'Precios de ejemplo' }))} ${DT.esc(DT.t({ en: 'Each lot is paid separately; you see shipping and the total before authorizing.', es: 'Cada lote se paga aparte; ves el envío y el total antes de autorizar.' }))}</p></div>`;
    if (!quick) { DT.sheet = Object.assign({}, st); setHash(sheetHash(st)); }
    const again = () => { notice = ''; if (quick) savePick(st); const f = document.activeElement; const k = f && buy.contains(f) ? ['fmt', 'size', 'grind', 'q'].find((x) => f.hasAttribute(`data-${x}`)) : ''; const q = k ? `[data-${k}="${f.getAttribute(`data-${k}`)}"]` : ''; draw(); if (quick && q) { const b = buy.querySelector(`${q}:not([disabled])`) || buy.querySelector(k === 'q' ? '[data-q]:not([disabled])' : '[data-size][aria-pressed="true"]') || buy.querySelector('[data-size][aria-pressed="true"]'); if (b) b.focus({ preventScroll: true }); } };
    buy.querySelectorAll('[data-fmt]').forEach((b) => b.addEventListener('click', () => { if (st.format === b.dataset.fmt) return; st.format = b.dataset.fmt; st.size = st.format === 'green' ? 'k1' : 's12'; st.qty = 1; again(); }));
    buy.querySelectorAll('[data-size]').forEach((b) => b.addEventListener('click', () => { if (st.size === b.dataset.size) return; st.size = b.dataset.size; st.qty = 1; again(); }));
    buy.querySelectorAll('[data-grind]').forEach((b) => b.addEventListener('click', () => { st.grind = b.dataset.grind; again(); }));
    buy.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => { st.qty = Math.max(1, Math.min(20, st.qty + Number(b.dataset.q))); again(); }));
    const add = buy.querySelector('[data-add]');
    if (add) add.addEventListener('click', () => { DT.cart.add({ lot: l.id, format: st.format, size: st.size, grind: st.format === 'roasted' ? st.grind : '', qty: st.qty }); if (quick && quick.done) quick.done(Object.assign({}, st)); });
  };
  el.addEventListener('submit', (e) => {
    const f = e.target.closest('[data-dt-alert]'); if (!f) return;
    e.preventDefault();
    const inp = f.querySelector('input[type=email]'); const err = f.querySelector('.dt-err');
    if (!inp.value.trim() || !inp.checkValidity()) { err.hidden = false; err.textContent = DT.t({ en: 'Write a valid email so we can let you know.', es: 'Escribe un correo válido para poder avisarte.' }); inp.setAttribute('aria-invalid', 'true'); inp.focus(); return; }
    DT.setAlert(l.id, true);
    DT.toast(DT.t({ en: 'Prototype: nothing was sent. The alert is saved in this browser only; the real store emails you when the lot opens.', es: 'Prototipo: no se envió nada. El aviso queda solo en este navegador; la tienda real te escribe cuando abra el lote.' }), 4600);
    draw(); focusOn(buy.querySelector('[data-dt-unalert]'));
  });
  el.addEventListener('click', (e) => { const u = e.target.closest('[data-dt-unalert]'); if (!u) return; e.preventDefault(); DT.setAlert(u.getAttribute('data-dt-unalert'), false); DT.toast(DT.t({ en: 'Alert removed.', es: 'Aviso quitado.' })); draw(); focusOn(buy.querySelector('[data-dt-alert] [type=submit]')); });
  draw();
};

/* ---------------- lot page: a lot opens like any coffee of the shop, in the site's product format ----------------
   (.pdp in the shop stylesheet: back link, photo, name, price and sizes; description, notes and information complete it) */
let page = null, pageOff = null, backY = null;
/* a farm's own page (#v71-es/finca/<id>[/<entry>]), only in the versions that draw one with v.farmPage */
let fpage = null, farmY = null;
const farmHash = (p) => (p ? `/finca/${p.farm}${p.post ? `/${p.post}` : ''}` : '');
DT.farmHref = (id, post) => `#${currentId}-${DT.lang}${farmHash({ farm: id, post })}`;
const pageHash = (p) => (p ? `/lote/${p.lot}/${p.format}/${p.size}` : '');
const favLots = new Set(store.lget('favlots', []));
const PROC = {
  washed: { en: 'Fermented and washed with clean water, then dried slowly for a clean, bright cup.', es: 'Fermentado y lavado con agua limpia, y secado despacio para una taza limpia y brillante.' },
  honey: { en: 'Pulped and dried with part of its mucilage, which gives it body and sweetness.', es: 'Despulpado y secado con parte de su mucílago, lo que le da cuerpo y dulzor.' },
  natural: { en: 'Dried inside the whole cherry: that is where its ripe fruit and deep sweetness come from.', es: 'Secado dentro de la cereza entera: de ahí salen su fruta madura y su dulzor intenso.' }
};
DT.lotDesc = (l) => {
  const g = G[l.grower]; const town = D.towns[g.town].name; const p = PROC[String(l.process.en).toLowerCase()];
  const notes = DT.notes(l).map((x) => x.replace(/^(Expected|Esperado): /, '')).map((x) => x.charAt(0).toLowerCase() + x.slice(1));
  const list = notes.length > 1 ? `${notes.slice(0, -1).join(', ')} ${DT.t({ en: 'and', es: 'y' })} ${notes[notes.length - 1]}` : notes[0] || '';
  return DT.t({
    en: `${l.variety} grown at ${DT.alt(l)} at ${g.name}, in ${town}, Huila. ${p ? p.en : ''} ${DT.isNext(l) ? 'The farm expects' : 'In the cup:'} ${list}.`,
    es: `${l.variety} cultivado a ${DT.alt(l)} en ${g.name}, en ${town}, Huila. ${p ? p.es : ''} ${DT.isNext(l) ? 'La finca espera' : 'En taza:'} ${list}.`
  });
};
const heartIco = '<svg class="dt-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.2-4.5-7.2-9.8A3.9 3.9 0 0 1 12 7.9a3.9 3.9 0 0 1 7.2 2.3C19.2 15.5 12 20 12 20z"/></svg>';
const renderLot = (v, h) => {
  if (pageOff) { pageOff(); pageOff = null; }
  if (current && current.unmount) try { current.unmount(); } catch (e) { console.error(e); }
  current = v; currentId = v.id;
  if (!styleEl) { styleEl = document.createElement('style'); styleEl.id = 'dt-vcss'; document.head.appendChild(styleEl); }
  styleEl.textContent = scopeCss(v.css, v.id);
  const l = L[h.lot]; const g = G[l.grower]; const town = D.towns[g.town];
  const T = (en, es) => DT.t({ en, es }); const E = DT.esc;
  const same = !!page && page.lot === l.id;
  const sizesOf = (f) => (f === 'green' ? GS.sizes : RS.sizes);
  const was = picks[l.id] || {}; const last = (v.keepPick && picks._) || {}; const asked = h.format || last.format || '';
  const st = { lot: l.id, format: asked === 'green' ? 'green' : 'roasted', size: h.size || (v.keepPick && was.format === (asked || 'roasted') ? was.size : '') || '', grind: same ? page.grind : (last.grind || was.grind) === 'ground' ? 'ground' : 'whole', qty: same ? page.qty : DT.hand && DT.hand.lot === l.id ? DT.hand.qty : 1 }; DT.hand = null; /* DT.hand: the quantity that comes from a sheet with this same coffee */
  if (!sizesOf(st.format).some((x) => x.id === st.size)) st.size = st.format === 'green' ? 'k1' : 's12';
  let notice = '';
  /* the format came from another coffee and this one has no green left to sell: roasted, and it says so */
  if (!h.format && st.format === 'green' && DT.isOpen(l) && !GS.sizes.some((x) => gramsOf('green', x.id) <= DT.freeGrams(l))) { st.format = 'roasted'; st.size = 's12'; notice = T('There is not enough green of this coffee today: we show it roasted.', 'Hoy no alcanza el verde de este café: te lo mostramos tostado.'); }
  if (h.format && !same && !DT.isOpen(l)) notice = DT.isNext(l) ? T('You opened a purchase link, but this lot is from a coming harvest: it only takes alerts.', 'Abriste un enlace de compra, pero este lote es de una próxima cosecha: solo admite avisos.') : T('You opened a purchase link, but this lot is sold out.', 'Abriste un enlace de compra, pero este lote se agotó.');
  page = st;
  DT.keep('sel', g.id); // going back lands on this lot's farm
  const others = DT.lotsOf(g.id).filter((x) => x.id !== l.id);
  const more = others.length ? others : DT.openLots().filter((x) => x.id !== l.id).slice(0, 4);
  const info = [
    [T('Farm', 'Finca'), g.name], [T('Grower', 'Caficultor'), DT.t(g.person || g.who)], [T('Town', 'Municipio'), `${town.name}, Huila`],
    [T('Altitude', 'Altura'), DT.alt(l)], [T('Variety', 'Variedad'), l.variety], [T('Process', 'Proceso'), DT.t(l.process)],
    [T('Harvest', 'Cosecha'), DT.t(l.harvest)], [T('SCA score', 'Puntaje SCA'), DT.isNext(l) ? T('After cupping', 'Tras la catación') : DT.score(l)]
  ];
  const mini = (x) => `<li class="pdp__recent-item"><a class="pdp__recent-card" href="${DT.lotHref(x.id)}"><span class="pdp__recent-media">${DT.bag(x, { cls: 'pdp__recent-img' })}</span><span class="pdp__recent-name">${E(DT.lotTitle(x))}</span><span class="pdp__recent-price">${DT.prodPrice(x)}</span></a></li>`;
  const home = `#${v.id}-${DT.lang}`;
  slot().innerHTML = `<div class="dtv dt-pp" data-v="${E(v.id)}" id="dt-main"><div class="pdp-wrap">
    <a class="pdp__back" href="${home}"><span aria-hidden="true">←</span><span>${E(T('Direct Trade', 'Comercio directo'))} · ${E(g.name)}</span></a>
    <div class="pdp">
      <div class="pdp__media">${DT.bag(l, { eager: true, cls: 'pdp__img', alt: T(`Bag of ${DT.lotTitle(l)} coffee`, `Bolsa de café ${DT.lotTitle(l)}`) })}<span class="pp-phnote">${E(T('Sample photo', 'Foto de ejemplo'))}</span></div>
      <div class="pdp__info">
        <p class="pp-eyebrow">${E(l.name)}<span class="dt-dot">·</span>${E(g.name)}</p>
        <div class="pdp__header"><h1 class="pdp__name" id="pp-name" tabindex="-1">${E(DT.lotTitle(l))}</h1><button type="button" class="pdp__fav" data-pp-fav aria-pressed="${favLots.has(l.id)}" aria-label="${E(T('Save this coffee', 'Guardar este café'))}">${heartIco}</button></div>
        <p class="pdp__price" data-pp-price></p>
        <ul class="pp-notes" aria-label="${E(T('Tasting notes', 'Notas de taza'))}">${DT.notes(l).map((n) => `<li>${E(n)}</li>`).join('')}</ul>
        <div class="pp-stock" data-pp-stock></div>
        <div class="pp-buy" data-pp-buy></div>
        ${DT.promise()}
      </div>
    </div>
    <div class="pp-more">
      <section class="pp-sec"><h2 class="pdp__recent-title">${E(T('Description', 'Descripción'))}</h2><p class="pp-text">${E(DT.lotDesc(l))}</p><p class="pp-small">${DT.exTag()}${E(T('Sample description, price and kilos, to be replaced by what each farm lists.', 'Descripción, precio y kilos de muestra: se reemplazan por lo que publique cada finca.'))}</p></section>
      <section class="pp-sec"><h2 class="pdp__recent-title">${E(T('Tasting notes', 'Notas de taza'))}</h2><ul class="pp-cup">${DT.notes(l).map((n) => `<li>${E(n.replace(/^(Expected|Esperado): /, ''))}</li>`).join('')}</ul>${DT.isNext(l) ? `<p class="pp-small">${E(T('Expected notes: the lot is cupped once it is harvested.', 'Notas esperadas: el lote se cata cuando se coseche.'))}</p>` : ''}</section>
      <section class="pp-sec"><h2 class="pdp__recent-title">${E(T('Information', 'Información'))}</h2><dl class="pp-info">${info.map(([k, val]) => `<div><dt>${E(k)}</dt><dd>${E(val)}</dd></div>`).join('')}</dl></section>
    </div>
    <section class="pp-farm" aria-label="${E(T('Who grows it', 'Quién lo cultiva'))}">
      <span class="dt-photo pp-farm__ph">${DT.pic(g.portrait || g.cover, '', { sizes: '(max-width:767px) 100vw, 320px' })}</span>
      <div class="pp-farm__t"><p class="pdp__recent-title">${E(T('Who grows it', 'Quién lo cultiva'))}</p><p class="pp-farm__name">${E(g.name)}</p>
        <p class="pp-small">${E(DT.t(g.who))}<span class="dt-dot">·</span>${E(town.name)}, Huila<span class="dt-dot">·</span>${E(DT.galt(g))}</p>
        <p class="pp-text">${E(DT.t(g.story))}</p>
        <p class="pp-farm__act"><a class="pp-link" href="${v.farmPage ? DT.farmHref(g.id) : home}">${E(v.farmPage ? T('Meet the farm', 'Conocer la finca') : T('See the farm and its lots', 'Ver la finca y sus lotes'))}</a>${DT.followBtn(g.id)}</p></div>
    </section>
    <section class="pdp__recent"><h2 class="pdp__recent-title">${E(v.cafe ? (others.length ? T(`More coffees from ${g.name}`, `Más cafés de ${g.name}`) : T('Other coffees for today', 'Otros cafés para hoy')) : others.length ? T(`More lots from ${g.name}`, `Más lotes de ${g.name}`) : T('Other lots available today', 'Otros lotes disponibles hoy'))}</h2><ul class="pdp__recent-list">${more.map(mini).join('')}</ul></section>
  </div></div>`;
  const root = slot().querySelector('.dt-pp');
  const buy = $('[data-pp-buy]', root); const priceEl = $('[data-pp-price]', root); const stockEl = $('[data-pp-stock]', root);
  const setPageHash = () => { try { history.replaceState(history.state, '', `#${v.id}-${DT.lang}${DT.isOpen(l) ? pageHash(st) : `/lote/${l.id}`}`); } catch (e) {} };
  const li = (attrs, on, ok, main, sub) => `<li><button type="button" class="pdp__size" ${attrs} aria-pressed="${on}"${ok ? '' : ' disabled'}><b>${E(main)}</b>${sub ? `<small>${E(sub)}</small>` : ''}</button></li>`;
  const draw = (key) => {
    const act = document.activeElement; const had = buy.contains(act);
    const keyOf = (el) => ['data-fmt', 'data-size', 'data-grind', 'data-q'].map((n) => (el.hasAttribute(n) ? `[${n}="${el.getAttribute(n)}"]` : '')).find(Boolean) || (el.hasAttribute('data-add') ? '[data-add]' : '');
    if (had && !key) key = keyOf(act);
    /* a dialog is open over the page (the cart after «Añadir»): this redraw replaces the button the focus must return to */
    const back = !!layer && !!lastFocus && buy.contains(lastFocus); const backKey = back ? keyOf(lastFocus) : '';
    const reback = () => { if (!back) return; const n = backKey && buy.querySelector(backKey); lastFocus = (n && !n.disabled ? n : null) || buy.querySelector('[data-add]:not([disabled]),[data-size][aria-pressed="true"]') || $('#pp-name', root); };
    stockEl.innerHTML = DT.isNext(l) ? '' : `${DT.meter(l)}<p class="dt-left">${E(DT.statusText(l))}${DT.isOpen(l) && l.updated ? `<span class="pp-upd"> · ${E(DT.updatedText(l))} ${E(T('(Colombia time)', '(hora de Colombia)'))}</span>` : ''}</p>${DT.isOpen(l) && DT.isStale(l) ? `<p class="pp-small">${E(DT.staleText(l))}</p>` : ''}`;
    const warnP = () => (notice ? `<p class="dt-warn" role="status">${DT.icon('info')}<span>${E(notice)}</span></p>` : '');
    if (!DT.isOpen(l)) {
      priceEl.textContent = DT.isNext(l) ? T('Price when it opens', 'Precio al abrir') : DT.isPaused(l) ? T('Paused', 'En pausa') : T('Sold out', 'Agotado');
      buy.innerHTML = warnP() + (DT.isNext(l) ? alertBlock(l, g)
        : `<div class="dt-card dt-card--tight" style="display:grid;gap:10px"><p class="dt-text"><b style="color:var(--ink)">${E(DT.isPaused(l) ? T('This lot is paused while the farm checks its balance.', 'Este lote está en pausa mientras la finca revisa su saldo.') : T('This lot is sold out.', 'Este lote se agotó.'))}</b> ${E(T(`Follow ${g.name} and we will tell you when they open the next one.`, `Sigue a ${g.name} y te avisamos cuando abra el siguiente.`))}</p>${DT.followBtn(g.id, 'dt-btn')}</div>`);
      reback(); setPageHash(); if (v.onLot) v.onLot(root, l, st, { open: false }); return;
    }
    const free = DT.freeGrams(l); const sizes = sizesOf(st.format);
    const fitsSize = (sid) => gramsOf(st.format, sid) <= free;
    if (!fitsSize(st.size)) {
      const want = DT.sizeLabel(st.format, st.size); const alt = sizes.find((x) => fitsSize(x.id)) || null;
      notice = alt ? `${leftText(l, free)}${T(`: ${want} is not available, so we picked ${DT.sizeLabel(st.format, alt.id)}.`, `: ${want} no está disponible y elegimos ${DT.sizeLabel(st.format, alt.id)}.`)}`
        : `${leftText(l, free)}${T(`: no ${DT.t(D.formats[st.format].label).toLowerCase()} size fits. Try the other format or another lot.`, `: no alcanza para ningún tamaño en ${DT.t(D.formats[st.format].label).toLowerCase()}. Prueba el otro formato u otro lote.`)}`;
      if (alt) st.size = alt.id; st.qty = 1;
    }
    const need = gramsOf(st.format, st.size); const maxQty = Math.max(0, Math.min(20, Math.floor(free / need)));
    if (st.qty > maxQty) { if (maxQty >= 1 && !notice) notice = `${leftText(l, free)}${T(`: enough for ${maxQty} × ${DT.sizeLabel(st.format, st.size)}.`, `: alcanza para ${maxQty} × ${DT.sizeLabel(st.format, st.size)}.`)}`; st.qty = Math.max(1, maxQty); }
    const can = fitsSize(st.size) && st.qty * need <= free; const green = st.format === 'green';
    const unit = DT.price(l, st.format, st.size); const total = unit * st.qty;
    priceEl.innerHTML = `${DT.money(unit)} <small>· ${E(DT.sizeLabel(st.format, st.size))} · ${E(DT.t(D.formats[st.format].label).toLowerCase())}</small>`;
    const fmtOpts = ['roasted', 'green'].map((f) => li(`data-fmt="${f}"`, st.format === f, true, DT.t(D.formats[f].label), DT.t(D.formats[f].sub))).join('');
    const sizeOpts = sizes.map((x) => { const ok = fitsSize(x.id); const p = DT.price(l, st.format, x.id); return li(`data-size="${x.id}"`, ok && st.size === x.id, ok, green ? DT.kg(x.kg) : `${DT.t(x)} · ${DT.lang === 'es' ? x.en : x.es}`, !ok ? T('Not enough left', 'No alcanza') : green && x.off ? T(`${DT.money(p)} · save ${Math.round(x.off * 100)}%`, `${DT.money(p)} · ahorra ${Math.round(x.off * 100)}%`) : DT.money(p)); }).join('');
    const what = `${DT.lotTitle(l)}, ${DT.t(D.formats[st.format].label).toLowerCase()} ${DT.sizeLabel(st.format, st.size)}${st.qty > 1 ? ` ×${st.qty}` : ''}, ${DT.money(total)}`;
    buy.innerHTML = `${warnP()}
      <div class="pdp__sizes"><p class="pdp__sizes-label" id="pp-l-fmt">${E(T('Format', 'Formato'))}</p><ul class="pdp__sizes-list pp-two" role="group" aria-labelledby="pp-l-fmt">${fmtOpts}</ul></div>
      <div class="pdp__sizes"><p class="pdp__sizes-label" id="pp-l-size">${E(T('Size', 'Tamaño'))}</p><ul class="pdp__sizes-list" role="group" aria-labelledby="pp-l-size">${sizeOpts}</ul>
        ${green ? `<p class="pp-small" style="margin-top:10px">${E(T(`${GS.boxKg} kg boxes are quoted separately.`, `Las cajas de ${GS.boxKg} kg se cotizan aparte.`))} <button type="button" class="pp-link" data-dt-quote="${E(l.id)}">${E(T('Ask for a quote', 'Pedir cotización'))}</button></p>` : `<p class="pp-small" style="margin-top:10px">${E(T(`Roasted to order in Huila. This bag uses ${DT.n(need)} g of the lot's green coffee.`, `Tostado al pedido en el Huila. Esta bolsa usa ${DT.n(need)} g del verde del lote.`))}</p>`}</div>
      ${green ? '' : `<div class="pdp__sizes"><p class="pdp__sizes-label" id="pp-l-grind">${E(T('Grind', 'Molienda'))}</p><ul class="pdp__sizes-list" role="group" aria-labelledby="pp-l-grind">${RS.grinds.map((x) => li(`data-grind="${x.id}"`, st.grind === x.id, true, DT.t(x), '')).join('')}</ul></div>`}
      <div class="pp-add"><div class="dt-stepper"><button type="button" data-q="-1" aria-label="${E(T('One less', 'Uno menos'))}"${st.qty <= 1 ? ' disabled' : ''}>${DT.icon('minus')}</button><output aria-live="polite">${st.qty}</output><button type="button" data-q="1" aria-label="${E(T('One more', 'Uno más'))}"${(st.qty + 1) * need > free || st.qty >= 20 ? ' disabled' : ''}>${DT.icon('plus')}</button></div>
        <button type="button" class="pp-btn" data-add${can ? '' : ' disabled'} aria-label="${E(T(`Add to cart: ${what}`, `Añadir al carrito: ${what}`))}">${E(T('Add to cart', 'Añadir al carrito'))} · ${DT.money(total)}</button></div>
      <p class="pp-pay">${DT.icon('shield')}<span>${DT.exTag(T('Example prices', 'Precios de ejemplo'))}${E(T('Each lot is paid separately. You are charged only if the farm confirms.', 'Cada lote se paga aparte. Se cobra solo si la finca confirma.'))} ${E(T('You see the shipping cost before you pay; to the US it takes about 6 to 10 business days.', 'El envío se ve antes de pagar; a Estados Unidos llega en 6 a 10 días hábiles, aprox.'))}</span></p>`;
    setPageHash(); reback(); if (v.onLot) v.onLot(root, l, st, { open: true, can, total });
    if (had) { const n = key && buy.querySelector(key); const f = (n && !n.disabled ? n : null) || (/data-q/.test(key) && buy.querySelector('[data-q]:not([disabled])')) || buy.querySelector('[data-add]:not([disabled]),[data-size][aria-pressed="true"]'); if (f) try { f.focus({ preventScroll: true }); } catch (e) {} }
  };
  buy.addEventListener('click', (e) => {
    const b = e.target.closest('[data-fmt],[data-size],[data-grind],[data-q],[data-add]'); if (!b || b.disabled) return;
    const d = b.dataset; notice = '';
    const saved = () => { if (d.fmt || d.size || d.grind) savePick(st); };
    if (d.fmt) { if (st.format !== d.fmt) { st.format = d.fmt; st.size = st.format === 'green' ? 'k1' : 's12'; st.qty = 1; } draw(`[data-fmt="${d.fmt}"]`); }
    else if (d.size) { if (st.size !== d.size) { st.size = d.size; st.qty = 1; } draw(`[data-size="${d.size}"]`); }
    else if (d.grind) { st.grind = d.grind; draw(`[data-grind="${d.grind}"]`); }
    else if (d.q) { st.qty = Math.max(1, Math.min(20, st.qty + Number(d.q))); draw(`[data-q="${d.q}"]`); }
    else if ('add' in d) DT.cart.add({ lot: l.id, format: st.format, size: st.size, grind: st.format === 'roasted' ? st.grind : '', qty: st.qty });
    saved();
  });
  root.addEventListener('submit', (e) => {
    const f = e.target.closest('[data-dt-alert]'); if (!f) return;
    e.preventDefault();
    const inp = f.querySelector('input[type=email]'); const err = f.querySelector('.dt-err');
    if (!inp.value.trim() || !inp.checkValidity()) { err.hidden = false; err.textContent = T('Write a valid email so we can let you know.', 'Escribe un correo válido para poder avisarte.'); inp.setAttribute('aria-invalid', 'true'); inp.focus(); return; }
    DT.setAlert(l.id, true);
    DT.toast(T('Prototype: nothing was sent. The alert is saved in this browser only; the real store emails you when the lot opens.', 'Prototipo: no se envió nada. El aviso queda solo en este navegador; la tienda real te escribe cuando abra el lote.'), 4600);
    draw(); focusOn(buy.querySelector('[data-dt-unalert]'));
  });
  root.addEventListener('click', (e) => {
    const u = e.target.closest('[data-dt-unalert]');
    if (u) { e.preventDefault(); DT.setAlert(u.getAttribute('data-dt-unalert'), false); DT.toast(T('Alert removed.', 'Aviso quitado.')); draw(); focusOn(buy.querySelector('[data-dt-alert] [type=submit]')); return; }
    const fv = e.target.closest('[data-pp-fav]');
    if (fv) { const on = !favLots.has(l.id); if (on) favLots.add(l.id); else favLots.delete(l.id); store.lset('favlots', [...favLots]); fv.setAttribute('aria-pressed', String(on)); DT.toast(on ? T('Prototype: saved in this browser only.', 'Prototipo: guardado solo en este navegador.') : T('Removed from your saved coffees.', 'Quitado de tus cafés guardados.')); }
  });
  const onCart = () => { if (root.isConnected) draw(); };
  /* the balance or the price moved while the page is open: it says so and shows what is true now, the button included */
  let seen = DT.isOpen(l) ? DT.price(l, st.format, 's12') : 0;
  const onStock = () => {
    if (!root.isConnected) return; const now = DT.isOpen(l) ? DT.price(l, st.format, 's12') : 0;
    if (now && seen && now !== seen) notice = T(`The price changed: now ${DT.money(DT.price(l, st.format, st.size))}.`, `El precio cambió: ahora ${DT.money(DT.price(l, st.format, st.size))}.`);
    seen = now || seen; draw();
  };
  document.addEventListener('dt:cart', onCart); document.addEventListener('dt:stock', onStock);
  pageOff = () => { document.removeEventListener('dt:cart', onCart); document.removeEventListener('dt:stock', onStock); if (v.offLot) v.offLot(); };
  draw();
  document.dispatchEvent(new CustomEvent('dt:render', { detail: { id: v.id, lang: DT.lang, lot: l.id } }));
};

/* ---------------- grower sheet ---------------- */
DT.openGrower = (gid) => {
  const g = G[gid]; if (!g) return;
  const town = D.towns[g.town];
  const lots = DT.lotsOf(gid);
  const row = (l) => `<li style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;padding:14px 0;border-top:1px solid var(--line)">
      <div><p style="font:500 14.5px/1.3 Poppins,sans-serif">${DT.esc(DT.lotTitle(l))} ${DT.statusTag(l)}</p><p class="dt-small" style="margin-top:2px">${DT.esc(DT.notesText(l))}</p><p class="dt-left" style="margin-top:4px">${DT.esc(DT.stockLine(l))}</p></div>
      <button type="button" class="dt-btn dt-btn--sm${DT.isOpen(l) ? '' : ' dt-btn--ghost'}" data-dt-lot="${l.id}">${DT.isOpen(l) ? DT.esc(DT.priceFrom(l)) : DT.isNext(l) ? DT.icon('bell') + DT.esc(DT.t({ en: 'Notify me', es: 'Avísame' })) : DT.esc(DT.t({ en: 'View', es: 'Ver' }))}</button></li>`;
  const html = `${closeBtn()}<div class="dt-lot">
    <div class="dt-lot__img">${DT.pic(g.photo, DT.t(g.photoAlt), { eager: true, sizes: '(max-width:767px) 100vw, 400px' })}</div>
    <div class="dt-lot__body">
      <div><p class="dt-eyebrow">${DT.esc(town.name)}, Huila<span class="dt-dot">·</span>${DT.esc(DT.galt(g))}</p>
      <h2 class="dt-title dt-title--md" style="margin-top:6px">${DT.esc(g.name)}</h2>
      <p class="dt-small" style="margin-top:4px">${DT.esc(DT.t(g.who))}${g.farms ? '' : ` · ${DT.n(g.hectares)} ha`}</p></div>
      <p class="dt-text">${DT.esc(DT.t(g.story))}</p>
      <p style="font:400 16px/1.5 Poppins,sans-serif;color:var(--ink);padding-left:14px;border-left:2px solid var(--copper)">“${DT.esc(DT.t(g.quote))}”</p>
      <p class="dt-small">${DT.exTag(g.real ? DT.t({ en: 'Text to confirm', es: 'Texto por confirmar' }) : DT.t({ en: 'Example story', es: 'Historia de ejemplo' }))} ${DT.esc(g.real ? DT.t({ en: 'Story and quote to confirm with the family before publishing.', es: 'Historia y frase por confirmar con la familia antes de publicar.' }) : DT.t({ en: 'Sample farm, story and quote.', es: 'Finca, historia y frase de muestra.' }))}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button type="button" class="dt-btn dt-btn--sm dt-btn--ghost" data-dt-follow="${g.id}">${DT.icon('bell')}${DT.esc(DT.isFollowing(g.id) ? DT.t({ en: 'Following', es: 'Siguiendo' }) : DT.t({ en: 'Follow this farm', es: 'Seguir esta finca' }))}</button><span class="dt-small">${DT.esc(DT.t(g.responds))}</span></div>
      <ul style="margin-top:4px">${lots.map(row).join('')}</ul>
      ${DT.sampleNote()}
    </div></div>`;
  DT.layer(html, { label: g.name });
};

/* ---------------- cart: one group, one order and one payment per lot ---------------- */
const cart = DT.cart = { items: store.get('cart', []) };
const keyOf = (i) => [i.lot, i.format, i.size, i.grind || ''].join('|');
const lineGrams = (i) => gramsOf(i.format, i.size) * i.qty;
const lineDesc = (i) => [i.format === 'green' ? DT.t({ en: 'Green', es: 'Verde' }) : DT.t({ en: 'Roasted', es: 'Tostado' }), DT.sizeLabel(i.format, i.size), i.grind ? DT.t(RS.grinds.find((x) => x.id === i.grind)) : ''].filter(Boolean).join(' · ');
cart.count = () => cart.items.reduce((a, i) => a + i.qty, 0);
cart.total = () => cart.items.reduce((a, i) => a + DT.price(L[i.lot], i.format, i.size) * i.qty, 0);
cart.lots = () => [...new Set(cart.items.map((i) => i.lot))];
cart.linesOf = (id) => cart.items.filter((i) => i.lot === id);
cart.subtotal = (id) => cart.linesOf(id).reduce((a, i) => a + DT.price(L[i.lot], i.format, i.size) * i.qty, 0);
cart.save = () => { store.set('cart', cart.items); cart.badge(); document.dispatchEvent(new CustomEvent('dt:cart', { detail: { count: cart.count() } })); };
cart.badge = () => {
  $$('a[data-dt-cart]').forEach((a) => {
    let b = a.querySelector('.dt-badge');
    if (!b) { b = document.createElement('span'); b.className = 'dt-badge'; a.appendChild(b); }
    const c = cart.count(); b.textContent = c; b.hidden = !c;
    a.setAttribute('aria-label', !c ? DT.t({ en: 'Cart', es: 'Carrito' }) : DT.t({ en: `Cart, ${c} ${c === 1 ? 'coffee' : 'coffees'}`, es: `Carrito, ${c} ${c === 1 ? 'café' : 'cafés'}` }));
  });
};
/* what the store's server re-checks for one lot before any authorization: sale status, balance and price */
cart.check = (id) => {
  const l = L[id]; const lines = cart.linesOf(id);
  if (!l || !lines.length) return { ok: false, reason: 'empty' };
  if (DT.isNext(l)) return { ok: false, reason: 'next' };
  if (ledger.paused[l.id]) return { ok: false, reason: 'paused' };
  if (!DT.isOpen(l)) return { ok: false, reason: 'sold' };
  const need = lines.reduce((a, i) => a + lineGrams(i), 0); const avail = DT.avail(l);
  if (need > avail) return { ok: false, reason: 'short', need, avail };
  return { ok: true, need, avail, changed: lines.filter((i) => i.price != null && i.price !== DT.price(l, i.format, i.size)) };
};
const leftText = (x, free, exceptKey) => { const l = lotOf(x); const inCart = l ? Math.max(0, DT.avail(l) - DT.freeGrams(l, exceptKey)) : 0; return DT.t({ en: `${kgOf(Math.max(0, free))} of green left for you in this lot${inCart ? ` (you already have ${kgOf(inCart)} in your cart)` : ''}`, es: `Te quedan ${kgOf(Math.max(0, free))} de verde en este lote${inCart ? ` (ya tienes ${kgOf(inCart)} en el carrito)` : ''}` }); };
const shortMsg = (x, free, n, format, size, exceptKey) => `${leftText(x, free, exceptKey)}${DT.t({ en: `: not enough for ${n} × ${DT.sizeLabel(format, size)}.`, es: `: no alcanza para ${n} × ${DT.sizeLabel(format, size)}.` })}`;
cart.add = (o) => {
  const l = L[o.lot]; if (!l) return false;
  if (DT.isNext(l)) { DT.toast(DT.t({ en: 'This lot is from a coming harvest: it cannot be bought or reserved yet. Ask for an alert in its sheet.', es: 'Este lote es de una próxima cosecha: aún no se puede comprar ni reservar. Pide un aviso en su ficha.' }), 4200); return false; }
  if (!DT.isOpen(l)) { DT.toast(ledger.paused[l.id] ? DT.t({ en: 'This lot is paused while the farm checks its balance.', es: 'Este lote está en pausa mientras la finca revisa su saldo.' }) : DT.t({ en: 'This lot is sold out.', es: 'Este lote se agotó.' })); return false; }
  const format = o.format === 'green' ? 'green' : 'roasted';
  const sizes = format === 'green' ? GS.sizes : RS.sizes;
  const size = sizes.some((x) => x.id === o.size) ? o.size : sizes[0].id;
  const item = { lot: l.id, format, size, grind: format === 'green' ? '' : (o.grind === 'ground' ? 'ground' : 'whole'), qty: Math.max(1, Math.floor(o.qty || 1)), price: DT.price(l, format, size) };
  if (lineGrams(item) > DT.freeGrams(l)) { DT.toast(shortMsg(l, DT.freeGrams(l), item.qty, format, size), 4200); return false; }
  const k = keyOf(item); const ex = cart.items.find((i) => keyOf(i) === k);
  if (ex) ex.qty += item.qty; else cart.items.push(item);
  cart.save();
  if (o.silent) { DT.toast(DT.t({ en: `Added: ${l.name}`, es: `Añadido: ${l.name}` })); return true; }
  cart.open(k);
  return true;
};
cart.setQty = (k, q) => {
  const i = cart.items.find((x) => keyOf(x) === k); if (!i) return false;
  if (q > i.qty && !DT.fits(i.lot, i.format, i.size, q, k)) { DT.toast(shortMsg(i.lot, DT.freeGrams(i.lot, k), q, i.format, i.size, k), 4200); return false; }
  i.qty = q; if (i.qty <= 0) cart.items = cart.items.filter((x) => x !== i);
  cart.save(); return true;
};
cart.removeLot = (id) => { cart.items = cart.items.filter((x) => x.lot !== id); cart.save(); };

/* ---------------- orders: authorize per lot, charge only once and only if the farm confirms ---------------- */
const ST = {
  held: { en: 'Authorized · waiting for the farm', es: 'Autorizado · esperando a la finca' },
  captured: { en: 'Confirmed and charged', es: 'Confirmado y cobrado' },
  expired: { en: 'Expired · nothing charged', es: 'Vencido · no se cobró' },
  rejected: { en: 'The farm could not confirm · nothing charged', es: 'La finca no pudo confirmar · no se cobró' },
  failed: { en: 'The charge failed · nothing charged', es: 'Falló el cobro · no se cobró' },
  cancelled: { en: 'Cancelled · nothing charged', es: 'Cancelado · no se cobró' }
};
const loc = () => (DT.lang === 'es' ? 'es-CO' : 'en-US');
const fmtWhen = (ms) => new Date(ms).toLocaleString(loc(), { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });
const fmtDay = (ms) => new Date(ms).toLocaleDateString(loc(), { weekday: 'short', day: 'numeric', month: 'short' });
const addBiz = (ms, n) => { const d = new Date(ms); let k = 0; while (k < n) { d.setDate(d.getDate() + 1); const w = d.getDay(); if (w !== 0 && w !== 6) k++; } return d.getTime(); };
const prepDays = (lines) => (lines.some((i) => i.format === 'roasted') ? D.roastDays : D.packDays);
const orderDetail = (o) => ({
  held: DT.t({ en: `The farm confirms before ${fmtWhen(o.deadline)}. Your bank may show a hold; it is not a charge.`, es: `La finca confirma antes del ${fmtWhen(o.deadline)}. Tu banco puede mostrar una retención; no es un cobro.` }),
  captured: o.ship ? DT.t({ en: `Charged ${DT.money(o.amounts.total)} once. Estimated dispatch ${fmtDay(o.ship[0])} to ${fmtDay(o.ship[1])}, with tracking.`, es: `Cobrado ${DT.money(o.amounts.total)} una sola vez. Despacho estimado entre el ${fmtDay(o.ship[0])} y el ${fmtDay(o.ship[1])}, con guía.` }) : '',
  expired: DT.t({ en: 'The farm did not confirm within 24 h. We cancelled the authorization; your bank may take a few days to release it. The kilos went back to the lot.', es: 'La finca no confirmó en 24 h. Anulamos la autorización; tu banco puede tardar unos días en liberarla. Los kilos volvieron al lote.' }),
  rejected: DT.t({ en: 'The farm said it cannot ship this coffee. We cancelled the authorization and paused the lot until its balance is checked.', es: 'La finca avisó que no puede despachar este café. Anulamos la autorización y pausamos el lote hasta revisar su saldo.' }),
  failed: DT.t({ en: 'The farm confirmed, but the charge did not go through. Nothing was charged; roasting and shipping are stopped and we will write to you.', es: 'La finca confirmó, pero el cobro no pasó. No se cobró nada; detuvimos tueste y envío y te escribimos.' }),
  cancelled: DT.t({ en: 'You cancelled before the farm confirmed. We cancelled the authorization and the kilos went back to the lot.', es: 'Cancelaste antes de que la finca confirmara. Anulamos la autorización y los kilos volvieron al lote.' })
}[o.status] || '');
const simBtn = (o, act, t) => `<button type="button" class="dt-btn dt-btn--sm dt-btn--ghost" data-order="${o.id}" data-act="${act}">${DT.esc(DT.t(t))}</button>`;
const orderCard = (o) => {
  const l = L[o.lot]; const g = G[l.grower];
  const sims = o.status === 'held'
    ? `<details class="dt-sim"><summary>${DT.esc(DT.t({ en: 'Prototype · simulate the farm', es: 'Prototipo · simular a la finca' }))}</summary><div class="dt-sim__btns">${simBtn(o, 'confirm', { en: 'The farm confirms', es: 'La finca confirma' })}${simBtn(o, 'expire', { en: '24 h with no answer', es: 'Pasan 24 h sin respuesta' })}${simBtn(o, 'reject', { en: 'The farm cannot', es: 'La finca no puede' })}${simBtn(o, 'fail', { en: 'The charge fails', es: 'Falla el cobro' })}</div></details>
      <p><button type="button" class="dt-link" data-order="${o.id}" data-act="cancel">${DT.esc(DT.t({ en: 'Cancel this order', es: 'Cancelar este pedido' }))}</button></p>`
    : o.status === 'expired' ? `<details class="dt-sim"><summary>${DT.esc(DT.t({ en: 'Prototype · simulate the farm', es: 'Prototipo · simular a la finca' }))}</summary><div class="dt-sim__btns">${simBtn(o, 'late', { en: 'The farm answers late', es: 'La finca responde tarde' })}</div></details>` : '';
  return `<article class="dt-order is-${o.status}" data-order-id="${o.id}">
    <p class="dt-order__h"><b>${DT.esc(DT.t({ en: 'Order', es: 'Pedido' }))} ${DT.esc(o.id)}</b><span class="dt-price">${DT.money(o.amounts.total)}</span></p>
    <p class="dt-small">${DT.esc(DT.lotTitle(l))} · ${DT.esc(g.name)} · ${DT.esc(o.lines.map((i) => `${i.qty} × ${lineDesc(i)}`).join(', '))}</p>
    <p class="dt-order__st"><i aria-hidden="true"></i>${DT.esc(DT.t(ST[o.status]))}</p>
    <p class="dt-small">${DT.esc(orderDetail(o))}</p>${sims}</article>`;
};
/* every change of state goes through here: only an order on hold can move, so a charge or a release happens once */
DT.orderAction = (id, act) => {
  const o = ledger.orders.find((x) => x.id === id); if (!o) return false;
  if (act === 'late') { if (o.status === 'expired') DT.toast(DT.t({ en: 'Late answer: the order stays cancelled and nothing is charged.', es: 'Respuesta tardía: el pedido sigue anulado y no se cobra nada.' }), 4200); return false; }
  const next = { confirm: 'captured', expire: 'expired', reject: 'rejected', fail: 'failed', cancel: 'cancelled' }[act];
  if (!next) return false;
  if (o.status !== 'held') { DT.toast(DT.t({ en: 'This order was already settled; nothing changes.', es: 'Este pedido ya se resolvió; no cambia nada.' })); return false; }
  o.status = next; o.closedAt = Date.now();
  if (next === 'captured') { o.charged = o.amounts.total; const d = prepDays(o.lines); o.ship = [addBiz(o.closedAt, d), addBiz(o.closedAt, d + 2)]; }
  if (next === 'rejected') ledger.paused[o.lot] = true;
  saveLedger();
  return true;
};
DT.orders = () => ledger.orders.filter((o) => !o.external);

/* ---------------- cart drawer ---------------- */
const warnBox = (txt, actions = '') => `<div class="dt-warn" role="status">${DT.icon('info')}<div><p>${DT.esc(txt)}</p>${actions}</div></div>`;
cart.open = (justAdded) => {
  const reuse = layer && layer._cart;
  const el = reuse ? layer : DT.layer('', { side: true, label: DT.t({ en: 'Cart', es: 'Carrito' }) });
  el._cart = true;
  const panel = el.querySelector('.dt-panel');
  const group = (id) => {
    const l = L[id]; const g = G[l.grower]; const c = cart.check(id);
    const rows = cart.linesOf(id).map((i) => { const k = keyOf(i); return `<li class="dt-line${k === justAdded ? ' is-new' : ''}">${current && current.bagThumb ? DT.bag(L[i.lot]) : DT.pic(g.cover, '', { sizes: '64px' })}
      <div><p class="dt-line__t">${DT.esc(lineDesc(i))}</p><p class="dt-small">${DT.esc(DT.t({ en: `${DT.money(DT.price(l, i.format, i.size))} each · ${DT.n(gramsOf(i.format, i.size))} g of green`, es: `${DT.money(DT.price(l, i.format, i.size))} c/u · ${DT.n(gramsOf(i.format, i.size))} g de verde` }))}</p>
      <div class="dt-stepper dt-stepper--sm"><button type="button" data-cq="-1" data-k="${DT.esc(k)}" aria-label="${DT.esc(DT.t({ en: 'One less', es: 'Uno menos' }))}">${DT.icon('minus')}</button><output aria-live="polite">${i.qty}</output><button type="button" data-cq="1" data-k="${DT.esc(k)}" aria-label="${DT.esc(DT.t({ en: 'One more', es: 'Uno más' }))}"${DT.fits(l, i.format, i.size, i.qty + 1, k) ? '' : ' disabled'}>${DT.icon('plus')}</button></div></div>
      <p class="dt-price">${DT.money(DT.price(l, i.format, i.size) * i.qty)}</p></li>`; }).join('');
    const rm = `<button type="button" class="dt-link" data-rmlot="${l.id}">${DT.esc(DT.t({ en: 'Remove', es: 'Quitar' }))}</button>`;
    const warn = c.reason === 'next' ? warnBox(DT.t({ en: 'This lot is from a coming harvest. It cannot be paid or reserved; you can get an alert instead.', es: 'Este lote es de una próxima cosecha. No se puede pagar ni reservar; puedes pedir un aviso.' }), `<p class="dt-warn__act"><button type="button" class="dt-link" data-dt-lot="${l.id}">${DT.esc(DT.t({ en: 'Get an alert', es: 'Pedir aviso' }))}</button>${rm}</p>`)
      : c.reason === 'sold' ? warnBox(DT.t({ en: 'This lot sold out since you added it.', es: 'Este lote se agotó desde que lo añadiste.' }), `<p class="dt-warn__act">${rm}</p>`)
      : c.reason === 'paused' ? warnBox(DT.t({ en: 'This lot is paused while the farm checks its balance.', es: 'Este lote está en pausa mientras la finca revisa su saldo.' }), `<p class="dt-warn__act">${rm}</p>`)
      : c.reason === 'short' ? warnBox(DT.t({ en: `The balance changed: ${kgOf(c.avail)} of green left and your order needs ${kgOf(c.need)}. Lower the quantities to pay.`, es: `El saldo cambió: quedan ${kgOf(c.avail)} de verde y tu pedido necesita ${kgOf(c.need)}. Baja las cantidades para pagar.` }))
      : c.changed && c.changed.length ? warnBox(DT.t({ en: 'The price changed since you added it. You confirm the new total before authorizing.', es: 'El precio cambió desde que lo añadiste. Confirmas el nuevo total antes de autorizar.' })) : '';
    return `<section class="dt-group" data-lot-group="${l.id}">
      <p class="dt-eyebrow dt-group__from">${DT.icon('truck')}${DT.esc(DT.t({ en: `Ships from ${g.name}`, es: `Sale de ${g.name}` }))}<span class="dt-dot">·</span>${DT.esc(D.towns[g.town].name)}</p>
      <p class="dt-group__t">${DT.esc(DT.lotTitle(l))}<span class="dt-small"> · ${DT.esc(l.name)}</span></p>
      <p class="dt-left">${DT.esc(DT.stockLine(l))}</p>
      <ul>${rows}</ul>${warn}
      <div class="dt-group__pay"><p class="dt-text">${DT.esc(DT.t({ en: 'This lot', es: 'Este lote' }))} <b class="dt-price">${DT.money(cart.subtotal(id))}</b></p>
        <button type="button" class="dt-btn dt-btn--sm" data-pay="${l.id}"${c.ok ? '' : ' disabled'}>${DT.esc(DT.t({ en: 'Pay this lot', es: 'Pagar este lote' }))}</button></div></section>`;
  };
  const draw = () => {
    const lots = cart.lots(); const mine = DT.orders();
    const list = lots.length ? `<p class="dt-small dt-cart__note">${DT.esc(DT.t({ en: 'Each lot is paid separately. You see shipping and the total of each order before authorizing.', es: 'Cada lote se paga por separado. Verás el envío y el total de cada pedido antes de autorizar.' }))}</p>${lots.map(group).join('')}`
      : `<div class="dt-empty"><p class="dt-title dt-title--sm">${DT.esc(DT.t({ en: 'Your cart is empty', es: 'Tu carrito está vacío' }))}</p><p class="dt-text" style="margin-top:8px">${DT.esc(DT.t({ en: 'Pick a lot straight from the farm.', es: 'Elige un lote directo de la finca.' }))}</p></div>`;
    const orders = mine.length ? `<section class="dt-orders"><p class="dt-eyebrow">${DT.esc(DT.t({ en: 'Your orders', es: 'Tus pedidos' }))}</p>${mine.slice().reverse().map(orderCard).join('')}</section>` : '';
    panel.innerHTML = `<div class="dt-drawer__head"><p class="dt-title dt-title--sm">${DT.esc(DT.t({ en: 'Your cart', es: 'Tu carrito' }))}</p>${closeBtn()}</div>
      <div class="dt-drawer__list">${list}${orders}</div>
      <div class="dt-drawer__foot"><p class="dt-small">${DT.esc(DT.t(D.shipping))}</p><p class="dt-small" style="display:flex;gap:8px;color:var(--ink-2)">${DT.icon('shield')}<span>${DT.esc(DT.t(D.refund))}</span></p></div>`;
  };
  draw();
  if (!reuse) {
    el.addEventListener('click', (e) => {
      if (!el._cart) return;
      const q = e.target.closest('[data-cq]');
      if (q) { const k = q.dataset.k; const i = cart.items.find((x) => keyOf(x) === k); if (i) { cart.setQty(k, i.qty + Number(q.dataset.cq)); draw(); const back = panel.querySelector(`[data-cq="${q.dataset.cq}"][data-k="${CSS.escape(k)}"]`) || panel.querySelector('.dt-x'); if (back) back.focus({ preventScroll: true }); } return; }
      const rm = e.target.closest('[data-rmlot]'); if (rm) { cart.removeLot(rm.dataset.rmlot); draw(); const x = panel.querySelector('.dt-x'); if (x) x.focus(); return; }
      const pay = e.target.closest('[data-pay]'); if (pay) { DT.openCheckout(pay.dataset.pay); return; }
      const sim = e.target.closest('[data-order]'); if (sim) { const id = sim.dataset.order; DT.orderAction(id, sim.dataset.act); draw(); const card = panel.querySelector(`[data-order-id="${CSS.escape(id)}"]`); if (card) { card.setAttribute('tabindex', '-1'); card.focus({ preventScroll: false }); } }
    });
  }
  return el;
};

/* ---------------- pay one lot: who does what, destination, costs, dates, then authorize ---------------- */
/* one sum for the shipping, wherever it is shown */
const shipSum = (d, kg) => Math.round(d.ship.base + d.ship.perKg * Math.max(1, kg));
const orderKg = (lines) => lines.reduce((a, i) => a + (i.format === 'green' ? GS.sizes.find((x) => x.id === i.size).kg : RS.sizes.find((x) => x.id === i.size).net / 1000 + 0.06) * i.qty, 0);
const quote = (id, destId) => {
  const l = L[id]; const lines = cart.linesOf(id);
  const d = D.destinations.find((x) => x.id === destId) || D.destinations[0];
  const product = lines.reduce((a, i) => a + DT.price(l, i.format, i.size) * i.qty, 0);
  const kg = orderKg(lines);
  const hasGreen = lines.some((i) => i.format === 'green');
  const block = d.closed ? DT.t({ en: 'We do not ship to this destination yet.', es: 'Todavía no enviamos a este destino.' })
    : d.noGreen && hasGreen ? DT.t({ en: `Green coffee cannot be shipped to ${DT.t(d).split(' · ').pop()}. Roasted coffee can: change the format or remove the green.`, es: `El café verde no puede enviarse a ${DT.t(d).split(' · ').pop()}. El tostado sí: cambia el formato o quita el verde.` }) : '';
  const ship = d.closed ? 0 : shipSum(d, kg);
  const tax = d.closed ? 0 : Math.round(product * d.taxRate * 100) / 100;
  return { l, lines, d, product, ship, tax, total: Math.round((product + ship + tax) * 100) / 100, kg, block };
};
/* what it costs to send one line of a coffee to a destination, as the payment will say it */
DT.shipOf = (o, destId) => { const x = D.destinations.find((y) => y.id === destId) || D.destinations[0]; return { cost: x.closed ? 0 : shipSum(x, orderKg([o])), days: x.days, no: !!x.closed || (o.format === 'green' && !!x.noGreen) }; };
DT.openCheckout = (id, o = {}) => {
  const l = L[id]; if (!l || !cart.linesOf(id).length) return;
  const g = G[l.grower]; const town = D.towns[g.town];
  let dest = store.get('dest', 'us'); let accepted = false; let error = ''; let done = null;
  const el = DT.layer('', { small: true, label: DT.t({ en: 'Pay this lot', es: 'Pagar este lote' }) });
  el._checkout = id;
  const panel = el.querySelector('.dt-panel');
  const row = (k, v, cls = '') => `<div class="dt-sum__r${cls}"><dt>${DT.esc(k)}</dt><dd>${v}</dd></div>`;
  const who = (q) => `<dl class="dt-who">
      ${row(DT.t({ en: 'Grows', es: 'Cultiva' }), `${DT.esc(g.name)} · ${DT.esc(town.name)}, Huila`)}
      ${row(DT.t({ en: 'Sells and answers', es: 'Vende y atiende' }), DT.esc(DT.party('seller')))}
      ${q.lines.some((i) => i.format === 'roasted') ? row(DT.t({ en: 'Roasts to order', es: 'Tuesta al pedido' }), `${DT.esc(DT.party('roaster'))} · Huila`) : ''}
      ${row(DT.t({ en: 'Ships from Colombia', es: 'Despacha desde Colombia' }), DT.esc(DT.party('shipper')))}
      ${q.d.imp === 'included' ? row(DT.t({ en: 'Handles US import', es: 'Tramita la importación' }), DT.esc(DT.party('importer'))) : ''}</dl>`;
  const draw = () => {
    if (done) {
      const od = ledger.orders.find((x) => x.id === done);
      const rest = cart.lots().length;
      panel.innerHTML = `${closeBtn()}<div class="dt-pay" style="display:grid;gap:16px">
        <p class="dt-eyebrow">${DT.esc(DT.t({ en: 'Order', es: 'Pedido' }))} ${DT.esc(od.id)}</p>
        <h2 class="dt-title dt-title--md">${DT.esc(DT.t({ en: 'Authorized, not charged', es: 'Autorizado, sin cobrar' }))}</h2>
        <p class="dt-text">${DT.esc(DT.t({ en: `We told ${g.name}. If they confirm before ${fmtWhen(od.deadline)}, we charge ${DT.money(od.amounts.total)} once. If not, we cancel the authorization.`, es: `Avisamos a ${g.name}. Si confirma antes del ${fmtWhen(od.deadline)}, cobramos ${DT.money(od.amounts.total)} una sola vez. Si no, anulamos la autorización.` }))}</p>
        <p class="dt-small">${DT.esc(DT.t({ en: 'Prototype: no card was asked for and nothing was charged.', es: 'Prototipo: no se pidió ninguna tarjeta ni se cobró nada.' }))}</p>
        ${orderCard(od)}
        <div style="display:flex;gap:10px;flex-wrap:wrap">${rest ? `<button type="button" class="dt-btn" data-back>${DT.esc(DT.t({ en: `Back to the cart (${rest} ${rest === 1 ? 'lot' : 'lots'} left)`, es: `Volver al carrito (${rest} ${rest === 1 ? 'lote' : 'lotes'} más)` }))}</button>` : ''}<button type="button" class="dt-btn dt-btn--ghost" data-orders>${DT.esc(DT.t({ en: 'See my orders', es: 'Ver mis pedidos' }))}</button></div></div>`;
      return;
    }
    const q = quote(id, dest);
    const c = cart.check(id);
    const changed = c.ok && c.changed && c.changed.length;
    const canPay = c.ok && !q.block && (!changed || accepted);
    const prep = prepDays(q.lines);
    const now = Date.now();
    const deadline = now + 24 * 36e5;
    const ship0 = addBiz(now, prep), ship1 = addBiz(deadline, prep + 2);
    const d0 = addBiz(ship0, q.d.days ? q.d.days[0] : 6), d1 = addBiz(ship1, q.d.days ? q.d.days[1] : 10);
    const err = error || (!c.ok ? ({ next: DT.t({ en: 'This lot is from a coming harvest: it cannot be paid.', es: 'Este lote es de una próxima cosecha: no se puede pagar.' }), sold: DT.t({ en: 'This lot sold out.', es: 'Este lote se agotó.' }), paused: DT.t({ en: 'This lot is paused while the farm checks its balance.', es: 'Este lote está en pausa mientras la finca revisa su saldo.' }), short: DT.t({ en: `Only ${kgOf(c.avail || 0)} of green left; lower the quantities in the cart.`, es: `Solo quedan ${kgOf(c.avail || 0)} de verde; baja las cantidades en el carrito.` }) }[c.reason] || '') : '');
    panel.innerHTML = `${closeBtn()}<div class="dt-pay" style="display:grid;gap:18px">
      <div><p class="dt-eyebrow">${DT.esc(DT.t({ en: 'Pay this lot', es: 'Pagar este lote' }))}</p>
        <h2 class="dt-title dt-title--md" style="margin-top:6px">${DT.esc(DT.lotTitle(l))}</h2>
        <p class="dt-small" style="margin-top:4px">${DT.esc(l.name)} · ${DT.esc(q.lines.map((i) => `${i.qty} × ${lineDesc(i)}`).join(', '))}</p></div>
      ${who(q)}
      <label class="dt-field"><span>${DT.esc(DT.t({ en: 'Ship to', es: 'Enviar a' }))}</span><select class="dt-input" data-dest>${D.destinations.map((x) => `<option value="${x.id}"${x.id === dest ? ' selected' : ''}>${DT.esc(DT.t(x))}</option>`).join('')}</select></label>
      ${q.block ? `<p class="dt-warn" role="alert">${DT.icon('info')}<span>${DT.esc(q.block)}</span></p>` : `
      <dl class="dt-sum">
        ${row(DT.t({ en: 'Coffee', es: 'Café' }), DT.money(q.product))}
        ${row(DT.t({ en: `Shipping from Huila (${DT.n(q.kg, 1)} kg packed)`, es: `Envío desde el Huila (${DT.n(q.kg, 1)} kg empacado)` }), DT.money(q.ship))}
        ${row(DT.t({ en: 'Estimated sales tax', es: 'Impuestos estimados' }), DT.money(q.tax))}
        ${row(DT.t({ en: 'Import charges', es: 'Cargos de importación' }), q.d.imp === 'included' ? DT.esc(DT.t({ en: 'Included, nothing to pay on delivery', es: 'Incluidos, nada que pagar al recibir' })) : DT.esc(DT.t({ en: 'None', es: 'No aplican' })))}
        ${row(DT.t({ en: 'Total to authorize', es: 'Total a autorizar' }), `<b>${DT.money(q.total)}</b>`, ' is-total')}
      </dl>
      <p class="dt-small">${DT.exTag(DT.t({ en: 'Example amounts', es: 'Montos de ejemplo' }))} ${DT.esc(DT.t({ en: 'The real store calculates them with your address.', es: 'La tienda real los calcula con tu dirección.' }))}</p>
      <dl class="dt-who">
        ${row(DT.t({ en: 'Farm confirms', es: 'La finca confirma' }), DT.esc(DT.t({ en: `before ${fmtWhen(deadline)}`, es: `antes del ${fmtWhen(deadline)}` })))}
        ${row(DT.t({ en: 'Estimated dispatch', es: 'Despacho estimado' }), DT.esc(DT.t({ en: `${fmtDay(ship0)} to ${fmtDay(ship1)}`, es: `entre el ${fmtDay(ship0)} y el ${fmtDay(ship1)}` })))}
        ${row(DT.t({ en: 'Estimated delivery', es: 'Entrega estimada' }), DT.esc(DT.t({ en: `${fmtDay(d0)} to ${fmtDay(d1)}`, es: `entre el ${fmtDay(d0)} y el ${fmtDay(d1)}` })))}</dl>
      <p class="dt-text">${DT.esc(DT.t({ en: `Your bank may show a hold. We charge only if ${g.name} confirms before that time. If not, we cancel the authorization; your bank may take a few days to show it.`, es: `Tu banco puede mostrar una retención. Cobramos solo si ${g.name} confirma antes de esa hora. Si no, anulamos la autorización; tu banco puede tardar unos días en reflejarlo.` }))}</p>`}
      ${changed ? `<label class="dt-check"><input type="checkbox" data-accept${accepted ? ' checked' : ''}><span>${DT.esc(DT.t({ en: `The price changed since you added it (${c.changed.map((i) => `${DT.money(i.price)} → ${DT.money(DT.price(l, i.format, i.size))}`).join(', ')}). I accept the new total.`, es: `El precio cambió desde que lo añadiste (${c.changed.map((i) => `${DT.money(i.price)} → ${DT.money(DT.price(l, i.format, i.size))}`).join(', ')}). Acepto el nuevo total.` }))}</span></label>` : ''}
      <p class="dt-err dt-text" role="alert"${err ? '' : ' hidden'}>${DT.esc(err)}</p>
      <button type="button" class="dt-btn dt-btn--block" data-authorize data-dt-autofocus${canPay ? '' : ' disabled'}>${DT.esc(DT.t({ en: `Authorize ${DT.money(q.block ? 0 : q.total)}`, es: `Autorizar ${DT.money(q.block ? 0 : q.total)}` }))}</button>
      <p class="dt-small">${DT.esc(DT.t({ en: 'Prototype: no card is asked for and nothing is charged. Your other lots stay in the cart.', es: 'Prototipo: no se pide ninguna tarjeta ni se cobra nada. Tus otros lotes siguen en el carrito.' }))}</p>
      ${DT.sampleNote()}</div>`;
  };
  el.addEventListener('change', (e) => {
    if (e.target.matches('[data-dest]')) { dest = e.target.value; store.set('dest', dest); error = ''; draw(); const s2 = panel.querySelector('[data-dest]'); if (s2) s2.focus(); }
    if (e.target.matches('[data-accept]')) { accepted = e.target.checked; draw(); const a2 = panel.querySelector('[data-accept]'); if (a2) a2.focus(); }
  });
  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-back]') || e.target.closest('[data-orders]')) { cart.open(); return; }
    const sim = e.target.closest('[data-order]'); if (sim) { DT.orderAction(sim.dataset.order, sim.dataset.act); draw(); return; }
    if (!e.target.closest('[data-authorize]')) return;
    const r = DT.authorize(id, { dest, acceptPrice: accepted });
    if (!r.ok) {
      error = r.reason === 'short' ? DT.t({ en: `Meanwhile someone else paid for part of this lot: ${kgOf(r.check.avail)} of green left. Nothing was authorized.`, es: `Mientras tanto otra persona pagó parte de este lote: quedan ${kgOf(r.check.avail)} de verde. No se autorizó nada.` })
        : r.reason === 'sold' ? DT.t({ en: 'Meanwhile someone else paid for the last kilos of this lot. Nothing was authorized.', es: 'Mientras tanto otra persona pagó los últimos kilos de este lote. No se autorizó nada.' })
        : r.reason === 'next' ? DT.t({ en: 'This lot is from a coming harvest: it cannot be paid. Nothing was authorized.', es: 'Este lote es de una próxima cosecha: no se puede pagar. No se autorizó nada.' })
        : r.reason === 'paused' ? DT.t({ en: 'This lot was paused while the farm checks its balance. Nothing was authorized.', es: 'Este lote quedó en pausa mientras la finca revisa su saldo. No se autorizó nada.' })
        : r.message || DT.t({ en: 'Check the order before authorizing.', es: 'Revisa el pedido antes de autorizar.' });
      draw(); const er = panel.querySelector('.dt-err'); if (er) { er.setAttribute('tabindex', '-1'); er.focus(); }
      return;
    }
    done = r.order.id; draw();
    const h = panel.querySelector('h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
  });
  draw();
  if (o.note) DT.toast(o.note, 5200);
  return el;
};

/* the store's server at the moment of authorizing: checks again (someone may have paid the last kilo meanwhile), then holds the grams */
DT.authorize = (id, o = {}) => {
  const l = L[id]; const c = cart.check(id); const q = quote(id, o.dest || store.get('dest', 'us'));
  if (!c.ok) return { ok: false, reason: c.reason, check: c };
  if (q.block) return { ok: false, reason: 'dest', message: q.block };
  if (c.changed && c.changed.length && !o.acceptPrice) return { ok: false, reason: 'price', check: c };
  const now = Date.now();
  const od = { id: `JC-${1001 + ledger.seq++}`, lot: id, lines: cart.linesOf(id).map((i) => Object.assign({}, i, { price: DT.price(l, i.format, i.size) })), grams: c.need, dest: q.d.id, amounts: { product: q.product, ship: q.ship, tax: q.tax, total: q.total }, status: 'held', at: now, deadline: now + 24 * 36e5 };
  ledger.orders.push(od); saveLedger();
  cart.removeLot(id);
  return { ok: true, order: od };
};

/* ---------------- prototype: simulated events from outside this buyer ---------------- */
DT.sim = {
  setAvail(id, grams) { const l = L[id]; if (!l) return; ledger.adj[id] = grams - Math.round(l.kg0 * 1000) + heldG(id); saveLedger(); },
  otherBuyer(id, grams) { ledger.orders.push({ id: `EXT-${++ledger.seq}`, lot: id, grams, status: 'held', external: true, lines: [], amounts: { total: 0 } }); saveLedger(); },
  external(id, deltaGrams) { ledger.adj[id] = (ledger.adj[id] || 0) + deltaGrams; saveLedger(); },
  price(id, pct) { ledger.price[id] = pct; saveLedger(); },
  reset() { Object.assign(ledger, freshLedger()); cart.items = []; cart.save(); DT.alerts.clear(); store.lset('alerts', []); picks = {}; store.set('picks', picks); saveLedger(); }
};

/* ---------------- grower sign-up (discreet) ---------------- */
DT.openJoin = () => {
  const towns = ['Acevedo', 'Gigante', 'Pitalito', 'Garzón', 'La Plata', 'San Agustín', 'Suaza', 'Timaná', DT.t({ en: 'Another town', es: 'Otro municipio' })];
  const html = `${closeBtn()}<form class="dt-card" style="border-radius:16px;display:grid;gap:14px" novalidate>
    <p class="dt-eyebrow">${DT.esc(DT.t({ en: 'For growers and associations', es: 'Para caficultores y asociaciones' }))}</p>
    <h2 class="dt-title dt-title--md">${DT.esc(DT.t({ en: 'Offer your coffee', es: 'Ofrece tu café' }))}</h2>
    <p class="dt-text">${DT.esc(DT.t({ en: 'Tell us what you have. We cup a sample and, if it fits, we list your lots with your name and your photo. You only ship what sells.', es: 'Cuéntanos qué tienes. Catamos una muestra y, si encaja, publicamos tus lotes con tu nombre y tu foto. Solo envías lo que se vende.' }))}</p>
    <label class="dt-field"><span>${DT.esc(DT.t({ en: 'Your name', es: 'Tu nombre' }))}</span><input class="dt-input" name="n" autocomplete="name" required></label>
    <label class="dt-field"><span>${DT.esc(DT.t({ en: 'Farm or association', es: 'Finca o asociación' }))}</span><input class="dt-input" name="f" required></label>
    <label class="dt-field"><span>${DT.esc(DT.t({ en: 'Town', es: 'Municipio' }))}</span><select class="dt-input" name="t">${towns.map((t) => `<option>${DT.esc(t)}</option>`).join('')}</select></label>
    <label class="dt-field"><span>WhatsApp</span><input class="dt-input" name="w" type="tel" inputmode="tel" autocomplete="tel" placeholder="+57 3…" required></label>
    <label class="dt-field"><span>${DT.esc(DT.t({ en: 'What do you have ready? (variety, process, kg)', es: '¿Qué tienes listo? (variedad, proceso, kg)' }))}</span><textarea class="dt-input" name="c" rows="3" placeholder="${DT.esc(DT.t({ en: 'Caturra washed, 150 kg dry parchment', es: 'Caturra lavado, 150 kg en pergamino seco' }))}"></textarea></label>
    <button class="dt-btn dt-btn--block" type="submit">${DT.esc(DT.t({ en: 'Send', es: 'Enviar' }))}</button>
    <p class="dt-small">${DT.esc(DT.t({ en: 'No fee to list. Juanito keeps a commission only on what sells.', es: 'Publicar no cuesta. Juanito cobra una comisión solo sobre lo que se vende.' }))}</p></form>`;
  const el = DT.layer(html, { small: true, label: DT.t({ en: 'Offer your coffee', es: 'Ofrece tu café' }) });
  el.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); DT.closeLayer(); DT.toast(DT.t({ en: 'Prototype: nothing was sent. In the real site this form reaches Juanito by email and WhatsApp.', es: 'Prototipo: no se envió nada. En el sitio real este formulario le llega a Juanito por correo y WhatsApp.' }), 4600); });
};

/* ---------------- volume quote (audit D20): the 35 kg box is quoted, never added to the cart ---------------- */
DT.boxKg = GS.boxKg;
DT.boxFits = (x) => { const l = lotOf(x); return !!l && DT.isOpen(l) && DT.avail(l) >= GS.boxKg * 1000; };
DT.boxPrice = (x) => { const l = lotOf(x); return Math.round(GS.boxKg * l.green.perKg * (1 - GS.boxOff) * (1 + ((ledger.price && ledger.price[l.id]) || 0))); };
DT.openQuote = (id) => {
  const box = GS.boxKg; const lots = D.lots.filter(DT.boxFits);
  const pre = lots.some((l) => l.id === id) ? id : '';
  const title = DT.t({ en: `Quote ${box} kg boxes`, es: `Cotiza cajas de ${box} kg` });
  const html = `${closeBtn()}<form class="dt-card" style="border-radius:16px;display:grid;gap:14px" novalidate data-dt-quoteform>
    <p class="dt-eyebrow">${DT.esc(DT.t({ en: 'Green coffee · by volume', es: 'Café verde · por volumen' }))}</p>
    <h2 class="dt-title dt-title--md">${DT.esc(title)}</h2>
    <p class="dt-text">${DT.esc(DT.t({ en: `For cafés and roasters. A ${box} kg box does not go through the cart: Juanito Coffee answers with price, shipping and dates for your destination, and the farm confirms the coffee before any payment.`, es: `Para cafeterías y tostadores. La caja de ${box} kg no pasa por el carrito: Juanito Coffee te responde con precio, envío y fechas para tu destino, y la finca confirma el café antes de cualquier pago.` }))}</p>
    ${lots.length ? `<label class="dt-field"><span>${DT.esc(DT.t({ en: 'Lot', es: 'Lote' }))}</span><select class="dt-input" name="lot" required data-dt-autofocus><option value="">${DT.esc(DT.t({ en: 'Choose a lot', es: 'Elige un lote' }))}</option>${lots.map((l) => `<option value="${DT.esc(l.id)}"${l.id === pre ? ' selected' : ''}>${DT.esc(`${G[l.grower].name} · ${DT.lotTitle(l)} · ${kgOf(DT.avail(l))}`)}</option>`).join('')}</select></label>
    <label class="dt-field"><span>${DT.esc(DT.t({ en: 'Boxes', es: 'Cajas' }))}</span><select class="dt-input" name="n"></select></label>
    <p class="dt-small" data-dt-qref></p>
    <label class="dt-field"><span>${DT.esc(DT.t({ en: 'Destination city and country', es: 'Ciudad y país de destino' }))}</span><input class="dt-input" name="dest" autocomplete="off" placeholder="${DT.esc(DT.t({ en: 'Miami, United States', es: 'Miami, Estados Unidos' }))}"></label>
    <label class="dt-field"><span>${DT.esc(DT.t({ en: 'Your email', es: 'Tu correo' }))}</span><input class="dt-input" type="email" name="email" autocomplete="email" inputmode="email" required placeholder="${DT.esc(DT.t({ en: 'you@email.com', es: 'tu@correo.com' }))}"></label>
    <p class="dt-small dt-err" role="alert" hidden></p>
    <button class="dt-btn dt-btn--block" type="submit">${DT.esc(DT.t({ en: 'Ask for a quote', es: 'Pedir cotización' }))}</button>
    <p class="dt-small">${DT.esc(DT.t({ en: 'This is not an order: nothing is charged and no coffee is set aside.', es: 'No es un pedido: no se cobra nada ni se aparta café.' }))}</p>`
    : `<p class="dt-warn" role="status">${DT.icon('info')}<span>${DT.esc(DT.t({ en: `No lot has ${box} kg available today. Follow a farm to hear when it opens a new lot.`, es: `Hoy ningún lote tiene ${box} kg disponibles. Sigue a una finca para saber cuándo abre un lote nuevo.` }))}</span></p>
    <button class="dt-btn dt-btn--block" type="button" data-dt-close data-dt-autofocus>${DT.esc(DT.t({ en: 'Close', es: 'Cerrar' }))}</button>`}</form>`;
  const el = DT.layer(html, { small: true, label: title });
  const f = el.querySelector('form'); const sel = f.elements.lot; if (!sel) return el;
  const nSel = f.elements.n; const ref = f.querySelector('[data-dt-qref]'); const err = f.querySelector('.dt-err');
  const sync = () => {
    const l = L[sel.value]; const max = l ? Math.max(1, Math.min(10, Math.floor(DT.avail(l) / (box * 1000)))) : 1; const cur = Math.min(max, Number(nSel.value) || 1);
    nSel.innerHTML = Array.from({ length: max }, (_, i) => i + 1).map((n) => `<option value="${n}"${n === cur ? ' selected' : ''}>${DT.esc(DT.t({ en: `${n} ${n === 1 ? 'box' : 'boxes'} (${DT.kg(n * box)})`, es: `${n} ${n === 1 ? 'caja' : 'cajas'} (${DT.kg(n * box)})` }))}</option>`).join('');
    nSel.disabled = !l;
    ref.innerHTML = l ? `${DT.exTag(DT.t({ en: 'Example price', es: 'Precio de ejemplo' }))} ${DT.esc(DT.t({ en: `Reference: ${DT.money(DT.boxPrice(l))} per box (${Math.round(GS.boxOff * 100)}% less than the price per kilo), before shipping.`, es: `Referencia: ${DT.money(DT.boxPrice(l))} por caja (${Math.round(GS.boxOff * 100)}% menos que el precio por kilo), antes de envío.` }))}` : DT.esc(DT.t({ en: 'Choose a lot to see a reference price.', es: 'Elige un lote para ver un precio de referencia.' }));
  };
  sel.addEventListener('change', () => { sel.removeAttribute('aria-invalid'); err.hidden = true; sync(); });
  sync();
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const mail = f.elements.email; const bad = !sel.value ? sel : (!mail.value.trim() || !mail.checkValidity() ? mail : null);
    [sel, mail].forEach((x) => x.removeAttribute('aria-invalid'));
    if (bad) { err.hidden = false; err.textContent = bad === sel ? DT.t({ en: 'Choose the lot you want quoted.', es: 'Elige el lote que quieres cotizar.' }) : DT.t({ en: 'Write a valid email so we can answer you.', es: 'Escribe un correo válido para poder responderte.' }); bad.setAttribute('aria-invalid', 'true'); bad.focus(); return; }
    DT.closeLayer();
    DT.toast(DT.t({ en: 'Prototype: nothing was sent. In the real store this request reaches Juanito Coffee and the quote goes to your email.', es: 'Prototipo: no se envió nada. En la tienda real esta solicitud le llega a Juanito Coffee y la cotización va a tu correo.' }), 4600);
  });
  return el;
};

/* ---------------- hero (same markup as the site's category hero) ---------------- */
DT.hero = (o = {}) => {
  const img = o.img || 'green-mist';
  const alt = DT.t(o.alt || { en: 'Coffee hills in Huila, Colombia', es: 'Montañas cafeteras del Huila, Colombia' });
  const pre = DT.t(o.pretitle || { en: 'Straight from the grower', es: 'Directo del caficultor' });
  const title = DT.t({ en: 'Direct Trade', es: 'Comercio directo' });
  /* audit B: every version uses the same button, anchored to the first lot below the fixed header */
  const btn = o.button === false ? '' : `<div class="banner-buttons"><a class="banner-btn outline" href="#dt-lots">${DT.esc(DT.t(o.btn || { en: 'View lots', es: 'Ver lotes' }))}</a></div>`;
  return `<section class="banner-rounded dt-hero"><div class="banner-rounded-wrapper"><div class="banner-media"><div class="hidden md:block"><img alt="${DT.esc(alt)}" class="w-full h-auto block" fetchpriority="high" height="1000" src="img/${img}.jpg" width="2000"></div><div class="block md:hidden"><img alt="${DT.esc(alt)}" class="w-full h-auto block" fetchpriority="high" height="2100" src="img/m/${img}.jpg" width="1080"></div></div><div class="banner-content__wrapper"><div class="banner-content sticky"><p class="banner-pretitle">${DT.esc(pre)}</p><h1 class="banner-title">${DT.esc(title)}</h1>${btn}</div></div></div></section>`;
};

/* ---------------- shell language (header, footer, banners) ---------------- */
const I = window.DT_I18N || { header: {}, footer: {}, main: {} };
const shellText = [], shellAttr = [], shellLinks = [];
const collectShell = () => {
  const regions = [['header', $('header.elementor-location-header')], ['footer', $('footer.jf')], ['main', $('.jcht-app main.tienda')]];
  regions.forEach(([name, root]) => {
    if (!root) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement && n.parentElement.closest('#dt-slot,script,style') ? NodeFilter.FILTER_REJECT : (n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT)) });
    let n; while ((n = w.nextNode())) shellText.push({ n, en: n.nodeValue, d: I[name] });
    $$('[alt],[placeholder],[aria-label],[title]', root).forEach((el) => {
      if (el.closest('#dt-slot')) return;
      ['alt', 'placeholder', 'aria-label', 'title'].forEach((a) => { if (el.hasAttribute(a) && el.getAttribute(a).trim()) shellAttr.push({ el, a, en: el.getAttribute(a), d: I[name] }); });
    });
    $$('a[href^="https://juanitocoffee.com"]', root).forEach((a) => { if (!a.closest('#dt-slot')) shellLinks.push({ a, en: a.getAttribute('href') }); });
  });
};
const tr = (en, d) => { const k = en.trim(); const v = d && d[k]; return v ? en.replace(k, v) : en; };
const esHref = (h) => h.replace(/^https:\/\/juanitocoffee\.com\/(?!es\/)/, 'https://juanitocoffee.com/es/');
const applyShellLang = () => {
  const es = DT.lang === 'es';
  shellText.forEach((x) => { const v = es ? tr(x.en, x.d) : x.en; if (x.n.nodeValue !== v) x.n.nodeValue = v; });
  shellAttr.forEach((x) => x.el.setAttribute(x.a, es ? tr(x.en, x.d) : x.en));
  shellLinks.forEach((x) => x.a.setAttribute('href', es ? esHref(x.en) : x.en));
  document.documentElement.lang = es ? 'es-CO' : 'en-US';
  $$('.jc-idioma-pill .jc-ip-btn').forEach((b) => b.classList.toggle('on', b.getAttribute('data-dt-lang') === DT.lang));
  $$('.jc-lang-wrapper').forEach((w) => {
    const img = w.querySelector('.jc-lang-btn img'); if (img) { img.src = es ? 'img/flag-co.png' : 'img/flag-us.png'; img.alt = es ? 'Español' : 'English'; }
    const lab = w.querySelector('.jc-lang-btn span'); if (lab) lab.textContent = es ? 'ES' : 'EN';
    w.querySelectorAll('.jc-lang-dropdown a').forEach((a) => a.classList.toggle('jc-on', a.getAttribute('data-dt-lang') === DT.lang));
  });
  window.DT_LANG = DT.lang;
  if (typeof window.JMB_relang === 'function') try { window.JMB_relang(); } catch (e) {}
  if (typeof window.JMT_relang === 'function') try { window.JMT_relang(); } catch (e) {}
  cart.badge();
};

/* ---------------- versions + router ---------------- */
const M = DT.manifest = window.DT_MANIFEST || [];
const pending = {};
let current = null, currentId = null, styleEl = null;
DT.register = (v) => { DT.versions[v.id] = v; if (pending[v.id]) { pending[v.id].forEach((f) => f(v)); delete pending[v.id]; } };
const load = (id) => new Promise((res, rej) => {
  if (DT.versions[id]) return res(DT.versions[id]);
  (pending[id] = pending[id] || []).push(res);
  if ($(`script[data-v="${id}"]`)) return;
  const s = document.createElement('script'); s.src = `v/${id}.js`; s.dataset.v = id; s.onerror = () => rej(new Error('missing ' + id));
  document.body.appendChild(s);
});
const scopeCss = (css, id) => String(css || '').replace(/\.V(?![\w-])/g, `.dtv[data-v="${id}"]`);
const slot = () => $('#dt-slot');
const render = (v) => {
  if (current && current.unmount) try { current.unmount(); } catch (e) { console.error(e); }
  current = v; currentId = v.id; // before render(): DT.kept() reads this version's memory
  if (!styleEl) { styleEl = document.createElement('style'); styleEl.id = 'dt-vcss'; document.head.appendChild(styleEl); }
  styleEl.textContent = scopeCss(v.css, v.id);
  let body = '';
  try { body = v.render(DT); } catch (e) { console.error(e); body = `<div class="dt-sec"><p class="dt-text">Render error in ${DT.esc(v.id)}: ${DT.esc(e.message)}</p></div>`; }
  slot().innerHTML = DT.hero(v.hero || {}) + `<div class="dtv" data-v="${DT.esc(v.id)}" id="dt-main">${body}</div>`;
  const root = slot().querySelector('.dtv');
  $$('a[href^="http"]', root).forEach((a) => { a.target = '_blank'; a.rel = 'noopener'; });
  try { if (v.mount) v.mount(root, DT); } catch (e) { console.error(e); }
  /* the hero button "Ver lotes" lands on the first lot of the version */
  const firstLot = root.querySelector('[data-lotcard]') || root.querySelector('[data-dt-lot]');
  const firstCard = firstLot && (firstLot.closest('[data-lotcard]') || firstLot.closest('article,li') || firstLot);
  if (firstCard && !document.getElementById('dt-lots')) firstCard.id = 'dt-lots';
  document.dispatchEvent(new CustomEvent('dt:render', { detail: { id: v.id, lang: DT.lang } }));
};
/* v.farmPage(DT, grower, post) draws the page (its hero and its content); v.mountFarm wires it */
const renderFarm = (v, h) => {
  if (pageOff) { pageOff(); pageOff = null; }
  if (current && current.unmount) try { current.unmount(); } catch (e) { console.error(e); }
  current = v; currentId = v.id;
  if (!styleEl) { styleEl = document.createElement('style'); styleEl.id = 'dt-vcss'; document.head.appendChild(styleEl); }
  styleEl.textContent = scopeCss(v.css, v.id);
  const g = G[h.farm]; fpage = { farm: g.id, post: h.post || '' }; DT.keep('sel', g.id);
  const out = v.farmPage(DT, g, fpage.post);
  slot().innerHTML = `${out.hero}<div class="dtv" data-v="${DT.esc(v.id)}" id="dt-main">${out.body}</div>`;
  const root = slot().querySelector('#dt-main');
  if (v.mountFarm) try { v.mountFarm(root, DT, g, fpage.post); } catch (e) { console.error(e); }
  document.dispatchEvent(new CustomEvent('dt:render', { detail: { id: v.id, lang: DT.lang, farm: g.id } }));
};
DT.refresh = () => { if (!current) return; if (page && L[page.lot]) renderLot(current, page); else if (fpage && G[fpage.farm]) renderFarm(current, fpage); else render(current); };
const parseHash = () => {
  const m = /^#(v\d{2})(?:-(es|en))?(?:\/lote\/([\w~-]+)(?:\/(green|roasted)(?:\/(\w+))?)?|\/finca\/([\w~-]+)(?:\/([\w-]+))?)?$/.exec(location.hash || '');
  const first = (M[0] && M[0].id) || 'v01';
  return { id: m ? m[1] : first, lang: m && m[2] ? m[2] : 'es', lot: m && m[3] ? m[3] : null, format: m && m[4] ? m[4] : undefined, size: m && m[5] ? m[5] : undefined, farm: m && m[6] ? m[6] : null, post: m && m[7] ? m[7] : '' };
};
DT.go = (id, lang) => { location.hash = `#${id}-${lang || DT.lang}`; };
DT.setLang = (lang) => {
  if (lang !== 'es' && lang !== 'en') return;
  const keep = DT.sheet && layer && layer._sheet ? Object.assign({}, DT.sheet) : null;
  const pay = layer && layer._checkout; const inCart = layer && layer._cart;
  DT.lang = lang; applyShellLang();
  if (currentId) { try { history.replaceState(null, '', `#${currentId}-${lang}${page ? pageHash(page) : fpage ? farmHash(fpage) : sheetHash(keep)}`); } catch (e) {} }
  DT.refresh(); bar.draw();
  if (keep) DT.openLot(keep.lot, keep); else if (pay) DT.openCheckout(pay); else if (inCart) cart.open();
};
const route = async (scrollTop) => {
  const h = parseHash();
  const langChanged = h.lang !== DT.lang;
  DT.lang = h.lang;
  if (langChanged || !route.did) applyShellLang();
  route.did = true; panelShut = null;
  try {
    const v = await load(h.id);
    const was = page && page.lot; const wasFarm = fpage && fpage.farm;
    if (v.lotPage && h.lot && Object.hasOwn(L, h.lot)) {
      /* a lot opens as its own page; remember where the buyer was so "back" returns there */
      if (layer) DT.closeLayer();
      if (!page && !fpage && currentId === v.id) backY = window.scrollY;
      if (fpage) { farmY = { id: fpage.farm, y: window.scrollY }; fpage = null; }
      const first = !page || page.lot !== h.lot;
      renderLot(v, h);
      if (first) DT.jump(0);
      if (first && scrollTop) { const t = document.getElementById('pp-name'); if (t) try { t.focus({ preventScroll: true }); } catch (e) {} }
    } else if (v.farmPage && h.farm && Object.hasOwn(G, h.farm)) {
      /* the farm's own page. Back from one of its coffees it returns to where the reader was */
      if (layer) DT.closeLayer();
      if (!page && !fpage && currentId === v.id) backY = window.scrollY;
      const back = page && farmY && farmY.id === h.farm ? farmY.y : null; farmY = null; page = null;
      const samePage = fpage && fpage.farm === h.farm;
      renderFarm(v, h);
      if (back != null) { DT.jump(back); focusOn(cardOf(was)); }
      else { if (!samePage) DT.jump(0); if (v.landFarm) v.landFarm(slot().querySelector('#dt-main'), DT, h.post, !!scrollTop); }
    } else {
      const back = (page || fpage) && currentId === v.id ? backY : null;
      if (layer) DT.closeLayer();
      page = null; fpage = null; farmY = null; backY = null; if (pageOff) { pageOff(); pageOff = null; }
      render(v);
      if (h.lot && Object.hasOwn(L, h.lot)) DT.openLot(h.lot, { format: h.format, size: h.size, fromLink: true });
      /* back in the list: the same place, and the focus on what was opened from it */
      if (back != null) { DT.jump(back); focusOn(was ? cardOf(was) : [...document.querySelectorAll('#dt-main a[href]')].find((a) => a.getAttribute('href') === DT.farmHref(wasFarm))); } else if (scrollTop) DT.jump(0);
    }
  } catch (e) { console.error(e); page = null; slot().innerHTML = DT.hero({}) + `<div class="dtv" data-v="none"><div class="dt-sec"><div class="dt-wrap dt-card dt-center"><p class="dt-title dt-title--md">${DT.esc(DT.t({ en: 'This version is not ready yet', es: 'Esta versión aún no está lista' }))}</p></div></div></div>`; currentId = h.id; current = null; }
  onScroll();
  bar.draw();
};

/* ---------------- version bar (prototype chrome) ---------------- */
const favs = new Set(store.lget('favs', []));
const bar = { el: null, sheet: null, tab: 'list' };
const nameOf = (m) => (m ? (m.name && (m.name.es || m.name.en)) || m.id : '');
const ideaOf = (m) => (m ? (m.idea && (m.idea.es || m.idea.en)) || '' : '');
bar.build = () => {
  const wrap = document.createElement('div'); wrap.className = 'dtv dt-chrome';
  wrap.innerHTML = `<nav class="vb" aria-label="Versiones del prototipo"><div class="vb__row">
      <button type="button" data-vb="prev" aria-label="Versión anterior">‹</button>
      <button type="button" class="vb__now" data-vb="open" aria-haspopup="dialog"><span class="vb__name"></span><span class="vb__idea"></span></button>
      <div class="vb__keys" role="group" aria-label="Ir a la versión"></div>
      <button type="button" class="vb__lang" data-vb="lang" aria-label="Cambiar idioma"></button>
      <button type="button" data-vb="open" aria-label="Ver todas las versiones">☰</button>
      <button type="button" data-vb="next" aria-label="Versión siguiente">›</button>
    </div></nav>
    <div class="vb-sheet" hidden role="dialog" aria-modal="true" aria-label="Formas y pruebas"><div class="vb-sheet__box"></div></div>`;
  document.body.appendChild(wrap);
  document.body.classList.add('dt-has-bar');
  bar.el = wrap.querySelector('.vb'); bar.sheet = wrap.querySelector('.vb-sheet');
  wrap.addEventListener('click', (e) => {
    const b = e.target.closest('[data-vb]');
    if (e.target === bar.sheet) { bar.close(); return; }
    if (!b) return;
    const a = b.dataset.vb; const i = M.findIndex((m) => m.id === currentId);
    if (a === 'prev' && M.length) DT.go(M[(i - 1 + M.length) % M.length].id);
    else if (a === 'next' && M.length) DT.go(M[(i + 1) % M.length].id);
    else if (a === 'open') bar.open();
    else if (a === 'close') bar.close();
    else if (a === 'lang') DT.setLang(DT.lang === 'es' ? 'en' : 'es');
    else if (a === 'go') { bar.close(); DT.go(b.dataset.id); }
    else if (a === 'fav') { const id = b.dataset.id; if (favs.has(id)) favs.delete(id); else favs.add(id); store.lset('favs', [...favs]); bar.drawSheet(); bar.draw(); }
    else if (a === 'tab') { bar.tab = b.dataset.tab; bar.drawSheet(); }
    else if (a === 'scen') { bar.close(); const sc = DT.scenarios[Number(b.dataset.i)]; if (sc) try { sc.run(); } catch (err) { console.error(err); DT.toast('La prueba falló: ' + err.message); } }
    else if (a === 'copy') { const G3 = window.DT_GOAL || {}; const txt = b.dataset.src === 'prompt' ? (G3.prompt || '') : b.dataset.src === 'goal' ? (G3.goalText || '') : bar.pickText(); const done = () => { b.textContent = 'Copiado'; setTimeout(() => (b.textContent = b.dataset.label), 1600); }; try { navigator.clipboard.writeText(txt).then(done, () => DT.toast('No se pudo copiar: selecciona el texto y cópialo a mano.')); } catch (err) { DT.toast('No se pudo copiar: selecciona el texto y cópialo a mano.'); } }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !bar.sheet.hidden) bar.close();
    if (layer || !bar.sheet.hidden || e.defaultPrevented) return;
    /* arrows on a control inside the page (a strip of farms, tabs, answer chips) belong to that control, not to the version bar */
    if (e.target && e.target.closest && e.target.closest('#dt-main')) return;
    const tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    const i = M.findIndex((m) => m.id === currentId);
    if (e.key === 'ArrowRight' && M.length) DT.go(M[(i + 1) % M.length].id);
    if (e.key === 'ArrowLeft' && M.length) DT.go(M[(i - 1 + M.length) % M.length].id);
  });
};
/* purchase tests from the audit (G2, G3, G5), one tap each. Prototype chrome, Spanish only like the rest of the bar */
const kgT = (g) => kgOf(g);
DT.scenarios = [
  { t: 'Quedan 4 kg de verde', d: 'Enlace antiguo a 5 kg de un lote con 4 kg: 5 y 10 kg se bloquean; 1 kg, 12 oz y 2 lb siguen.', run: () => { DT.sim.reset(); DT.sim.setAvail('elm-pink-washed', 4000); if (current && current.lotPage) location.hash = DT.lotHref('elm-pink-washed', { format: 'green', size: 'k5' }); else DT.openLot('elm-pink-washed', { format: 'green', size: 'k5', fromLink: true }); } },
  { t: 'Dos compradores, un último kilo', d: 'Abres el pago con el último kilo; otra persona paga antes. Al autorizar no se cobra nada.', run: () => { DT.sim.reset(); DT.sim.setAvail('nar-gesha-natural', 1000); cart.add({ lot: 'nar-gesha-natural', format: 'green', size: 'k1', qty: 1, silent: true }); DT.openCheckout('nar-gesha-natural'); DT.sim.otherBuyer('nar-gesha-natural', 1000); DT.toast('Prueba: otra persona acaba de pagar el último kilo. Pulsa «Autorizar».', 5600); } },
  { t: 'La finca vendió por fuera', d: 'Tienes 10 kg en el carrito; la finca reporta una venta fuera de la tienda y quedan 6 kg.', run: () => { DT.sim.reset(); DT.sim.setAvail('vb-caturra-washed', 12000); cart.add({ lot: 'vb-caturra-washed', format: 'green', size: 'k10', qty: 1, silent: true }); DT.sim.external('vb-caturra-washed', -6000); cart.open(); } },
  { t: 'Dos fincas: una confirma, otra vence', d: 'Dos lotes de fincas distintas, cada uno con su pedido. Solo se cobra el que la finca confirma.', run: () => { DT.sim.reset(); cart.add({ lot: 'mir-castillo-honey', format: 'roasted', size: 's12', qty: 2, silent: true }); cart.add({ lot: 'vb-caturra-washed', format: 'green', size: 'k5', qty: 1, silent: true }); const a = DT.authorize('mir-castillo-honey'); const b = DT.authorize('vb-caturra-washed'); if (a.ok) DT.orderAction(a.order.id, 'confirm'); if (b.ok) DT.orderAction(b.order.id, 'expire'); cart.open(); } },
  { t: 'Cancelar dos veces', d: 'Un pedido autorizado se cancela dos veces: el saldo vuelve una sola vez.', run: () => { DT.sim.reset(); const id = 'esp-bourbon-washed'; cart.add({ lot: id, format: 'green', size: 'k10', qty: 1, silent: true }); const a0 = DT.avail(id); const r = DT.authorize(id); const a1 = DT.avail(id); DT.orderAction(r.order.id, 'cancel'); const a2 = DT.avail(id); DT.orderAction(r.order.id, 'cancel'); const a3 = DT.avail(id); cart.open(); DT.toast(`Saldo ${kgT(a0)} → con el pedido ${kgT(a1)} → al cancelar ${kgT(a2)} → al cancelar otra vez ${kgT(a3)}.`, 7000); } },
  { t: 'Enlace antiguo a una próxima cosecha', d: 'Un enlace de compra de 5 kg de verde a un lote futuro abre solo el aviso.', run: () => { DT.sim.reset(); location.hash = `#${currentId}-${DT.lang}/lote/mir-tabi-next/green/k5`; } },
  { t: 'Carrito restaurado', d: 'Un carrito guardado con un lote futuro, uno agotado y uno disponible: solo se puede pagar el disponible.', run: () => { DT.sim.reset(); cart.items = [{ lot: 'vb-honey-next', format: 'green', size: 'k5', grind: '', qty: 1, price: 109 }, { lot: 'elm-pink-natural', format: 'roasted', size: 's12', grind: 'whole', qty: 2, price: 28 }, { lot: 'esp-bourbon-washed', format: 'roasted', size: 's2lb', grind: 'ground', qty: 1, price: 45 }]; cart.save(); cart.open(); } },
  { t: 'Cambió el precio', d: 'El precio sube después de añadir: hay que aceptar el nuevo total antes de autorizar.', run: () => { DT.sim.reset(); cart.add({ lot: 'esp-bourbon-washed', format: 'roasted', size: 's12', qty: 2, silent: true }); DT.sim.price('esp-bourbon-washed', 0.1); DT.openCheckout('esp-bourbon-washed'); } },
  { t: DT.scale ? 'Volver a las 5 fincas de ejemplo' : 'Escala: 50 fincas ficticias', d: DT.scale ? `Ahora hay ${D.growers.length} fincas y ${D.lots.length} lotes de prueba. Vuelve a los datos de ejemplo.` : 'Clona las 5 fincas de ejemplo hasta 50 (120 lotes) para probar búsqueda, filtros y paginación. Solo en esta pestaña.', run: () => { DT.sim.reset(); store.set('scale', DT.scale ? 0 : 50); location.reload(); } },
  { t: 'Restablecer la prueba', d: 'Vacía carrito, pedidos, avisos y cambios de saldo de esta pestaña.', run: () => { DT.sim.reset(); DT.closeLayer(); stockDirty = false; DT.refresh(); DT.toast('Prueba restablecida.'); } }
];
bar.pickText = () => { const ids = M.filter((m) => favs.has(m.id)); return ids.length ? `Comercio directo: me quedo con ${ids.map((m) => `la forma ${m.n} (${nameOf(m)})`).join(', ')}.` : 'Comercio directo: todavía no marqué favoritas.'; };
const num = (n) => (/^\d$/.test(String(n || '')) ? `0${n}` : String(n || ''));
bar.draw = () => {
  if (!bar.el) return;
  const m = M.find((x) => x.id === currentId) || { id: currentId, n: Number(String(currentId || '').slice(1)) };
  /* the bar keeps the newest at hand, E1 to E10 and E (and the one on screen); the list has them all */
  const near = M.filter((x, i) => i < 11 || x.id === currentId);
  bar.el.querySelector('.vb__name').innerHTML = `<em>${DT.esc(num(m.n))}</em>${DT.esc(nameOf(m))}`;
  bar.el.querySelector('.vb__idea').textContent = ideaOf(m);
  bar.el.querySelector('.vb__lang').textContent = DT.lang === 'es' ? 'ES' : 'EN';
  bar.el.querySelector('.vb__keys').innerHTML = near.map((x) => `<button type="button" data-vb="go" data-id="${x.id}" aria-current="${x.id === currentId}" class="${favs.has(x.id) ? 'is-fav' : ''}" title="${DT.esc(nameOf(x))}">${x.n}</button>`).join('');
};
bar.drawSheet = () => {
  const box = bar.sheet.querySelector('.vb-sheet__box');
  const G2 = window.DT_GOAL || {};
  const tabs = `<div class="vb-tabs" role="group"><button type="button" data-vb="tab" data-tab="list" aria-pressed="${bar.tab === 'list'}">Formas</button>${G2.goalHtml ? `<button type="button" data-vb="tab" data-tab="goal" aria-pressed="${bar.tab === 'goal'}">Objetivo</button>` : ''}${G2.prompt ? `<button type="button" data-vb="tab" data-tab="prompt" aria-pressed="${bar.tab === 'prompt'}">Para auditar</button>` : ''}<button type="button" data-vb="tab" data-tab="tests" aria-pressed="${bar.tab === 'tests'}">Pruebas</button><button type="button" data-vb="close" style="margin-left:auto" aria-label="Cerrar">✕</button></div>`;
  let body = '';
  if (bar.tab === 'list') {
    body = `<ul class="vb-list">${M.map((x) => `<li><button type="button" class="vb-go" data-vb="go" data-id="${x.id}" aria-current="${x.id === currentId}"><b>${DT.esc(num(x.n))}</b><span>${DT.esc(nameOf(x))}<small>${DT.esc(ideaOf(x))}</small></span></button><button type="button" class="vb-fav" data-vb="fav" data-id="${x.id}" aria-pressed="${favs.has(x.id)}" aria-label="Marcar como favorita">${favs.has(x.id) ? '★' : '☆'}</button></li>`).join('')}</ul>
      <div class="vb-pick"><output>${DT.esc(bar.pickText())}</output><button type="button" class="vb-copy" data-vb="copy" data-src="pick" data-label="Copiar mi elección">Copiar mi elección</button></div>`;
  } else if (bar.tab === 'goal') {
    body = `<div class="vb-doc">${G2.goalHtml || '<p>El objetivo se carga con la versión final.</p>'}${G2.goalText ? '<p style="margin-top:10px"><button type="button" class="vb-copy" data-vb="copy" data-src="goal" data-label="Copiar el /goal">Copiar el /goal</button></p>' : ''}</div>`;
  } else if (bar.tab === 'tests') {
    body = `<div class="vb-doc"><p>Pruebas de compra de la auditoría: saldo compartido de verde, pago por lote y próximas cosechas solo con aviso. Cambian solo esta pestaña del navegador.</p></div><ul class="vb-list">${DT.scenarios.map((x, i) => `<li style="grid-template-columns:1fr"><button type="button" class="vb-go" data-vb="scen" data-i="${i}"><b>${i + 1}</b><span>${DT.esc(x.t)}<small>${DT.esc(x.d)}</small></span></button></li>`).join('')}</ul>`;
  } else {
    body = `<div class="vb-doc"><p>Mensaje para la revisión final. Cópialo y pégalo en Codex o en ChatGPT.</p><pre>${DT.esc(G2.prompt || '')}</pre><p style="margin-top:10px"><button type="button" class="vb-copy" data-vb="copy" data-src="prompt" data-label="Copiar el mensaje">Copiar el mensaje</button></p></div>`;
  }
  const act = document.activeElement; const had = box.contains(act);
  const key = had ? ['data-vb', 'data-tab', 'data-id', 'data-i', 'data-src'].filter((n) => act.hasAttribute(n)).map((n) => `[${n}="${act.getAttribute(n)}"]`).join('') : '';
  box.innerHTML = `<h2>Comercio directo · ${M.length} formas</h2><p>Toca una forma para verla. Marca con ★ las que te gusten.</p>${tabs}${body}`;
  if (had) { const again = (key && box.querySelector(key)) || box.querySelector('button'); if (again) try { again.focus({ preventScroll: true }); } catch (e) {} }
};
bar.open = () => { bar.last = document.activeElement; bar.drawSheet(); bar.sheet.hidden = false; document.documentElement.classList.add('dt-lock'); const c = bar.sheet.querySelector('[aria-current=true]'); if (c) c.scrollIntoView({ block: 'center' }); const f = c || bar.sheet.querySelector('button'); if (f) try { f.focus({ preventScroll: true }); } catch (e) {} };
bar.close = () => { if (bar.sheet.hidden) return; bar.sheet.hidden = true; document.documentElement.classList.remove('dt-lock'); const l = bar.last; bar.last = null; if (l && l.focus && document.contains(l)) try { l.focus({ preventScroll: true }); } catch (e) {} };

/* keyboard: Tab stays inside the open dialog (a sheet, the cart, the payment or the list of forms) */
const tabbable = (root) => [...root.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])')].filter((el) => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden');
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const box = layer || (bar.sheet && !bar.sheet.hidden ? bar.sheet : null); if (!box) return;
  const f = tabbable(box); if (!f.length) { e.preventDefault(); return; }
  const first = f[0]; const last = f[f.length - 1]; const a = document.activeElement;
  if (!box.contains(a)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
  else if (e.shiftKey && a === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
});

/* ---------------- shell wiring ---------------- */
const header = () => $('.elementor-element-678c9fa0.elementor-sticky--active') || $('.elementor-element-678c9fa0');
const onScroll = () => { const h = header(); if (!h) return; const on = window.scrollY > 50 || !!page; h.classList.toggle('elementor-sticky--effects', on); h.classList.toggle('header-scrolled', on); };
const headerOffset = () => { const h = header(); return h ? Math.round(h.getBoundingClientRect().height) + 8 : 96; };
/* a jump with no animation: the page itself scrolls smoothly by default, which is wrong when the content has just been replaced */
DT.jump = (y) => { try { window.scrollTo({ top: Math.max(0, y || 0), left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, y || 0); } };
DT.scrollTo = (el) => { if (!el) return; const y = el.getBoundingClientRect().top + window.scrollY - headerOffset(); window.scrollTo({ top: Math.max(0, y), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
const closeMenus = () => { ['JMB_close', 'JMT_close'].forEach((f) => { if (typeof window[f] === 'function') try { window[f](); } catch (er) {} }); };
document.addEventListener('click', (e) => {
  const t = e.target;
  const lang = t.closest('[data-dt-lang]');
  if (lang) { e.preventDefault(); $$('.jc-lang-btn.open,.jc-lang-dropdown.open').forEach((x) => x.classList.remove('open')); if (!lang.closest('.jcmt-capa') && window.JMB_close) try { window.JMB_close(); } catch (er) {} DT.setLang(lang.getAttribute('data-dt-lang')); return; }
  const lb = t.closest('.jc-lang-btn');
  if (lb) { e.preventDefault(); lb.classList.toggle('open'); if (lb.nextElementSibling) lb.nextElementSibling.classList.toggle('open'); return; }
  if (!t.closest('.jc-lang-wrapper')) $$('.jc-lang-btn.open,.jc-lang-dropdown.open').forEach((x) => x.classList.remove('open'));
  const c = t.closest('[data-dt-cart]'); if (c) { e.preventDefault(); closeMenus(); cart.open(); return; }
  const lot = t.closest('[data-dt-lot]'); if (lot) { e.preventDefault(); const lid = lot.getAttribute('data-dt-lot'); const lo = { format: lot.getAttribute('data-dt-format') || undefined, size: lot.getAttribute('data-dt-size') || undefined, grind: lot.getAttribute('data-dt-grind') || undefined, qty: lot.getAttribute('data-dt-qty') || undefined }; if (current && current.lotPage && L[lid]) { if (layer) DT.closeLayer(); location.hash = DT.lotHref(lid, lo); } else DT.openLot(lid, lo); return; }
  const gr = t.closest('[data-dt-grower]'); if (gr) { e.preventDefault(); DT.openGrower(gr.getAttribute('data-dt-grower')); return; }
  const qt = t.closest('[data-dt-quote]'); if (qt) { e.preventDefault(); DT.openQuote(qt.getAttribute('data-dt-quote') || ''); return; }
  const jn = t.closest('[data-dt-join]'); if (jn) { e.preventDefault(); if (jn.closest('.jmb-capa,.jcmt-capa')) closeMenus(); DT.openJoin(); return; }
  const fo = t.closest('[data-dt-follow]'); if (fo) { e.preventDefault(); const on = DT.toggleFollow(fo.getAttribute('data-dt-follow')); if (layer && fo.closest('.dt-layer')) { fo.lastChild.textContent = on ? DT.t({ en: 'Following', es: 'Siguiendo' }) : DT.t({ en: 'Follow this farm', es: 'Seguir esta finca' }); } return; }
  const a = t.closest('a[href^="#"]');
  if (a) {
    const h = a.getAttribute('href');
    if (/^#v\d{2}(-(es|en))?(\/(lote|finca)\/.*)?$/.test(h)) return;
    e.preventDefault();
    if (a.closest('.jmb-capa,.jcmt-capa')) closeMenus(); /* a link that stays on this page closes the site menu */
    if (h === '#dt-lots') {
      const root = $('#dt-main'); /* the first coffee in sight; with every farm closed, the first farm */
      const hit = root && ([...root.querySelectorAll('[data-lotcard]')].find((x) => x.getClientRects().length) || root.querySelector('[data-x-block]') || root.querySelector('[data-dt-lot]'));
      const card = hit ? (hit.closest('[data-lotcard]') || hit.closest('article,li') || hit) : root;
      /* form 4 shows a strip of farms under the header once you pass the portraits: leave room for it, so it does not cover the top of the lot */
      const strip = root && root.querySelector('[data-x-mini]'); const sh = strip && getComputedStyle(strip).display !== 'none' ? strip.offsetHeight : 0;
      if (card && sh) window.scrollTo({ top: Math.max(0, card.getBoundingClientRect().top + window.scrollY - headerOffset() - sh), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      else DT.scrollTo(card);
      if (card) { if (!card.hasAttribute('tabindex')) card.setAttribute('tabindex', '-1'); try { card.focus({ preventScroll: true }); } catch (er) {} }
      return;
    }
    if (h.length > 1) { const el = document.getElementById(h.slice(1)); if (el) DT.scrollTo(el); }
  }
}, false);
document.addEventListener('submit', (e) => {
  const f = e.target;
  if (f.closest('footer.jf')) { e.preventDefault(); DT.toast(DT.t({ en: 'Prototype: nothing was sent. The real footer form adds you to the list.', es: 'Prototipo: no se envió nada. El formulario real del pie te suma a la lista.' })); return; }
  if (!e.defaultPrevented) { e.preventDefault(); DT.toast(DT.t({ en: 'Prototype: nothing was sent.', es: 'Prototipo: no se envió nada.' })); }
});

/* ---------------- boot ---------------- */
const boot = () => {
  collectShell();
  $$('a[href^="https://juanitocoffee.com"]').forEach((a) => { if (!a.closest('#dt-slot')) { a.target = '_blank'; a.rel = 'noopener'; } });
  cart.badge();
  bar.build();
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  window.addEventListener('hashchange', () => route(true));
  route(false);
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
