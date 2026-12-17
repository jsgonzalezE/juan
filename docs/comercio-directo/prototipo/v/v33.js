/* v33 · Se abre en su sitio. Every portrait in one grid; the tapped one opens its farm right under its own row, with its
   lots in a row of products. A search with filters narrows the grid, and the open farm steps to the previous or next one. */
DT.register({
  id: 'v33', n: 3, lotPage: true, defView: 'farm',
  name: { es: 'Se abre en su sitio', en: 'Opens in place' },
  idea: { es: 'Todos los retratos en una rejilla, con buscador y filtros. Al tocar uno, la finca se abre justo debajo de su fila con sus cafés, y desde ahí pasas a la finca anterior o a la siguiente.', en: 'Every portrait in one grid, with search and filters. Tap one and the farm opens right under its row with its coffees, and from there you step to the previous or next farm.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  css: `
.V .x-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:26px 20px;margin-top:26px}
.V .x-grid .dt-tile__ph{aspect-ratio:4/5}
.V .x-grid .dt-tile[aria-expanded=true] .dt-tile__cap b{color:var(--ink)}
.V .x-under{margin-top:18px}
/* ---------- the farm, opened under its row ---------- */
.V .x-open{grid-column:1/-1;position:relative;margin-top:-2px;padding:18px 24px 30px 36px;border-radius:18px;background:var(--paper);scroll-margin-top:110px}
.V .x-open:focus{outline:none}
.V .x-open::before{content:"";position:absolute;top:-9px;left:var(--x,80px);width:20px;height:20px;margin-left:-10px;background:var(--paper);transform:rotate(45deg);border-radius:4px 0 0 0}
.V .x-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px;margin-bottom:10px}
.V .x-count{font:500 11px/1.4 Oswald,sans-serif;letter-spacing:1.6px;text-transform:uppercase;color:var(--ink-3)}
.V .x-nav{display:flex;align-items:center;gap:8px;margin-left:auto}
.V .x-step,.V .x-close{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:var(--ink);background:#fff;border:1px solid var(--line-2);transition:border-color .2s}
.V .x-step:hover,.V .x-close:hover{border-color:var(--ink)}
.V .x-step[data-x-step="-1"] .dt-ico{transform:rotate(180deg)}
.V .x-close{margin-left:6px}
.V .x-close .dt-ico{width:18px;height:18px}
.V .x-in{display:grid;grid-template-columns:minmax(0,320px) minmax(0,1fr);gap:28px 48px;align-items:start;padding-right:12px}
.V .x-who{display:grid;gap:12px;align-content:start}
.V .x-who .dt-title:focus{outline:none}
.V .x-lots{min-width:0}
.V .x-car{display:flex;gap:16px;margin:16px -6px 0;padding:6px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-padding:0 6px}
.V .x-car::-webkit-scrollbar{display:none}
.V .x-car>li{flex:none;width:204px;scroll-snap-align:start}
.V .x-car .dt-prod__media{background:#fff}
.V .x-carnav{display:flex;justify-content:flex-end;margin-top:6px}
.V .x-foot{display:flex;justify-content:flex-end;margin-top:24px;padding-top:18px;border-top:1px solid var(--line)}
.V .x-nextf{display:flex;align-items:center;gap:14px;max-width:100%;min-height:64px;padding:6px 18px 6px 8px;border-radius:999px;background:#fff;border:1px solid var(--line-2);text-align:left;transition:border-color .2s}
.V .x-nextf:hover{border-color:var(--ink)}
.V .x-nextf .dt-photo{width:48px;height:48px;border-radius:50%;flex:none}
.V .x-nextf__t{display:grid;gap:1px;min-width:0}
.V .x-nextf__t b{font:600 14.5px/1.3 Poppins,sans-serif;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.V .x-nextf>.dt-ico{flex:none;margin-left:6px}
@media (prefers-reduced-motion:no-preference){
  .V .x-open{animation:x-in .28s ease both}
  @keyframes x-in{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
  .V .x-nextf>.dt-ico{transition:transform .2s}.V .x-nextf:hover>.dt-ico{transform:translateX(3px)}
}
@media (max-width:1099px){
  .V .x-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  .V .x-open{padding:16px 24px 26px}
  .V .x-in{grid-template-columns:1fr;gap:22px;padding-right:0}
  .V .x-who{order:2;padding-top:20px;border-top:1px solid var(--line)}
}
@media (max-width:767px){
  .V .x-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px;margin-top:18px}
  .V .x-open{margin:0 -16px;padding:12px 16px 22px;border-radius:0;scroll-margin-top:90px}
  .V .x-open::before{left:calc(var(--x,80px) + 16px)}
  .V .x-bar{margin-bottom:6px}
  .V .x-car{margin:14px -16px 0;padding:6px 16px;scroll-padding:0 16px;gap:12px}
  .V .x-car>li{width:156px}
  .V .x-foot{justify-content:stretch}
  .V .x-nextf{width:100%;border-radius:16px}
  .V .x-nextf>.dt-ico{margin-left:auto}
}`,
  /* ten portraits on a computer (two rows), nine on a tablet, eight on a phone; then "see more" */
  pageSize() { return DT.idea.phone() ? 8 : matchMedia('(max-width:1099px)').matches ? 9 : 10; },
  opened(DT) { return String(DT.kept('open', 1)) !== '0'; },
  /* the farm that is open: the one picked, or the first result when a search leaves it out */
  shown(res) {
    if (!this.opened(DT) || !res.length) return null;
    const sel = DT.idea.sel(); const r = res.find((x) => x.g.id === sel) || res[0];
    if (r.g.id !== sel) DT.keep('sel', r.g.id);
    return r;
  },
  panel(DT, r, view, res) {
    const I = DT.idea; const T = I.T; const F = I.F; const g = r.g; const f = I.face(g, view);
    const i = res.indexOf(r); const n = res.length; const prev = res[(i - 1 + n) % n].g; const next = res[(i + 1) % n].g;
    const pf = I.face(prev, view); const nf = I.face(next, view);
    const noun = view === 'grower' ? T('Grower', 'Caficultor') : T('Farm', 'Finca');
    const [l1] = I.lines(next, res[(i + 1) % n].lots);
    return `<div class="x-bar">
        ${n > 1 ? `<p class="x-count">${DT.esc(T(`${noun} ${i + 1} of ${n}`, `${noun} ${i + 1} de ${n}`))}</p>` : ''}
        <div class="x-nav">
          ${n > 1 ? `<button type="button" class="x-step" data-i-farm="${DT.esc(prev.id)}" data-x-step="-1" aria-label="${DT.esc(T(`Previous: ${pf.name}`, `Anterior: ${pf.name}`))}">${DT.icon('arrow')}</button>
          <button type="button" class="x-step" data-i-farm="${DT.esc(next.id)}" data-x-step="1" aria-label="${DT.esc(T(`Next: ${nf.name}`, `Siguiente: ${nf.name}`))}">${DT.icon('arrow')}</button>` : ''}
          <button type="button" class="x-close" data-x-close aria-label="${DT.esc(T(`Close ${f.name}`, `Cerrar ${f.name}`))}">${DT.icon('x')}</button>
        </div>
      </div>
      <div class="x-in">
        <div class="x-who">
          <p class="dt-eyebrow">${DT.esc(f.where)}</p>
          <p class="dt-title dt-title--md" role="heading" aria-level="3" tabindex="-1">${DT.esc(f.name)}</p>
          ${I.whoLabel(g, view)}
          <p class="dt-text">${DT.esc(DT.t(g.story))}</p>
          ${I.storyNote(g)}
          ${I.follow(g)}
        </div>
        <div class="x-lots">
          ${I.lotsHead(g, { note: false, title: T(`What ${g.name} has today`, `Lo que tiene hoy ${g.name}`) })}
          ${I.prods(g, { cls: 'x-car', eager: true, lots: r.lots })}
          ${F.cutNote(r)}
          <div class="x-carnav">${I.arrows(['coffees', 'Cafés'])}</div>
        </div>
      </div>
      ${n > 1 ? `<div class="x-foot"><button type="button" class="x-nextf" data-i-farm="${DT.esc(next.id)}" data-x-step="1" data-x-foot>
          <span class="dt-photo">${I.photo(next, view, { sizes: '48px', sm: true })}</span>
          <span class="x-nextf__t"><span class="dt-eyebrow">${DT.esc(view === 'grower' ? T('Next grower', 'Siguiente caficultor') : T('Next farm', 'Siguiente finca'))}</span><b>${DT.esc(nf.name)}</b><span class="dt-small">${DT.esc(l1)}</span></span>
          ${DT.icon('arrow')}</button></div>` : ''}`;
  },
  /* the grid (or "nothing found"), with the open farm under its row */
  results(DT) {
    const I = DT.idea; const F = I.F; const view = I.view(this); const res = F.res();
    if (!res.length) return F.empty();
    const r = this.shown(res); const size = this.pageSize();
    if (r) F.upTo(res.indexOf(r), size);
    const pg = F.page(res, size); this._size = size;
    return `<div class="x-grid">
        ${pg.items.map((x, i) => I.tile(x.g, { view, on: !!r && x === r, lots: x.lots, eager: i < 6, sizes: '(max-width:767px) 50vw, (max-width:1099px) 33vw, 230px', attrs: `aria-expanded="${!!r && x === r}" aria-controls="x-open"` })).join('')}
        ${r ? `<div class="x-open" id="x-open" role="region" tabindex="-1" aria-label="${DT.esc(I.face(r.g, view).name)}">${this.panel(DT, r, view, res)}</div>` : ''}
      </div>
      ${F.moreBtn(pg, view)}
      <div class="x-under">${I.priceNote()}</div>`;
  },
  render(DT) {
    const I = DT.idea; const T = I.T;
    return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. Search, or tap a portrait: the farm opens right here with its coffees.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Busca o toca un retrato: la finca se abre aquí mismo con sus cafés.'))}
      ${I.F.bar(this)}
      <div class="x-res" data-x-res>${this.results(DT)}</div>
    </div></section>
    <section class="dt-sec">${DT.howCard()}</section>`;
  },
  fill(root, DT) { const box = root.querySelector('[data-x-res]'); if (!box) return; box.innerHTML = this.results(DT); this.after(root, DT); },
  item(root, i) { return root.querySelectorAll('.x-grid .dt-tile')[i] || root.querySelector('.x-grid .dt-tile') || root.querySelector('[data-f-q]'); },
  /* the open farm sits after the last portrait of its own row, with its pointer under its portrait */
  place(root) {
    const grid = root.querySelector('.x-grid'); const open = grid && grid.querySelector('.x-open'); if (!open) return;
    const tiles = [...grid.querySelectorAll('.dt-tile')]; const i = tiles.findIndex((t) => t.classList.contains('is-on')); if (i < 0) return;
    const cols = Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length);
    const last = tiles[Math.min(tiles.length - 1, Math.floor(i / cols) * cols + cols - 1)];
    if (last.nextElementSibling !== open) last.after(open);
    const tb = tiles[i].getBoundingClientRect(); const gb = grid.getBoundingClientRect();
    open.style.setProperty('--x', `${Math.round(tb.left - gb.left + tb.width / 2)}px`);
  },
  after(root, DT) { this.place(root); this._row = DT.idea.row(root, '.x-car'); this._row.wire(); },
  mount(root, DT) {
    const I = DT.idea; this.after(root, DT);
    /* brings the open farm into view when its top is hidden or too far down */
    const show = (always) => {
      const open = root.querySelector('.x-open'); if (!open) return;
      const r = open.getBoundingClientRect(); const top = I.headH() + (I.phone() ? 72 : 24);
      if (always || r.top < top - 20 || r.top > window.innerHeight * 0.55) window.scrollTo({ top: Math.max(0, r.top + window.scrollY - top), behavior: I.reduced() ? 'auto' : 'smooth' });
    };
    const select = (id, el) => {
      if (!DT.grower(id)) return;
      const res = I.F.res(); const r = this.shown(res); const step = el.getAttribute('data-x-step'); const foot = el.hasAttribute('data-x-foot');
      const same = !!r && r.g.id === id && !step;
      DT.keep('sel', id); DT.keep('open', same ? 0 : 1);
      if (!same) I.F.upTo(res.findIndex((x) => x.g.id === id), this.pageSize());
      this.fill(root, DT);
      if (same) { I.focus(root.querySelector(`.dt-tile[data-i-farm="${id}"]`)); return; }
      if (step && !foot) { show(false); I.focus(root.querySelector(`.x-bar [data-x-step="${step}"]`)); return; }
      show(foot); I.focus(root.querySelector('.x-open .dt-title'));
    };
    I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => { if (this.pageSize() !== this._size) this.fill(root, DT); else { this.place(root); if (this._row) this._row.arrows(); } } });
    root.addEventListener('click', (e) => {
      if (!e.target.closest('[data-x-close]')) return;
      const id = I.sel(); DT.keep('open', 0); this.fill(root, DT); I.focus(root.querySelector(`.dt-tile[data-i-farm="${id}"]`));
    });
    root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && e.target.closest('.x-open')) { e.stopPropagation(); const b = root.querySelector('[data-x-close]'); if (b) b.click(); } });
  },
  unmount() { DT.idea.unwire(this); }
});
