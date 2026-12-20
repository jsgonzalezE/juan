/* v46 · Estantes por finca. Form 4 («Todas a la vista») with each farm laid out as a shop shelf on computers and tablets:
   the farm's photo, counts and «Seguir» on the left, and its lots in a row of product cards with their own arrows.
   The farm's own words and story close every shelf and fill the room left. Phones keep v34 exactly (same DOM, same CSS);
   every new piece is display:none under 768 px. */
DT.register({
  id: 'v46', n: '4.6', lotPage: true, defView: 'farm',
  name: { es: 'Estantes por finca', en: 'Shelves by farm' },
  idea: { es: 'En la computadora cada finca es un estante: su foto y sus datos a la izquierda, sus lotes en fila y al final su historia, con flechas propias si no caben. Se ven dos o tres fincas por pantalla. En el celular queda igual.', en: 'On a computer each farm is a shelf: its photo and details on the left, its lots in a row and its story at the end, with their own arrows when they do not fit. Two or three farms show per screen. On the phone it stays the same.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  /* six farms at a time on phones (as v34); a shelf is short, so ten on wider screens */
  pageSize() { return DT.idea.phone() ? 6 : 10; },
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
/* =====================================================================================================
   v46 · shelves (768 px and up). Everything above is v34; what follows only exists on wider screens.
   The farm column and every lot card share one column width (--colw), so photos and bags line up
   in a grid from shelf to shelf, and with the portraits at the top.
   ===================================================================================================== */
.V .x-pmeta,.V .x-talk,.V .x-sharr{display:none}
@media (min-width:768px){
  .V{--gap:16px;--cols:3;--ar:5/4}
  .V [data-x-list]{container-type:inline-size}
  .V .x-farm{--colw:calc((100cqw - (var(--cols) - 1) * var(--gap)) / var(--cols));grid-template-columns:var(--colw) minmax(0,1fr);gap:0 var(--gap);padding:28px 0 30px}
  .V .x-farm:first-child{padding-top:34px}
  /* the farm: its photo with its name, what it has and Seguir */
  .V .x-side{display:flex;flex-direction:column;gap:0;min-width:0}
  .V .x-cover{aspect-ratio:var(--ar);border-radius:10px}
  /* the shade follows the name: it starts a little above its first line, however many lines the name takes */
  .V .x-cover .dt-shade{display:none}
  .V .x-cover .dt-on-photo{left:16px;right:14px;bottom:13px;z-index:1}
  .V .x-cover .dt-on-photo::before{content:"";position:absolute;z-index:-1;left:-16px;right:-14px;top:-60px;bottom:-13px;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.4) 56px,rgba(0,0,0,.66));pointer-events:none}
  .V .x-cover .dt-eyebrow{display:none}
  .V .x-cover .dt-title{font-size:28px;margin:0;text-shadow:0 1px 14px rgba(0,0,0,.35)}
  .V .x-more{display:none}
  .V .x-pmeta{display:grid;gap:10px;padding:11px 2px 0}
  .V .x-where{overflow:hidden;margin-bottom:-6px;font-size:11px;line-height:1.45;letter-spacing:1.6px}
  .V .x-where__in{display:flex;flex-wrap:wrap;margin-left:-15px}
  .V .x-where__in>span{position:relative;min-width:0;padding-left:15px}
  .V .x-where__in>span::before{content:"·";position:absolute;left:0;width:15px;text-align:center}
  .V .x-counts b{display:block;font:500 13.5px/1.35 Poppins,sans-serif;color:var(--ink)}
  .V .x-counts span{display:block;margin-top:1px;font:400 12.5px/1.4 Poppins,sans-serif;color:var(--ink-3)}
  .V .x-pmeta .dt-followrow{gap:6px 10px}
  .V .x-pmeta .dt-followrow{flex-wrap:nowrap;align-items:center}
  .V .x-pmeta .dt-followrow .dt-small{flex:1 1 0;min-width:0;font-size:12px;line-height:1.4;text-wrap:pretty}
  .V .x-fol{flex:none;padding:0 13px}
  .V .x-fol .dt-ico{width:16px;height:16px}
  .V .x-fol[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#fff}
  .V .x-fol[aria-pressed=true] .x-fol__a,.V .x-fol[aria-pressed=false] .x-fol__b{display:none}
  /* the shelf: lot cards in a row that scrolls sideways, with its own arrows */
  .V .x-lots>.dt-lotshead{display:none}
  .V .x-shelf{position:relative}
  .V .x-track{display:flex;align-items:stretch;gap:var(--gap);margin:-6px;padding:6px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scroll-padding:0 6px;scrollbar-width:none}
  .V .x-track::-webkit-scrollbar{display:none}
  .V .x-lots .x-track>.dt-prods{display:flex;gap:var(--gap);flex:none;margin:0}
  .V .x-track .dt-prods>li{flex:none;width:var(--colw);scroll-snap-align:start}
  .V .x-track .dt-prod__media{aspect-ratio:var(--ar)}
  .V .x-lots .x-track>.dt-noprod{flex:1 0 calc(2 * var(--colw) + var(--gap));margin:0;align-self:start}
  /* the farm's own words close the shelf and fill what its lots leave free */
  .V .x-talk{display:flex;flex:1 0 var(--colw);min-width:0;max-width:calc(3 * var(--colw) + 2 * var(--gap));padding:18px 18px 16px;border-radius:10px;background:var(--paper);scroll-snap-align:start;container-type:inline-size}
  .V .x-talk__in{display:flex;flex-direction:column;gap:10px;flex:1;min-width:0}
  .V .x-talk__a,.V .x-talk__b{display:flex;flex-direction:column;align-items:flex-start;gap:10px;min-width:0}
  .V .x-talk__b{flex:1}
  .V .x-talk .dt-quote{font-size:15px;line-height:1.45;padding-left:12px}
  .V .x-talk .dt-text{font-size:12.5px;line-height:1.55}
  .V .x-talk .dt-small{margin-top:auto;font-size:12px;line-height:1.5}
  @container (min-width:380px){
    .V .x-talk__in{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);align-content:center;gap:14px 32px;padding:4px 8px}
    .V .x-talk__a{gap:12px}
    .V .x-talk .dt-quote{padding:0;border:0;font:600 30px/1.02 "Yanone Kaffeesatz",sans-serif;letter-spacing:.005em;text-transform:uppercase;color:var(--ink);text-wrap:balance}
    .V .x-talk__b{align-self:end;flex:none}
    .V .x-talk .dt-small{margin-top:4px}
  }
  @container (min-width:620px){.V .x-talk .dt-quote{font-size:36px}.V .x-talk__in{padding:4px 16px}}
  .V .x-sharr{display:block;position:absolute;left:0;right:0;top:calc(var(--colw) / (var(--ar)) / 2 - 22px);height:0;pointer-events:none}
  .V .x-sh{position:absolute;top:0;pointer-events:auto;border-color:#fff;box-shadow:0 2px 12px rgba(22,21,19,.18)}
  .V .x-sh--prev{left:10px}
  .V .x-sh--next{right:10px}
  .V .x-sh[aria-disabled=true]{opacity:0;pointer-events:none}
  .V .x-sh[aria-disabled=true]:focus-visible{opacity:.45}
  @media (prefers-reduced-motion:no-preference){.V .x-sh{transition:opacity .18s,border-color .2s}}
  .V .x-lots .dt-cut{margin-top:14px}
  .V [data-x-track] .dt-prod,.V .x-fol,.V .x-sh{scroll-margin-top:156px;scroll-margin-bottom:24px}
  /* the portraits share the shelves' corners */
  .V .x-row .dt-tile,.V .x-row .dt-tile__ph{border-radius:10px}
  /* the strip: chips cut at an edge fade out there */
  .V .x-minirow.x-l{-webkit-mask-image:linear-gradient(90deg,transparent,#000 32px);mask-image:linear-gradient(90deg,transparent,#000 32px)}
  .V .x-minirow.x-r{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 32px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 32px),transparent)}
  .V .x-minirow.x-l.x-r{-webkit-mask-image:linear-gradient(90deg,transparent,#000 32px,#000 calc(100% - 32px),transparent);mask-image:linear-gradient(90deg,transparent,#000 32px,#000 calc(100% - 32px),transparent)}
}
@media (min-width:900px){.V{--cols:4}}
@media (min-width:1024px){.V{--gap:20px}.V .x-row{gap:var(--gap)}.V .x-row .dt-tile{width:calc((100% - 4 * var(--gap)) / 5)}}
@media (min-width:1200px){.V{--cols:5}}
@media (min-width:1440px){.V .dt-wrap--wide,.V .x-minin{max-width:1320px}}
@media (min-width:1680px){.V{--cols:6}.V .dt-wrap--wide,.V .x-minin{max-width:1400px}.V .x-row .dt-tile{width:calc((100% - 5 * var(--gap)) / 6)}}`,
  /* the follow button of the farm column: short label, kept in step by DT through data-dt-follow */
  fol(DT, g) {
    const T = DT.idea.T; const on = DT.isFollowing(g.id);
    return `<button type="button" class="dt-btn dt-btn--sm dt-btn--ghost x-fol" data-dt-follow="${DT.esc(g.id)}" aria-pressed="${on}" aria-label="${DT.esc(T(`Follow ${g.name}`, `Seguir a ${g.name}`))}">${DT.icon('bell')}<span class="x-fol__a">${DT.esc(T('Follow', 'Seguir'))}</span><span class="x-fol__b">${DT.esc(T('Following', 'Siguiendo'))}</span></button>`;
  },
  /* «Gigante, Huila · 1.650–1.800 m» under the photo, in two parts. Each part carries its «·» in its left margin and the line
     clips that margin, so when the second part wraps it starts its line clean, with no dot left hanging at either end */
  where(DT, w) { const k = w.lastIndexOf(' · '); const parts = k < 0 ? [w] : [w.slice(0, k), w.slice(k + 3)]; return `<span class="x-where__in">${parts.map((x) => `<span>${DT.esc(x)}</span>`).join('')}</span>`; },
  farm(DT, r, view, i) {
    const I = DT.idea; const T = I.T; const g = r.g; const f = I.face(g, view); const id = DT.esc(g.id);
    const counts = I.counts(g).split(' · ');
    const nm = view === 'grower' ? f.name : g.name;
    return `<article class="x-farm" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
      <div class="x-side">
        <figure class="dt-photo x-cover">${DT.pic(f.img || g.cover, f.img ? f.alt : DT.t(g.coverAlt), { eager: i < 2, sizes: '(max-width:767px) 100vw, 340px' })}<span class="dt-shade"></span>
          <figcaption class="dt-on-photo"><p class="dt-eyebrow">${DT.esc(f.where)}</p><h3 class="dt-title dt-title--md" id="x-t-${id}" tabindex="-1">${DT.esc(f.name)}</h3></figcaption>
        </figure>
        <div class="x-pmeta">
          <p class="dt-eyebrow x-where">${this.where(DT, f.where)}</p>
          <p class="x-counts"><b>${DT.esc(counts[0])}</b>${counts.slice(1).map((c) => `<span>${DT.esc(c)}</span>`).join('')}</p>
          <div class="dt-followrow">${this.fol(DT, g)}<p class="dt-small">${DT.esc(T('We let you know when it opens a lot.', 'Te avisamos cuando abra un lote.'))}</p></div>
        </div>
        <details class="x-more"><summary><span>${DT.esc(view === 'grower' ? T(`Meet ${f.name}`, `Conoce a ${f.name}`) : T(`Meet ${g.name}`, `Conoce ${g.name}`))}</span>${DT.icon('chevd')}</summary>
          <div class="x-morein">${I.whoLabel(g, view)}<p class="dt-text">${DT.esc(DT.t(g.story))}</p>${I.quote(g)}${I.storyNote(g)}${I.follow(g)}</div>
        </details>
      </div>
      <div class="x-lots">
        ${I.lotsHead(g, { note: false, title: T('What it has today', 'Lo que tiene hoy') })}
        <div class="x-shelf">
          <div class="x-track" data-x-track="${id}">${I.prods(g, { eager: i < 2, lots: r.lots })}<div class="x-talk"><div class="x-talk__in"><div class="x-talk__a">${I.whoLabel(g, view)}${I.quote(g)}</div><div class="x-talk__b"><p class="dt-text">${DT.esc(DT.t(g.story))}</p>${I.storyNote(g)}</div></div></div></div>
          <div class="x-sharr" data-x-arrs hidden><button type="button" class="dt-arr dt-arr--prev x-sh x-sh--prev" data-x-sh="-1" aria-label="${DT.esc(T(`Previous coffees of ${nm}`, `Cafés anteriores de ${nm}`))}">${DT.icon('arrow')}</button><button type="button" class="dt-arr x-sh x-sh--next" data-x-sh="1" aria-label="${DT.esc(T(`More coffees of ${nm}`, `Más cafés de ${nm}`))}">${DT.icon('arrow')}</button></div>
        </div>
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
    const pg = I.F.page(res, I.F.size(this));
    return `${pg.items.map((r, i) => this.farm(DT, r, view, i)).join('')}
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
  /* which farm is being read: its chip is marked; the strip shows only between the portraits and the end of the list */
  spy(root, DT) {
    const I = DT.idea; const mini = root.querySelector('[data-x-mini]'); if (!mini) return;
    const head = I.headH(); const idx = root.querySelector('[data-x-idx]'); const list = root.querySelector('[data-x-list]');
    const blocks = [...root.querySelectorAll('[data-x-block]')];
    /* on from the moment the first farm reaches the place a jump leaves it, so jumping to the first farm keeps the strip */
    const on = !!blocks.length && !!idx && blocks[0].getBoundingClientRect().top <= head + (I.phone() ? 54 : 62) + 4 && list.getBoundingClientRect().bottom > head + 160;
    if (on !== mini.classList.contains('is-shown')) { mini.classList.toggle('is-shown', on); mini.setAttribute('aria-hidden', String(!on)); }
    if (!blocks.length) return;
    let cur = blocks[0];
    if (I.phone()) { const line = head + 170; blocks.forEach((b) => { if (b.getBoundingClientRect().top <= line) cur = b; }); } else {
      /* shelves are short, so the reading line sits at 40% of what shows under the strip: the shelf across it is the one marked */
      const top = head + (on ? mini.offsetHeight : 0); const line = top + 0.4 * (innerHeight - top);
      blocks.forEach((b) => { if (b.getBoundingClientRect().top <= line) cur = b; });
    }
    const id = cur.getAttribute('data-x-block'); if (id === this._cur) return; this._cur = id;
    root.querySelectorAll('[data-x-chip]').forEach((c) => {
      const is = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', is);
      /* wider screens keep the marked chip clear of the strip's faded edges */
      if (is) { c.setAttribute('aria-current', 'true'); const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); const m = I.phone() ? [8, 16] : [36, 44]; if (cb.left < rb.left + m[0] || cb.right > rb.right - m[0]) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - m[1], behavior: I.reduced() ? 'auto' : 'smooth' }); } else c.removeAttribute('aria-current');
    });
    this.edges(root);
  },
  /* the strip's chips: an edge with more chips behind it fades (computers and tablets) */
  edges(root) {
    const r = root.querySelector('[data-x-chips]'); if (!r) return; const wide = !DT.idea.phone();
    r.classList.toggle('x-l', wide && r.scrollLeft > 4); r.classList.toggle('x-r', wide && r.scrollLeft + r.clientWidth < r.scrollWidth - 4);
  },
  /* a shelf's arrows show only when its lots do not fit; each one fades at its end */
  arr(t) {
    const box = t && t.parentElement && t.parentElement.querySelector('[data-x-arrs]'); if (!box) return;
    const over = !DT.idea.phone() && t.scrollWidth > t.clientWidth + 4; box.hidden = !over; if (!over) return;
    const [p, n] = box.querySelectorAll('button'); const pe = t.scrollLeft < 8; const ne = t.scrollLeft + t.clientWidth > t.scrollWidth - 8;
    /* an arrow at its end leaves the Tab order; if it had the focus, the other arrow takes it */
    [[p, pe], [n, ne]].forEach(([b, end]) => { b.setAttribute('aria-disabled', String(end)); b.tabIndex = end ? -1 : 0; });
    if (document.activeElement === p && pe && !ne) n.focus({ preventScroll: true });
    if (document.activeElement === n && ne && !pe) p.focus({ preventScroll: true });
  },
  shelves(root) { root.querySelectorAll('[data-x-track]').forEach((t) => this.arr(t)); },
  after(root, DT) {
    const I = DT.idea; this._row = I.row(root, '.x-row'); this._row.wire(); this._wide = null;
    const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`);
    /* back from a lot: its shelf where it was */
    const sx = DT.kept('sx', null);
    if (sx && sx.id && !I.phone()) { const t = root.querySelector(`[data-x-track="${CSS.escape(String(sx.id))}"]`); if (t) t.scrollLeft = Number(sx.x) || 0; DT.keep('sx', null); }
    this._cur = null; this.spy(root, DT); this.fold(root, DT); this.shelves(root);
  },
  /* the story is folded on phones and always open on wider screens */
  fold(root, DT) { const wide = !DT.idea.phone(); if (wide === this._wide) return; this._wide = wide; root.querySelectorAll('.x-more').forEach((d) => { d.open = wide; }); },
  mount(root, DT) {
    const I = DT.idea; this.after(root, DT);
    const select = (id) => {
      const res = I.F.res(); const i = res.findIndex((r) => r.g.id === id); if (i < 0) return;
      DT.keep('sel', id);
      if (I.F.upTo(i, I.F.size(this))) this.fill(root, DT);
      const b = root.querySelector(`#x-f-${CSS.escape(id)}`); if (!b) return;
      const y = b.getBoundingClientRect().top + window.scrollY - I.headH() - (I.phone() ? 54 : 60);
      window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(b.querySelector('.dt-title'));
    };
    I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => { if (this._row) this._row.arrows(); this.fold(root, DT); this.shelves(root); const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`); this.spy(root, DT); this.edges(root); } });
    this._onClick = (e) => {
      if (e.target.closest('[data-x-find]')) {
        const bar = root.querySelector('.dt-tools'); const inp = root.querySelector('[data-f-q]'); if (!bar) return;
        window.scrollTo({ top: Math.max(0, bar.getBoundingClientRect().top + window.scrollY - I.headH() - 16), behavior: I.reduced() ? 'auto' : 'smooth' });
        I.focus(inp); return;
      }
      const sh = e.target.closest('[data-x-sh]');
      if (sh) {
        if (sh.getAttribute('aria-disabled') === 'true') return;
        const t = sh.closest('.x-shelf').querySelector('[data-x-track]'); const c = t.querySelector('.dt-prods>li, .x-talk'); if (!c) return;
        const step = c.getBoundingClientRect().width + parseFloat(getComputedStyle(t).columnGap || 0);
        const n = Math.max(1, Math.round(t.clientWidth / step) - 1);
        t.scrollBy({ left: Number(sh.getAttribute('data-x-sh')) * n * step, behavior: I.reduced() ? 'auto' : 'smooth' }); return;
      }
      const lot = e.target.closest('[data-x-track] [data-lotcard]');
      if (lot) { const t = lot.closest('[data-x-track]'); DT.keep('sx', { id: t.getAttribute('data-x-track'), x: Math.round(t.scrollLeft) }); }
    };
    root.addEventListener('click', this._onClick);
    /* the shelves scroll on their own: scroll does not bubble, so listen while it goes down */
    this._onShelf = (e) => { const t = e.target; if (!t || !t.matches) return; if (t.matches('[data-x-track]')) this.arr(t); else if (t.matches('[data-x-chips]')) this.edges(root); };
    root.addEventListener('scroll', this._onShelf, true);
    this._root = root;
    let tick = 0;
    this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
    window.addEventListener('scroll', this._onScroll, { passive: true });
  },
  unmount() {
    DT.idea.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); this._onScroll = null;
    if (this._root) { if (this._onClick) this._root.removeEventListener('click', this._onClick); if (this._onShelf) this._root.removeEventListener('scroll', this._onShelf, true); }
    this._root = null; this._onClick = null; this._onShelf = null;
  }
});
