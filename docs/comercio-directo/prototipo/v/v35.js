/* v35 · Caficultor primero. Large portraits, people first; the chosen one opens a profile with their words and their lots listed as products. */
DT.register({
  id: 'v35', n: 5, lotPage: true, defView: 'grower',
  name: { es: 'Caficultor primero', en: 'Grower first' },
  idea: { es: 'Retratos grandes y primero las personas. El que eliges se abre con su frase y su historia, y sus lotes van en lista, como una carta de cafés.', en: 'Large portraits, people first. The one you pick opens with their words and story, and their lots are listed like a coffee menu.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  css: `
.V .x-pick{padding-bottom:8px}
/* ---------- large portraits; the chosen one is wider ---------- */
.V .x-cards{display:flex;gap:14px;height:440px;margin-top:28px}
.V .x-card{position:relative;flex:1 1 0;min-width:0;border-radius:18px;overflow:hidden;color:#fff;text-align:left;background:var(--paper)}
.V .x-card.is-on{flex-grow:3.1}
.V .x-card>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 26%}
.V .x-cshade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 34%,rgba(0,0,0,.76) 100%);pointer-events:none}
.V .x-ct{position:absolute;left:18px;right:18px;bottom:18px;display:grid;gap:5px}
.V .x-cname{font:600 25px/1 "Yanone Kaffeesatz",sans-serif;text-transform:uppercase;letter-spacing:.005em;text-wrap:balance}
.V .x-csub{font:400 12.5px/1.35 Poppins,sans-serif;color:rgba(255,255,255,.92)}
.V .x-cq{display:none;max-width:460px;margin-top:6px;font:400 15px/1.5 Poppins,sans-serif;color:#fff}
.V .x-cstat{margin-top:4px;font:500 12.5px/1.4 Poppins,sans-serif;color:#fff}
.V .x-card.is-on .x-ct{left:26px;right:26px;bottom:24px}
.V .x-card.is-on .x-cname{font-size:42px}
.V .x-card.is-on .x-csub{font-size:13.5px}
.V .x-card.is-on .x-cq{display:block}
.V .x-card:not(.is-on) .x-cfrom{display:none}
.V .x-card:not(.is-on) .dt-nopic__t{font-size:11px;letter-spacing:.4px;padding:0 6px}
.V .x-card:not(.is-on) .dt-nopic{padding-bottom:46%}
.V .x-cflag{position:absolute;top:14px;left:14px}
.V .x-under{display:flex;align-items:center;gap:6px 16px;flex-wrap:wrap;margin-top:14px;min-height:44px}
.V .x-under .dt-ex{margin:0}
.V .x-hint{display:none}
.V .x-under .dt-arrs{margin-left:auto}
@media (prefers-reduced-motion:no-preference){
  .V .x-card{transition:flex-grow .45s cubic-bezier(.2,.7,.2,1)}
  .V .x-card>img{transition:transform .6s ease}
  .V .x-card:hover>img{transform:scale(1.03)}
}
/* ---------- the profile: their words | their coffees ---------- */
.V .x-shopsec{padding-top:26px}
.V .x-prof{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);gap:32px 64px;align-items:start}
.V .x-words{display:grid;gap:14px;align-content:start}
.V .x-bigq{font:500 30px/1.24 var(--sans);letter-spacing:-.035em;color:var(--brown);text-wrap:balance;margin-top:4px}
.V .x-by{font:500 13.5px/1.5 Poppins,sans-serif;color:var(--ink)}
.V .x-by span{font-weight:400;color:var(--ink-3)}
.V .x-list{min-width:0}
.V .x-list .dt-title:focus{outline:none}
.V .x-list .dt-prodrows{margin-top:18px}
.V .x-list .dt-noprod{margin-top:18px}
.V .x-list .dt-prod--row .dt-prod__media{width:104px}
.V .x-list .dt-prod--row{padding:12px 14px 12px 12px;gap:16px}
/* more than seven portraits do not fit side by side on a computer: the row scrolls, with the arrows of the kit */
@media (min-width:1024px){
  .V .x-cards.is-many{height:auto;margin:22px -6px 0;padding:6px 6px 12px;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding:0 6px;scrollbar-width:thin}
  .V .x-cards.is-many .x-card{flex:none;width:164px;height:440px;scroll-snap-align:start}
  .V .x-cards.is-many .x-card.is-on{width:500px}
}
@media (max-width:1023px){
  .V .x-cards{height:auto;gap:12px;margin:22px -16px 0;padding:6px 16px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 16px;scrollbar-width:none}
  .V .x-cards::-webkit-scrollbar{display:none}
  .V .x-card,.V .x-card.is-on{flex:none;width:min(74vw,330px);aspect-ratio:4/5;scroll-snap-align:start}
  .V .x-card.is-on{outline:2px solid var(--ink);outline-offset:3px}
  .V .x-card .x-ct,.V .x-card.is-on .x-ct{left:18px;right:18px;bottom:18px}
  .V .x-cname,.V .x-card.is-on .x-cname{font-size:32px}
  .V .x-card .x-cq{display:block;font-size:14px}
  .V .x-card:not(.is-on) .x-cfrom{display:inline}
  .V .x-card:not(.is-on) .dt-nopic__t{font-size:11px;letter-spacing:.8px;padding:0 8px}
  .V .x-card:not(.is-on) .dt-nopic{padding-bottom:30%}
  .V .x-hint{display:block}
  .V .x-prof{grid-template-columns:1fr;gap:26px}
  .V .x-list{order:1}
  .V .x-words{order:2;padding-top:24px;border-top:1px solid var(--line)}
  .V .x-bigq{font-size:24px}
}
@media (max-width:767px){
  .V .x-under{margin-top:8px}
  .V .x-shopsec{padding-top:20px}
  .V .x-list .dt-prod--row .dt-prod__media{width:88px}
  .V .x-list .dt-prod--row{padding:10px;gap:12px}
  .V .x-bigq{font-size:22px}
}`,
  card(DT, g, view, on, eager) {
    const I = DT.idea; const f = I.face(g, view); const [l1, l2] = I.lines(g);
    return `<button type="button" class="x-card${on ? ' is-on' : ''}" role="tab" id="x-tab-${g.id}" aria-selected="${on}" aria-controls="x-shop" tabindex="${on ? 0 : -1}" data-i-farm="${g.id}">
      ${I.photo(g, view, { sizes: '(max-width:1023px) 74vw, 560px', eager })}<span class="x-cshade"></span>
      ${I.isNew(g) && f.img ? `<span class="dt-tag dt-tag--ink x-cflag">${DT.esc(I.T('New lot', 'Lote nuevo'))}</span>` : ''}
      <span class="x-ct"><span class="x-cname">${DT.esc(f.name)}</span><span class="x-csub">${DT.esc(f.sub)}</span><span class="x-cq">“${DT.esc(DT.t(g.quote))}”</span><span class="x-cstat">${DT.esc(l1)}${l2 ? `<span class="x-cfrom"> · ${DT.esc(l2)}</span>` : ''}</span></span>
    </button>`;
  },
  prof(DT, g, view) {
    const I = DT.idea; const T = I.T; const f = I.face(g, view);
    return `<div class="dt-wrap--wide">
      <div class="x-prof">
        <div class="x-words">
          <p class="dt-eyebrow">${DT.esc(f.where)}</p>
          <p class="x-bigq">“${DT.esc(DT.t(g.quote))}”</p>
          <p class="x-by">${DT.esc(DT.t(g.person))}<span><span class="dt-dot">·</span>${DT.esc(g.name)}</span></p>
          <p class="dt-text">${DT.esc(DT.t(g.story))}</p>
          ${I.storyNote(g)}
          ${I.factsDl(g)}
          ${I.follow(g)}
        </div>
        <div class="x-list">
          ${I.lotsHead(g, { title: T(`Coffees of ${f.name} today`, `Los cafés de ${f.name} hoy`) })}
          ${I.prods(g, { row: true, eager: true })}
        </div>
      </div>
      ${I.nextRow(g, view)}
    </div>`;
  },
  render(DT) {
    const I = DT.idea; const T = I.T; const view = I.view(this); const sel = I.sel(); const g = DT.grower(sel);
    return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Behind every coffee there is a family. Tap a portrait and see what they have today, with its price and kilos in plain view.', 'Detrás de cada café hay una familia. Toca un retrato y mira lo que tiene hoy, con su precio y sus kilos a la vista.'))}
      <div class="x-cards${I.order().length > 7 ? ' is-many' : ''}" role="tablist" aria-label="${DT.esc(view === 'grower' ? T('Growers', 'Caficultores') : T('Farms', 'Fincas'))}">${I.order().map((x, i) => this.card(DT, x, view, x.id === sel, i < 6)).join('')}</div>
      <div class="x-under">${DT.exTag(T('Example prices', 'Precios de ejemplo'))}<p class="dt-small x-hint">${DT.esc(T('Swipe, then tap a portrait.', 'Desliza y toca un retrato.'))}</p>${I.arrows(['portraits', 'Retratos'])}</div>
    </div></section>
    <section class="dt-sec x-shopsec" id="x-shop" role="tabpanel" aria-label="${DT.esc(I.face(g, view).name)}">${this.prof(DT, g, view)}</section>
    <section class="dt-sec">${DT.howCard()}</section>`;
  },
  after(root, DT) { this._row = DT.idea.row(root, '.x-cards'); this._row.wire(); },
  mount(root, DT) {
    const I = DT.idea; this.after(root, DT);
    const select = (id, el) => {
      const g = DT.grower(id); if (!g) return; const jump = el.hasAttribute('data-i-jump'); const view = I.view(this);
      const changed = id !== I.sel(); DT.keep('sel', id);
      root.querySelectorAll('.x-card').forEach((b) => { const on = b.getAttribute('data-i-farm') === id; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
      const shop = root.querySelector('#x-shop');
      if (changed) { shop.innerHTML = this.prof(DT, g, view); shop.setAttribute('aria-label', I.face(g, view).name); }
      this._row.reveal(true);
      if (jump || matchMedia('(max-width:1023px)').matches) { DT.scrollTo(shop); if (jump) I.focus(shop.querySelector('.x-list .dt-title')); }
      else { const r = shop.getBoundingClientRect(); if (r.top > window.innerHeight - 200 || r.top < 0) DT.scrollTo(root.querySelector('.x-cards')); }
    };
    I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => this._row && this._row.arrows() });
  },
  unmount() { DT.idea.unwire(this); }
});
