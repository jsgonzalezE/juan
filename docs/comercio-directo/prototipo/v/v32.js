/* v32 · Portada de finca. The chosen farm opens as a full-width cover; below it, its lots in the shop's own grid, with a note from the grower among them. */
DT.register({
  id: 'v32', n: 2, lotPage: true, defView: 'farm',
  name: { es: 'Portada de finca', en: 'Farm cover' },
  idea: { es: 'Al tocar un retrato, la finca se abre como una portada a todo lo ancho. Debajo, sus lotes en la misma rejilla de la tienda, con una nota del caficultor entre ellos.', en: 'Tap a portrait and the farm opens as a full-width cover. Below it, its lots in the shop’s own grid, with a note from the grower among them.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  css: `
.V .x-pick{padding-bottom:10px}
.V .x-row{gap:16px;margin:26px -6px 0;padding:6px;scroll-padding:0 6px}
.V .x-row .dt-tile{width:calc((100% - 64px) / 5)}
.V .x-row .dt-tile__ph{aspect-ratio:1}
.V .x-under{display:flex;align-items:center;gap:6px 16px;flex-wrap:wrap;margin-top:14px;min-height:44px}
.V .x-under .dt-ex{margin:0}
.V .x-hint{display:none}
.V .x-under .dt-arrs{margin-left:auto}
/* ---------- the cover ---------- */
.V .x-farmsec{padding-top:26px}
.V .x-banner{aspect-ratio:21/8;margin:0;border-radius:20px}
.V .x-banner>img{object-position:50% 34%}
.V .x-banner .dt-shade{background:linear-gradient(180deg,rgba(0,0,0,.05) 30%,rgba(0,0,0,.7) 100%)}
.V .x-bt{position:absolute;left:36px;right:36px;bottom:30px;display:flex;align-items:flex-end;justify-content:space-between;gap:16px 32px;color:#fff}
.V .x-bt .dt-eyebrow{color:rgba(255,255,255,.92)}
.V .x-bt .dt-title{color:#fff;margin:6px 0 8px;font-size:58px}
.V .x-bt .dt-title:focus{outline:none}
.V .x-bwho{font:400 15px/1.5 Poppins,sans-serif;color:rgba(255,255,255,.94);max-width:560px}
.V .x-bact{display:grid;gap:2px;justify-items:end;flex:none;text-align:right}
.V .x-bnum{font:600 30px/1 "Yanone Kaffeesatz",sans-serif;text-transform:uppercase;letter-spacing:.01em;color:#fff}
.V .x-bact .dt-small{color:rgba(255,255,255,.92);font-size:13.5px}
/* ---------- the grid: products and, among them, the grower's note ---------- */
.V .x-lotsbar{margin-top:34px}
.V .x-grid{grid-template-columns:repeat(4,minmax(0,1fr));margin-top:20px}
.V .x-note{grid-column:span 4;display:flex;flex-direction:column;justify-content:space-between;gap:20px;padding:26px 26px 24px;border-radius:10px;background:var(--cream);color:var(--brown)}
.V .x-grid[data-m4="1"] .x-note{grid-column:span 3}
.V .x-grid[data-m4="2"] .x-note{grid-column:span 2}
.V .x-grid[data-m4="3"] .x-note{grid-column:span 1}
.V .x-note .dt-eyebrow{color:rgba(72,41,34,.74)}
.V .x-noteq{margin-top:12px;font:500 22px/1.32 var(--sans);letter-spacing:-.03em;color:var(--brown);text-wrap:balance}
.V .x-grid[data-m4="3"] .x-noteq{font-size:19px}
.V .x-noteby{margin-top:10px;font:400 13px/1.5 Poppins,sans-serif;color:rgba(72,41,34,.8)}
.V .x-note .dt-btn--ghost{border-color:rgba(72,41,34,.4);color:var(--brown);align-self:flex-start}
/* ---------- the story strip ---------- */
.V .x-strip{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:24px 56px;margin-top:44px;padding-top:28px;border-top:1px solid var(--line);align-items:start}
.V .x-stripa{display:grid;gap:12px;align-content:start}
@media (max-width:1023px){
  .V .x-row{gap:12px}
  .V .x-row .dt-tile{width:calc((100% - 48px) / 5)}
  .V .x-banner{aspect-ratio:16/8}
  .V .x-bt .dt-title{font-size:46px}
  .V .x-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  .V .x-grid .x-note,.V .x-grid[data-m4] .x-note{grid-column:span 3}
  .V .x-grid[data-m3="1"] .x-note{grid-column:span 2}
  .V .x-grid[data-m3="2"] .x-note{grid-column:span 1}
  .V .x-grid[data-m3="2"] .x-noteq{font-size:19px}
}
@media (max-width:767px){
  .V .x-row{margin:18px -16px 0;padding:6px 16px;scroll-padding-left:16px;gap:12px}
  .V .x-row .dt-tile{width:140px}
  .V .x-row .dt-tile__name{font-size:19px}
  .V .x-under{margin-top:8px}
  .V .x-hint{display:block}
  .V .x-farmsec{padding-top:20px}
  .V .x-banner{aspect-ratio:4/3;border-radius:16px}
  .V .x-bt{left:18px;right:18px;bottom:18px;display:block}
  .V .x-bt .dt-title{font-size:36px;margin:4px 0 6px}
  .V .x-bwho{font-size:13.5px}
  .V .x-bact{display:flex;gap:6px;justify-items:start;text-align:left;margin-top:6px;align-items:baseline;flex-wrap:wrap}
  .V .x-bnum{font:500 13.5px/1.4 Poppins,sans-serif;text-transform:none;letter-spacing:0}
  .V .x-bact .dt-small::before{content:"· "}
  .V .x-lotsbar{margin-top:24px}
  .V .x-grid{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:16px}
  .V .x-grid .x-note,.V .x-grid[data-m4] .x-note,.V .x-grid[data-m3] .x-note{grid-column:span 2;padding:22px 20px 20px}
  .V .x-grid[data-m2="1"] .x-note{grid-column:span 1;padding:18px 16px 16px}
  .V .x-noteq,.V .x-grid[data-m3="2"] .x-noteq{font-size:19px}
  .V .x-grid[data-m2="1"] .x-noteq{font-size:16px;letter-spacing:-.02em}
  .V .x-grid[data-m2="1"] .x-note .dt-btn{padding:0 12px;white-space:normal;height:auto;min-height:44px;text-align:left}
  .V .x-strip{grid-template-columns:1fr;margin-top:30px;padding-top:22px}
}`,
  farm(DT, g, view) {
    const I = DT.idea; const T = I.T; const f = I.face(g, view); const n = I.lots(g).length; const [l1, l2] = I.lines(g);
    const note = `<li class="x-note"><div><p class="dt-eyebrow">${DT.esc(T('From who grows it', 'De quien lo cultiva'))}</p><p class="x-noteq">“${DT.esc(DT.t(g.quote))}”</p><p class="x-noteby">${DT.esc(DT.t(g.person))}<span class="dt-dot">·</span>${DT.esc(g.name)}</p></div>${DT.followBtn(g.id)}</li>`;
    return `<div class="dt-wrap--wide">
      <figure class="dt-photo x-banner">${DT.pic(f.img || g.cover, f.img ? f.alt : DT.t(g.coverAlt), { eager: true, sizes: '(max-width:767px) 100vw, 1200px' })}<span class="dt-shade"></span>
        <figcaption class="x-bt">
          <div><p class="dt-eyebrow">${DT.esc(f.where)}</p><h3 class="dt-title" id="x-shop-title" tabindex="-1">${DT.esc(f.name)}</h3><p class="x-bwho">${DT.esc(view === 'grower' && DT.t(g.who) === f.name ? I.counts(g) : DT.t(g.who))}</p></div>
          <div class="x-bact"><p class="x-bnum">${DT.esc(l1)}</p>${l2 ? `<p class="dt-small">${DT.esc(l2)}</p>` : ''}</div>
        </figcaption>
      </figure>
      <div class="x-lotsbar">${I.lotsHead(g)}</div>
      ${I.prods(g, { cls: 'x-grid', eager: true, attrs: `data-m4="${n % 4}" data-m3="${n % 3}" data-m2="${n % 2}"`, extra: n ? note : '' })}
      <div class="x-strip">
        <div class="x-stripa"><p class="dt-eyebrow">${DT.esc(view === 'grower' ? T('The farm', 'La finca') : T('Who grows it', 'Quién lo cultiva'))}</p><p class="dt-text">${DT.esc(DT.t(g.story))}</p>${I.storyNote(g)}</div>
        ${I.factsDl(g)}
      </div>
      ${I.nextRow(g, view)}
    </div>`;
  },
  render(DT) {
    const I = DT.idea; const T = I.T; const view = I.view(this); const sel = I.sel(); const g = DT.grower(sel);
    return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. Tap a portrait and the farm opens below with everything it sells.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Toca un retrato y abajo se abre la finca con todo lo que vende.'))}
      <div class="dt-scroller x-row" role="tablist" aria-label="${DT.esc(view === 'grower' ? T('Growers', 'Caficultores') : T('Farms', 'Fincas'))}">${I.order().map((x, i) => I.tile(x, { view, on: x.id === sel, eager: i < 6, attrs: `role="tab" id="x-tab-${x.id}" aria-selected="${x.id === sel}" aria-controls="x-shop" tabindex="${x.id === sel ? 0 : -1}"` })).join('')}</div>
      <div class="x-under">${DT.exTag(T('Example prices', 'Precios de ejemplo'))}<p class="dt-small x-hint">${DT.esc(T('Swipe, then tap a portrait.', 'Desliza y toca un retrato.'))}</p>${I.arrows(['farms', 'Fincas'])}</div>
    </div></section>
    <section class="dt-sec x-farmsec" id="x-shop" role="tabpanel" aria-label="${DT.esc(T(`Shop of ${g.name}`, `Tienda de ${g.name}`))}">${this.farm(DT, g, view)}</section>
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
      if (changed) { shop.innerHTML = this.farm(DT, g, I.view(this)); shop.setAttribute('aria-label', I.T(`Shop of ${g.name}`, `Tienda de ${g.name}`)); }
      this._row.reveal(true);
      DT.scrollTo(shop); if (jump) I.focus(shop.querySelector('#x-shop-title'));
    };
    I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => this._row && this._row.arrows() });
  },
  unmount() { DT.idea.unwire(this); }
});
