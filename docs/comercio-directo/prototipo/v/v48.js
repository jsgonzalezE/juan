/* v48 · Zigzag editorial (form 4 refined for computers). The portrait row stays the index and every farm follows on the
   same page. On a computer each farm is a spread: a tall cover with its name on one side and, on the other, the place,
   the story, Seguir and its lots as compact product cards; the sides alternate farm after farm (the DOM order stays photo,
   text, lots). Once the portraits are behind, a tab bar with the farm names sticks under the site header, with a line under
   the farm being read. The filters stay open on computers. Phones keep v34 exactly. */
DT.register({
  id: 'v48', n: '4.8', lotPage: true, defView: 'farm',
  name: { es: 'Zigzag editorial', en: 'Editorial zigzag' },
  idea: { es: 'En la compu cada finca ocupa una pantalla: foto alta a un lado y su historia y sus cafés al otro, alternando. Al bajar aparece una barra con las fincas para saltar. En el celular queda igual.', en: 'On a computer each farm fills one screen: a tall photo on one side, its story and coffees on the other, alternating. As you scroll, a bar of farm names appears to jump. On the phone it stays the same.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  pageSize: 6,
  css: `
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
.V .x-minirow{display:flex;gap:6px;min-width:0;overflow-x:auto;scrollbar-width:none}
.V .x-minirow::-webkit-scrollbar{display:none}
.V .x-chip{flex:none;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:4px 14px 4px 4px;border-radius:999px;border:1px solid transparent;font:500 13px/1.2 Poppins,sans-serif;color:var(--ink-2);white-space:nowrap;transition:background .2s,color .2s,border-color .2s}
.V .x-chip .dt-photo{width:34px;height:34px;border-radius:50%;flex:none}
.V .x-chip:hover{border-color:var(--line-2)}
.V .x-chip.is-on{background:var(--ink);color:#fff}
/* desktop-only pieces: the line under the current tab, the tab arrows, the place beside the story */
.V .x-ink,.V .x-where{display:none}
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
.V .x-more{display:contents}
.V .x-more>summary{display:none}
.V .x-morein{display:grid;gap:14px}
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
  .V .x-lots{order:2}
  .V .x-more{order:3;display:block;border:1px solid var(--line-2);border-radius:12px}
  .V .x-more>summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px;padding:0 16px;font:500 13.5px/1.3 Poppins,sans-serif;color:var(--ink);cursor:pointer;list-style:none}
  .V .x-more>summary::-webkit-details-marker{display:none}
  .V .x-more>summary .dt-ico{width:18px;height:18px;transition:transform .2s}
  .V .x-more[open]>summary .dt-ico{transform:rotate(180deg)}
  .V .x-morein{padding:4px 16px 18px}
  .V .x-lots .dt-prods{display:flex;gap:12px;margin:14px -16px 0;padding:6px 16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-padding:0 16px}
  .V .x-lots .dt-prods::-webkit-scrollbar{display:none}
  .V .x-lots .dt-prods>li{flex:none;width:160px;scroll-snap-align:start}
}
/* the arrows of the strip, on tablets and computers when there are more farms than fit */
.V .x-tabarr{flex:none;display:flex;gap:6px}
.V .x-tabarr .dt-arr{width:40px;height:40px}
@media (max-width:767px){.V .x-tabarr{display:none}}

/* ================= tablets and computers: one spread per farm, the sides alternate ================= */
@media (min-width:768px){
  .V{--x-ph:340px;--x-gap:32px;--x-pc:.62fr;--x-pad:36px}
  /* the tab bar of farms: it keeps its place in the flow under the portraits (they are the index there) and only shows
     once it sticks under the site header. It overlaps the first farm's top padding just enough to be stuck when a jump lands
     on the first farm (the jump leaves 24 px under the bar), so it leaves little empty space while hidden */
  .V .x-mini{position:sticky;left:auto;right:auto;top:var(--i-head,79px);margin:14px -16px calc(28px - var(--x-pad));padding:0 16px;transform:none;opacity:1;visibility:visible;pointer-events:auto;background:rgba(255,255,255,.97);border-top:1px solid transparent;box-shadow:0 8px 20px rgba(22,21,19,.06)}
  .V .x-mini:not(.is-shown){opacity:0;visibility:hidden;pointer-events:none}
  .V .x-mini.is-none{display:none}
  /* where the farms start, a line like the ones between farms (the hidden bar's place is above it) */
  .V [data-x-list]:not(:empty){border-top:1px solid var(--line)}
  .V .x-minin{max-width:none;height:58px;padding:0;gap:12px}
  .V .x-find{width:44px;height:44px}
  .V .x-tabarr .dt-arr{width:44px;height:44px}
  /* what the keyboard focuses stays below the site header, and over the farms below the tab bar too */
  .V .x-pick *,.V .x-all~.dt-sec *{scroll-margin-top:calc(var(--x-hd,80px) + 20px)}
  .V [data-x-list] *{scroll-margin-top:calc(var(--x-hd,80px) + var(--x-bar,60px) + 20px)}
  .V .x-minirow{position:relative;flex:1 1 auto;align-self:stretch;align-items:stretch;gap:2px}
  .V .x-minirow.is-over{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 40px),transparent)}
  .V .x-minirow.is-over.is-mid{-webkit-mask-image:linear-gradient(90deg,transparent,#000 40px,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(90deg,transparent,#000 40px,#000 calc(100% - 40px),transparent)}
  .V .x-minirow.is-over.is-end{-webkit-mask-image:linear-gradient(90deg,transparent,#000 40px);mask-image:linear-gradient(90deg,transparent,#000 40px)}
  .V .x-chip{min-height:0;padding:0 14px;border:0;border-radius:0;background:none;color:var(--ink-3);font:500 13.5px/1.2 Poppins,sans-serif}
  .V .x-chip .dt-photo{display:none}
  .V .x-chip:hover{color:var(--ink);background:none}
  .V .x-chip.is-on{background:none;color:var(--ink)}
  .V .x-chip:focus-visible{outline-offset:-7px;border-radius:12px}
  .V .x-ink{display:block;position:absolute;left:0;bottom:0;width:0;height:3px;border-radius:3px 3px 0 0;background:var(--brown);opacity:0;pointer-events:none}
  .V .x-ink.is-on{opacity:1}
  /* the spread: a tall cover with the name, and beside it the place, the story and Seguir */
  .V .x-farm{grid-template-columns:minmax(0,var(--x-pc)) minmax(0,1fr);grid-template-rows:auto auto;grid-template-areas:"ph tx" "lo lo";gap:0 var(--x-gap);align-items:stretch;padding:var(--x-pad) 0}
  .V .x-farm:nth-of-type(even){grid-template-columns:minmax(0,1fr) minmax(0,var(--x-pc));grid-template-areas:"tx ph" "lo lo"}
  .V .x-side{display:contents}
  .V .x-cover{grid-area:ph;aspect-ratio:auto;min-height:var(--x-ph);border-radius:18px}
  .V .x-cover>img{position:absolute;inset:0}
  .V .x-cover .dt-shade{background:linear-gradient(180deg,rgba(0,0,0,0) 52%,rgba(0,0,0,.6) 100%)}
  .V .x-cover .dt-on-photo{left:24px;right:24px;bottom:20px}
  .V .x-cover .dt-eyebrow{display:none}
  .V .x-cover .dt-title{margin:0;font-size:40px;line-height:.95}
  .V .x-more{display:block;grid-area:tx;min-width:0}
  .V .x-morein{gap:12px;padding:2px 0 0}
  .V .x-where{display:flex;align-items:baseline;gap:12px;color:var(--ink-3)}
  .V .x-num{font:600 26px/1 "Yanone Kaffeesatz",sans-serif;letter-spacing:.02em;color:var(--copper)}
  .V .x-morein .dt-text{max-width:60ch}
  .V .x-morein .dt-quote{margin:2px 0}
  .V .x-morein .dt-followrow{margin-top:4px}
  .V .x-lots{grid-area:lo;margin-top:26px;padding-top:20px;border-top:1px solid var(--line)}
  /* the lots as compact shop rows: the bag on the left, the coffee in the middle, price and kilos on the right */
  .V .x-lots .dt-prods{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;margin-top:14px}
  .V .x-lots .dt-noprod{margin-top:14px;padding:20px 22px}
  .V .x-lots .dt-prod{display:grid;grid-template-columns:60px minmax(0,1fr) fit-content(250px);grid-template-rows:1fr auto auto auto 1fr;gap:0 18px;align-items:center;padding:10px 18px 10px 10px;border:1px solid rgba(72,41,34,.14);border-radius:12px;background:#fff;transition:border-color .2s,box-shadow .2s}
  .V .x-lots .dt-prod:hover{border-color:rgba(72,41,34,.42);box-shadow:0 4px 14px rgba(72,41,34,.07)}
  .V .x-lots .dt-prod__media,.V .x-lots .dt-prod__body{display:contents}
  .V .x-lots .dt-prod__media>img{grid-column:1;grid-row:1/-1;width:60px;height:auto;aspect-ratio:4/5;object-fit:cover;border-radius:8px;border:1px solid rgba(72,41,34,.12);background:#fff;transform:none}
  .V .x-lots .dt-prod__tag{position:static;grid-column:2;grid-row:2;justify-self:start;margin:0 0 5px}
  .V .x-lots .dt-prod__name{grid-column:2;grid-row:3;font-size:15px}
  .V .x-lots .dt-prod__notes{grid-column:2;grid-row:4;margin-top:1px}
  .V .x-lots .dt-prod__price{grid-column:3;grid-row:3;margin:0;text-align:right}
  .V .x-lots .dt-prod__stock{grid-column:3;grid-row:4;margin-top:1px;text-align:right}
  .V .x-lots .dt-cut{margin-top:12px}
  .V .x-top{margin-top:10px}
}
@media (min-width:768px) and (prefers-reduced-motion:no-preference){
  .V .x-ink{transition:transform .32s cubic-bezier(.3,.7,.2,1),width .32s cubic-bezier(.3,.7,.2,1),opacity .2s}
  .V .x-chip{transition:color .2s}
}
/* computers: a wider column, and the lots beside the story so the whole farm fits in one screen */
@media (min-width:1100px){
  .V .dt-sec{padding-left:40px;padding-right:40px}
  .V .dt-wrap--wide{max-width:1320px}
  .V{--x-ph:clamp(470px,calc(100vh - 340px),560px);--x-gap:64px;--x-pc:.7fr;--x-pad:40px}
  .V .x-mini{margin-left:-40px;margin-right:-40px;padding:0 40px}
  .V .x-minin{max-width:1320px;margin:0 auto;gap:14px}
  .V .x-farm{grid-template-rows:auto minmax(0,1fr);grid-template-areas:"ph tx" "ph lo"}
  .V .x-farm:nth-of-type(even){grid-template-areas:"tx ph" "lo ph"}
  .V .x-cover .dt-on-photo{left:30px;right:30px;bottom:26px}
  .V .x-cover .dt-title{font-size:52px}
  .V .x-lots{align-self:start}
  /* the filters stay open: a computer has room for them, so the «Filtros» button is not drawn */
  .V .dt-find__btn{display:none}
  .V .dt-find__panel{gap:12px 36px;margin-top:14px;padding:14px 20px 16px}
  .V .dt-find__g legend{margin-bottom:8px}
}
/* short computer screens: a little less air so a farm still fits */
@media (min-width:1100px) and (max-height:860px){
  .V{--x-pad:32px}
  .V .x-morein{gap:10px}
  .V .x-lots{margin-top:20px;padding-top:16px}
  .V .x-lots .dt-prods{margin-top:12px}
  .V .x-lots .dt-prod{padding-top:8px;padding-bottom:8px}
}
/* laptops of 768 px or less in height (1366×768): a little tighter still, so a farm with three lots fits under the bars */
@media (min-width:1100px) and (max-height:800px){
  .V .x-morein{gap:8px}
  .V .x-lots{margin-top:16px;padding-top:12px}
  .V .x-lots .dt-prods{margin-top:10px;gap:6px}
  .V .x-lots .dt-prod{padding-top:6px;padding-bottom:6px}
}
/* tall computer screens have room for larger bags in the lot cards */
@media (min-width:1400px) and (min-height:861px){
  .V .x-lots .dt-prod{grid-template-columns:72px minmax(0,1fr) fit-content(250px)}
  .V .x-lots .dt-prod__media>img{width:72px}
}
/* very wide screens: a wider column, taller photos and a larger story */
@media (min-width:1800px){
  .V .dt-wrap--wide,.V .x-minin{max-width:1400px}
  .V{--x-ph:clamp(520px,calc(100vh - 420px),600px);--x-gap:80px}
  .V .x-morein{gap:14px}
  .V .x-morein .dt-text{font-size:15.5px}
  .V .x-morein .dt-quote{font-size:18px}
  .V .x-lots .dt-prod{padding:12px 20px 12px 12px}
  .V .x-lots .dt-prod__media>img{width:64px}
  .V .x-lots .dt-prod{grid-template-columns:64px minmax(0,1fr) fit-content(260px)}
  .V .x-cover .dt-title{font-size:58px}
}
@media (min-width:1800px) and (min-height:861px){
  .V .x-lots .dt-prod{grid-template-columns:76px minmax(0,1fr) fit-content(260px)}
  .V .x-lots .dt-prod__media>img{width:76px}
}`,

  /* tablets and computers get the tab bar; phones keep v34's strip */
  wide: () => !DT.idea.phone(),
  farm(DT, r, view, i, no) {
    const I = DT.idea; const T = I.T; const g = r.g; const f = I.face(g, view);
    return `<article class="x-farm" id="x-f-${DT.esc(g.id)}" data-x-block="${DT.esc(g.id)}" aria-labelledby="x-t-${DT.esc(g.id)}">
      <div class="x-side">
        <figure class="dt-photo x-cover">${DT.pic(f.img || g.cover, f.img ? f.alt : DT.t(g.coverAlt), { eager: i < 2, sizes: '(max-width:767px) 100vw, (max-width:1099px) 280px, 640px' })}<span class="dt-shade"></span>
          <figcaption class="dt-on-photo"><p class="dt-eyebrow">${DT.esc(f.where)}</p><h3 class="dt-title dt-title--md" id="x-t-${DT.esc(g.id)}" tabindex="-1">${DT.esc(f.name)}</h3></figcaption>
        </figure>
        <details class="x-more"><summary><span>${DT.esc(view === 'grower' ? T(`Meet ${f.name}`, `Conoce a ${f.name}`) : T(`Meet ${g.name}`, `Conoce ${g.name}`))}</span>${DT.icon('chevd')}</summary>
          <div class="x-morein"><p class="dt-eyebrow x-where"><span class="x-num" aria-hidden="true">${String(no || i + 1).padStart(2, '0')}</span><span>${DT.esc(f.where)}</span></p>${I.whoLabel(g, view)}<p class="dt-text">${DT.esc(DT.t(g.story))}</p>${I.quote(g)}${I.storyNote(g)}${I.follow(g)}</div>
        </details>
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
    return res.map((r) => `<button type="button" class="x-chip${r.g.id === cur ? ' is-on' : ''}" data-i-farm="${DT.esc(r.g.id)}" data-x-chip${r.g.id === cur ? ' aria-current="true"' : ''}><span class="dt-photo">${I.photo(r.g, view, { sizes: '40px', sm: true })}</span>${DT.esc(I.face(r.g, view).name)}</button>`).join('') + '<span class="x-ink" aria-hidden="true"></span>';
  },
  list(DT, res, view) {
    const I = DT.idea; const T = I.T; if (!res.length) return '';
    const pg = I.F.page(res, this.pageSize); const no = new Map(I.order().map((g, k) => [g.id, k + 1]));
    return `${pg.items.map((r, i) => this.farm(DT, r, view, i, no.get(r.g.id))).join('')}
      ${I.F.moreBtn(pg, view)}
      <p class="x-top"><a href="#x-farms" class="dt-link">${DT.icon('up')}${DT.esc(T('Back to the top', 'Volver arriba'))}</a></p>`;
  },
  render(DT) {
    const I = DT.idea; const T = I.T; const view = I.view(this); const res = I.F.res();
    return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. They are all below: search, or tap a portrait to jump to one.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Están todas aquí abajo: busca o toca un retrato para ir a una.'))}
      ${I.F.bar(this)}
      <div data-x-idx>${this.index(DT, res, view)}</div>
    </div></section>
    <section class="dt-sec x-all" id="x-all">
      <nav class="x-mini" aria-label="${DT.esc(T('Jump to a farm', 'Ir a una finca'))}" data-x-mini><div class="x-minin">
        <button type="button" class="x-find" data-x-find aria-label="${DT.esc(T('Search a farm or a coffee', 'Buscar una finca o un café'))}">${DT.icon('search')}</button>
        <div class="x-minirow" data-x-chips>${this.chips(DT, res, view)}</div>
        <div class="x-tabarr" data-x-tabarr hidden><button type="button" class="dt-arr dt-arr--prev" data-x-tabs="-1" aria-label="${DT.esc(T('Previous farms', 'Fincas anteriores'))}">${DT.icon('arrow')}</button><button type="button" class="dt-arr" data-x-tabs="1" aria-label="${DT.esc(T('More farms', 'Más fincas'))}">${DT.icon('arrow')}</button></div>
      </div></nav>
      <div class="dt-wrap--wide" data-x-list>${this.list(DT, res, view)}</div>
    </section>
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
  /* the line under the current farm's tab follows it (computers only) */
  ink(root, anim) {
    const row = root.querySelector('[data-x-chips]'); const ink = row && row.querySelector('.x-ink'); if (!ink) return;
    const on = row.querySelector('.x-chip.is-on');
    if (!on || !this.wide()) { ink.classList.remove('is-on'); return; }
    if (!anim) ink.style.transition = 'none';
    ink.style.width = `${on.offsetWidth}px`; ink.style.transform = `translateX(${on.offsetLeft}px)`; ink.classList.add('is-on');
    if (!anim) { void ink.offsetWidth; ink.style.transition = ''; }
  },
  /* with many farms the tabs scroll sideways: arrows and a soft edge say there is more */
  tabs(root) {
    const I = DT.idea; const row = root.querySelector('[data-x-chips]'); const box = root.querySelector('[data-x-tabarr]'); if (!row || !box) return;
    const over = !I.phone() && row.scrollWidth > row.clientWidth + 4;
    box.hidden = !over; row.classList.toggle('is-over', over);
    const start = row.scrollLeft < 8; const end = row.scrollLeft + row.clientWidth > row.scrollWidth - 8;
    row.classList.toggle('is-mid', over && !start && !end); row.classList.toggle('is-end', over && end && !start);
    if (!over) return;
    const [prev, next] = box.querySelectorAll('button'); prev.disabled = start; next.disabled = end;
  },
  /* the height of the tab bar (tablets and computers) */
  barH(root) { const mini = root.querySelector('[data-x-mini]'); return mini ? mini.offsetHeight : 58; },
  /* which farm is being read: its tab is marked. On phones the strip shows only between the portraits and the end of the list (v34) */
  spy(root, DT) {
    const I = DT.idea; const mini = root.querySelector('[data-x-mini]'); if (!mini) return;
    const head = I.headH(); const idx = root.querySelector('[data-x-idx]'); const list = root.querySelector('[data-x-list]');
    const blocks = [...root.querySelectorAll('[data-x-block]')]; const wide = this.wide();
    /* phones (v34): on from the moment the first farm reaches the place a jump leaves it, so jumping to the first farm keeps the strip.
       Tablets and computers: the bar keeps its place in the flow and shows once it sticks under the header (past the portraits) */
    const none = wide && !blocks.length; if (none !== mini.classList.contains('is-none')) mini.classList.toggle('is-none', none);
    const stuck = wide && !!blocks.length && mini.getBoundingClientRect().top <= head + 1;
    if (stuck !== mini.classList.contains('is-stuck')) mini.classList.toggle('is-stuck', stuck);
    const on = wide ? stuck || mini.contains(document.activeElement) : (!!blocks.length && !!idx && blocks[0].getBoundingClientRect().top <= head + 54 + 4 && list.getBoundingClientRect().bottom > head + 160);
    if (on !== mini.classList.contains('is-shown')) { mini.classList.toggle('is-shown', on); mini.setAttribute('aria-hidden', String(!on)); }
    if (!blocks.length) return;
    const line = head + (wide ? mini.offsetHeight + 110 : 170); let cur = blocks[0];
    blocks.forEach((b) => { if (b.getBoundingClientRect().top <= line) cur = b; });
    const id = cur.getAttribute('data-x-block'); if (id === this._cur) return; this._cur = id;
    root.querySelectorAll('[data-x-chip]').forEach((c) => {
      const is = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', is);
      if (is) { c.setAttribute('aria-current', 'true'); const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); if (cb.left < rb.left + 8 || cb.right > rb.right - 8) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - (wide ? 48 : 16), behavior: I.reduced() ? 'auto' : 'smooth' }); } else c.removeAttribute('aria-current');
    });
    this.ink(root, true);
  },
  after(root, DT) {
    const I = DT.idea; this._row = I.row(root, '.x-row'); this._row.wire(); this._wide = null;
    const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`);
    this._cur = null; this.spy(root, DT); this.fold(root, DT); this.filters(root); this.pad(root); this.ink(root, false); this.tabs(root);
  },
  /* computers (1100 px and up) have room for the filters: the panel stays open there and «Filtros» is not drawn */
  desk: () => matchMedia('(min-width:1100px)').matches,
  filters(root) {
    const p = root.querySelector('#dt-find-p'); if (!p) return;
    const open = this.desk() || String(DT.kept('fopen', 0)) === '1'; if (p.hidden === open) p.hidden = !open;
    const tg = root.querySelector('[data-f-toggle]'); if (tg && !this.desk()) tg.setAttribute('aria-expanded', String(open));
  },
  /* the site header, and over the farms the tab bar, cover the top of the page: the CSS keeps a control the keyboard focuses
     below them (scroll-margin on the content, not on the bar, so focusing a tab in the stuck bar never moves the page) */
  pad(root) {
    const wide = this.wide(); const hd = wide ? `${DT.idea.headH()}px` : ''; const bar = wide ? `${this.barH(root) || 60}px` : '';
    if (root.style.getPropertyValue('--x-hd') !== hd) { if (hd) root.style.setProperty('--x-hd', hd); else root.style.removeProperty('--x-hd'); }
    if (root.style.getPropertyValue('--x-bar') !== bar) { if (bar) root.style.setProperty('--x-bar', bar); else root.style.removeProperty('--x-bar'); }
  },
  /* the story is folded on phones and always open on wider screens */
  fold(root, DT) { const wide = !DT.idea.phone(); if (wide === this._wide) return; this._wide = wide; root.querySelectorAll('.x-more').forEach((d) => { d.open = wide; }); },
  mount(root, DT) {
    const I = DT.idea; this.after(root, DT);
    const select = (id) => {
      const res = I.F.res(); const i = res.findIndex((r) => r.g.id === id); if (i < 0) return;
      DT.keep('sel', id);
      if (I.F.upTo(i, this.pageSize)) this.fill(root, DT);
      const b = root.querySelector(`#x-f-${CSS.escape(id)}`); if (!b) return;
      /* phones as v34; elsewhere the farm's first line lands just under the tab bar (its top padding goes under the bar) */
      const off = I.phone() ? 54 : this.barH(root) + 24 - (parseFloat(getComputedStyle(b).paddingTop) || 0);
      const y = b.getBoundingClientRect().top + window.scrollY - I.headH() - off;
      window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(b.querySelector('.dt-title'));
    };
    I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => { if (this._row) this._row.arrows(); this.fold(root, DT); const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`); this.spy(root, DT); this.filters(root); this.pad(root); this.ink(root, false); this.tabs(root); } });
    root.addEventListener('click', (e) => {
      const tb = e.target.closest('[data-x-tabs]');
      if (tb && !tb.disabled) { const row = root.querySelector('[data-x-chips]'); if (row) row.scrollBy({ left: Number(tb.getAttribute('data-x-tabs')) * Math.max(200, row.clientWidth * 0.7), behavior: I.reduced() ? 'auto' : 'smooth' }); return; }
      /* with the filters always open, removing a chip gives the focus to that option (the hidden «Filtros» cannot take it) */
      const rm = e.target.closest('[data-f-rm],[data-f-clear="bar"]');
      if (rm && this.desk() && !root.contains(document.activeElement)) {
        const k = rm.getAttribute('data-f-rm'); const val = rm.getAttribute('data-f-v');
        const to = k && k !== 'q' ? [...root.querySelectorAll('.dt-chipf[data-f-k]')].find((x) => x.getAttribute('data-f-k') === k && x.getAttribute('data-f-v') === val) : null;
        I.focus(to || root.querySelector('[data-f-q]')); return;
      }
      if (!e.target.closest('[data-x-find]')) return;
      const bar = root.querySelector('.dt-tools'); const inp = root.querySelector('[data-f-q]'); if (!bar) return;
      window.scrollTo({ top: Math.max(0, bar.getBoundingClientRect().top + window.scrollY - I.headH() - 16), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(inp);
    });
    /* scroll events do not bubble: catch the tab row's in the capture phase */
    root.addEventListener('scroll', (e) => { if (e.target && e.target.matches && e.target.matches('[data-x-chips]')) this.tabs(root); }, { capture: true, passive: true });
    /* «Ver lotes» in the hero: the shared jump (on document) leaves the first lot under the tab bar. This runs after it, on window:
       the first farm lands under the bar when it fits whole in the screen with its lots, otherwise the first lot does */
    this._onHero = (e) => {
      if (!root.isConnected || I.phone() || !e.target.closest || !e.target.closest('a[href="#dt-lots"]')) return;
      const hit = root.querySelector('[data-lotcard]') || root.querySelector('[data-dt-lot]'); if (!hit) return;
      const card = hit.closest('[data-lotcard]') || hit.closest('article,li') || hit;
      const top = I.headH() + this.barH(root); const cy = card.getBoundingClientRect().top + window.scrollY; let y = cy - top - 16;
      const b = card.closest('[data-x-block]');
      if (b) { const yb = b.getBoundingClientRect().top + window.scrollY - top - 24 + (parseFloat(getComputedStyle(b).paddingTop) || 0); if (cy - yb + card.offsetHeight <= window.innerHeight - 16) y = yb; }
      window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
    };
    window.addEventListener('click', this._onHero);
    const mini = root.querySelector('[data-x-mini]'); if (mini) { mini.addEventListener('focusin', () => this.spy(root, DT)); mini.addEventListener('focusout', () => setTimeout(() => { if (root.isConnected) this.spy(root, DT); }, 0)); }
    let tick = 0;
    this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
    window.addEventListener('scroll', this._onScroll, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (root.isConnected) { this.ink(root, false); this.tabs(root); } });
  },
  unmount() {
    DT.idea.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); this._onScroll = null;
    if (this._onHero) window.removeEventListener('click', this._onHero); this._onHero = null;
  }
});
