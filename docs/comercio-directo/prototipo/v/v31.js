/* v31 · Panel y tienda. The portrait panel on top; the chosen farm opens below with its story on one side and its lots, as shop products, on the other. */
DT.register({
  id: 'v31', n: 1, lotPage: true, defView: 'farm',
  name: { es: 'Panel y tienda', en: 'Panel and shop' },
  idea: { es: 'El panel de retratos arriba. Al tocar uno, abajo se abre la finca: su historia a un lado y sus lotes como productos al otro.', en: 'The portrait panel on top. Tap one and the farm opens below: its story on one side and its lots as products on the other.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  css: `
.V .x-pick{padding-bottom:10px}
.V .x-row{gap:20px;margin:26px -6px 0;padding:6px;scroll-padding:0 6px}
.V .x-row .dt-tile{width:calc((100% - 80px) / 5)}
.V .x-under{display:flex;align-items:center;gap:6px 16px;flex-wrap:wrap;margin-top:14px;min-height:44px}
.V .x-under .dt-ex{margin:0}
.V .x-hint{display:none}
.V .x-under .dt-arrs{margin-left:auto}
/* ---------- the farm: story | products ---------- */
.V .x-shopsec{padding-top:30px}
.V .x-shop{display:grid;grid-template-columns:minmax(0,400px) minmax(0,1fr);gap:32px 52px;align-items:start}
.V .x-story{display:grid;gap:22px;align-content:start}
.V .x-cover{aspect-ratio:4/3;margin:0}
.V .x-cover .dt-on-photo{left:22px;right:22px;bottom:20px}
.V .x-cover .dt-eyebrow{color:rgba(255,255,255,.92)}
.V .x-cover .dt-title{color:#fff;margin-top:4px}
.V .x-cover .dt-title:focus{outline:none}
.V .x-about{display:grid;gap:14px;align-content:start}
.V .x-lots{display:grid;gap:0;align-content:start;min-width:0}
.V .x-lots .dt-prods{grid-template-columns:repeat(3,minmax(0,1fr));margin-top:20px}
.V .x-lots .dt-noprod{margin-top:20px}
@media (min-width:1200px) and (min-height:820px){.V .x-story{position:sticky;top:104px}}
@media (max-width:1199px){
  .V .x-shop{grid-template-columns:1fr}
  .V .x-story{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px;align-items:start}
  .V .x-lots .dt-prods{grid-template-columns:repeat(4,minmax(0,1fr))}
}
@media (max-width:1023px){
  .V .x-row{gap:14px}
  .V .x-row .dt-tile{width:calc((100% - 56px) / 5)}
  .V .x-lots .dt-prods{grid-template-columns:repeat(3,minmax(0,1fr))}
}
/* phones: the products come right after the cover, the long story after them */
@media (max-width:767px){
  .V .x-row{margin:18px -16px 0;padding:6px 16px;scroll-padding-left:16px;gap:12px}
  .V .x-row .dt-tile{width:160px}
  .V .x-under{margin-top:8px}
  .V .x-hint{display:block}
  .V .x-shopsec{padding-top:22px}
  .V .x-shop{gap:22px}
  .V .x-story{display:contents}
  .V .x-cover{order:1;aspect-ratio:16/9}
  .V .x-lots{order:2}
  .V .x-about{order:3;padding-top:22px;border-top:1px solid var(--line)}
  .V .x-cover .dt-on-photo{left:18px;right:18px;bottom:16px}
  .V .x-lots .dt-prods{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:16px}
}`,
  shop(DT, g, view) {
    const I = DT.idea; const T = I.T; const f = I.face(g, view);
    return `<div class="dt-wrap--wide">
      <div class="x-shop">
        <div class="x-story">
          <figure class="dt-photo x-cover">${DT.pic(f.img || g.cover, f.img ? f.alt : DT.t(g.coverAlt), { eager: true, sizes: '(max-width:767px) 100vw, (max-width:1199px) 50vw, 400px' })}<span class="dt-shade"></span>
            <figcaption class="dt-on-photo"><p class="dt-eyebrow">${DT.esc(f.where)}</p><h3 class="dt-title dt-title--md" id="x-shop-title" tabindex="-1">${DT.esc(f.name)}</h3></figcaption>
          </figure>
          <div class="x-about">
            ${I.whoLabel(g, view)}
            <p class="dt-text">${DT.esc(DT.t(g.story))}</p>
            ${I.quote(g)}
            ${I.storyNote(g)}
            ${I.factsDl(g)}
            ${I.follow(g)}
          </div>
        </div>
        <div class="x-lots">
          ${I.lotsHead(g)}
          ${I.prods(g, { eager: true })}
        </div>
      </div>
      ${I.nextRow(g, view)}
    </div>`;
  },
  render(DT) {
    const I = DT.idea; const T = I.T; const view = I.view(this); const sel = I.sel(); const g = DT.grower(sel);
    return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. Tap a portrait and its shop opens right below.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Toca un retrato y abajo se abre su tienda.'))}
      <div class="dt-scroller x-row" role="tablist" aria-label="${DT.esc(view === 'grower' ? T('Growers', 'Caficultores') : T('Farms', 'Fincas'))}">${I.order().map((x, i) => I.tile(x, { view, on: x.id === sel, eager: i < 6, attrs: `role="tab" id="x-tab-${x.id}" aria-selected="${x.id === sel}" aria-controls="x-shop" tabindex="${x.id === sel ? 0 : -1}"` })).join('')}</div>
      <div class="x-under">${DT.exTag(T('Example prices', 'Precios de ejemplo'))}<p class="dt-small x-hint">${DT.esc(T('Swipe, then tap a portrait to see its shop.', 'Desliza y toca un retrato para ver su tienda.'))}</p>${I.arrows(['farms', 'Fincas'])}</div>
    </div></section>
    <section class="dt-sec x-shopsec" id="x-shop" role="tabpanel" aria-label="${DT.esc(T(`Shop of ${g.name}`, `Tienda de ${g.name}`))}">${this.shop(DT, g, view)}</section>
    <section class="dt-sec">${DT.howCard()}</section>`;
  },
  after(root, DT) { this._row = DT.idea.row(root, '.x-row'); this._row.wire(); },
  mount(root, DT) {
    const I = DT.idea; this.after(root, DT);
    const select = (id, el) => {
      const g = DT.grower(id); if (!g) return; const jump = el.hasAttribute('data-i-jump');
      const changed = id !== I.sel(); DT.keep('sel', id);
      root.querySelectorAll('.x-row .dt-tile').forEach((b) => { const on = b.getAttribute('data-i-farm') === id; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
      const shop = root.querySelector('#x-shop');
      if (changed) { shop.innerHTML = this.shop(DT, g, I.view(this)); shop.setAttribute('aria-label', I.T(`Shop of ${g.name}`, `Tienda de ${g.name}`)); }
      this._row.reveal(true);
      if (jump || I.phone()) { DT.scrollTo(shop); if (jump) I.focus(shop.querySelector('#x-shop-title')); }
      else { const r = shop.getBoundingClientRect(); if (r.top > window.innerHeight - 240 || r.top < 0) DT.scrollTo(root.querySelector('.x-row')); }
    };
    I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => this._row && this._row.arrows() });
  },
  unmount() { DT.idea.unwire(this); }
});
