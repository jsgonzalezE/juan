/* The light forms of "Todas a la vista" (A, B and C). What they share: nothing but the switch and the farms before the
   first coffee, one button that opens a single panel (search, filters, compare), shorter coffee cards and what is not for
   sale today as one line of text. Each version file decides its switch, its header and how a farm looks.
   It draws on js/idea.js (search, filters, results) and js/finca.js (icons, compare, harvests, each farm's page). */
(function () {
  'use strict';
  const DT = window.DT; if (!DT || !DT.finca) return;
  const I = DT.idea; const F = I.F; const K = DT.finca; const H = DT.herr;
  const L = (DT.ligera = {});
  const T = (L.T = (en, es) => DT.t({ en, es }));
  const esc = (s) => DT.esc(s);
  const move = () => (I.reduced() ? 'auto' : 'smooth');

  /* ---------- words ---------- */
  L.short = (g) => g.name.replace(/^(Finca|Grupo Asociativo)\s+/i, '');
  L.place = (g) => `${DT.town(g.town).name}, Huila · ${DT.galt(g)}`;
  L.coffees = (n) => T(`${n} ${n === 1 ? 'coffee' : 'coffees'} today`, `${n} ${n === 1 ? 'café' : 'cafés'} hoy`);
  L.farms = (n) => T(`${n} ${n === 1 ? 'farm' : 'farms'}`, `${n} ${n === 1 ? 'finca' : 'fincas'}`);
  L.sum = () => `${L.farms(DT.growers.length)}, ${L.coffees(DT.openLots().length)}`;
  L.sample = () => `<span class="dt-tag dt-tag--cream l-ex">${esc(T('Example prices and photos', 'Precios y fotos de ejemplo'))}</span>`;

  /* a search puts first the farms that can sell you what it found today */
  L.res = () => { const r = F.res(); if (!F.active()) return r; const open = (x) => x.found.some(DT.isOpen); return [...r.filter(open), ...r.filter((x) => !open(x))]; };

  /* ---------- the one button, and the panel it opens ---------- */
  L.btn = (cls = '', text = '') => { const n = F.n(); return `<button type="button" class="l-btn${cls ? ` ${cls}` : ''}" data-f-toggle aria-expanded="false" aria-controls="dt-find-p" aria-haspopup="dialog">${DT.icon('search')}<span class="l-btn__t">${esc(text || T('Search and compare', 'Buscar y comparar'))}</span><span class="dt-find__n" data-f-n${n ? '' : ' hidden'}>${n}</span></button>`; };
  const TASTE = () => [['choco', 'sweet', T('Chocolate', 'Chocolate')], ['caramel', 'panela', T('Panela', 'Panela')], ['fruit', 'fruit', T('Fruit', 'Fruta')], ['citrus', 'citrus', T('Citrus', 'Cítrico')], ['flower', 'flower', T('Floral', 'Floral')]];
  L.sheet = () => {
    const f = F.f(); const o = F.opts(); const q = F.q();
    const sr = '<span class="l-n" data-k-n aria-hidden="true"></span><span class="dt-sr" data-k-ns></span>';
    const chip = (k, [val, text]) => `<button type="button" class="dt-chipf" data-f-k="${k}" data-f-v="${esc(val)}" aria-pressed="${f[k].includes(val)}"><span>${esc(text)}</span>${sr}</button>`;
    const grp = (k, label) => `<fieldset class="dt-find__g"><legend>${esc(label)}</legend><div class="dt-find__opts l-o--${k}">${o[k].map((x) => chip(k, x)).join('')}</div></fieldset>`;
    const more = ['proc', 'town', 'vari'].some((k) => f[k].length);
    const tool = (k, ico, t, d) => `<li><button type="button" class="l-tool" data-k-tool="${k}">${K.icon(ico)}<span><b>${esc(t)}</b><small>${esc(d)}</small></span>${DT.icon('arrow')}</button></li>`;
    return `<div class="k-dim" data-k-fclose hidden></div>
      <div class="l-sheet" id="dt-find-p" role="dialog" aria-modal="true" aria-labelledby="l-sheet-t" hidden>
        <div class="l-sheet__h"><h3 class="dt-title dt-title--sm" id="l-sheet-t" tabindex="-1">${esc(T('Find your coffee', 'Encuentra tu café'))}</h3><button type="button" class="k-x" data-k-fclose aria-label="${esc(T('Close', 'Cerrar'))}">${DT.icon('x')}</button></div>
        <div class="l-sheet__b">
          <div class="dt-find__q"><label class="dt-sr" for="dt-find-q">${esc(T('Search a farm or a coffee', 'Buscar una finca o un café'))}</label>${DT.icon('search')}
            <input type="search" id="dt-find-q" class="dt-find__in" data-f-q value="${esc(q)}" placeholder="${esc(T('Farm, town or variety', 'Finca, municipio o variedad'))}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="search">
            <button type="button" class="dt-find__x" data-f-qx aria-label="${esc(T('Clear the search', 'Borrar la búsqueda'))}"${q ? '' : ' hidden'}>${DT.icon('x')}</button></div>
          <fieldset class="dt-find__g"><legend>${esc(T('What should it taste like?', '¿A qué quieres que sepa?'))}</legend><div class="l-tastes">${TASTE().map(([val, ico, text]) => `<button type="button" class="l-taste" data-f-k="taste" data-f-v="${val}" aria-pressed="${f.taste.includes(val)}"><span class="l-taste__i">${K.icon(ico)}</span><span>${esc(text)}</span>${sr}</button>`).join('')}</div></fieldset>
          ${grp('price', T('How much for a 12 oz bag?', '¿Cuánto por la bolsa de 340 g?'))}
          <details class="l-more" data-l-more${more ? ' open' : ''}><summary>${esc(T('More filters', 'Más filtros'))}${DT.icon('chevd')}</summary><div>${grp('proc', T('Process', 'Proceso'))}${grp('town', T('Town', 'Municipio'))}${grp('vari', T('Variety', 'Variedad'))}</div></details>
          <ul class="l-tools" aria-label="${esc(T('Compare', 'Comparar'))}">
            ${tool('farm', 'cfarm', T('Compare farms', 'Comparar fincas'), T('Price, kilos and altitude', 'Precio, kilos y altura'))}
            ${tool('lot', 'clot', T('Compare coffees', 'Comparar cafés'), T('Side by side', 'Lado a lado'))}
            ${tool('crop', 'crop', T('Coming harvests', 'Próximas cosechas'), T('When there is more', 'Cuándo vuelve a haber'))}</ul>
        </div>
        <div class="l-sheet__f"><button type="button" class="dt-link" data-f-clear="in" data-k-fclear>${esc(T('Clear all', 'Borrar todo'))}</button><button type="button" class="dt-btn" data-k-fclose data-k-fdone></button></div>
      </div>`;
  };
  L.found = (v) => `<div class="dt-find__sum${F.active() ? ' is-on' : ''}" data-f-sum><p class="dt-find__count" role="status" data-f-count>${esc(F.countText(v))}</p><span class="dt-find__chips" data-f-chips>${F.chipsHtml(v)}</span></div>`;
  L.open = (root, v, open, o = {}) => {
    const p = root.querySelector('#dt-find-p'); if (!p || p.hidden === !open) return;
    const tg = root.querySelector('[data-f-toggle]'); const dim = root.querySelector('.k-dim');
    const sig = JSON.stringify([F.q(), F.f()]); if (open) v._sig = sig;
    if (open) { const a = o.from || document.activeElement; v._from = a && root.contains(a) && !p.contains(a) ? a : tg; }
    p.hidden = !open; dim.hidden = !open; tg.setAttribute('aria-expanded', String(open)); DT.keep('fopen', 0);
    if (open !== !!v._lock) { H.lock(open); v._lock = open; }
    v._sheet = open;
    /* Back closes the panel too, in the versions that ask for it */
    if (v.backLayers) DT.holdBack(open ? () => L.open(root, v, false) : null);
    if (open) { p.querySelector('.l-sheet__b').scrollTop = 0; I.focus(I.phone() ? p.querySelector('#l-sheet-t') : p.querySelector('[data-f-q]')); return; }
    const back = v._from && v._from.isConnected && getComputedStyle(v._from).visibility !== 'hidden' ? v._from : tg; v._from = null;
    if (o.focus !== false) I.focus(back);
    /* closed with the X, Escape or the dimmed page after changing something: the results come into view all the same */
    if (F.active() && (o.done || sig !== v._sig)) { const h = root.querySelector('[data-f-sum]'); window.scrollTo({ top: Math.max(0, h.getBoundingClientRect().top + window.scrollY - I.headH() - (v.sumOff ? v.sumOff(root) : 16)), behavior: move() }); I.focus(tg); }
  };

  /* ---------- coffees ---------- */
  /* two notes are enough on a card; the coffee's page has them all */
  L.taste = (l) => DT.notes(l).slice(0, 2).map((x, i) => (i ? x.charAt(0).toLowerCase() + x.slice(1) : x)).join(', ');
  L.note = () => `<p class="dt-small dt-lotsnote">${L.sample()}${esc(T('Kilos of green coffee, as each farm reports them.', 'Kilos de café verde, según lo que reporta cada finca.'))}</p>`;
  L.card = (l, o = {}) => {
    const tag = DT.isLow(l) ? T('Last kilos', 'Últimos kilos') : l.isNew ? T('New', 'Nuevo') : '';
    return `<a class="dt-prod l-card" href="${DT.lotHref(l.id)}" data-lotcard="${esc(l.id)}">
      <span class="dt-prod__media">${DT.bag(l, o)}${tag ? `<span class="dt-prod__tag">${esc(tag)}</span>` : ''}</span>
      <span class="dt-prod__body"><span class="dt-prod__name">${esc(DT.lotTitle(l))}</span><span class="dt-prod__notes">${esc(o.notes || L.taste(l))}</span>
        <span class="dt-prod__price">${esc(DT.money(DT.fromPrice(l)))} <small>· ${esc(DT.t(DT.data.formats.roasted.sizes[0]))}</small></span>
        <span class="dt-prod__stock">${esc(T(`${DT.kgText(DT.avail(l))} left`, `Quedan ${DT.kgText(DT.avail(l))}`))}</span></span></a>`;
  };
  /* what cannot be bought today: one line, not another card */
  L.line = (l) => `<a class="l-line is-off${DT.isNext(l) ? ' is-next' : ''}" href="${DT.lotHref(l.id)}" data-lotcard="${esc(l.id)}">${K.icon(DT.isNext(l) ? 'crop' : 'bag')}<span><b>${esc(DT.lotTitle(l))}</b> <small>${esc(DT.isNext(l) ? DT.t(l.opens).replace(/ de (\d{4})/, '\u00a0de\u00a0$1').replace(/ (\d{4})/, '\u00a0$1') : DT.prodTag(l))}</small></span>${DT.icon('arrow')}</a>`;
  L.lots = (r, o = {}) => {
    const g = r.g; const open = r.lots.filter(DT.isOpen); const off = r.lots.filter((l) => !DT.isOpen(l));
    if (!r.lots.length) return `<div class="l-none"><p class="dt-text">${esc(T('No coffee listed today.', 'Hoy no tiene café publicado.'))}</p>${DT.followBtn(g.id, 'dt-btn dt-btn--ghost dt-btn--sm')}</div>`;
    return `<div class="l-lots${open.length ? '' : ' l-lots--off'}" data-i-lots="${esc(g.id)}">
      ${open.length ? `<ul class="l-cards l-cards--${Math.min(open.length, 3)}" aria-label="${esc(T(`Coffees of ${g.name}`, `Cafés de ${g.name}`))}">${open.map((l) => `<li>${L.card(l, { eager: o.eager })}</li>`).join('')}</ul>` : ''}
      ${off.length ? `<ul class="l-lines" aria-label="${esc(T('Not for sale today', 'Hoy no están a la venta'))}">${off.map((l) => `<li>${L.line(l)}</li>`).join('')}</ul>` : ''}${F.cutNote(r)}</div>`;
  };
  L.more = (g, view, cls = '') => `<a class="l-go${cls ? ` ${cls}` : ''}" href="${DT.farmHref(g.id)}">${esc(view === 'grower' ? T('Meet them', 'Conócelos') : T('See the farm', 'Ver la finca'))}${DT.icon('arrow')}<span class="dt-sr">: ${esc(g.name)}</span></a>`;

  /* ---------- the strip of farms ---------- */
  L.chips = (res, view, cur) => res.map((r) => `<button type="button" class="x-chip${r.g.id === cur ? ' is-on' : ''}" data-i-farm="${esc(r.g.id)}" data-x-chip${r.g.id === cur ? ' aria-current="true"' : ''}><span class="dt-photo">${I.photo(r.g, view, { sizes: '40px', sm: true })}</span><span>${esc(L.short(r.g))}</span></button>`).join('');
  L.strip = (v, res, view) => `<nav class="x-mini${v.stick ? ' l-stick' : ''}" aria-label="${esc(T('Jump to a farm', 'Ir a una finca'))}" data-x-mini><div class="x-minin"><button type="button" class="x-find" data-x-find aria-label="${esc(T('Search and compare', 'Buscar y comparar'))}">${DT.icon('search')}</button><div class="x-minirow" data-x-chips>${L.chips(res, view, v._cur || I.sel())}</div></div></nav>`;

  /* ---------- a light form ----------
     def.top(v, res, view)  the header: its switch, its button, and the portraits if it has them ([data-x-idx] is drawn again on a search)
     def.farm(r, view, i, v)  one farm
     def.ownSum  its header already places the search summary (A: between the words and the portraits)
     def.stick  the strip is there from the start (B, C); otherwise it shows once the portraits are behind (A)
     def.turn(root, v, to, from)  the animation of its switch after the farms are drawn again */
  L.form = (def) => Object.assign({
    lotPage: true, defView: 'farm', pageSize: 6,
    render() {
      const view = I.view(this); const res = L.res(); this._cur = null;
      return `<section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide"><div class="l-find" data-f>${this.top(this, res, view)}${this.ownSum ? '' : L.found(this)}${this.sheet ? this.sheet(this) : L.sheet()}</div></div></section>
      <section class="dt-sec x-all" id="x-all">${this.strip ? this.strip(this, res, view) : L.strip(this, res, view)}<div class="dt-wrap--wide" data-x-list>${this.list(res, view)}</div></section>
      <section class="dt-sec">${DT.howCard()}</section>`;
    },
    list(res, view) {
      if (!res.length) return F.empty();
      const pg = F.page(res, this.pageSize);
      return `${pg.items.map((r, i) => this.farm(r, view, i, this)).join('')}${F.moreBtn(pg, view)}<div class="l-end">${L.note()}</div>`;
    },
    fill(root) {
      const view = I.view(this); const res = L.res(); const set = (sel, html) => { const el = root.querySelector(sel); if (el) el.innerHTML = html; };
      if (this.index) set('[data-x-idx]', this.index(res, view)); set('[data-x-chips]', (this.chips || L.chips)(res, view, this._cur || I.sel())); set('[data-x-list]', this.list(res, view)); this.after(root);
    },
    item(root, i, kind) { if (kind === 'more') { const b = root.querySelectorAll('[data-x-block] .dt-title')[i]; if (b) return b; } return root.querySelector('[data-f-toggle]'); },
    off() { return I.phone() ? 58 : 66; },
    spy(root) {
      const mini = root.querySelector('[data-x-mini]'); const list = root.querySelector('[data-x-list]'); if (!mini || !list) return;
      const head = I.headH(); const blocks = [...root.querySelectorAll('[data-x-block]')];
      const on = this.shown ? this.shown(root, head, blocks, list) : !!blocks.length && blocks[0].getBoundingClientRect().top <= head + this.off() + 4 && list.getBoundingClientRect().bottom > head + 160;
      if (on !== mini.classList.contains('is-shown') || !mini.hasAttribute('data-on')) { mini.setAttribute('data-on', ''); mini.classList.toggle('is-shown', on); if (!this.stick) mini.setAttribute('aria-hidden', String(!on)); }
      if (!blocks.length) return;
      let cur = blocks[0]; const line = this.curLine ? this.curLine(head) : head + 190; const topOf = (b) => b.getBoundingClientRect().top; blocks.forEach((b) => { if (topOf(b) <= line && topOf(b) > topOf(cur) + 4) cur = b; });
      /* farms side by side: both are being read, unless you went to one of them */
      const same = blocks.filter((b) => Math.abs(topOf(b) - topOf(cur)) < 4); const mine = same.length > 1 && same.find((b) => b.getAttribute('data-x-block') === DT.kept('sel', '')); if (mine) cur = mine;
      const row = (mine ? [mine] : same).map((b) => b.getAttribute('data-x-block'));
      const id = cur.getAttribute('data-x-block'); if (id === this._cur && row.length === this._curN) return; this._cur = id; this._curN = row.length; if (this.onCur) this.onCur(root, id);
      root.querySelectorAll('[data-x-chip]').forEach((c) => {
        const is = row.includes(c.getAttribute('data-i-farm')); c.classList.toggle('is-on', is); if (!is) { c.removeAttribute('aria-current'); return; }
        c.setAttribute('aria-current', 'true'); if (c.getAttribute('data-i-farm') !== id) return; const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect();
        if (cb.left < rb.left + 8 || cb.right > rb.right - 8) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - 16, behavior: move() });
      });
    },
    headTop(root) { const m = root.querySelector('[data-x-mini]'); if (m) m.style.setProperty('--i-head', `${I.headH() - 1}px`); },
    after(root) { this._row = I.row(root, '.x-row'); this._row.wire(); this.headTop(root); this._cur = null; if (this.extra) this.extra(root); this.spy(root); this.syncBar(root); },
    syncBar(root) { K.syncBar(root, this.noun); const n = F.n(); if (!F.active()) root.querySelector('[data-k-fdone]').textContent = T('See the coffees', 'Ver los cafés'); root.querySelectorAll('[data-x-find]').forEach((b) => b.classList.toggle('has-n', n > 0)); },
    onFilters(root, D, open) { const p = root.querySelector('#dt-find-p'); p.hidden = open; L.open(root, this, open); },
    setView(root, to, el) {
      const from = I.view(this); const y = window.scrollY; const at = () => { const b = el.isConnected ? el : null; return b ? b.getBoundingClientRect().top + window.scrollY : null; };
      const blk = el.closest('[data-x-block]'); const id = blk && blk.getAttribute('data-x-block'); const was = at(); const read = this._cur; DT.keep('view', to); this._cur = null;
      K.swTo(root.querySelector('.l-find [data-k-sw]'), 'data-i-view', to);
      const c = root.querySelector('[data-f-count]'); if (c) c.textContent = F.countText(this);
      this.fill(root);
      /* the switch may live inside a farm that was just drawn again: the finger and the focus stay on it */
      if (id) { el = root.querySelector(`#x-f-${CSS.escape(id)} [data-i-view="${to}"]`) || root.querySelector(`[data-i-view="${to}"]`); }
      DT.jump(was == null ? y : y + at() - was); I.focus(el.isConnected ? el : root.querySelector(`[data-i-view="${to}"]`));
      if (this.onView) this.onView(root, to, el, read);
      root.classList.remove('is-swap'); if (I.reduced()) return;
      void root.offsetWidth; root.classList.add('is-swap'); clearTimeout(this._swap); this._swap = setTimeout(() => root.classList.remove('is-swap'), 1000);
      if (this.turn) this.turn(root, this, to, from);
    },
    mount(root) {
      this._root = root; this._sheet = false; this._lock = false; this._from = null; this.after(root);
      const select = (this._select = (id) => {
        let res = L.res(); let i = res.findIndex((r) => r.g.id === id);
        if (i < 0 && DT.grower(id)) { F.clear(); const inp = root.querySelector('[data-f-q]'); if (inp) inp.value = ''; this.fill(root); F.sync(root, this); res = L.res(); i = res.findIndex((r) => r.g.id === id); }
        if (i < 0) return; DT.keep('sel', id); if (F.upTo(i, this.pageSize)) this.fill(root);
        if (this.onSelect) this.onSelect(root, id);
        const b = root.querySelector(`#x-f-${CSS.escape(id)}`); if (!b) return;
        window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + window.scrollY - I.headH() - this.off()), behavior: move() }); I.focus(b.querySelector('.dt-title')); this.spy(root);
      });
      this._onView = (e) => { const b = e.target.closest && e.target.closest('[data-i-view]'); if (!b || !root.contains(b)) return; e.stopPropagation(); const to = b.getAttribute('data-i-view'); if (to !== I.view(this)) this.setView(root, to, b); };
      root.addEventListener('click', this._onView, true);
      I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => { if (this._row) this._row.arrows(); this.headTop(root); this.spy(root); } });
      root.addEventListener('click', (e) => {
        const tool = e.target.closest('[data-k-tool]'); if (tool) { L.open(root, this, false); K.open(this, tool.getAttribute('data-k-tool'), {}); return; }
        const x = e.target.closest('[data-k-fclose]'); if (x) { L.open(root, this, false, { done: x.hasAttribute('data-k-fdone') }); return; }
        const f = e.target.closest('[data-x-find]'); if (f) L.open(root, this, true, { from: f });
      });
      this._onKey = (e) => {
        if (!this._sheet || !root.isConnected || document.querySelector('.dt-layer')) return;
        const q = e.target.matches && e.target.matches('[data-f-q]');
        if (e.key === 'Enter' && q) { L.open(root, this, false, { done: true }); return; }
        if (e.key === 'Escape') { if (q && e.target.value) return; e.preventDefault(); L.open(root, this, false); } else H.trap(root.querySelector('#dt-find-p'), e);
      };
      document.addEventListener('keydown', this._onKey);
      const go = String(DT.kept('kgo', '') || ''); if (go) { DT.keep('kgo', ''); requestAnimationFrame(() => { if (root.isConnected) select(go); }); }
      let tick = 0; this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root); }); };
      window.addEventListener('scroll', this._onScroll, { passive: true });
      if (this.onMount) this.onMount(root);
    },
    unmount() {
      if (this.onUnmount) this.onUnmount(); I.unwire(this); window.removeEventListener('scroll', this._onScroll); document.removeEventListener('keydown', this._onKey);
      if (this._lock) { H.lock(false); this._lock = false; } clearTimeout(this._swap); this._onScroll = this._onKey = this._select = this._root = this._from = null; this._sheet = false;
    },
    farmPage(D, g, post) { return K.page(this, g, post); },
    landFarm(root, D, post, focus) { K.land(root, post, focus); }
  }, def, { css: K.css + L.css + (def.css || '') });

  /* ---------- styles ---------- */
  L.css = `
.V .x-pick{padding-top:26px;padding-bottom:0}
.V .x-all{padding-top:0}
.V .l-ex{height:24px;font-size:10.5px}.V .dt-lotsnote .l-ex{margin-right:8px}
/* the one button */
.V .l-btn{position:relative;flex:none;display:inline-flex;align-items:center;justify-content:center;gap:9px;height:48px;padding:0 20px 0 17px;border-radius:999px;background:var(--ink);color:#fff;font:500 13.5px/1 Poppins,sans-serif;white-space:nowrap;transition:background .2s}
.V .l-btn:hover{background:var(--brown)}
.V .l-btn .dt-ico{width:19px;height:19px}
.V .l-btn .dt-find__n{background:#fff;color:var(--ink)}
.V .l-find .dt-find__sum.is-on{margin-top:18px}
/* the panel: from the right on computers, from below on phones */
.V .l-sheet{position:fixed;top:0;right:0;bottom:0;z-index:2147483000;display:flex;flex-direction:column;width:min(440px,100vw);background:#fff;box-shadow:-18px 0 50px rgba(22,21,19,.18)}
.V .l-sheet[hidden]{display:none}
.V .l-sheet__h{flex:none;display:flex;align-items:center;justify-content:space-between;padding:18px 16px 6px 28px}
.V .l-sheet__h .dt-title:focus{outline:none}
.V .l-sheet__b{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;display:grid;align-content:start;gap:26px;padding:12px 28px 24px}
.V .l-sheet__f{flex:none;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 28px calc(14px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--line)}
.V .l-sheet__f .dt-link{min-height:44px;white-space:nowrap}.V .l-sheet__f .dt-link:disabled{opacity:.4;cursor:default}
.V .l-sheet__f .dt-btn{height:50px;flex:0 1 230px}
.V .l-sheet .dt-find__q{max-width:none}
.V .l-sheet .dt-find__in{height:50px;background:var(--paper);border-color:transparent;font-size:16px}
.V .l-sheet .dt-find__in:focus{border-color:var(--ink);background:#fff}
.V .l-sheet legend{margin-bottom:12px;padding:0;font:500 15px/1.35 Poppins,sans-serif;letter-spacing:0;text-transform:none;color:var(--ink)}
.V .l-sheet .dt-chipf{height:44px}
.V .l-sheet .dt-chipf:disabled,.V .l-taste:disabled{opacity:.36;cursor:default}
.V .l-o--price{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.V .l-o--price .dt-chipf{justify-content:center;padding:0 4px;font-size:12.5px;letter-spacing:-.01em}
.V .l-n{display:none}
.V .l-tastes{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px}
.V .l-taste{display:grid;justify-items:center;gap:8px;padding:2px 0;font:400 12.5px/1.2 Poppins,sans-serif;color:var(--ink-2)}
.V .l-taste__i{display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:var(--paper);color:var(--brown);transition:background .2s,color .2s,transform .2s}
.V .l-taste__i .dt-ico{width:26px;height:26px}
.V .l-taste:hover:not(:disabled):not([aria-pressed=true]) .l-taste__i{background:var(--cream)}
.V .l-taste[aria-pressed=true]{color:var(--ink);font-weight:600}
.V .l-taste[aria-pressed=true] .l-taste__i{background:var(--ink);color:#fff}
.V .l-more{margin:-6px 0}
.V .l-more>summary{display:inline-flex;align-items:center;gap:6px;min-height:44px;cursor:pointer;list-style:none;font:500 14px/1 Poppins,sans-serif;color:var(--ink);border-radius:8px}
.V .l-more>summary::-webkit-details-marker{display:none}
.V .l-more>summary .dt-ico{width:17px;height:17px;transition:transform .2s}.V .l-more[open]>summary .dt-ico{transform:rotate(180deg)}
.V .l-more>div{display:grid;gap:20px;padding:10px 0 6px}
.V .l-more legend{font-size:13.5px;color:var(--ink-2)}
.V .l-tools{border-top:1px solid var(--line)}
.V .l-tool{display:grid;grid-template-columns:26px minmax(0,1fr) 18px;align-items:center;gap:14px;width:100%;min-height:60px;padding:8px 0;border-bottom:1px solid var(--line);text-align:left;color:var(--ink)}
.V .l-tools>li:last-child .l-tool{border-bottom:0}
.V .l-tool>.dt-ico:first-child{width:25px;height:25px;color:var(--copper)}
.V .l-tool>.dt-ico:last-child{width:18px;height:18px}
.V .l-tool b{display:block;font:500 14.5px/1.3 Poppins,sans-serif}
.V .l-tool small{font:400 12.5px/1.4 Poppins,sans-serif;color:var(--ink-3)}
/* a farm's name line */
.V .l-id{display:flex;align-items:flex-end;justify-content:space-between;gap:6px 18px}
.V .l-id .dt-title{font-size:34px}
.V .l-id .dt-title:focus{outline:none}
.V .l-where{margin-top:3px;font:400 13px/1.45 Poppins,sans-serif;color:var(--ink-3)}
.V .l-go{flex:none;display:inline-flex;align-items:center;gap:7px;min-height:44px;font:500 13.5px/1 Poppins,sans-serif;color:var(--ink);white-space:nowrap}
.V .l-go .dt-ico{width:17px;height:17px}
.V .l-go:hover{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}
@media (prefers-reduced-motion:no-preference){.V .l-go .dt-ico{transition:transform .2s}.V .l-go:hover .dt-ico{transform:translateX(4px)}}
/* coffees */
.V .l-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.V .l-cards--2{grid-template-columns:repeat(2,minmax(0,1fr))}.V .l-cards--2 .dt-prod__media{aspect-ratio:4/3}
/* a farm with one coffee: the card lies down and fills the line */
.V .l-cards--1{grid-template-columns:minmax(0,1fr)}
.V .l-cards--1 .l-card{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:28px}
.V .l-cards--1 .dt-prod__media{aspect-ratio:4/3}
.V .l-card{gap:12px}
.V .l-card .dt-prod__media{aspect-ratio:1;border:0;border-radius:16px;background:var(--paper)}
.V .l-card .dt-prod__name{font-size:16.5px}
.V .l-card .dt-prod__notes{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:13px}
.V .l-card .dt-prod__price{margin-top:4px;font-size:16px}
.V .l-card .dt-prod__stock{font-size:12.5px}
.V .l-lines{margin-top:14px;border-top:1px solid var(--line)}
.V .l-line{display:grid;grid-template-columns:20px minmax(0,1fr) 16px;align-items:center;gap:12px;min-height:48px;padding:8px 0;color:var(--ink)}
.V .l-line .dt-ico{width:19px;height:19px;color:var(--ink-3)}.V .l-line .dt-ico:last-child{width:16px;height:16px}
.V .l-line b{font:500 13.5px/1.4 Poppins,sans-serif}
.V .l-line small{font:400 13px/1.4 Poppins,sans-serif;color:var(--ink-3)}
.V .l-line small::before{content:"· "}
.V .l-line:hover b{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
.V .l-lines>li+li .l-line{border-top:1px solid var(--line)}
.V .l-none{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px}
.V .l-lots .dt-cut{margin-top:12px}
.V .l-end{padding-top:22px}
.V .x-all .dt-none{margin-top:28px}
/* the strip of farms */
.V .x-mini{top:var(--i-head,84px);z-index:30;background:rgba(255,255,255,.97);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.V .x-mini:not(.l-stick){position:fixed;left:0;right:0;padding:0 16px;border-bottom:1px solid var(--line);transform:translateY(-12px);opacity:0;visibility:hidden;pointer-events:none}
.V .x-mini.is-shown{transform:none;opacity:1;visibility:visible;pointer-events:auto}
@media (prefers-reduced-motion:no-preference){.V .x-mini{transition:transform .22s ease,opacity .22s ease,visibility 0s linear .22s}.V .x-mini.is-shown{transition:transform .22s ease,opacity .22s ease,visibility 0s}}
.V .x-minin{display:flex;align-items:center;gap:8px;max-width:1200px;margin:0 auto;padding:8px 0}
.V .x-find{position:relative;flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:#fff;background:var(--ink)}
.V .x-find.has-n::after{content:"";position:absolute;top:1px;right:1px;width:11px;height:11px;border-radius:50%;background:var(--copper);box-shadow:0 0 0 2px #fff}
.V .x-minirow{display:flex;flex:0 1 auto;gap:4px;min-width:0;overflow-x:auto;scrollbar-width:none}
.V .x-minirow::-webkit-scrollbar{display:none}
.V .x-chip{flex:none;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:4px 14px 4px 5px;border-radius:999px;font:500 13px/1.2 Poppins,sans-serif;color:var(--ink-2);white-space:nowrap;transition:background .2s,color .2s}
.V .x-chip .dt-photo{width:34px;height:34px;border-radius:50%;flex:none}
.V .x-chip:hover{background:var(--paper)}
.V .x-chip.is-on{background:var(--cream);color:var(--brown)}
@media (prefers-reduced-motion:no-preference){.V .l-sheet:not([hidden]){animation:l-in .32s cubic-bezier(.2,.8,.2,1) both}.V .k-dim:not([hidden]){animation:k-fade .25s ease both}}
@keyframes l-in{from{transform:translateX(50px);opacity:0}to{transform:none;opacity:1}}
@media (max-width:1099px){.V .l-cards--3{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:767px){
  .V .x-pick{padding-top:18px}
  .V .l-sheet{top:auto;left:0;width:auto;max-height:90dvh;border-radius:22px 22px 0 0;box-shadow:0 -16px 40px rgba(22,21,19,.22)}
  .V .l-sheet__h{padding:14px 12px 4px 20px}
  .V .l-sheet__b{gap:22px;padding:10px 20px 18px}
  .V .l-sheet__f{padding:12px 20px calc(12px + env(safe-area-inset-bottom,0px))}
  .V .l-btn__t{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
  .V .l-btn{width:46px;height:46px;padding:0}
  .V .l-btn .dt-find__n{position:absolute;top:-5px;right:-5px;background:var(--copper);color:#fff;box-shadow:0 0 0 2px #fff}
  .V .l-id .dt-title{font-size:29px}
  .V .l-cards{display:flex;gap:12px;margin:0 -16px;padding:0 16px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 16px;scrollbar-width:none}
  .V .l-cards::-webkit-scrollbar{display:none}
  .V .l-cards>li{flex:none;width:calc((100% - 12px) / 2);scroll-snap-align:start}
  .V .l-cards--3>li{width:44%}
  .V .l-cards--2 .dt-prod__media,.V .l-cards--1 .dt-prod__media{aspect-ratio:1}
  .V .l-cards--1>li{width:100%}
  .V .l-cards--1 .l-card{display:grid;grid-template-columns:minmax(0,43fr) minmax(0,57fr);align-items:center;gap:16px}
  .V .l-lines{margin-top:12px}
  .V .x-minin{padding:6px 0;gap:6px}
  .V .x-chip{min-height:44px;font-size:12.5px;padding-right:12px}
  .V .x-chip .dt-photo{width:30px;height:30px}
}
@media (max-width:767px) and (prefers-reduced-motion:no-preference){.V .l-sheet:not([hidden]){animation-name:k-up}}
@media (max-width:359px){.V .l-taste__i{width:48px;height:48px}.V .l-taste{font-size:12px}}
`;
})();
