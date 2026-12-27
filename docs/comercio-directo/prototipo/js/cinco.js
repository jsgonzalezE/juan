/* What D1 to D5 share over the finished D: the clear improvements that six simulated buyers showed (ENCARGO-D1-D5.md, 5).
   DT.cinco(def) gives a form; each version (v88 to v92) adds its one big idea on top.
   1 drawings of chocolate and panela that read on their own       8 comparing lives in the bar and in the panel, over what was filtered
   2 one flavour at a time, and the count said in words            9 the coffees to come, one tap from the count
   3 a card that says bag or green, never bare kilos              10 the shipping, on the coffee's page
   4 the flavours drawn on each card                              11 one note of «example» per screen, never an empty portrait
   5 each farm says how many coffees and from how much            12 «New coffee» instead of «New»
   6 the way to buy always at hand on a phone                     13 on a computer every card the same size
   7 what was picked is remembered                                                                                             */
(function () {
  'use strict';
  const DT = window.DT; if (!DT || !DT.dfinal) return;
  const B = DT.dfinal.base; const P = DT.pulida; const L = DT.ligera; const I = DT.idea; const F = I.F; const K = DT.finca; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  const ICO = { choco: 'bar', caramel: 'block', fruit: 'fruit', citrus: 'citrus', flower: 'flower' };
  /* how each flavour is said inside a sentence: «saben a fruta» */
  const SAY = () => ({ choco: T('chocolate', 'chocolate'), caramel: T('caramel', 'panela'), fruit: T('fruit', 'fruta'), citrus: T('citrus', 'cítricos'), flower: T('flowers', 'flores') });
  const or = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} ${T('or', 'o')} ${xs[xs.length - 1]}` : xs[0] || '');
  const leastG = () => Math.min(...DT.data.formats.green.sizes.map((s) => DT.gramsOf('green', s.id)));
  const hasGreen = (l) => !!l.green && DT.isOpen(l) && DT.avail(l) >= leastG();
  /* the flavours of a coffee in the order of its notes, so the first drawing is what it tastes of most */
  const fams = (l) => { const out = []; l.notes.en.forEach((n) => { const w = String(n).toLowerCase(); Object.keys(F.family).forEach((k) => { if (!out.includes(k) && F.family[k].some((x) => w.includes(x))) out.push(k); }); }); return out; };
  const draws = (l, cls = '') => { const xs = fams(l); return xs.length ? `<span class="c-tt${cls ? ` ${cls}` : ''}" aria-hidden="true">${xs.map((k) => K.icon(ICO[k])).join('')}</span>` : ''; };
  const roasted = () => T('12\u00a0oz roasted bag', 'bolsa tostada de 340\u00a0g');
  /* the two lines of money on a card: the roasted bag, and the green by the kilo with what is left of it */
  const nb = (s) => String(s).replace(/ /g, '\u00a0');
  const greenLine = (l) => (hasGreen(l) ? [T(`Green: ${DT.money(DT.price(l, 'green', 'k1'))} a kilo`, `Verde: ${DT.money(DT.price(l, 'green', 'k1'))} el kilo`), T(`${DT.kgText(DT.avail(l))} left`, `quedan ${DT.kgText(DT.avail(l))}`)] : null);
  const greenHtml = (l) => { const g = greenLine(l); return g ? `<span class="dt-prod__stock"><span>${e(nb(g[0]))}</span> <span>${e(nb(g[1]))}</span></span>` : ''; };
  const counts = (all) => { const now = all.filter(DT.isOpen).length; const next = all.filter(DT.isNext).length; return { now, next, sold: all.length - now - next }; };
  const soldText = (n) => T(`${n} sold out`, `${n} ${n === 1 ? 'agotado' : 'agotados'}`); const nextText = (n) => T(`${n} to come`, `${n} por llegar`);
  const hasText = (lots) => { const open = lots.filter(DT.isOpen); if (!open.length) return e(T('Nothing for sale today', 'Hoy sin café a la venta')); return `<b>${e(L.coffees(open.length))}</b> · ${e(`${T('from', 'desde')} ${DT.money(Math.min(...open.map(DT.fromPrice)))}`)}`; };

  const C = {
    oneTaste: true, keepPick: true, bagThumb: true,
    flavours() { return P.TASTE().map(([val, , text]) => [val, ICO[val], text]); },
    top(v, res, view) {
      return `<h2 class="dt-sr">${e(I.headline(view))}</h2>
      <div class="d-top">${v.sel(view)}</div>
      <div class="f-two"><div class="d-idx" data-x-idx>${v.index(res, view)}</div>${v.sec(v)}</div>`;
    },
    ask() { return T('What should it taste like?', '¿A qué quieres que sepa?'); },
    sec(v) {
      return `<div class="e-sec f-sec" data-f-sum><div class="f-h"><p class="d-q" id="e-ov2">${e(v.ask())}</p>${P.fbtn(P.fword(v))}</div>
        <div class="f-ts" role="group" aria-labelledby="e-ov2">${P.tastes('f-t', (ico, text) => `${K.icon(ico)}<span>${e(text)}</span>`, v)}</div>
        ${P.info(v)}${P.chips(v)}</div>`;
    },
    /* what there is today, what is to come (one tap opens them together, each with its alert) and what ran out */
    sum() {
      const c = counts(DT.lots); const g = DT.growers.length;
      return `<span class="c-sum"><span>${e((g > 5 ? `${L.farms(g)} · ` : '') + L.coffees(c.now))}</span>${c.next ? `<button type="button" class="c-soon" data-k-tool="crop" aria-haspopup="dialog">${e(nextText(c.next))}<span class="dt-sr">: ${e(T('see when and ask for an alert', 'ver cuándo y pedir aviso'))}</span></button>` : ''}${c.sold ? `<span>${e(soldText(c.sold))}</span>` : ''}</span><span class="e-ex">${e(T('Sample data', 'Datos de ejemplo'))}</span>`;
    },
    /* the answer in words: «6 de 9 cafés saben a fruta» */
    countLine(res) {
      const f = F.f(); const c = counts(res.reduce((a, r) => a.concat(r.found), [])); const all = DT.openLots().length; const only = f.taste.length > 0 && F.n() === f.taste.length && !F.q().trim(); const w = or(f.taste.map((k) => SAY()[k]));
      const main = !c.now ? T('None for sale today', 'Hoy ninguno a la venta')
        : only ? T(`${c.now} of ${all} coffees ${c.now === 1 ? 'tastes' : 'taste'} of ${w}`, `${c.now} de ${all} cafés ${c.now === 1 ? 'sabe' : 'saben'} a ${w}`)
          : T(`${c.now} of ${all} coffees`, `${c.now} de ${all} cafés`);
      return [main, c.next ? nextText(c.next) : '', c.sold ? soldText(c.sold) : ''].filter(Boolean).join(' · ');
    },
    index(res, view) { return B.index.call(this, res, view).replace(/(<span class="d-c__new">)[^<]*/g, `$1${e(T('New coffee', 'Café nuevo'))}`); },
    /* a photo that is not of the family does not need a note; an empty portrait is never drawn */
    wait() { return ''; },
    noFace() { return ''; },
    has(r) { return `<p class="c-has">${hasText(r.all || r.lots)}</p>`; },
    body(r, view, i, v) {
      const g = r.g; const f = I.face(g, view); const id = e(g.id);
      return `<header class="l-id"><div><h3 class="dt-title" id="x-t-${id}" tabindex="-1">${e(f.name)}</h3><p class="l-where">${e(view === 'grower' ? f.where : L.place(g))}</p>${v.has(r)}</div>${L.more(g, view)}</header>
          ${v.lots(r, { eager: i < 2 })}`;
    },
    card(l, o = {}) {
      const tag = DT.isLow(l) ? T('Last kilos', 'Últimos kilos') : l.isNew ? T('New coffee', 'Café nuevo') : '';
      return `<a class="dt-prod l-card c-card" href="${DT.lotHref(l.id)}" data-lotcard="${e(l.id)}">
      <span class="dt-prod__media">${DT.bag(l, o)}${tag ? `<span class="dt-prod__tag">${e(tag)}</span>` : ''}</span>
      <span class="dt-prod__body"><span class="dt-prod__name">${e(DT.lotTitle(l))}</span>${draws(l)}<span class="dt-prod__notes">${e(o.notes || L.taste(l))}</span>
        <span class="dt-prod__price">${e(DT.money(DT.fromPrice(l)))} <small>${e(roasted())}</small></span>
        ${greenHtml(l)}</span></a>`;
    },
    /* the bar that follows also compares */
    strip(v, res, view) { return P.base.strip.call(this, v, res, view).replace('<button type="button" class="x-find d-find"', `<button type="button" class="x-find c-cmp" data-k-tool="lot" aria-haspopup="dialog" aria-label="${e(T('Compare coffees', 'Comparar cafés'))}" title="${e(T('Compare coffees', 'Comparar cafés'))}">${DT.icon('scale')}</button>$&`); },
    cmpOnly(kind) { if (!F.active()) return null; const res = F.res(); const ids = new Set(kind === 'lot' ? res.reduce((a, r) => a.concat(r.found.filter(DT.isOpen).map((l) => l.id)), []) : res.filter((r) => r.found.some(DT.isOpen)).map((r) => r.g.id)); return ids.size ? ids : null; },
    cmpSub(kind, x) { return kind === 'lot' ? `${L.short(DT.growerOf(x))} · ${L.taste(x)}` : ''; },

    /* ---------- the page of a coffee ---------- */
    onLot(root, l, st, o) {
      const ship = root.querySelector('[data-c-ship]') || (() => { const p = document.createElement('p'); p.className = 'c-ship'; p.setAttribute('data-c-ship', ''); root.querySelector('[data-pp-price]').after(p); return p; })();
      let b = root.querySelector('[data-c-bar]');
      if (!o.open) { ship.hidden = true; if (b) b.remove(); this._bar = null; return; }
      const s = DT.shipOf({ format: st.format, size: st.size, qty: st.qty }, 'us'); ship.hidden = false;
      ship.innerHTML = `${DT.icon('truck')}<span>${e(T(`Shipping to the US from ${DT.money(s.cost)} · ${s.days[0]} to ${s.days[1]} business days (sample)`, `Envío a EE. UU. desde ${DT.money(s.cost)} · ${s.days[0]} a ${s.days[1]} días hábiles (ejemplo)`))}</span>`;
      if (!b) {
        b = document.createElement('div'); b.className = 'c-buy'; b.setAttribute('data-c-bar', ''); b.innerHTML = '<p class="c-buy__t"><b></b><small></small></p><button type="button" class="pp-btn" data-c-add></button>'; root.appendChild(b);
        /* it presses the button of the page: one way to buy, with one set of rules */
        b.querySelector('[data-c-add]').addEventListener('click', () => { const a = root.querySelector('[data-pp-buy] [data-add]'); if (a && !a.disabled) a.click(); });
      }
      const main = root.querySelector('[data-pp-buy] [data-add]'); const add = b.querySelector('[data-c-add]'); const size = DT.sizeLabel(st.format, st.size).replace(/\s*\(.*\)$/, '');
      const grind = st.format === 'roasted' ? DT.t(DT.data.formats.roasted.grinds.find((x) => x.id === st.grind)) : '';
      b.querySelector('b').textContent = [grind || DT.t(DT.data.formats.green.label), size + (st.qty > 1 ? ` × ${st.qty}` : '')].join(' · '); b.querySelector('small').textContent = DT.lotTitle(l);
      add.disabled = !o.can; add.textContent = o.can ? `${T('Add', 'Añadir')} · ${DT.money(o.total)}` : T('Not enough left', 'No alcanza'); if (main) add.setAttribute('aria-label', main.getAttribute('aria-label'));
      this._bar = b; if (!this._see) { let tick = 0; this._see = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; this.see(root); }); }; window.addEventListener('scroll', this._see, { passive: true }); window.addEventListener('resize', this._see); }
      this.see(root); this._see();
    },
    /* on a phone, while the big button is out of sight */
    see(root) {
      const b = this._bar; const a = root.isConnected && root.querySelector('[data-pp-buy] [data-add]'); if (!b || !a) return; const vb = document.querySelector('.vb'); const low = vb ? vb.offsetHeight : 0;
      const r = a.getBoundingClientRect(); const seen = r.top < window.innerHeight - low - 12 && r.bottom > I.headH() + 48; const past = root.getBoundingClientRect().bottom < window.innerHeight * 0.6;
      const on = I.phone() && !seen && !past; b.style.setProperty('--c-low', `${low}px`); b.classList.toggle('is-on', on); b.querySelector('[data-c-add]').tabIndex = on ? 0 : -1; b.setAttribute('aria-hidden', String(!on));
    },
    offLot() { if (this._see) { window.removeEventListener('scroll', this._see); window.removeEventListener('resize', this._see); } this._see = this._bar = null; },

    css: `
/* D1 to D5: what they share */
.V .c-sum{display:inline-flex;flex-wrap:wrap;align-items:center}
.V .c-sum>*+*::before{content:"·";margin:0 .4em;color:var(--ink-3);text-decoration:none;display:inline-block}
.V .c-soon{position:relative;font:inherit;color:var(--ink);text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px;text-decoration-color:var(--copper)}
.V .c-soon::after{content:"";position:absolute;left:0;right:-4px;top:50%;height:44px;transform:translateY(-50%)}
.V .c-has{margin-top:2px;font:400 13px/1.45 Poppins,sans-serif;color:var(--ink-2)}.V .c-has b{font-weight:600;color:var(--ink)}
/* a coffee: its bag, its flavours drawn, what the roasted bag costs and what the green costs by the kilo */
.V .c-tt{display:flex;gap:7px;margin-top:5px;color:var(--copper)}.V .c-tt .dt-ico{width:21px;height:21px;stroke-width:1.4}
.V .c-card .dt-prod__notes{margin-top:2px}
.V .c-card .dt-prod__price{margin-top:6px}.V .c-card .dt-prod__price small{display:block;margin-top:1px;font:400 12.5px/1.45 Poppins,sans-serif;color:var(--ink-2)}
.V .c-card .dt-prod__stock{margin-top:1px;font-size:12.5px;line-height:1.45;color:var(--ink-3)}.V .c-card .dt-prod__stock>span{display:block}
@media (min-width:1200px){.V .c-card .dt-prod__stock>span{display:inline}.V .c-card .dt-prod__stock>span+span::before{content:"· "}}
.V .d-c .d-c__new{white-space:nowrap;letter-spacing:.05em;padding:0 8px}
/* the bar that follows: comparing beside the filters */
.V .c-cmp{margin-left:auto;background:none;color:var(--ink)}.V .c-cmp .dt-ico{width:21px;height:21px}.V .c-cmp+.d-find{margin-left:0}
.V .k-only{display:flex;flex-wrap:wrap;align-items:center;gap:2px 10px;margin-top:12px;padding:8px 14px;border-radius:12px;background:var(--cream);color:var(--brown)}.V .k-only .dt-link{min-height:44px;font-size:13px}
/* the farm's page without a portrait: its words, not an empty frame */
.V .k-pg__ph:empty{display:none}.V .k-pg__who:has(.k-pg__ph:empty){grid-template-columns:minmax(0,1fr)}
/* the page of a coffee: shipping, and on a phone the way to buy at hand */
.V .c-ship{display:flex;align-items:flex-start;gap:8px;text-wrap:balance;margin:6px 0 0;font:400 13px/1.45 Poppins,sans-serif;color:var(--ink-2)}.V .c-ship[hidden]{display:none}.V .c-ship .dt-ico{flex:none;width:18px;height:18px;color:var(--copper)}
.V .c-buy{display:none}
@media (max-width:767px){
  .V .d-sum .c-sum{font-size:13px}.V .d-sum .e-ex{font-size:12px}
  .V .pdp__img{aspect-ratio:5/4}
  /* the way back starts right under the header, in the same line as the language button and with its room kept free */
  .V .pdp__back{min-height:58px;margin-top:-22px;align-items:center;padding-top:0;padding-bottom:0}
  .V .pdp{gap:16px}
  .V .c-buy{position:fixed;left:0;right:0;bottom:var(--c-low,0px);z-index:40;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 16px;border-top:1px solid var(--line);background:rgba(255,255,255,.97);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transform:translateY(12px);opacity:0;visibility:hidden;pointer-events:none}
  .V .c-buy.is-on{transform:none;opacity:1;visibility:visible;pointer-events:auto}
  .V .c-buy__t{min-width:0;margin:0}.V .c-buy__t b{display:block;font:500 14px/1.3 Poppins,sans-serif;color:var(--ink)}.V .c-buy__t small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:400 12.5px/1.4 Poppins,sans-serif;color:var(--ink-3)}
  .V .c-buy .pp-btn{flex:none;width:auto;min-width:0;height:48px;padding:0 20px;white-space:nowrap}
}
@media (max-width:767px) and (prefers-reduced-motion:no-preference){.V .c-buy{transition:transform .2s ease,opacity .2s ease,visibility 0s linear .2s}.V .c-buy.is-on{transition:transform .2s ease,opacity .2s ease,visibility 0s}}
/* computer: every card the same size, however many coffees the farm has; what is not for sale today takes the room beside them */
@media (min-width:1000px){
  .V .x-farm:not(.d-hit) .l-lots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:start}
  .V .x-farm:not(.d-hit) .l-cards{grid-column:1/-1;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin:0}
  .V .x-farm:not(.d-hit) .l-cards--1{grid-column:span 1;grid-template-columns:minmax(0,1fr)}.V .x-farm:not(.d-hit) .l-cards--2{grid-column:span 2;grid-template-columns:repeat(2,minmax(0,1fr))}
  .V .x-farm:not(.d-hit) .l-lines{grid-column:1/-1;margin:0;border-top:0}
  .V .x-farm:not(.d-hit) .l-cards--1+.l-lines{grid-column:2/-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.V .x-farm:not(.d-hit) .l-cards--2+.l-lines{grid-column:3/-1;display:grid;gap:20px}
  /* a coffee to come is drawn as one more card, empty for now */
  .V .x-farm:not(.d-hit) :is(.l-cards--1,.l-cards--2)+.l-lines .l-line{display:block;padding:0;border:0}
  .V .x-farm:not(.d-hit) :is(.l-cards--1,.l-cards--2)+.l-lines .l-line>.dt-ico:first-child{display:block;width:100%;height:auto;aspect-ratio:1;padding:38%;border-radius:16px;background:var(--cream);color:var(--copper);stroke-width:1.3}
  .V .x-farm:not(.d-hit) :is(.l-cards--1,.l-cards--2)+.l-lines .l-line>.dt-ico:last-child{display:none}
  .V .x-farm:not(.d-hit) :is(.l-cards--1,.l-cards--2)+.l-lines .l-line>span{display:block;margin-top:12px}.V .x-farm:not(.d-hit) :is(.l-cards--1,.l-cards--2)+.l-lines .l-line b{display:block;font:600 16px/1.35 Inter,Poppins,sans-serif;color:var(--ink-2)}.V .x-farm:not(.d-hit) :is(.l-cards--1,.l-cards--2)+.l-lines .l-line small{display:block;margin-top:4px}.V .x-farm:not(.d-hit) :is(.l-cards--1,.l-cards--2)+.l-lines .l-line small::before{content:none}
  .V .x-farm:not(.d-hit) .l-card{display:flex;flex-direction:column;align-items:stretch;gap:12px}.V .x-farm:not(.d-hit) .l-card .dt-prod__media{aspect-ratio:1}
}`
  };
  DT.cinco = (def) => DT.dfinal(Object.assign({}, C, def, { css: C.css + (def.css || '') }));
  Object.assign(DT.cinco, { base: C, ICO, SAY, or, fams, draws, hasGreen, greenLine, greenHtml, nb, roasted, counts, hasText, soldText, nextText });
})();
