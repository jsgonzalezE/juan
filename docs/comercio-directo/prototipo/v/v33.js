/* v33 · Se abre en su sitio. Every portrait in one grid; the tapped one opens its farm right under its own row, with its lots in a row of products. */
DT.register({
  id: 'v33', n: 3, lotPage: true, defView: 'farm',
  name: { es: 'Se abre en su sitio', en: 'Opens in place' },
  idea: { es: 'Todos los retratos en una rejilla. Al tocar uno, la finca se abre justo debajo de su fila, con sus lotes en una hilera de productos, sin salir del panel.', en: 'Every portrait in one grid. Tap one and the farm opens right under its row, with its lots in a row of products, without leaving the panel.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  css: `
.V .x-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:26px 20px;margin-top:28px}
.V .x-grid .dt-tile__ph{aspect-ratio:4/5}
.V .x-grid .dt-tile[aria-expanded=true] .dt-tile__cap b{color:var(--ink)}
.V .x-under{display:flex;align-items:center;gap:6px 16px;flex-wrap:wrap;margin-top:18px}
.V .x-under .dt-ex{margin:0}
/* ---------- the farm, opened under its row ---------- */
.V .x-open{grid-column:1/-1;position:relative;margin-top:-2px;padding:34px 36px 32px;border-radius:18px;background:var(--paper)}
.V .x-open:focus{outline:none}
.V .x-open::before{content:"";position:absolute;top:-9px;left:var(--x,80px);width:20px;height:20px;margin-left:-10px;background:var(--paper);transform:rotate(45deg);border-radius:4px 0 0 0}
.V .x-close{position:absolute;top:14px;right:14px;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:var(--ink);background:#fff;border:1px solid var(--line-2);z-index:1;transition:border-color .2s}
.V .x-close:hover{border-color:var(--ink)}
.V .x-close .dt-ico{width:18px;height:18px}
.V .x-in{display:grid;grid-template-columns:minmax(0,330px) minmax(0,1fr);gap:28px 48px;align-items:start}
.V .x-who{display:grid;gap:12px;align-content:start}
.V .x-who .dt-title{margin-top:-4px}
.V .x-who .dt-title:focus{outline:none}
.V .x-lots{min-width:0;padding-right:44px}
.V .x-car{display:flex;gap:16px;margin:18px -6px 0;padding:6px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-padding:0 6px}
.V .x-car::-webkit-scrollbar{display:none}
.V .x-car>li{flex:none;width:204px;scroll-snap-align:start}
.V .x-car .dt-prod__media{background:#fff}
.V .x-carnav{display:flex;justify-content:flex-end;margin-top:6px;min-height:0}
@media (prefers-reduced-motion:no-preference){
  .V .x-open{animation:x-in .28s ease both}
  @keyframes x-in{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
}
@media (max-width:1099px){
  .V .x-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  .V .x-in{grid-template-columns:1fr;gap:22px}
  .V .x-who{order:2;padding-top:20px;border-top:1px solid var(--line)}
  .V .x-lots{padding-right:0}
  .V .x-head2{padding-right:52px}
}
@media (max-width:767px){
  .V .x-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px;margin-top:18px}
  .V .x-open{margin:0 -16px;padding:26px 16px 24px;border-radius:0}
  .V .x-open::before{left:calc(var(--x,80px) + 16px)}
  .V .x-close{top:10px;right:10px}
  .V .x-car{margin:14px -16px 0;padding:6px 16px;scroll-padding:0 16px;gap:12px}
  .V .x-car>li{width:156px}
}`,
  opened(DT) { return String(DT.kept('open', 1)) !== '0'; },
  panel(DT, g, view) {
    const I = DT.idea; const T = I.T; const f = I.face(g, view);
    return `<button type="button" class="x-close" data-x-close aria-label="${DT.esc(T(`Close ${f.name}`, `Cerrar ${f.name}`))}">${DT.icon('x')}</button>
      <div class="x-in">
        <div class="x-who">
          <p class="dt-eyebrow">${DT.esc(f.where)}</p>
          <p class="dt-title dt-title--md" role="heading" aria-level="3">${DT.esc(f.name)}</p>
          ${I.whoLabel(g, view)}
          <p class="dt-text">${DT.esc(DT.t(g.story))}</p>
          ${I.storyNote(g)}
          ${I.follow(g)}
        </div>
        <div class="x-lots">
          <div class="x-head2">${I.lotsHead(g, { title: T(`What ${g.name} has today`, `Lo que tiene hoy ${g.name}`) })}</div>
          ${I.prods(g, { cls: 'x-car', eager: true })}
          <div class="x-carnav">${I.arrows(['coffees', 'Cafés'])}</div>
        </div>
      </div>`;
  },
  render(DT) {
    const I = DT.idea; const T = I.T; const view = I.view(this); const sel = I.sel(); const g = DT.grower(sel); const open = this.opened(DT);
    return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. Tap a portrait and it opens right here with its coffees.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Toca un retrato y se abre aquí mismo con sus cafés.'))}
      <div class="x-grid">
        ${I.order().map((x, i) => I.tile(x, { view, on: open && x.id === sel, eager: i < 6, sizes: '(max-width:767px) 50vw, (max-width:1099px) 33vw, 230px', attrs: `aria-expanded="${open && x.id === sel}" aria-controls="x-open"` })).join('')}
        ${open ? `<div class="x-open" id="x-open" role="region" tabindex="-1" aria-label="${DT.esc(I.face(g, view).name)}">${this.panel(DT, g, view)}</div>` : ''}
      </div>
      <div class="x-under">${DT.exTag(T('Example prices', 'Precios de ejemplo'))}<p class="dt-small">${DT.esc(T('Tap the same portrait again to close it.', 'Toca otra vez el mismo retrato para cerrarlo.'))}</p></div>
    </div></section>
    <section class="dt-sec">${DT.howCard()}</section>`;
  },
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
    const show = (smooth) => {
      const open = root.querySelector('.x-open'); if (!open) return;
      const r = open.getBoundingClientRect(); const top = I.headH() + (I.phone() ? 150 : 40);
      if (r.top < top - 20 || r.top > window.innerHeight * 0.55) window.scrollTo({ top: Math.max(0, r.top + window.scrollY - top), behavior: smooth && !I.reduced() ? 'smooth' : 'auto' });
    };
    const select = (id, el) => {
      const g = DT.grower(id); if (!g) return;
      const same = this.opened(DT) && id === I.sel() && !el.hasAttribute('data-i-jump');
      DT.keep('sel', id); DT.keep('open', same ? 0 : 1);
      I.redraw(root, this);
      if (same) { I.focus(root.querySelector(`.dt-tile[data-i-farm="${id}"]`)); return; }
      show(true); I.focus(root.querySelector('#x-open'));
    };
    I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => { this.place(root); if (this._row) this._row.arrows(); } });
    root.addEventListener('click', (e) => {
      if (!e.target.closest('[data-x-close]')) return;
      const id = I.sel(); DT.keep('open', 0); I.redraw(root, this); I.focus(root.querySelector(`.dt-tile[data-i-farm="${id}"]`));
    });
    root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && e.target.closest('.x-open')) { e.stopPropagation(); const b = root.querySelector('[data-x-close]'); if (b) b.click(); } });
  },
  unmount() { DT.idea.unwire(this); }
});
