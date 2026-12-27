/* D3 · Tres vistas: flavour stops being a section and becomes the third word, Farms · Growers · Flavors.
     farm, grower   what D has, without the question of flavour in between: words, round photos, one line with the count, the list
     taste          the same page seen by flavour: the circles are the five drawings, the list is a shelf per flavour
   A coffee stands once, under the first of its notes (DT.cinco.fams(l)[0]); its other flavours are the drawings on its card.
   The third view is this version's own memory (DT.keep 'view' = 'taste'); for the shared pieces, which only know two, it reads as 'farm'. */
(function () {
  'use strict';
  const DT = window.DT; if (!DT || !DT.cinco) return;
  const X = DT.cinco; const B = X.base; const P = DT.pulida; const L = DT.ligera; const I = DT.idea; const F = I.F; const K = DT.finca; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  const FORM = L.form({});                       /* the list and the change of view as every light form does them */
  const KEYS = ['choco', 'caramel', 'fruit', 'citrus', 'flower']; const STEP = 10;
  const isTaste = () => DT.kept('view', 'farm') === 'taste';
  const seen = (v) => (isTaste() ? 'taste' : I.view(v));
  const VIEWS = () => [...K.views(), ['taste', T('Flavors', 'Sabores'), 'cup']];
  const word = (k) => (P.TASTE().find((x) => x[0] === k) || [0, 0, T('Other flavors', 'Otros sabores')])[2];
  const draw = (k, cls) => K.icon(X.ICO[k] || 'cup', cls);
  const main = (l) => X.fams(l)[0] || 'other';
  const n1 = (n) => T(`${n} ${n === 1 ? 'coffee' : 'coffees'}`, `${n} ${n === 1 ? 'café' : 'cafés'}`);

  /* The flavour with more coffees goes first: the view opens on a full shelf and not on one bag alone, and the drawings read from
     more to less, like the shelves under them. It counts what there is today, never the search, so filtering moves nothing. */
  const order = () => {
    const n = {}; KEYS.forEach((k) => { n[k] = [0, 0]; }); DT.openLots().forEach((l) => X.fams(l).forEach((k, i) => { if (n[k]) { n[k][0]++; if (!i) n[k][1]++; } }));
    return KEYS.slice().sort((a, b) => (n[b][0] - n[a][0]) || (n[b][1] - n[a][1]) || (KEYS.indexOf(a) - KEYS.indexOf(b))).concat('other');
  };
  /* how many coffees of today taste of a flavour, whichever note it is, with the rest of the search as it is: the number of its circle, of its heading and of its tag */
  const tasteN = (k) => F.res(Object.assign(F.f(), { taste: [k] })).reduce((a, r) => a + r.found.filter(DT.isOpen).length, 0);
  /* one shelf per flavour: own = the coffees that have it as their first note (today first), all = every coffee that tastes of it. In a search, the flavour asked for goes first */
  const shelves = () => {
    const on = F.active(); const by = {}; F.res().forEach((r) => r.found.forEach((l) => { (by[main(l)] = by[main(l)] || []).push(l); }));
    const ask = F.f().taste;
    return order().map((k) => ({ k, own: (by[k] || []).filter(DT.isOpen), off: (by[k] || []).filter((l) => !DT.isOpen(l)) }))
      .map((s) => Object.assign(s, { all: s.k === 'other' ? s.own.length : tasteN(s.k) })).filter((s) => s.own.length || s.off.length || (!on && s.all)).sort((a, b) => ask.includes(b.k) - ask.includes(a.k));
  };
  /* how many coffees of a shelf are on the page, for this same search */
  const sig = () => JSON.stringify([F.q(), F.f()]);
  const upTo = (k) => { const m = DT.kept('smore', null); return STEP + (m && m.sig === sig() ? Number(m.n[k]) || 0 : 0); };
  const widen = (k, n) => { const m = DT.kept('smore', null); const old = m && m.sig === sig() ? m.n : {}; DT.keep('smore', { sig: sig(), n: Object.assign({}, old, { [k]: n - STEP }) }); };
  const only = (n) => T(`main note in ${n}`, `nota principal en ${n}`);
  const shelfText = (s) => {
    const n = s.own.length; const ask = F.f().taste; if (!s.all && !n) return e(T('Nothing for sale today', 'Hoy sin café a la venta'));
    /* in a search for a flavour, the shelves of the others say why their coffees are there */
    if (ask.length === 1 && s.k !== ask[0] && n) { const w = X.SAY()[ask[0]]; return e(T(`${n1(n)} that also ${n === 1 ? 'tastes' : 'taste'} of ${w}`, `${n1(n)} que también ${n === 1 ? 'sabe' : 'saben'} a ${w}`)); }
    if (n === s.all || s.k === 'other') return X.hasText(s.own);
    return `<b>${e(T(`${n1(s.all)} today`, `${n1(s.all)} hoy`))}</b> · ${e(n ? only(n) : T('in none is it the main note', 'en ninguno es la nota principal'))}`;
  };
  const alsoText = (s) => { const w = X.SAY()[s.k]; return s.all === 1 ? T(`See the coffee that tastes of ${w}`, `Ver el café que sabe a ${w}`) : T(`See the ${s.all} coffees that taste of ${w}`, `Ver los ${s.all} cafés que saben a ${w}`); };
  /* what is not for sale today, on one line; away from its farm it has to say whose it is */
  const offLine = (l) => L.line(l).replace('<small>', `$&${e(L.short(DT.growerOf(l)))} · `);
  const plain = (html) => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent; };

  DT.register(X({
    id: 'v90', n: 'D3',
    name: { es: 'Tres vistas', en: 'Three views' },
    idea: { es: 'La D con tres formas de mirar: por finca, por caficultor o por sabor. Cada una muestra solo lo suyo.', en: 'D with three ways to look: by farm, by grower or by flavour. Each shows only its own.' },

    /* ---------- the top: three words, their circles, and one line with the count and the way to search ---------- */
    head: () => (isTaste() ? T('Pick the flavor, buy its coffee', 'Elige el sabor, compra su café') : I.headline(I.view())),
    top(v, res, view) {
      return `<h2 class="dt-sr" data-s-h>${e(v.head())}</h2>
      <div class="s-top"><div class="d-top">${v.sel(view)}</div><div class="d-idx" data-x-idx>${v.index(res, view)}</div>
        <div class="s-line" data-f-sum>${P.info(v)}${P.fbtn(P.fword(v))}${P.chips(v)}</div></div>`;
    },
    /* on a phone only the answer; what is to come or sold out is said in the list */
    countLine(res) { const xs = B.countLine.call(this, res).split(' · '); return I.phone() ? xs[0] : xs.map((x, i) => (i ? X.nb(x) : x)).join(' · '); },
    sel() { const now = seen(this); return `<div class="a-words s-words" role="group" aria-label="${e(T('View by', 'Ver por'))}" data-k-sw>${VIEWS().map(([id, t, ico]) => `<button type="button" data-i-view="${id}" aria-pressed="${id === now}">${K.icon(ico, 'k-sw__i')}<span>${e(t)}</span></button>`).join('')}</div>`; },
    tabs() { const now = seen(this); return `<div class="d-tabs e-ico e-ico--seg" role="group" aria-label="${e(T('View by', 'Ver por'))}" data-d-tabs>${VIEWS().map(([id, t, ico]) => `<button type="button" data-i-view="${id}" aria-pressed="${id === now}" aria-label="${e(t)}" title="${e(t)}">${K.icon(ico)}</button>`).join('')}</div>`; },
    index(res, view) {
      if (!isTaste()) return B.index.call(this, res, view);
      const by = new Map(shelves().map((s) => [s.k, s]));
      return `<div class="d-row" style="--n:5" role="group" aria-label="${e(T('Go to a flavor', 'Ir a un sabor'))}">${order().filter((k) => k !== 'other').map((k) => {
        const s = by.get(k); const n = tasteN(k); const go = s || n; const say = n || !s ? n1(n) : T('not today', 'hoy no'); const on = F.f().taste.includes(k);
        /* in a search it may have no shelf of its own: then it asks for that flavour instead of the one there is */
        return `<${go ? `button type="button" ${s ? `data-s-go="${k}"` : `data-s-also="${k}"`}${on ? ' aria-current="true"' : ''}` : 'span aria-hidden="true"'} class="d-c s-c${go ? '' : ' is-out'}${on ? ' is-on' : ''}"><span class="d-c__ph s-ph">${draw(k)}</span><span class="d-c__t">${e(word(k))}<span class="dt-sr">: </span><small>${e(say)}</small></span></${go ? 'button' : 'span'}>`;
      }).join('')}</div>`;
    },

    /* ---------- the list by flavour ---------- */
    list(res, view) {
      if (!isTaste()) return B.list.call(this, res, view);
      const xs = shelves(); if (!xs.length) return F.empty().replace(e(T('See every farm', 'Ver todas las fincas')), e(T('See every coffee', 'Ver todos los cafés')));
      return `<div class="s-all">${xs.map((s, i) => this.shelf(s, i)).join('')}</div><div class="l-end">${this.note()}</div>`;
    },
    shelf(s, i) {
      const { k, own, off } = s; const lim = upTo(k); const show = own.slice(0, lim); const rest = own.length - show.length; const lines = rest ? off.slice(0, 3) : off; const id = `s-t-${k}`; const c = Math.max(1, Math.min(own.length, 5));
      return `<section class="s-g${own.length ? '' : ' s-g--0'}" id="s-g-${k}" data-x-block="${k}" style="--c5:${c};--c3:${Math.min(c, 3)}" aria-labelledby="${id}">
        <header class="s-h"><h3 class="dt-title" id="${id}" tabindex="-1">${draw(k)}<span>${e(word(k))}</span></h3><p class="c-has">${shelfText(s)}</p></header>
        ${show.length ? `<ul class="l-cards s-cards${show.length === 1 ? ' l-cards--1' : ''}" aria-labelledby="${id}">${show.map((l, j) => `<li>${this.bagCard(l, k, { eager: i < 1 && j < 5, notes: this.taste(l) })}</li>`).join('')}</ul>` : '<span class="s-none" hidden></span>'}
        <div class="s-end">${rest ? `<p class="s-more"><button type="button" class="dt-btn dt-btn--ghost dt-btn--sm" data-s-more="${k}">${e(T(`Show ${Math.min(STEP, rest)} more`, `Ver ${Math.min(STEP, rest)} más`))}<span class="dt-sr"> · ${e(word(k))}</span></button><small>${e(T(`Showing ${show.length} of ${own.length}`, `Mostrando ${show.length} de ${own.length}`))}</small></p>` : ''}
          ${lines.length ? `<ul class="l-lines" aria-label="${e(T('Not for sale today', 'Hoy no están a la venta'))}">${lines.map((l) => `<li>${offLine(l)}</li>`).join('')}</ul>` : ''}
          ${s.all > own.length && !F.f().taste.length ? `<button type="button" class="s-also" data-s-also="${k}">${own.length ? '' : `<span class="s-also__i">${draw(k)}</span>`}<span>${e(alsoText(s))}</span>${DT.icon('arrow')}</button>` : ''}</div>
      </section>`;
    },
    /* the card of D with who grows it, and as drawings only the flavours the shelf is not already saying */
    bagCard(l, k, o) {
      const g = DT.growerOf(l); const farm = `<span class="s-farm"><span class="dt-photo">${I.photo(g, 'farm', { sizes: '30px', sm: true, eager: o.eager })}</span><span>${e(L.short(g))}</span></span>`;
      const xs = X.fams(l).filter((x) => x !== k);
      return B.card.call(this, l, o).replace('<span class="dt-prod__body">', `$&${farm}`).replace(X.draws(l), xs.length ? `<span class="c-tt" aria-hidden="true">${xs.map((x) => draw(x)).join('')}</span>` : '');
    },

    /* ---------- the bar that follows: its row and its list are farms, or flavours ---------- */
    chips(res, view, cur) { return isTaste() ? shelves().map((s) => `<button type="button" class="x-chip s-chip" data-s-go="${s.k}" data-s-chip><span class="s-dot">${draw(s.k)}</span><span>${e(word(s.k))}</span></button>`).join('') : P.base.chips.call(this, res, view, cur); },
    /* on a computer the circles end right where the first farm starts: gone to that farm, the bar is there and stays */
    shown(root, head, blocks, list) { const first = !!blocks.length && blocks[0].getBoundingClientRect().top <= head + this.off() + 2; return P.base.shown.call(this, root, first ? head + 30 : head, blocks, list); },
    onCur(root, k) {
      if (!isTaste()) return P.base.onCur.call(this, root, k);
      const near = this._at && root.querySelector(`#s-g-${this._at}`); const cur = root.querySelector(`#s-g-${k}`);
      if (near && cur) { const y = near.getBoundingClientRect().top; if (Math.abs(y - cur.getBoundingClientRect().top) < 4 || Math.abs(y - I.headH() - this.off()) < 4) k = this._at; } /* the one you went to: also when several share a row, or when it is so short that the next one is in sight */
      const t = root.querySelector('[data-d-cur]'); const ph = root.querySelector('[data-d-ph]'); if (t) t.textContent = word(k); if (ph) ph.innerHTML = draw(k);
      root.querySelectorAll('[data-s-chip],[data-d-menu] [data-s-go]').forEach((b) => { const on = b.getAttribute('data-s-go') === k; b.classList.toggle('is-on', on && b.hasAttribute('data-s-chip')); if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    },
    also(root) {
      const now = seen(this); const t = now === 'taste'; const h = root.querySelector('[data-s-h]'); if (h) h.textContent = this.head();
      root.classList.toggle('is-taste', t);
      const top = root.querySelector('.s-top'); if (top) top.classList.toggle('is-many', !!top.querySelector('.x-row')); /* with many farms the circles roll beside the words instead of pushing them */
      root.querySelectorAll('[data-d-tabs] [data-i-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-i-view') === now)));
      const m = root.querySelector('[data-d-menu]'); if (m) m.setAttribute('aria-label', t ? T('Go to a flavor', 'Ir a un sabor') : now === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'));
      const sr = root.querySelector('[data-d-pick] .dt-sr'); if (sr) sr.textContent = `: ${t ? T('go to another flavor', 'ir a otro sabor') : now === 'grower' ? T('go to another grower', 'ir a otro caficultor') : T('go to another farm', 'ir a otra finca')}`;
      if (t && m) m.innerHTML = `<ul>${shelves().map((s) => `<li><button type="button" class="d-item" data-s-go="${s.k}"><span class="s-dot">${draw(s.k)}</span><span><b>${e(word(s.k))}</b><small>${e(plain(shelfText(s)))}</small></span></button></li>`).join('')}</ul>`;
      this.fit(root);
    },
    /* the three words when they fit; if not, the chosen one keeps its word and the others are left as icons, with their name to hear and to point at */
    fit(root) {
      const w = root.querySelector('.s-words'); if (!w) return; w.classList.remove('is-tight'); const bs = [...w.children]; const gap = parseFloat(getComputedStyle(w).columnGap) || 0;
      const tight = bs.reduce((a, b) => a + b.getBoundingClientRect().width, gap * (bs.length - 1)) > w.clientWidth + 0.5; w.classList.toggle('is-tight', tight);
      bs.forEach((b) => { if (tight && b.getAttribute('aria-pressed') !== 'true') b.title = b.textContent.trim(); else b.removeAttribute('title'); });
    },

    /* ---------- going from one view to another, and to a flavour ---------- */
    wire(root) {
      this._at = null;
      root.addEventListener('click', (ev) => {
        const x = ev.target.closest && ev.target.closest('[data-i-view],[data-s-go],[data-s-more],[data-s-also]'); if (!x || !root.contains(x)) return; const a = (n) => x.getAttribute(n);
        if (a('data-i-view')) { if (a('data-i-view') !== seen(this)) this.setView(root, a('data-i-view'), x); return; } /* the shared switch reads this view as the one of farms, so it does not see the way back to them */
        if (a('data-s-go')) { this.shut(root); this.toShelf(root, a('data-s-go')); return; }
        if (a('data-s-more')) { const k = a('data-s-more'); const n = upTo(k); widen(k, n + STEP); this.fill(root); I.focus(root.querySelectorAll(`#s-g-${k} .l-card`)[n]); return; }
        const k = a('data-s-also'); const f = F.f(); f.taste = [k]; DT.keep('flt', f); F.reset(); this.fill(root); F.sync(root, this);
        const s = root.querySelector('[data-f-sum]'); window.scrollTo({ top: Math.max(0, s.getBoundingClientRect().top + window.scrollY - I.headH() - this.sumOff(root)), behavior: 'instant' }); I.focus(root.querySelector('.s-g .dt-title'));
      }, true);
      /* the words change width with the language, the letter size and the screen */
      if (window.ResizeObserver) { this._ro = new ResizeObserver(() => { if (root.isConnected) this.fit(root); }); const w = root.querySelector('.s-words'); [w, ...w.children].forEach((b) => this._ro.observe(b)); }
    },
    unwire() { if (this._ro) this._ro.disconnect(); this._ro = this._at = this._keep = this._from = null; },
    toShelf(root, k) {
      const b = root.querySelector(`#s-g-${k}`); if (!b) return; this._at = k; this._cur = null;
      window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + window.scrollY - I.headH() - this.off()), behavior: I.reduced() ? 'auto' : 'smooth' }); I.focus(b.querySelector('.dt-title')); this.spy(root);
    },
    /* the coffee being read: inside the farm or the shelf the bar is naming, the first one whose picture is still under the bar; if you are still at its photo, its first coffee */
    reading(root) {
      const id = CSS.escape(this._cur || ''); const b = id && root.querySelector(`#x-f-${id},#s-g-${id}`); if (!b) return null; const top = I.headH() + this.off(); const all = [...b.querySelectorAll('.l-card')];
      const c = all.find((x) => { const r = x.getBoundingClientRect(); return r.top + r.height * 0.45 > top; }) || all.pop() || b.querySelector('[data-lotcard]'); return c ? c.getAttribute('data-lotcard') : null;
    },
    setView(root, to, el) {
      const bar = !!el.closest('[data-d-tabs]'); const turn = bar && (seen(this) === 'taste') !== (to === 'taste');
      /* the coffee that was brought to the flavours goes back with you if you have not moved on from it */
      const same = this._from && Math.abs(window.scrollY - this._fromY) < 120;
      this._keep = turn ? (same ? this._from : this.reading(root)) : null; this._from = turn && to === 'taste' ? this._keep : null; this._at = null;
      FORM.setView.call(this, root, to, el);
    },
    /* from the bar, half way down: between farms and growers the same farm comes to the top (as in D); to the flavours, the same coffee on
       its shelf; back from them, the farm of that coffee. From the words at the top the page does not move */
    onView(root, to, el, read) {
      const l = this._keep && DT.lot(this._keep); this._keep = null; if (!l) return P.base.onView.call(this, root, to, el, read);
      this.shut(root); const head = I.headH() + this.off(); const y = (x) => x.getBoundingClientRect().top + window.scrollY;
      if (to !== 'taste') { const i = L.res().findIndex((r) => r.g.id === l.grower); if (i < 0) return; if (F.upTo(i, this.pageSize)) this.fill(root); const f = root.querySelector(`#x-f-${CSS.escape(l.grower)}`); if (f) window.scrollTo({ top: y(f) - head, behavior: 'instant' }); this.spy(root); return; }
      const k = main(l); const s = shelves().find((x) => x.k === k); if (!s) return; const at = s.own.indexOf(l); if (at >= upTo(k)) { widen(k, STEP * Math.ceil((at + 1) / STEP)); this.fill(root); }
      const g = root.querySelector(`#s-g-${k}`); const c = [...g.querySelectorAll('[data-lotcard]')].find((x) => x.getAttribute('data-lotcard') === l.id) || g; const all = y(c) + c.offsetHeight - y(g) < window.innerHeight - head - 60;
      this._at = k; this._cur = null; window.scrollTo({ top: Math.max(0, (all ? y(g) : y(c) - 14) - head), behavior: 'instant' }); this._fromY = window.scrollY; this.spy(root);
    },
    /* the way back from a farm says where it goes: to the flavours, if you came from them */
    farmPage(D, g, post) { const out = DT.dfinal.base.farmPage.call(this, D, g, post); if (isTaste()) out.body = out.body.replace(e(T('All the farms', 'Todas las fincas')), e(T('All the flavors', 'Todos los sabores'))); return out; },
    /* a farm asked for from the comparison is shown among the farms */
    onSelect(root) { if (!isTaste()) return; DT.keep('view', 'farm'); K.swTo(root.querySelector('.s-words'), 'data-i-view', 'farm'); this.fill(root); },

    css: `
/* ---- D3: three words, their circles and one line ---- */
.V .s-words{flex:1 1 auto;min-width:0;gap:32px}
.V .s-words>button{flex:none;white-space:nowrap}
.V .s-words.is-tight>button{min-width:44px;justify-content:center}
.V .s-words.is-tight>button[aria-pressed=false]>span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.V .s-line{display:flex;flex-wrap:wrap;align-items:center;gap:0 24px}
.V .s-line .e-info{flex:0 1 auto;margin:0}.V .s-line .e-flt{margin-left:0}
.V .s-line .e-info .d-sum{flex-wrap:nowrap}
.V .s-line .e-chips{flex:1 0 100%;margin:4px 0 6px}
/* here nothing on the page is pressed when a flavour is chosen, so it always has its tag, with its way out */
.V .e-chips:not(.is-mix) [data-f-rm=taste]{display:inline-flex}
/* a flavour in the place of a farm: the same circle, with its drawing */
.V .s-ph,.V .s-dot{display:grid;place-items:center;border-radius:50%;background:var(--cream);color:var(--brown)}
.V .s-ph .dt-ico{width:44%;height:44%;stroke-width:1.25}
.V .s-c .d-c__t small{display:block;font-size:12.5px;white-space:nowrap}
.V .s-c.is-on .s-ph{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--copper)}.V .s-c.is-on .d-c__t{font-weight:600}.V .s-c.is-on .d-c__t small{font-weight:400}
.V .s-c.is-out .s-ph{background:var(--paper);color:var(--ink-3);opacity:.6}
@media (hover:hover){.V .s-c:hover .s-ph{color:var(--copper)}}
/* the steam of the cup, when its word is chosen */
@media (prefers-reduced-motion:no-preference){
  .V .is-in svg>path[d^="M8 3.5c"]{animation:k-rise .6s .1s ease-out both}
  .V .s-words.is-tight>button[aria-pressed=true]>span{animation:s-word .32s ease-out both}
  .V .s-ph{transition:color .2s}
}
@keyframes s-word{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
/* ---- the shelves: a flavour, its coffees ---- */
.V .s-all{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0 20px;padding-top:30px}
.V .s-g{display:grid;grid-column:span var(--c5);grid-row:span 3;grid-template-columns:minmax(0,1fr);grid-template-rows:subgrid;align-content:start;padding-bottom:40px;scroll-margin-top:150px}
.V .s-h{padding-bottom:16px}
.V .s-h .dt-title{display:flex;align-items:center;gap:10px;font-size:34px}.V .s-h .dt-title:focus{outline:none}.V .s-h .dt-title>span{padding-top:.06em}
.V .s-h .dt-title .dt-ico{flex:none;width:30px;height:30px;stroke-width:1.4;color:var(--copper)}
.V .s-h .c-has{margin-top:4px}
.V .s-farm{display:flex;align-items:center;gap:7px;margin-bottom:3px;font:500 12.5px/1.3 Poppins,sans-serif;color:var(--ink-2)}
.V .s-farm .dt-photo{flex:none;width:24px;height:24px;border-radius:50%}.V .s-farm>span:last-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.V .s-g .l-card .c-tt{margin-top:4px}
.V .s-end{padding-top:12px}.V .s-end:empty{padding:0}
.V .s-end .l-lines{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,400px),1fr));gap:0 20px;margin:0;border:0}.V .s-end .l-lines>li{border-top:1px solid var(--line)}.V .s-end .l-lines .l-line{border:0}
.V .s-also{display:inline-flex;align-items:center;gap:8px;min-height:44px;font:500 13.5px/1.35 Poppins,sans-serif;color:var(--ink);text-align:left}
.V .s-also>.dt-ico{flex:none;width:16px;height:16px;color:var(--copper)}.V .s-also__i{display:none}
.V .s-more{display:flex;align-items:center;gap:12px 16px;flex-wrap:wrap;margin:6px 0 14px;font:400 13px/1.4 Poppins,sans-serif;color:var(--ink-3)}
@media (hover:hover){.V .s-also:hover span{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}}
@media (min-width:768px){
  .V .s-g .s-cards{display:grid;grid-template-columns:repeat(var(--c5),minmax(0,1fr));gap:26px 20px;align-items:start}
  .V .s-g .l-card{display:flex;flex-direction:column;align-items:stretch;gap:12px}.V .s-g .l-card .dt-prod__media{aspect-ratio:1}
  /* no coffee has it first today: in the place of a bag, its drawing, and the way to the ones that also have it */
  .V .s-g--0 .s-end{padding-top:0}.V .s-g--0 .s-also{display:block;width:100%}.V .s-g--0 .s-also__i{display:grid;place-items:center;aspect-ratio:1;margin-bottom:12px;border-radius:16px;background:var(--cream);color:var(--copper)}.V .s-g--0 .s-also__i .dt-ico{width:26%;height:26%;stroke-width:1.1}
  .V .s-g--0 .s-also>.dt-ico{display:inline-block;vertical-align:-3px;margin-left:8px}
  .V .s-g .c-card .dt-prod__stock>span{display:block}.V .s-g .c-card .dt-prod__stock>span+span::before{content:none}
}
@media (min-width:768px) and (max-width:1099px){.V .s-all{grid-template-columns:repeat(3,minmax(0,1fr))}.V .s-g{grid-column:span var(--c3)}.V .s-g .s-cards{grid-template-columns:repeat(var(--c3),minmax(0,1fr))}}
/* the bar: flavours where the farms were */
.V .s-dot{flex:none;width:34px;height:34px}.V .s-dot .dt-ico{width:20px;height:20px;stroke-width:1.4}
.V .d-item .s-dot{width:44px;height:44px}
/* a tablet: the five flavours whole in the bar, the drawing without its circle */
@media (min-width:768px) and (max-width:879px){.V .s-chip{gap:5px;padding-left:8px;padding-right:10px;font-size:12.5px}.V .s-chip .s-dot{width:22px;background:none}}
.V .d-item .s-dot .dt-ico{width:24px;height:24px}
.V.is-taste .d-pick__b .dt-photo{display:grid;place-items:center;background:none;color:var(--brown)}.V.is-taste .d-pick__b .dt-photo .dt-ico{width:21px;height:21px;transform:none}
/* a farm: on a computer where it is and what it has go on one line */
@media (min-width:1100px){
  .V .s-top{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto 1fr;gap:4px 40px}
  .V .s-top.is-many{grid-template-columns:max-content minmax(0,1fr)}.V .s-top .d-row.x-row{margin-top:-6px}.V .s-top .x-row .d-c{width:96px}
  .V .s-top .d-idx{grid-column:2;grid-row:1/3}.V .s-top .s-line{align-self:start;max-width:640px;column-gap:10px}.V .s-top .s-line .e-flt{margin-left:auto}
  .V .s-top .d-row:not(.x-row){grid-template-columns:repeat(var(--n),88px);gap:14px;margin:0}
  .V .s-top .d-c{gap:8px;font-size:13px}.V .s-top .d-c__ph{width:76px;height:76px}.V .s-top .d-c__new{top:62px}
  .V .s-top .d-c__t{min-height:2.5em;margin-left:-8px;margin-right:-8px}
  .V .x-farm:first-child{padding-top:26px}
  .V .l-id>div{display:flex;flex-wrap:wrap;gap:0 16px}.V .l-id .dt-title{flex:1 0 100%}.V .l-id .c-has{margin-top:3px}
}
@media (min-width:1100px) and (max-width:1239px){.V .s-words{gap:24px}.V .s-words>button{font-size:42px;gap:8px}.V .s-words .k-sw__i{width:35px;height:35px}.V .s-top{column-gap:24px}.V .s-top .s-line{max-width:545px}.V .s-top .d-row:not(.x-row){grid-template-columns:repeat(var(--n),80px);gap:10px}.V .s-top .d-c__ph{width:70px;height:70px}.V .s-top .d-c__new{top:56px}}
@media (max-width:1099px){.V .s-line{margin-top:12px}.V .s-line .e-flt{margin-left:auto}}
@media (max-width:767px){
  .V .s-words{gap:12px;justify-content:space-between}
  .V .s-words.is-tight{justify-content:flex-start;gap:8px}.V .s-words.is-tight>button[aria-pressed=true]{font-size:32px}.V .s-words.is-tight .k-sw__i{width:28px;height:28px}
  .V .x-pick{padding-top:14px}
  .V .s-top .d-row{margin-top:12px}
  /* the count on one short line, under it that the data are samples, and the button at their right. What is sold out is said in the list */
  .V .s-line{flex-wrap:wrap;gap:0 10px;margin-top:12px;min-height:44px}
  .V .s-line .e-info{flex:1 1 0;min-width:0}.V .s-line .e-flt{margin-left:auto}
  .V .s-line .e-info .d-sum{flex-wrap:wrap;gap:0 8px;line-height:1.45}.V .s-line .e-ex{flex:0 0 100%;margin:0}.V .s-line .e-ex::before{content:none}
  .V .s-line .c-sum>:first-child{color:var(--ink)}.V .s-line .c-sum>*+*+*{display:none}.V .s-line .d-sum .c-sum>*,.V .s-line .e-cnt{font-size:13px}
  .V .x-farm:first-child{gap:12px;padding-top:6px}.V .x-farm.d-hit:first-child{padding-top:14px}
  /* the shelves, one under the other */
  .V .s-all{display:block;padding-top:20px}
  .V .s-g{display:block;padding:0 0 18px}.V .s-g+.s-g{padding-top:24px;border-top:1px solid var(--line)}
  .V .s-h{padding-bottom:14px}.V .s-h .dt-title{font-size:29px;gap:8px}.V .s-h .dt-title .dt-ico{width:28px;height:28px}
  .V .s-end{padding-top:14px}.V .s-g--0 .s-h{padding-bottom:2px}.V .s-g--0 .s-end{padding-top:0}.V .s-c .d-c__t{font-size:11.5px}.V .s-c .d-c__t small{font-size:11px;letter-spacing:-.01em}
}
@media (max-width:389px){.V .s-words:not(.is-tight){gap:10px}.V .s-words:not(.is-tight)>button{font-size:25px}.V .s-words:not(.is-tight) .k-sw__i{width:23px;height:23px}}
/* the bar on a phone has one more button: the name of the farm keeps its room and its little photo gives it up */
@media (max-width:767px){.V .d-bar .x-minin{gap:6px}.V .d-bar .c-cmp{margin-left:auto}.V .d-bar .d-find{margin-left:-6px}}
@media (min-width:340px) and (max-width:409px){.V .d-pick__b{gap:4px;padding:4px 7px 4px 11px;letter-spacing:-.01em}.V:not(.is-taste) .d-pick__b .dt-photo{display:none}.V .d-pick__b>.dt-ico{width:13px;height:13px}.V.is-taste .d-pick__b{padding-left:5px}.V.is-taste .d-pick__b .dt-photo{width:26px;margin-right:-2px}}
@media (min-width:340px) and (max-width:375px){.V.is-taste .d-pick__b{padding-left:11px}.V.is-taste .d-pick__b .dt-photo{display:none}}
`
  }));
})();
