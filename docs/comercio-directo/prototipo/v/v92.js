/* D5 · Two taps to buy: D1 to D5 share js/cinco.js; this one adds the coffee from the list.
   · each card carries «Añadir» under it, a button beside the link, never inside: it opens a short sheet with the same
     purchase box of the coffee's page (DT.openLot with o.quick), so there is one set of rules for stock, price and notices
   · in the count line, Tostado | Verde: the cards, the farms, the sheet and the coffee's page speak in that format for the visit
     (DT.keepFormat); a coffee without enough green says «Solo tostado» with its roasted price
   · a coffee to come has no «Añadir»: it has «Avísame», with the same alert form in the same sheet */
(function () {
  'use strict';
  const DT = window.DT; if (!DT || !DT.cinco) return;
  const C = DT.cinco; const B = C.base; const P = DT.pulida; const L = DT.ligera; const I = DT.idea; const F = I.F; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  const ID = 'v92'; const sr = (s) => `<span class="dt-sr">: ${e(s)}</span>`;
  const LIST = L.form({}); const GCEIL = [22, 26, 32]; /* a kilo of green, in dollars */
  const isGreen = () => DT.lastPick().format === 'green';
  const kilo = (l) => DT.money(DT.price(l, 'green', 'k1'));
  const fits = (l) => DT.data.formats.green.sizes.some((s) => DT.gramsOf('green', s.id) <= DT.freeGrams(l));

  /* ---------- what a card, a farm and the menu of farms say in each format ---------- */
  const PRICE = '<span class="dt-prod__price">'; const END = '</span></a>';
  const cut = (h) => [h.slice(0, h.indexOf(PRICE)), h.slice(h.indexOf(PRICE), h.lastIndexOf(END))];
  /* in Tostado exactly what the other versions say; in Verde the same two lines the other way round: the kilo first, and under it what is left and the bag */
  const priceHtml = (l) => (!isGreen() || !C.hasGreen(l) ? cut(B.card(l))[1]
    : `${PRICE}${e(kilo(l))} <small>${e(C.nb(T('a kilo, green', 'el kilo verde')))}</small></span> <span class="dt-prod__stock"><span>${e(C.nb(T(`${DT.kgText(DT.avail(l))} left`, `Quedan ${DT.kgText(DT.avail(l))}`)))}</span> <span>${e(C.nb(T(`Bag ${DT.money(DT.fromPrice(l))}`, `Bolsa ${DT.money(DT.fromPrice(l))}`)))}</span></span>`);
  /* the price is said once, on the card; the button only does */
  const addHtml = (l) => { const g = isGreen() && C.hasGreen(l); return `${DT.icon('plus')}<span>${e(T('Add', 'Añadir'))}</span>${sr(`${DT.lotTitle(l)}, ${g ? T(`a kilo of green coffee, ${kilo(l)}`, `un kilo de café verde, ${kilo(l)}`) : `${C.roasted()}, ${DT.money(DT.fromPrice(l))}`}`)}`; };
  const bellHtml = (l) => `${DT.icon(DT.hasAlert(l.id) ? 'check' : 'bell')}<span>${e(DT.alertLabel(l.id))}</span>${sr(DT.lotTitle(l))}`;
  const btn = (l, html, cls = '') => `<button type="button" class="q-add${cls}" data-q-add="${e(l.id)}" aria-haspopup="dialog">${html}</button>`;
  const since = (lots) => { const x = lots.filter(C.hasGreen).map((l) => DT.price(l, 'green', 'k1')); return x.length ? T(`from ${DT.money(Math.min(...x))}/kg`, `desde ${DT.money(Math.min(...x))}/kg`) : T('roasted only', 'solo tostado'); };
  const hasHtml = (lots) => { const n = lots.filter(DT.isOpen).length; return !isGreen() || !n ? C.hasText(lots) : `<b>${e(L.coffees(n))}</b> · ${e(since(lots))}`; };
  const swHtml = () => `<div class="q-sw" role="group" aria-label="${e(T('Roasted or green coffee', 'Café tostado o verde'))}">${['roasted', 'green'].map((f) => `<button type="button" data-q-fmt="${f}" aria-pressed="${(f === 'green') === isGreen()}">${e(DT.t(DT.data.formats[f].label))}</button>`).join('')}</div>`;

  /* ---------- the sheet ---------- */
  const lay = () => [...document.querySelectorAll('.dt-layer')].pop();
  /* what is marked in the purchase box right now */
  const picked = (el) => { const on = (k) => { const b = el.querySelector(`[data-dt-buy] [data-${k}][aria-pressed="true"]`); return b ? b.getAttribute(`data-${k}`) : ''; }; const q = el.querySelector('[data-dt-buy] output'); return { format: on('fmt') || 'roasted', size: on('size'), grind: on('grind') || DT.lastPick().grind, qty: q ? Number(q.textContent) || 1 : 1 }; };
  const head = (l) => { const g = DT.growerOf(l); return `<header class="q-h"><span class="dt-photo">${DT.bag(l, { eager: true })}</span><div><h2 class="dt-title" tabindex="-1">${e(DT.lotTitle(l))}</h2><p>${e(g.name)}</p><p>${e(DT.notesText(l))}</p></div></header>`; };
  const foot = (l) => `<div class="q-f"><p class="c-ship" data-q-ship hidden></p><a class="q-more" href="${DT.lotHref(l.id)}">${e(T('See all about this coffee', 'Ver todo sobre este café'))}${DT.icon('arrow')}</a></div>`;
  /* the shipping of what is marked, with the same sum as on the coffee's page; «Precios de ejemplo» is right above it */
  const ship = (el) => { const p = el.querySelector('[data-q-ship]'); const o = picked(el); p.hidden = !el.querySelector('[data-add]') || !o.size; if (p.hidden) return; const s = DT.shipOf(o, 'us');
    p.innerHTML = `${DT.icon('truck')}<span>${e(T(`Shipping to the US from ${DT.money(s.cost)} · ${s.days[0]} to ${s.days[1]} business days`, `Envío a EE. UU. desde ${DT.money(s.cost)} · ${s.days[0]} a ${s.days[1]} días hábiles`))}</span>`; };

  const V = {
    id: ID, n: 'D5',
    name: { es: 'Compra en dos toques', en: 'Two taps to buy' },
    idea: { es: 'La D donde se añade el café desde la lista, y con un cambio se ve todo tostado o todo verde.', en: 'D where you add the coffee from the list, and one switch shows it all roasted or all green.' },
    sec(v) { const info = P.info(v); return B.sec.call(this, v).replace(info, () => `<div class="q-info">${info}${swHtml()}</div>`); },
    /* on the farm's page its coffees speak in the same format and are added the same way */
    mountFarm(root, D, g, post) { const f = DT.dfinal.base.mountFarm; if (f) f.call(this, root, D, g, post); this.adds(root); },
    adds(root) { root.addEventListener('click', (ev) => { const a = ev.target.closest('[data-q-add]'); if (a) { I.focus(a); /* a phone does not give the focus to the button it taps, and the sheet returns it there */ this.quick(DT.lot(a.getAttribute('data-q-add'))); } }); },
    /* with many farms the switch leaves room for what can be bought and what is to come; the rest is said in the list */
    sum() { const h = B.sum.call(this); return DT.growers.length > 5 ? h.replace(/(<\/button>)(?:<span>[^<]*<\/span>)+/, '$1') : h; },
    /* beside the switch, only the answer: what is to come or sold out is said in the list */
    countLine(res) { const t = B.countLine.call(this, res); return res.some((r) => r.found.some(DT.isOpen)) ? t.split(' · ')[0] : t; },
    has(r) { return `<p class="c-has">${hasHtml(r.all || r.lots)}</p>`; },
    /* the ceiling of price asks for what the cards show: the bag, or the green kilo. Turned over, the one of the other format goes away */
    capGroup(grp) { this._grp = grp; return `<div data-q-cap>${this.capHtml()}</div>`; },
    capHtml() {
      if (!isGreen()) return this._grp('max', T('Up to how much for a 12 oz bag?', '¿Hasta cuánto por la bolsa de 340 g?'), 'd-max', true);
      const ks = DT.openLots().filter(C.hasGreen).map((l) => DT.price(l, 'green', 'k1')); return this._grp('max', T('Up to how much for a kilo of green?', '¿Hasta cuánto por el kilo verde?'), 'd-max q-max', true, GCEIL.filter((c) => ks.some((k) => k <= c)).map((c) => [`g${c}`]));
    },
    trim() { const f = F.f(); const x = f.max.filter((m) => (m[0] === 'g') === isGreen()); if (x.length === f.max.length) return false; f.max = x; DT.keep('flt', f); F.reset(); return true; },
    render() { this.trim(); return LIST.render.call(this); },
    card(l, o) { return `${cut(B.card(l, o))[0]}<span class="q-pr" data-q-pr>${priceHtml(l)}</span>${END}${btn(l, addHtml(l))}`; },
    lots(r, o) { return r.lots.filter(DT.isNext).reduce((h, l) => h.replace(L.line(l), (x) => x + btn(l, bellHtml(l), ' q-add--bell')), P.base.lots.call(this, r, o)); },
    /* the menu of farms says its prices in the same format */
    also(root) { if (isGreen()) root.querySelectorAll('[data-d-menu] [data-i-farm]').forEach((b) => { const s = b.querySelector('small'); s.textContent = s.textContent.replace(/(desde|from) \S+$/, () => since(DT.lotsOf(b.getAttribute('data-i-farm')))); }); },
    /* only the words of the money change: the photos, the place and the focus stay */
    paint(root) {
      root.querySelectorAll('[data-q-fmt]').forEach((b) => b.setAttribute('aria-pressed', String((b.getAttribute('data-q-fmt') === 'green') === isGreen())));
      root.querySelectorAll('[data-q-pr]').forEach((x) => { x.innerHTML = priceHtml(DT.lot(x.closest('[data-lotcard]').getAttribute('data-lotcard'))); });
      root.querySelectorAll('[data-q-add]').forEach((x) => { const l = DT.lot(x.getAttribute('data-q-add')); x.innerHTML = DT.isNext(l) ? bellHtml(l) : addHtml(l); });
      root.querySelectorAll('[data-x-block]').forEach((x) => { const h = x.querySelector('.c-has'); if (h) h.innerHTML = hasHtml(DT.lotsOf(x.getAttribute('data-x-block'))); });
      if (!root.querySelector('[data-q-fmt]')) return; /* the farm's page has no list to follow */
      const cap = root.querySelector('[data-q-cap]'); if (cap) cap.innerHTML = this.capHtml(); if (this.trim()) this.fill(root); else this.extra(root);
      F.sync(root, this);
    },
    wire(root) {
      this.adds(root);
      root.addEventListener('click', (ev) => {
        const s = ev.target.closest('[data-q-fmt]');
        if (!s || s.getAttribute('aria-pressed') === 'true') return;
        DT.keepFormat(s.getAttribute('data-q-fmt')); this.paint(root); if (I.reduced()) return;
        root.classList.remove('is-fmt'); void root.offsetWidth; root.classList.add('is-fmt'); clearTimeout(this._fmt); this._fmt = setTimeout(() => root.classList.remove('is-fmt'), 500);
      });
    },
    unwire() { clearTimeout(this._fmt); },
    /* o = what to open it with, when it takes the place of itself: another language, or the balance changed while it was open */
    quick(l, o) {
      const mode = isGreen() ? 'green' : 'roasted'; const none = mode === 'green' && DT.isOpen(l) && !fits(l); const fmt = none ? 'roasted' : mode; const was = o || Object.assign({ format: fmt, grind: DT.lastPick().grind }, DT.pickOf(l.id, fmt), { grind: DT.lastPick().grind });
      const start = (o && o.start) || was.format; const list = (o && o.list) || mode; const lang = DT.lang; const n = DT.cart.count(); let added = null, out = false;
      const cost = (p) => (p.size ? DT.price(l, p.format, p.size) : 0); let seen = 0;
      const again = (say = '') => { const f = document.activeElement; const k = f && el.contains(f) && ['fmt', 'size', 'grind', 'q'].find((x) => f.hasAttribute(`data-${x}`)); out = true; this.quick(l, Object.assign(picked(el), { start, list, at: k ? [`[data-${k}="${f.getAttribute(`data-${k}`)}"]:not(:disabled)`, k === 'q' ? '[data-q]:not(:disabled)' : '', '[data-size][aria-pressed=true]'].filter(Boolean) : null, notice: say })); };
      const done = (st) => {
        /* the shop checks the balance again as it adds. It said no, and why: the box shows what is left now */
        if (DT.cart.count() === n) { again(); return; }
        /* it says yes by opening the cart; from a list the page stays where it was and a line says it */
        added = st; DT.closeLayer(); document.querySelectorAll('.dt-layer').forEach((x) => x.remove());
      };
      DT.openLot(l.id, Object.assign({}, was, { notice: o && o.notice ? o.notice : none && !o ? T('There is not enough green of this coffee today: we show it roasted.', 'Hoy no alcanza el verde de este café: te lo mostramos tostado.') : '', quick: { head, foot, done } }));
      const el = lay(); el.setAttribute('data-v', ID); el.classList.add('q-lay'); if (o) el.classList.add('is-in'); ship(el); seen = cost(picked(el));
      el.addEventListener('click', (ev) => { if (ev.target.closest('.q-more')) { out = true; DT.hand = { lot: l.id, qty: picked(el).qty }; } else if (el.isConnected) { ship(el); seen = cost(picked(el)); } });
      /* back where the finger was. With one left both signs are off: it goes to the size, never to «Añadir», where one more press would buy */
      requestAnimationFrame(() => requestAnimationFrame(() => { if (!el.isConnected) return; const at = o && o.at && o.at.map((q) => el.querySelector(q)).find(Boolean); if (at) I.focus(at); else if (!o && !DT.isOpen(l)) I.focus(el.querySelector('.q-h h2')); else if (!el.contains(document.activeElement)) I.focus(el.querySelector('.dt-x')); }));
      const relang = () => { if (DT.lang !== lang && el.isConnected) again(); }; const fresh = () => { if (!el.isConnected) return; const c = DT.isOpen(l) ? cost(picked(el)) : 0; again(c && seen && c !== seen ? T(`The price changed: it is now ${DT.money(c)}.`, `El precio cambió: ahora ${DT.money(c)}.`) : ''); };
      document.addEventListener('dt:render', relang); document.addEventListener('dt:stock', fresh);
      /* another sheet may take its place (the quote for a 35 kg box): the list waits for that one to close */
      const end = () => { const n = lay(); if (!n || n === el) { this.settle(l, { added, start, list }); return; } const f = n._onClose; n._onClose = () => { if (f) f(); setTimeout(() => this.settle(l, { added, start, list }), 0); }; };
      const off = el._onClose; el._onClose = () => { off(); document.removeEventListener('dt:render', relang); document.removeEventListener('dt:stock', fresh); if (!out) setTimeout(end, 0); };
    },
    /* the sheet is gone: a look at the other format does not turn the list over; buying in it does */
    settle(l, o) {
      const f = o.added && o.added.format !== o.start ? o.added.format : o.list; if (DT.lastPick().format !== f) DT.keepFormat(f);
      const root = document.querySelector(`#dt-main[data-v="${ID}"]`); if (!root || !root.querySelector('[data-q-fmt],.k-pg')) return; this.paint(root);
      /* if the page was drawn again under the sheet, its button is another one: the focus looks for it by its coffee */
      const a = document.activeElement; if (!document.querySelector('.dt-layer.is-in') && (!a || a === document.body || a.closest('.dt-layer'))) I.focus(root.querySelector(`[data-q-add="${CSS.escape(l.id)}"]`) || root.querySelector(`[data-lotcard="${CSS.escape(l.id)}"]`));
      if (!o.added) return; const s = o.added; const size = DT.sizeLabel(s.format, s.size).replace(/\s*\(.*\)$/, ''); const how = s.format === 'green' ? DT.data.formats.green.label : DT.data.formats.roasted.grinds.find((x) => x.id === s.grind);
      DT.toast(`${T('Added to your cart', 'Añadido al carrito')}: ${C.nb(DT.lotTitle(l))}, ${C.nb(`${s.qty > 1 ? `${s.qty} × ` : ''}${size}, ${P.low(DT.t(how))}`)}`, 7000,
        { text: T('See cart', 'Ver carrito'), run: () => { I.focus(document.querySelector(`#dt-main [data-q-add="${CSS.escape(l.id)}"]`)); DT.cart.open(); } });
    },
    onLot(root, l, st, o) {
      B.onLot.call(this, root, l, st, o); if (this._pg === root) return; this._pg = root; if (this._mode === undefined || this._mode === null) { this._mode = isGreen() ? 'green' : 'roasted'; this._had = DT.cart.count(); }
    },
    /* on the way back the list is as it was left: looking at the other format on a page does not turn it over; buying does. From coffee to coffee what was chosen goes along */
    offLot() {
      B.offLot.call(this); this._pg = null; if (/\/lote\//.test(location.hash)) return;
      if (this._mode && DT.cart.count() <= this._had && DT.lastPick().format !== this._mode) DT.keepFormat(this._mode); this._mode = null;
    }
  };

  /* a coffee lying down: the photo at the left, the words and, under them, the button at the right */
  const lie = (li, cols, gap) => `${li}{display:grid;grid-template-columns:${cols};column-gap:${gap}px}
  ${li}>.l-card{grid-area:1/1/2/3;display:grid;grid-template-columns:${cols};align-items:stretch;gap:${gap}px}${li} .dt-prod__media{aspect-ratio:auto;height:100%}${li} .dt-prod__body{align-content:start;padding-bottom:56px}
  ${li}>.q-add{grid-area:1/2;align-self:end}`;
  V.css = `
/* the count, and at its right Tostado | Verde */
.V .q-info{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:7px}
.V .f-sec .q-info .e-info{flex:1 1 auto;margin:0}
/* each part keeps its dot at its left; the ones that would start a line stay out of sight */
.V .q-info .d-sum:not([hidden]){display:block;margin-left:-13px;clip-path:inset(-14px -8px -14px 13px);line-height:18px}.V .q-info .c-sum{display:inline}
.V .q-info .c-sum>*,.V .q-info .e-ex{display:inline-block;line-height:18px;white-space:nowrap}
.V .q-info .c-sum>*::before,.V .q-info .e-ex::before{content:"·";display:inline-block;width:13px;margin:0;text-align:center;text-decoration:none;color:var(--ink-3)}
.V .q-info .c-soon::after{left:13px}
.V .q-info .e-cnt{text-wrap:balance}
/* the note at the end of the list says it: beside the switch there is no room for two things */
@media (min-width:1000px){.V .q-info .e-ex{display:none}}
.V .q-sw{position:relative;isolation:isolate;flex:none;display:grid;grid-template-columns:1fr 1fr;padding:3px;border-radius:999px;background:var(--paper)}
.V .q-sw::before{content:"";position:absolute;z-index:-1;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:999px;background:var(--ink)}
.V .q-sw:has([data-q-fmt=green][aria-pressed=true])::before{transform:translateX(100%)}
.V .q-sw>button{position:relative;height:30px;padding:0 13px;border-radius:999px;font:500 13px/1 Poppins,sans-serif;color:var(--ink-2)}
.V .q-sw>button::after{content:"";position:absolute;left:0;right:0;top:50%;height:44px;transform:translateY(-50%)}
.V .q-sw>button[aria-pressed=true]{color:#fff}
/* the button of a coffee: always the last thing of its card, in line with the ones beside it */
.V .l-cards>li{display:flex;flex-direction:column}.V .l-cards>li>.l-card{flex:1 0 auto}
.V .c-card .q-pr{display:block;margin-top:auto;padding-top:6px}.V .q-pr>span{display:block}.V .c-card .q-pr .dt-prod__price{padding:0}
.V .q-add{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;min-height:44px;margin-top:10px;padding:6px 8px;border:1px solid var(--copper);border-radius:12px;background:#fff;font:500 13.5px/1.25 Poppins,sans-serif;font-variant-numeric:tabular-nums;color:var(--brown)}
.V .q-add .dt-ico{flex:none;width:17px;height:17px;color:var(--copper)}
@media (hover:hover){.V .q-add:hover{background:var(--cream)}}
/* a coffee to come: its line, and «Avísame» where the arrow was */
.V .l-cards+.l-lines{margin-top:16px}
.V .l-lines>li:has(>.q-add){display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:12px}
.V .l-lines>li>.l-line:has(+.q-add){grid-template-columns:20px minmax(0,1fr)}.V .l-line:has(+.q-add)>.dt-ico:last-child{display:none}
.V .q-add--bell{width:auto;margin:6px 0;padding:6px 14px;border-color:var(--line-2)}
.V .l-lines>li+li:has(>.q-add){border-top:1px solid var(--line)}.V .l-lines>li+li>.l-line:has(+.q-add){border-top:0}
@media (max-width:767px){${lie('.V .l-cards>li:last-child:nth-child(odd)', 'minmax(0,43fr) minmax(0,57fr)', 16)}}
@media (min-width:768px) and (max-width:999px){${lie('.V .l-cards--1>li', 'repeat(2,minmax(0,1fr))', 28)}}
@media (min-width:1000px){
  .V .x-farm .l-lots{align-items:stretch}.V .x-farm :is(.l-cards--1,.l-cards--2)+.l-lines{margin-top:0}
  .V .x-farm :is(.l-cards--1,.l-cards--2)+.l-lines>li:has(>.q-add){display:flex;flex-direction:column;align-items:stretch;gap:0;border:0}
  .V .x-farm :is(.l-cards--1,.l-cards--2)+.l-lines>li>.l-line{flex:1 0 auto}
  .V .x-farm :is(.l-cards--1,.l-cards--2)+.l-lines .q-add{width:100%;margin:12px 0 0}}
@media (max-width:767px){.V .q-info{gap:12px}.V .q-info .d-sum,.V .q-info .c-sum,.V .q-info .e-ex,.V .q-info .e-cnt{font-size:12.5px}.V .q-sw>button{padding:0 11px;font-size:12.5px}}
@media (min-width:768px) and (max-width:1099px){.V .q-info{margin-top:0}}
@media (max-width:374px){.V .q-info{gap:8px;margin-top:4px}.V .q-info .d-sum,.V .q-info .c-sum,.V .q-info .e-ex,.V .q-info .e-cnt{font-size:12px;letter-spacing:-.01em}.V .q-sw>button{padding:0 7px;font-size:12px}}
/* what was added is said in one or two whole lines */
body:has(#dt-main[data-v="v92"]) .dt-toast{width:max-content}body:has(#dt-main[data-v="v92"]) .dt-toast>span{text-wrap:balance}
.V .q-max{grid-template-columns:repeat(3,minmax(0,1fr))}
/* the short sheet: one strong thing in it, the button that adds */
.V .dt-lot--quick{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;padding:22px 24px 14px}
.V .q-h{display:grid;grid-template-columns:72px minmax(0,1fr);align-items:center;gap:14px}.V .q-h .dt-title,.V .q-h h2+p{padding-right:44px}
.V .q-h .dt-photo{width:72px;height:72px;border-radius:14px}.V .q-h .dt-photo img{width:100%;height:100%;object-fit:cover}
.V .q-h .dt-title{font-size:27px}.V .q-h p{font:400 13px/1.45 Poppins,sans-serif;color:var(--ink-3)}.V .q-h h2+p{margin-top:3px;font-weight:500;color:var(--ink-2)}
.V .q-h h2:focus{outline:none}
/* the name and the way out stay on top while the rest goes under them */
.V.q-lay .dt-x{position:sticky;top:14px;z-index:3;float:right;margin:14px 14px -58px 0;right:auto;background:var(--paper);box-shadow:none}.V .dt-lot--quick .q-h{position:sticky;top:0;z-index:2;margin:-22px -24px 0;padding:22px 24px 10px;background:#fff}
.V .dt-lot--quick .dt-seg{display:grid;grid-template-columns:1fr 1fr;gap:0;padding:0;border:0;gap:8px}
.V .dt-lot--quick .dt-seg>button{height:46px;border:1px solid var(--line-2);border-radius:12px;font-size:13.5px}
.V .dt-lot--quick .dt-opts{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}.V .dt-lot--quick .dt-opt{min-width:0}
.V .dt-lot--quick :is(.dt-seg>button,.dt-opt)[aria-pressed=true]{border-color:var(--brown);box-shadow:inset 0 0 0 1px var(--brown);background:var(--cream);color:var(--brown)}
.V .dt-lot--quick .dt-opt:disabled{border-style:dashed;opacity:.6;cursor:default}
.V .dt-lot--quick .dt-buy{position:sticky;bottom:0;z-index:1;flex-wrap:wrap;margin:-6px 0;padding:6px 0;background:#fff}
.V .dt-lot--quick .dt-stepper{height:50px}.V .dt-lot--quick .dt-stepper>button{height:48px}
.V .dt-lot--quick .dt-btn:not(.dt-btn--ghost){border-color:var(--brown);background:var(--brown)}.V .dt-lot--quick .dt-buy .dt-btn{flex:1 0 auto;height:50px;padding:0 12px;font-size:14px}
@media (hover:hover){.V .dt-lot--quick .dt-btn:not(.dt-btn--ghost):hover:not(:disabled){border-color:var(--copper);background:var(--copper)}}
.V .dt-lot--quick .dt-alert,.V .dt-lot--quick .dt-card--tight{padding:18px;border-radius:14px}
.V .q-f{display:grid;gap:4px;padding-top:12px;border-top:1px solid var(--line)}.V .q-f .c-ship{margin:0}
.V .q-more{justify-self:start;display:inline-flex;align-items:center;gap:7px;min-height:44px;font:500 13.5px/1.3 Poppins,sans-serif;color:var(--ink)}.V .q-more .dt-ico{width:16px;height:16px}
@media (hover:hover){.V .q-more:hover{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}}
@media (min-width:768px){.V.q-lay .dt-panel{max-width:460px}.V .dt-lot--quick{padding:28px 28px 16px}.V.q-lay .dt-x{top:18px;right:18px}}
@media (max-width:359px){.V .dt-lot--quick{padding:18px 16px 10px;gap:14px}.V .q-h{grid-template-columns:60px minmax(0,1fr);gap:12px}.V .dt-lot--quick .q-h{margin:-18px -16px 0;padding:18px 16px 8px}.V .q-h .dt-photo{width:60px;height:60px}.V .q-h .dt-title{font-size:24px}.V .dt-lot--quick .dt-opt{padding:10px}}
@media (prefers-reduced-motion:no-preference){.V .q-sw::before{transition:transform .32s cubic-bezier(.3,.9,.3,1)}.V .q-sw>button{transition:color .2s}.V .q-add{transition:background .2s,transform .15s}.V .q-add:active{transform:scale(.98)}.V.is-fmt :is(.q-pr,.q-add>span,.c-has){animation:k-fade .4s ease both}}`;
  DT.register(DT.cinco(V));
})();
