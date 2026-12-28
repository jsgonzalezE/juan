/* v71 · La 04 afinada. Form 4 with what was asked for it: a switch with a farm and a grower that comes alive, finer filters,
   tools made for this page (compare farms, compare lots, coming harvests), and each farm's own page with its journal in place
   of the folded «Conoce Finca…». Its pieces live in js/finca.js; v34 stays as it was, to compare. */
DT.register({
  id: 'v71', n: '4+', lotPage: true, defView: 'farm',
  name: { es: 'La 04 afinada', en: 'Form 04, refined' },
  idea: { es: 'La 04 con selector animado de finca y caficultor, filtros más finos, tres herramientas para comparar fincas, lotes y cosechas, y una página para cada finca con su historia y su bitácora.', en: 'Form 04 with an animated farm and grower switch, finer filters, three tools to compare farms, lots and harvests, and a page for each farm with its story and its journal.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  pageSize: 6,
  css: DT.finca.css + `
.V .x-pick{padding-bottom:6px}
.V .x-row{gap:16px;margin:24px -6px 0;padding:6px;scroll-padding:0 6px}
.V .x-row .dt-tile{width:calc((100% - 64px) / 5)}
.V .x-row .dt-tile__ph{aspect-ratio:1}
.V .x-under{display:flex;align-items:center;gap:6px 16px;flex-wrap:wrap;margin-top:14px;min-height:44px}
.V .x-under .dt-arrs{margin-left:auto}
/* ---------- the strip of farms: it appears at the top once the portraits are behind ---------- */
.V .x-mini{position:fixed;left:0;right:0;top:var(--i-head,84px);z-index:30;padding:0 16px;background:rgba(255,255,255,.97);border-bottom:1px solid var(--line);box-shadow:0 6px 18px rgba(22,21,19,.06);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transform:translateY(-12px);opacity:0;visibility:hidden;pointer-events:none}
.V .x-mini.is-shown{transform:none;opacity:1;visibility:visible;pointer-events:auto}
@media (prefers-reduced-motion:no-preference){.V .x-mini{transition:transform .22s ease,opacity .22s ease,visibility 0s linear .22s}.V .x-mini.is-shown{transition:transform .22s ease,opacity .22s ease,visibility 0s}}
.V .x-minin{display:flex;align-items:center;gap:8px;max-width:1200px;margin:0 auto;padding:8px 0}
.V .x-find{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:var(--ink);border:1px solid var(--line-2);background:#fff}
.V .x-find:hover{border-color:var(--ink)}
.V .x-minirow{display:flex;flex:0 1 auto;gap:6px;min-width:0;overflow-x:auto;scrollbar-width:none}
.V .x-minirow::-webkit-scrollbar{display:none}
.V .x-chip{flex:none;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:4px 14px 4px 4px;border-radius:999px;border:1px solid transparent;font:500 13px/1.2 Poppins,sans-serif;color:var(--ink-2);white-space:nowrap;transition:background .2s,color .2s,border-color .2s}
.V .x-chip .dt-photo{width:34px;height:34px;border-radius:50%;flex:none}
.V .x-chip:hover{border-color:var(--line-2)}
.V .x-chip.is-on{background:var(--ink);color:#fff}
.V .x-cmp{margin-left:auto}
/* ---------- one farm after another ---------- */
.V .x-all{padding-top:0}
.V .x-farm{display:grid;grid-template-columns:minmax(0,340px) minmax(0,1fr);gap:28px 52px;align-items:start;padding:44px 0;border-bottom:1px solid var(--line)}
.V .x-farm:last-of-type{border-bottom:0}
.V .x-side{display:grid;gap:14px;align-content:start}
.V .x-cover{aspect-ratio:4/3;margin:0}
.V .x-cover .dt-on-photo{left:20px;right:20px;bottom:18px}
.V .x-cover .dt-eyebrow{color:rgba(255,255,255,.92)}
.V .x-cover .dt-title{color:#fff;margin-top:4px}
.V .x-cover .dt-title:focus{outline:none}
.V .x-side .k-facts{padding:2px 2px 0}
.V .x-story{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.V .x-lots{min-width:0}
.V .x-lots .dt-prods{grid-template-columns:repeat(3,minmax(0,1fr));margin-top:20px}
.V .x-lots .dt-noprod{margin-top:20px}
.V .x-top{display:flex;justify-content:center;margin-top:18px}
.V .x-top .dt-link{display:inline-flex;align-items:center;gap:6px;min-height:44px}
.V .x-top .dt-ico{width:16px;height:16px}
@media (max-width:1099px){
  .V .x-farm{grid-template-columns:minmax(0,280px) minmax(0,1fr);gap:24px 32px}
  .V .x-lots .dt-prods{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:1023px){.V .x-row{gap:12px}.V .x-row .dt-tile{width:calc((100% - 48px) / 5)}}
/* phones: cover, then the products in a row you swipe, then the story folded */
@media (max-width:767px){
  .V .x-row{margin:18px -16px 0;padding:6px 16px;scroll-padding-left:16px;gap:12px}
  .V .x-row .dt-tile{width:140px}
  .V .x-row .dt-tile__name{font-size:19px}
  .V .x-under{margin-top:8px}
  .V .x-minin{padding:6px 0;gap:6px}
  .V .x-find{width:40px;height:40px}
  .V .x-chip{min-height:40px;font-size:12.5px;padding-right:12px}
  .V .x-chip .dt-photo{width:30px;height:30px}
  .V .x-farm{grid-template-columns:1fr;gap:16px;padding:30px 0 26px}
  .V .x-side{display:contents}
  .V .x-cover{order:1;aspect-ratio:16/9}
  .V .x-side .k-facts{order:2;padding:2px 0 6px}
  .V .x-lots{order:3}
  .V .x-side .k-card{order:4}
  .V .x-side .x-story,.V .x-side .dt-label{display:none}
  .V .x-lots .dt-prods{display:flex;gap:12px;margin:14px -16px 0;padding:6px 16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-padding:0 16px}
  .V .x-lots .dt-prods::-webkit-scrollbar{display:none}
  .V .x-lots .dt-prods>li{flex:none;width:160px;scroll-snap-align:start}
}`,
  farm(DT, r, view, i) {
    const I = DT.idea; const K = DT.finca; const T = I.T; const g = r.g; const f = I.face(g, view);
    return `<article class="x-farm" id="x-f-${DT.esc(g.id)}" data-x-block="${DT.esc(g.id)}" aria-labelledby="x-t-${DT.esc(g.id)}">
      <div class="x-side">
        <figure class="dt-photo x-cover">${DT.pic(f.img || g.cover, f.img ? f.alt : DT.t(g.coverAlt), { eager: i < 2, sizes: '(max-width:767px) 100vw, 340px' })}<span class="dt-shade"></span>
          <figcaption class="dt-on-photo"><p class="dt-eyebrow">${DT.esc(f.where)}</p><h3 class="dt-title dt-title--md" id="x-t-${DT.esc(g.id)}" tabindex="-1">${DT.esc(f.name)}</h3></figcaption>
          <button type="button" class="k-cmpb" data-k-tool="farm" data-k-add="${DT.esc(g.id)}">${K.icon('side')}${DT.esc(T('Compare', 'Comparar'))}<span class="dt-sr"> ${DT.esc(g.name)}</span></button>
        </figure>
        ${K.facts(g)}
        <p class="dt-text x-story">${DT.esc(DT.t(g.story))}</p>
        ${K.card(g, view)}
      </div>
      <div class="x-lots">
        ${I.lotsHead(g, { note: false, title: T('What it has today', 'Lo que tiene hoy') })}
        ${I.prods(g, { eager: i < 2, lots: r.lots })}
        ${I.F.cutNote(r)}
      </div>
    </article>`;
  },
  /* the portraits: every result, in one row */
  index(DT, res, view) {
    const I = DT.idea; const T = I.T;
    if (!res.length) return I.F.empty();
    return `<div class="dt-scroller x-row" role="group" aria-label="${DT.esc(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}">${res.map((r, i) => I.tile(r.g, { view, lots: r.lots, eager: i < 6, check: false })).join('')}</div>
      <div class="x-under">${I.priceNote()}${I.arrows(['farms', 'Fincas'])}</div>`;
  },
  chips(DT, res, view) {
    const I = DT.idea; const cur = this._cur || I.sel();
    return res.map((r) => `<button type="button" class="x-chip${r.g.id === cur ? ' is-on' : ''}" data-i-farm="${DT.esc(r.g.id)}" data-x-chip${r.g.id === cur ? ' aria-current="true"' : ''}><span class="dt-photo">${I.photo(r.g, view, { sizes: '40px', sm: true })}</span>${DT.esc(I.face(r.g, view).name)}</button>`).join('');
  },
  list(DT, res, view) {
    const I = DT.idea; const T = I.T; if (!res.length) return '';
    const pg = I.F.page(res, this.pageSize);
    return `${pg.items.map((r, i) => this.farm(DT, r, view, i)).join('')}
      ${I.F.moreBtn(pg, view)}
      <p class="x-top"><a href="#x-farms" class="dt-link">${DT.icon('up')}${DT.esc(T('Back to the top', 'Volver arriba'))}</a></p>`;
  },
  render(DT) {
    const I = DT.idea; const K = DT.finca; const T = I.T; const view = I.view(this); const res = I.F.res();
    return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. They are all below: search, or tap a portrait to jump to one.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Están todas aquí abajo: busca o toca un retrato para ir a una.'))}
      ${K.bar(this)}
      <div data-x-idx>${this.index(DT, res, view)}</div>
      ${K.kit()}
    </div></section>
    <section class="dt-sec x-all" id="x-all">
      <nav class="x-mini" aria-label="${DT.esc(T('Jump to a farm', 'Ir a una finca'))}" data-x-mini><div class="x-minin">
        <button type="button" class="x-find" data-x-find aria-label="${DT.esc(T('Search a farm or a coffee', 'Buscar una finca o un café'))}">${DT.icon('search')}</button>
        <div class="x-minirow" data-x-chips>${this.chips(DT, res, view)}</div>
        <button type="button" class="x-find x-cmp" data-k-tool="farm" aria-label="${DT.esc(T('Compare farms', 'Comparar fincas'))}">${K.icon('side')}</button>
      </div></nav>
      <div class="dt-wrap--wide" data-x-list>${this.list(DT, res, view)}</div>
    </section>
    ${K.news()}
    <section class="dt-sec">${DT.howCard()}</section>`;
  },
  fill(root, DT) {
    const I = DT.idea; const view = I.view(this); const res = I.F.res();
    const set = (sel, html) => { const el = root.querySelector(sel); if (el) el.innerHTML = html; };
    set('[data-x-idx]', this.index(DT, res, view)); set('[data-x-chips]', this.chips(DT, res, view)); set('[data-x-list]', this.list(DT, res, view));
    this.after(root, DT);
  },
  item(root, i, kind) {
    if (kind === 'more') { const b = root.querySelectorAll('[data-x-block] .dt-title')[i]; if (b) return b; }
    return root.querySelector('.x-row .dt-tile') || root.querySelector('[data-f-q]');
  },
  /* which farm is being read: its chip is marked; the strip shows only between the portraits and the end of the list */
  spy(root, DT) {
    const I = DT.idea; const mini = root.querySelector('[data-x-mini]'); if (!mini) return;
    const head = I.headH(); const idx = root.querySelector('[data-x-idx]'); const list = root.querySelector('[data-x-list]');
    const blocks = [...root.querySelectorAll('[data-x-block]')];
    /* on from the moment the first farm reaches the place a jump leaves it, so jumping to the first farm keeps the strip */
    const on = !!blocks.length && !!idx && blocks[0].getBoundingClientRect().top <= head + (I.phone() ? 54 : 62) + 4 && list.getBoundingClientRect().bottom > head + 160;
    if (on !== mini.classList.contains('is-shown')) { mini.classList.toggle('is-shown', on); mini.setAttribute('aria-hidden', String(!on)); }
    if (!blocks.length) return;
    const line = head + 170; let cur = blocks[0];
    blocks.forEach((b) => { if (b.getBoundingClientRect().top <= line) cur = b; });
    const id = cur.getAttribute('data-x-block'); if (id === this._cur) return; this._cur = id;
    root.querySelectorAll('[data-x-chip]').forEach((c) => {
      const is = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', is);
      if (is) { c.setAttribute('aria-current', 'true'); const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); if (cb.left < rb.left + 8 || cb.right > rb.right - 8) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - 16, behavior: I.reduced() ? 'auto' : 'smooth' }); } else c.removeAttribute('aria-current');
    });
  },
  after(root, DT) {
    const I = DT.idea; this._row = I.row(root, '.x-row'); this._row.wire();
    const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`);
    this._cur = null; this.spy(root, DT); DT.finca.syncBar(root);
  },
  syncBar(root, DT) { DT.finca.syncBar(root); },
  onFilters(root, DT, open) { DT.finca.filters(root, this, open); },
  /* Farms / Growers: the switch stays where it is, so its pill can slide; only what it changes is drawn again */
  setView(root, DT, to) {
    const I = DT.idea; const y = window.scrollY; const sw = root.querySelector('.k-find [data-k-sw]'); const at = () => sw.getBoundingClientRect().top + window.scrollY; const was = at(); DT.keep('view', to);
    DT.finca.swTo(sw, 'data-i-view', to);
    const h = root.querySelector('.dt-phead .dt-title'); if (h) h.textContent = I.headline(to);
    const c = root.querySelector('[data-f-count]'); if (c) c.textContent = I.F.countText(this);
    this.fill(root, DT); DT.jump(y + at() - was); /* the title may take one line more: the switch stays under the finger */
    root.classList.remove('is-swap'); if (I.reduced()) return;
    void root.offsetWidth; root.classList.add('is-swap'); clearTimeout(this._swap); this._swap = setTimeout(() => root.classList.remove('is-swap'), 900);
  },
  mount(root, DT) {
    const I = DT.idea; const K = DT.finca; this._root = root; this._sheet = false; this._lock = false; this._ph = I.phone(); this.after(root, DT);
    const select = (id) => {
      let res = I.F.res(); let i = res.findIndex((r) => r.g.id === id);
      /* asked for from a tool while a search hides that farm: the search gives way */
      if (i < 0 && DT.grower(id)) { I.F.clear(); const inp = root.querySelector('[data-f-q]'); if (inp) inp.value = ''; this.fill(root, DT); I.F.sync(root, this); res = I.F.res(); i = res.findIndex((r) => r.g.id === id); }
      if (i < 0) return;
      DT.keep('sel', id);
      if (I.F.upTo(i, this.pageSize)) this.fill(root, DT);
      const b = root.querySelector(`#x-f-${CSS.escape(id)}`); if (!b) return;
      const y = b.getBoundingClientRect().top + window.scrollY - I.headH() - (I.phone() ? 54 : 62);
      window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(b.querySelector('.dt-title'));
    };
    this._select = select;
    this._onView = (e) => {
      const b = e.target.closest && e.target.closest('[data-i-view]'); if (!b || !root.contains(b)) return;
      e.stopPropagation(); const to = b.getAttribute('data-i-view'); if (to !== I.view(this)) this.setView(root, DT, to);
    };
    root.addEventListener('click', this._onView, true);
    I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => { if (this._row) this._row.arrows(); if (this._ph !== I.phone()) { this._ph = I.phone(); K.filters(root, this, false, { focus: false }); } const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`); this.spy(root, DT); } });
    root.addEventListener('click', (e) => {
      const tool = e.target.closest('[data-k-tool]'); if (tool) { K.open(this, tool.getAttribute('data-k-tool'), { add: tool.getAttribute('data-k-add') || '' }); return; }
      if (e.target.closest('[data-k-fclose]')) { K.filters(root, this, false); return; }
      if (!e.target.closest('[data-x-find]')) return;
      const bar = root.querySelector('.dt-tools'); const inp = root.querySelector('[data-f-q]'); if (!bar) return;
      window.scrollTo({ top: Math.max(0, bar.getBoundingClientRect().top + window.scrollY - I.headH() - 16), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(inp);
    });
    /* the filters as a sheet: Escape closes it and Tab stays inside */
    this._onKey = (e) => {
      if (!this._sheet || !root.isConnected || document.querySelector('.dt-layer')) return;
      if (e.key === 'Escape') { e.preventDefault(); K.filters(root, this, false); } else DT.herr.trap(root.querySelector('#dt-find-p'), e);
    };
    document.addEventListener('keydown', this._onKey);
    /* sent here from another page to one farm */
    const go = String(DT.kept('kgo', '') || ''); if (go) { DT.keep('kgo', ''); requestAnimationFrame(() => { if (root.isConnected) select(go); }); }
    let tick = 0;
    this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
    window.addEventListener('scroll', this._onScroll, { passive: true });
  },
  unmount() {
    DT.idea.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); if (this._onKey) document.removeEventListener('keydown', this._onKey);
    if (this._lock) { DT.herr.lock(false); this._lock = false; } clearTimeout(this._swap);
    this._onScroll = this._onKey = this._select = this._root = null; this._sheet = false;
  },
  /* the farm's own page: #v71-es/finca/<farm>[/<entry>] */
  farmPage(DT, g, post) { return DT.finca.page(this, g, post); },
  landFarm(root, DT, post, focus) { DT.finca.land(root, post, focus); }
});
