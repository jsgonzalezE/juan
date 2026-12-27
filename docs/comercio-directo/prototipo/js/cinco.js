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
  const LIST = L.form({});
  const roasted = () => T('12\u00a0oz roasted bag', 'bolsa tostada de 340\u00a0g');
  /* the two lines of money on a card, short: what the roasted bag costs, and what the green costs by the kilo with how much is left */
  const nb = (s) => String(s).replace(/ /g, '\u00a0');
  const bagHtml = () => e(T('12\u00a0oz roasted', '340\u00a0g tostado'));
  /* on a narrow card each says its own line: the price of the kilo, and under it how many are left */
  const greenHtml = (l) => {
    if (!DT.isOpen(l)) return ''; if (!hasGreen(l)) return `<span class="dt-prod__stock"><span>${e(nb(T('Roasted only today', 'Hoy solo tostado')))}</span></span>`;
    const m = DT.money(DT.price(l, 'green', 'k1')); const kg = nb(DT.kgText(DT.avail(l)));
    return `<span class="dt-prod__stock"><span>${e(nb(T(`Green ${m}/kg`, `Verde ${m}/kg`)))}</span> <span>${T(`${e(kg)}<i class="c-left">\u00a0left</i>`, `<i class="c-left">quedan\u00a0</i>${e(kg)}`)}</span></span>`;
  };
  const counts = (all) => { const now = all.filter(DT.isOpen).length; const next = all.filter(DT.isNext).length; const paused = all.filter(DT.isPaused).length; return { now, next, paused, sold: all.length - now - next - paused }; };
  const soldText = (n) => T(`${n} sold out`, `${n} ${n === 1 ? 'agotado' : 'agotados'}`); const nextText = (n) => T(`${n} to come`, `${n} por llegar`); const pausedText = (n) => T(`${n} paused`, `${n} en pausa`);
  const hasText = (lots) => { const open = lots.filter(DT.isOpen); if (!open.length) return e(T('Nothing for sale today', 'Hoy sin café a la venta')); return `<b>${e(L.coffees(open.length))}</b> · ${e(`${T('from', 'desde')} ${DT.money(Math.min(...open.map(DT.fromPrice)))}`)}`; };

  const C = {
    oneTaste: true, keepPick: true, bagThumb: true, backLayers: true,
    flavours() { return P.TASTE().map(([val, , text]) => [val, ICO[val], text]); },
    /* after a search on a phone, the row of farms ends up behind the bar that follows: with it in sight by a pixel, the bar would not come */
    sumOff(root) {
      const n = B.sumOff.call(this, root); const r = I.phone() && root.querySelector(this.barFrom); const m = root.querySelector('[data-x-mini]'); if (!r || !m || !r.getClientRects().length) return n;
      const d = root.querySelector('[data-f-sum]').getBoundingClientRect().top - r.getBoundingClientRect().bottom; return d >= 0 && d < 24 ? Math.min(n, Math.floor(d) + m.offsetHeight - 2) : n;
    },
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
      return `<span class="c-sum"><span>${e((g > 5 ? `${L.farms(g)} · ` : '') + L.coffees(c.now))}</span>${c.next ? `<button type="button" class="c-soon" data-k-tool="crop" aria-haspopup="dialog">${e(nextText(c.next))}<span class="dt-sr">: ${e(T('see when and ask for an alert', 'ver cuándo y pedir aviso'))}</span></button>` : ''}${c.paused ? `<span>${e(pausedText(c.paused))}</span>` : ''}${c.sold ? `<span>${e(soldText(c.sold))}</span>` : ''}</span><span class="e-ex">${e(T('Sample data', 'Datos de ejemplo'))}</span>`;
    },
    /* the answer in words: «6 de 9 cafés saben a fruta» */
    countLine(res) {
      const f = F.f(); const c = counts(res.reduce((a, r) => a.concat(r.found), [])); const all = DT.openLots().length; const only = f.taste.length > 0 && F.n() === f.taste.length && !F.q().trim(); const w = or(f.taste.map((k) => SAY()[k]));
      const main = !c.now ? T('None for sale today', 'Hoy ninguno a la venta')
        : only ? T(`${c.now} of ${all} coffees ${c.now === 1 ? 'tastes' : 'taste'} of ${w}`, `${c.now} de ${all} cafés ${c.now === 1 ? 'sabe' : 'saben'} a ${w}`)
          : T(`${c.now} of ${all} coffees`, `${c.now} de ${all} cafés`);
      return [main, c.next ? nextText(c.next) : '', c.paused ? pausedText(c.paused) : '', c.sold ? soldText(c.sold) : ''].filter(Boolean).map((x, i) => (i ? nb(x) : x)).join(' · ');
    },
    index(res, view) { return B.index.call(this, res, view).replace(/(<span class="d-c__new">)[^<]*/g, `$1${e(T('New coffee', 'Café nuevo'))}`); },
    /* a photo that is not of the family does not need a note; an empty portrait is never drawn */
    wait() { return ''; },
    noFace() { return ''; },
    /* one note, at the end of the list and on the farm's page: the kilos are as much of an example as the prices */
    note() { return `<p class="dt-small dt-lotsnote"><span class="dt-tag dt-tag--cream l-ex">${e(T('Sample prices, kilos and photos', 'Precios, kilos y fotos de ejemplo'))}</span></p>`; },
    list(res, view) { return LIST.list.call(this, res, view).replace(/<p class="dt-small dt-lotsnote">.*?<\/p>/, () => this.note()); },
    /* on the farm's page its coffees are the same cards as in the list */
    pageLots(g) { return `${I.lotsHead(g, { note: false })}${this.lots({ g, lots: I.lots(g), all: I.lots(g) }, {})}${this.note()}`; },
    /* a farm with two things to show gives the room of the third to its photo, so on a computer no column stays empty */
    /* its big photo opens the farm too, for whoever touches it; for the rest, the link with words beside it does */
    farm(r, view, i, v) { const h = P.base.farm.call(this, r, view, i, v).replace('</figure>', `${C.door(r.g)}</figure>`); return F.active() || r.lots.length !== 2 ? h : h.replace('class="x-farm"', 'class="x-farm is-2"').replace(/100vw, 430px/g, '100vw, 680px'); },
    /* in a search, on a computer, the farm keeps its photo at the left, big enough to fill its column */
    hit(r, view, i, v) { return P.base.hit.call(this, r, view, i, v).replace(/sizes="60px"/, 'sizes="(min-width:1100px) 430px, (min-width:1000px) 300px, 60px"').replace(/(<span class="dt-photo d-hit__ph">.*?)<\/span>/, (m, a) => `${a}${C.door(r.g)}</span>`); },
    /* in a search, what the farm has besides: counted like everywhere else, today's apart from what is to come */
    cutText(r) {
      const now = r.lots.filter(DT.isOpen).length; const all = r.all.filter(DT.isOpen).length; const c = counts(r.all.filter((l) => !r.lots.includes(l))); const see = T('See it', 'Ver'); const them = T('See them', 'Ver');
      if (all > now) return [now ? T(`Showing ${now} of its ${all} coffees today.`, `Mostramos ${now} de sus ${all} cafés de hoy.`) : T(`It has ${all} other ${all === 1 ? 'coffee' : 'coffees'} for sale today.`, `Hoy tiene ${all === 1 ? 'otro café' : `otros ${all} cafés`} a la venta.`), T('See them all', 'Ver todos')];
      const rest = [c.next ? nextText(c.next) : '', c.paused ? pausedText(c.paused) : '', c.sold ? soldText(c.sold) : ''].filter(Boolean).join(T(' and ', ' y ')); return [T(`It also has ${rest}.`, `También tiene ${rest}.`), c.next + c.paused + c.sold === 1 ? see : them];
    },
    door(g, post) { return `<a class="c-door" href="${DT.farmHref(g.id, post)}" tabindex="-1" aria-hidden="true"></a>`; },
    /* «quien» lands on who works the farm */
    landFarm(root, D, post, focus) {
      const w = post === 'quien' && root.querySelector('.k-pg__who'); if (!w) { K.land(root, post, focus); return; }
      const bar = root.querySelector('.f-back'); DT.jump(w.getBoundingClientRect().top + window.scrollY - I.headH() - (bar ? bar.offsetHeight : 0) - 14); const h = w.querySelector('h2'); h.setAttribute('tabindex', '-1'); I.focus(h);
    },
    has(r) { return `<p class="c-has">${hasText(r.all || r.lots)}</p>`; },
    body(r, view, i, v) {
      const g = r.g; const f = I.face(g, view); const id = e(g.id);
      return `<header class="l-id"><div><h3 class="dt-title" id="x-t-${id}" tabindex="-1">${e(f.name)}</h3><p class="l-where">${e(view === 'grower' ? f.where : L.place(g)).replace(/([\d.,]+(?:–[\d.,]+)?) m$/, '<span class="c-alt">$1 m</span>')}</p>${v.has(r)}</div>${L.more(g, view)}</header>
          ${v.lots(r, { eager: i < 2 })}`;
    },
    card(l, o = {}) {
      const tag = DT.isLow(l) ? T('Last kilos', 'Últimos kilos') : l.isNew ? T('New coffee', 'Café nuevo') : '';
      return `<a class="dt-prod l-card c-card" href="${DT.lotHref(l.id)}" data-lotcard="${e(l.id)}">
      <span class="dt-prod__media">${DT.bag(l, o)}${tag ? `<span class="dt-prod__tag">${e(tag)}</span>` : ''}</span>
      <span class="dt-prod__body"><span class="dt-prod__name">${e(DT.lotTitle(l))}</span>${draws(l)}<span class="dt-prod__notes">${e(o.notes || L.taste(l))}</span>
        <span class="dt-prod__price">${e(DT.money(DT.fromPrice(l)))} <small>${bagHtml()}</small></span>
        ${greenHtml(l)}</span></a>`;
    },
    /* the bar that follows also compares */
    strip(v, res, view) { return P.base.strip.call(this, v, res, view).replace('<button type="button" class="x-find d-find"', `<button type="button" class="x-find c-cmp" data-k-tool="lot" aria-haspopup="dialog" aria-label="${e(T('Compare coffees', 'Comparar cafés'))}" title="${e(T('Compare coffees', 'Comparar cafés'))}">${DT.icon('scale')}</button>$&`); },
    cmpOnly(kind) { if (!F.active()) return null; const res = F.res(); const ids = new Set(kind === 'lot' ? res.reduce((a, r) => a.concat(r.found.filter(DT.isOpen).map((l) => l.id)), []) : res.filter((r) => r.found.some(DT.isOpen)).map((r) => r.g.id)); return ids.size ? ids : null; },
    cmpSub(kind, x) { return kind === 'lot' ? `${L.short(DT.growerOf(x))} · ${L.taste(x)}` : ''; },

    /* ---------- the page of a coffee ---------- */
    onLot(root, l, st, o) {
      document.documentElement.style.scrollPaddingBottom = '';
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
      const on = I.phone() && !seen && !past; document.documentElement.style.scrollPaddingBottom = on ? `${b.offsetHeight + low + 16}px` : ''; b.style.setProperty('--c-low', `${low}px`); b.classList.toggle('is-on', on); b.querySelector('[data-c-add]').tabIndex = on ? 0 : -1; b.setAttribute('aria-hidden', String(!on));
    },
    offLot() { document.documentElement.style.scrollPaddingBottom = ''; if (this._see) { window.removeEventListener('scroll', this._see); window.removeEventListener('resize', this._see); } this._see = this._bar = null; },

    css: `
/* D1 to D5: what they share */
.V .c-sum{display:inline-flex;flex-wrap:wrap;align-items:center}
.V .c-sum>*+*::before{content:"·";margin:0 .4em;color:var(--ink-3);text-decoration:none;display:inline-block}
.V .c-door{position:absolute;inset:0;z-index:2;border-radius:inherit}
.V .c-soon{position:relative;font:inherit;color:var(--ink);text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px;text-decoration-color:var(--copper)}
/* its finger room grows downwards: above it are the flavours, with their own */
.V .c-soon::after{content:"";position:absolute;left:-4px;right:-6px;top:-5px;height:44px}
.V .c-has{margin-top:2px;font:400 13px/1.45 Poppins,sans-serif;color:var(--ink-2)}.V .c-has b{font-weight:600;color:var(--ink)}
/* a coffee: its bag, its flavours drawn, what the roasted bag costs and what the green costs by the kilo */
.V .c-tt{display:flex;gap:7px;margin-top:5px;color:var(--copper)}.V .c-tt .dt-ico{width:20px;height:20px;stroke-width:1.4}
.V .c-card .dt-prod__notes{margin-top:2px}
.V .c-card .dt-prod__price small{font:400 12.5px/1.45 Poppins,sans-serif;color:var(--ink-2);white-space:nowrap}
.V .c-card .dt-prod__stock{margin-top:1px;font-size:12.5px;line-height:1.5;color:var(--ink-3)}.V .c-card .dt-prod__stock>span{white-space:nowrap}.V .c-card .dt-prod__stock>span+span::before{content:"· "}.V .c-left{font-style:normal}.V .c-alt{white-space:nowrap}
/* cards side by side: their prices at the same height, however long the notes of each one */
.V .l-cards>li{display:flex;flex-direction:column}.V .l-cards>li>.l-card{flex:1 0 auto}
.V .c-card{display:flex;flex-direction:column}.V .c-card .dt-prod__body{flex:1 0 auto;display:flex;flex-direction:column}.V .c-card .dt-prod__price{margin-top:auto;padding-top:6px}
/* lying down, the words start level with the photo */
.V .l-cards--1 .c-card,.V .l-cards>li:last-child:nth-child(odd) .c-card{align-items:start}
@media (max-width:999px){.V .c-card .dt-prod__stock{min-height:3em}.V .c-card .dt-prod__stock>span{display:block}.V .c-card .dt-prod__stock>span+span::before{content:none}}
@media (max-width:359px){.V .c-card .dt-prod__price small{letter-spacing:-.02em}.V .c-card .dt-prod__stock{font-size:12px;letter-spacing:-.02em}}
.V .d-c .d-c__new{white-space:nowrap;letter-spacing:.05em;padding:0 8px}
/* the bar that follows: comparing beside the filters */
.V .c-cmp{margin-left:auto;background:none;color:var(--ink)}.V .c-cmp .dt-ico{width:21px;height:21px}.V .c-cmp+.d-find{margin-left:0}.V .x-mini.is-dup .d-find{display:none}
.V .k-only{display:flex;flex-wrap:wrap;align-items:center;gap:2px 10px;margin-top:12px;padding:8px 14px;border-radius:12px;background:var(--cream);color:var(--brown)}.V .k-only .dt-link{min-height:44px;font-size:13px}
/* the bar that follows on a phone: the whole name of the farm. Where it does not fit beside its photo, the photo leaves */
@media (max-width:767px){.V .d-bar .x-minin{gap:10px}.V .d-pick__b{gap:6px;padding-right:8px;letter-spacing:-.01em}}
@media (min-width:340px) and (max-width:389px){.V .d-pick__b .dt-photo{display:none}.V .d-bar .x-minin{gap:6px}.V .d-pick__b{gap:4px;padding-left:12px;padding-right:6px}}
/* a coffee to come, on a phone: its name and, under it, when */
@media (max-width:767px){.V .l-line.is-next small{display:block}.V .l-line.is-next small::before{content:none}}
/* the farm's page: three facts that fit, and its coffees as in the list */
.V .k-facts dt{white-space:normal}.V .k-pg__lots .l-lots{margin-top:18px}
/* who grows it, on the page of a coffee: the two faces whole */
.V .pp-farm__ph img[src*="family-miraflores"]{object-position:50% 24%}
/* the farm's page on a phone: its photo a little taller, so a name of two lines and the place over it stay under the header */
@media (max-width:767px){body:has(.V .k-pg) .dt-hero .banner-media img{min-height:330px}body:has(.V .k-pg) .dt-hero .banner-title:focus,.V .k-pg__t h2:focus{outline:none}}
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
/* computer: every card the same size, however many coffees the farm has and with any filter; what is not for sale today takes the room beside them */
@media (min-width:1000px){
  .V .x-farm .l-lots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:start}
  .V .x-farm .l-cards{grid-column:1/-1;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin:0}
  .V .x-farm .l-cards--1{grid-column:span 1;grid-template-columns:minmax(0,1fr)}.V .x-farm .l-cards--2{grid-column:span 2;grid-template-columns:repeat(2,minmax(0,1fr))}
  .V .x-farm .l-lines{grid-column:1/-1;margin:0;border-top:0}.V .x-farm .dt-cut{grid-column:1/-1}
  .V .x-farm .l-cards--1+.l-lines{grid-column:2/-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.V .x-farm .l-cards--2+.l-lines{grid-column:3/-1;display:grid;gap:20px}
  /* a coffee to come is drawn as one more card, empty for now */
  .V .x-farm :is(.l-cards--1,.l-cards--2)+.l-lines .l-line{display:block;padding:0;border:0}
  .V .x-farm :is(.l-cards--1,.l-cards--2)+.l-lines .l-line>.dt-ico:first-child{display:block;width:100%;height:auto;aspect-ratio:1;padding:38%;border-radius:16px;background:var(--cream);color:var(--copper);stroke-width:1.3}
  .V .x-farm :is(.l-cards--1,.l-cards--2)+.l-lines .l-line>.dt-ico:last-child{display:none}
  .V .x-farm :is(.l-cards--1,.l-cards--2)+.l-lines .l-line>span{display:block;margin-top:12px}.V .x-farm :is(.l-cards--1,.l-cards--2)+.l-lines .l-line b{display:block;font:600 16px/1.35 Inter,Poppins,sans-serif;color:var(--ink-2)}.V .x-farm :is(.l-cards--1,.l-cards--2)+.l-lines .l-line small{display:block;margin-top:4px}.V .x-farm :is(.l-cards--1,.l-cards--2)+.l-lines .l-line small::before{content:none}
  .V .x-farm .l-card{display:flex;flex-direction:column;align-items:stretch;gap:12px}.V .x-farm .l-card .dt-prod__media{aspect-ratio:1}
  /* the words of a farm start level with its photo, and the photo does not grow past them */
  .V .x-farm .a-body{align-content:start}.V .x-farm:not(.d-hit)>.x-cover{max-height:540px}
  /* it is as tall as what it stands beside: a standing portrait does not stretch it */
  .V .x-farm:not(.d-hit) .x-cover>img{position:absolute;inset:0;width:100%;height:100%}
  /* two things to show: the photo takes the third column and the cards keep their size */
  .V .x-farm.is-2{grid-template-columns:minmax(0,1fr) calc((100% - 372px)*2/3 + 20px)}.V .x-farm.is-2 .l-lots{grid-template-columns:repeat(2,minmax(0,1fr))}.V .x-farm.is-2 .l-cards--1+.l-lines{grid-column:2;grid-template-columns:minmax(0,1fr)}
  /* a search keeps the same two columns: the farm at the left and what answers at the right */
  .V .x-farm.d-hit{grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:22px 32px;align-items:start}
  .V .d-hit__h{grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:14px}.V .d-hit__ph{grid-column:1/-1;width:100%;height:auto;aspect-ratio:16/9;border-radius:20px}.V .d-hit__ph>img[src*="family-miraflores"]{object-position:50% 14%}
  /* the coffees on the farm's page, four in a row */
  .V .k-pg__lots .l-cards{grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}.V .k-pg__lots .l-card{display:flex;flex-direction:column;align-items:stretch;gap:12px}.V .k-pg__lots .l-card .dt-prod__media{aspect-ratio:1}.V .k-pg__lots .l-lines{max-width:560px}
}
@media (min-width:1100px){.V .x-farm.is-2{grid-template-columns:minmax(0,1fr) calc((100% - 518px)*2/3 + 20px)}.V .x-farm.d-hit{grid-template-columns:minmax(0,430px) minmax(0,1fr);gap:26px 48px}}
`
  };
  DT.cinco = (def) => DT.dfinal(Object.assign({}, C, def, { css: C.css + (def.css || '') }));
  Object.assign(DT.cinco, { base: C, ICO, SAY, or, fams, draws, hasGreen, greenHtml, bagHtml, nb, roasted, counts, hasText, soldText, nextText, pausedText });
})();
