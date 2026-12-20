/* v45 · Fincas en tarjetas. Form 4 refined for computers: from 768 px every farm is a card (cover with its name, two lines of
   story, all its lots as compact rows with price and kilos). Two cards sit side by side from 900 px and three from 1600 px,
   so a buyer compares farms without scrolling a screen per farm. The portrait row stays as the index and the strip stays.
   Phones (up to 767 px) keep v34 exactly. */
DT.register({
  id: 'v45', n: '4.5', lotPage: true, defView: 'farm',
  name: { es: 'Fincas en tarjetas', en: 'Farms as cards' },
  idea: { es: 'En la computadora cada finca es una tarjeta con su foto, dos líneas de su historia y todos sus lotes en lista, con precio y kilos. Ves dos o tres fincas lado a lado. En el celular queda igual.', en: 'On a computer each farm is a card with its photo, two lines of its story and all its lots as a list, with price and kilos. You see two or three farms side by side. On the phone it stays the same.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  /* four rows of cards per page on a computer (2 x 4 or 3 x 4); the phone and the tablet stay at 6 like v34 */
  pageSize() { return matchMedia('(min-width:1600px)').matches ? 12 : matchMedia('(min-width:1100px)').matches ? 8 : 6; },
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
/* ---------- one farm after another (phones and tablets, as v34) ---------- */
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
/* pieces that only the cards show (tablets and computers) */
.V .x-read,.V .x-end,.V .x-who2,.V .x-foot,.V .x-marr{display:none}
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
/* ================= tablets and computers: every farm is a card; one, two or three in a row ================= */
@media (min-width:768px){
  html:has(.V){scroll-padding-top:150px}
  .V .x-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:0 20px;padding-top:30px}
  /* cards share the row's tracks (subgrid) so their parts line up; the space between rows is a margin, not a row gap, or every track would get it */
  .V .x-farm{--pad:22px;grid-row:span 9;margin-bottom:20px;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:subgrid;grid-template-areas:"cover cover" "who who" "story story" "quote quote" "note read" "lhead lhead" "lots lots" "extra extra" "foot foot";gap:0;align-items:start;min-width:0;padding:0 var(--pad) 18px;border:1px solid var(--line);border-radius:18px;background:#fff;transition:border-color .2s,box-shadow .2s}
  .V .x-farm:last-of-type{border-bottom:1px solid var(--line)}
  .V .x-farm:has(.x-cover .dt-title:focus){border-color:rgba(22,21,19,.5);box-shadow:0 0 0 1px rgba(22,21,19,.5)}
  .V .x-side,.V .x-morein{display:contents}
  .V .x-more::details-content{display:contents}
  .V .x-cover{grid-area:cover;margin:0 calc(var(--pad) * -1);aspect-ratio:3/1;border-radius:17px 17px 0 0}
  .V .x-farm--p .x-cover>img{object-position:50% 28%}
  .V .x-cover .dt-on-photo{left:var(--pad);right:var(--pad);bottom:18px}
  /* every card has a label over its story, so the stories of a row start on the same line: when the grower's name is
     already the title (grower view), the label names the farm instead */
  .V .x-morein>.dt-label{grid-area:who;margin-top:18px}
  .V .x-morein>.x-who2{display:block}
  .V .x-morein>.dt-text{grid-area:story;margin-top:6px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
  .V .x-morein>.dt-quote{grid-area:quote;display:none;margin-top:12px;font-size:15px}
  .V .x-morein>p.dt-small{grid-area:note;margin-top:10px}
  .V .x-read{grid-area:read;position:relative;display:inline-flex;align-items:center;gap:4px;align-self:start;margin:10px 0 0 18px;font:500 12.5px/20px Poppins,sans-serif;color:var(--ink);white-space:nowrap;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:rgba(22,21,19,.35)}
  .V .x-read:hover{text-decoration-color:var(--ink)}
  .V .x-read::after{content:"";position:absolute;left:-6px;right:-6px;top:50%;height:44px;transform:translateY(-50%)}
  .V .x-read .dt-ico{width:16px;height:16px}
  .V .x-farm.is-read .x-morein>.dt-text{display:block}
  /* a card with fewer lots than its neighbour shows the farmer's words right under its last lot (roomy() measures the room) */
  .V .x-farm.is-roomy .x-morein>.dt-quote{display:block;grid-area:lots;align-self:start;margin-top:var(--q-top,0px)}
  .V .x-farm.is-read .x-morein>.dt-quote{display:block;grid-area:quote;margin-top:12px}
  .V .x-farm.is-read .x-read .dt-ico{transform:rotate(180deg)}
  /* the lots heading has its own shared track: if its count wraps in one card, the lists of the row still start together */
  .V .x-lots{display:contents}
  .V .x-lots>.dt-lotshead{grid-area:lhead;margin-top:20px}
  .V .x-lots>.dt-prods,.V .x-lots>.dt-noprod{grid-area:lots}
  .V .x-lots>.dt-cut{grid-area:extra}
  .V .x-lots .dt-lotshead .dt-title--sm{font-size:21px}
  .V .x-lots .dt-prods{display:block;margin-top:8px;border-top:1px solid var(--line)}
  .V .x-lots .dt-prods>li{border-bottom:1px solid var(--line)}
  /* a lot as a compact row: bag, variety · process, notes on one line, price, kilos and status */
  .V .x-lots .dt-prod{display:grid;grid-template-columns:56px minmax(0,1fr) auto;grid-template-rows:auto auto auto;align-content:start;gap:1px 14px;align-items:center;margin:2px -10px;padding:7px 10px;border-radius:12px;transition:background .18s}
  .V .x-lots .dt-prod:hover{background:var(--paper)}
  .V .x-lots .dt-prod:focus-visible{outline-offset:0}
  .V .x-lots .dt-prod__media,.V .x-lots .dt-prod__body{display:contents}
  .V .x-lots .dt-prod__media>img{grid-column:1;grid-row:1/4;align-self:start;width:56px;height:56px;border-radius:8px;border:1px solid rgba(72,41,34,.12);background:#fff}
  .V .x-lots .dt-prod:hover .dt-prod__media>img{transform:none}
  .V .x-lots .dt-prod__name{grid-column:2;grid-row:1;font-size:14.5px}
  .V .x-lots .dt-prod__notes{grid-column:2/4;grid-row:2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .V .x-lots .dt-prod__tag{position:static;grid-column:3;grid-row:3;justify-self:end;margin-top:3px;height:20px;padding:0 7px}
  .V .x-lots .dt-prod__price{grid-column:3;grid-row:1;margin:0;text-align:right;white-space:nowrap}
  .V .x-lots .dt-prod__stock{grid-column:2;grid-row:3;margin-top:3px}
  .V .x-lots .dt-prod:not(:has(.dt-prod__tag)) .dt-prod__stock{grid-column:2/4}
  .V .x-lots .dt-prod.is-off:not(:has(.dt-prod__stock)) .dt-prod__tag{display:none}
  .V .x-lots .dt-noprod{margin-top:12px;padding:18px 20px}
  /* «Seguir a la finca» closes the card, after the lots in the page order too (the phone keeps it in the story) */
  .V .x-morein>.dt-followrow{display:none}
  .V .x-foot{display:block;grid-area:foot;margin-top:16px}
  .V .x-farm:has(.dt-noprod)>.x-foot{display:none}
  /* the last row is not full and nothing is left to load: a quiet note closes it, as tall as its words, at the top of the free cell */
  .V .x-end{grid-row:span 9;align-self:start;margin-bottom:20px;flex-direction:column;align-items:flex-start;gap:10px;padding:32px 34px;border-radius:18px;background:var(--paper)}
  .V .x-end .dt-text{max-width:400px}
  .V .x-endi{display:grid;place-items:center;width:52px;height:52px;margin-bottom:6px;border-radius:50%;background:#fff;color:var(--copper)}
  .V .x-endi .dt-ico{width:22px;height:22px}
  .V .x-endb{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px}
  .V .x-endb .dt-ico{width:16px;height:16px}
  /* the strip says when it goes on past an edge: the chips fade there and an arrow moves it along (a mouse has no other way) */
  .V .x-minin{position:relative}
  .V .x-marr:not([hidden]){display:grid;place-items:center;position:absolute;top:50%;z-index:1;width:44px;height:44px;margin-top:-22px;border-radius:50%;border:1px solid var(--line-2);background:#fff;color:var(--ink);box-shadow:0 2px 10px rgba(22,21,19,.1);transition:border-color .2s}
  .V .x-marr:hover{border-color:var(--ink)}
  .V .x-marr .dt-ico{width:18px;height:18px}
  .V .x-marr--prev{left:52px}
  .V .x-marr--prev .dt-ico{transform:rotate(180deg)}
  .V .x-marr--next{right:0}
  .V .x-minirow.is-l{-webkit-mask-image:linear-gradient(to right,transparent 0,#000 84px);mask-image:linear-gradient(to right,transparent 0,#000 84px)}
  .V .x-minirow.is-r{-webkit-mask-image:linear-gradient(to left,transparent 0,#000 84px);mask-image:linear-gradient(to left,transparent 0,#000 84px)}
  .V .x-minirow.is-l.is-r{-webkit-mask-image:linear-gradient(to right,transparent 0,#000 84px,#000 calc(100% - 84px),transparent 100%);mask-image:linear-gradient(to right,transparent 0,#000 84px,#000 calc(100% - 84px),transparent 100%)}
}
@media (min-width:900px){
  .V .x-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .V .x-m2-1>.x-end{display:flex}
}
@media (min-width:1100px){
  .V .x-grid{column-gap:24px;padding-top:34px}
  .V .x-farm{--pad:24px;padding-bottom:20px}
  .V .x-farm,.V .x-end{margin-bottom:24px}
}
@media (min-width:1440px){
  .V .dt-wrap--wide,.V .x-minin{max-width:1320px}
}
@media (min-width:1600px){
  .V .dt-wrap--wide,.V .x-minin{max-width:1400px}
  .V .x-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  .V .x-m2-1>.x-end{display:none}
  .V .x-m3-1>.x-end{display:flex;grid-column:span 2}
  .V .x-m3-2>.x-end{display:flex}
}
/* narrow cards: two in a row on a tablet, three on a wide screen */
@media (min-width:900px) and (max-width:1099px),(min-width:1600px){
  .V .x-farm{--pad:20px;padding-bottom:18px}
  .V .x-cover{aspect-ratio:2/1}
  .V .x-lots .dt-prod{grid-template-columns:52px minmax(0,1fr) auto;gap:1px 12px}
  .V .x-lots .dt-prod__media>img{width:52px;height:52px}
  /* a lot of the next harvest: its tag goes under the price, so the harvest date keeps one line */
  .V .x-lots .dt-prod.is-off:has(.dt-prod__stock) .dt-prod__notes{grid-column:2}
  .V .x-lots .dt-prod.is-off:has(.dt-prod__stock) .dt-prod__tag{grid-row:2;margin-top:0}
  .V .x-lots .dt-prod.is-off:has(.dt-prod__stock) .dt-prod__stock{grid-column:2/4}
}`,
  farm(DT, r, view, i) {
    const I = DT.idea; const T = I.T; const g = r.g; const f = I.face(g, view); const id = DT.esc(g.id); const open = this._read && this._read.has(g.id);
    return `<article class="x-farm${view === 'grower' && f.img ? ' x-farm--p' : ''}${open ? ' is-read' : ''}" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
      <div class="x-side">
        <figure class="dt-photo x-cover">${DT.pic(f.img || g.cover, f.img ? f.alt : DT.t(g.coverAlt), { eager: i < 2, sizes: '(max-width:767px) 100vw, (min-width:1600px) 460px, (min-width:1100px) 660px, (min-width:900px) 440px, 100vw' })}<span class="dt-shade"></span>
          <figcaption class="dt-on-photo"><p class="dt-eyebrow">${DT.esc(f.where)}</p><h3 class="dt-title dt-title--md" id="x-t-${id}" tabindex="-1">${DT.esc(f.name)}</h3></figcaption>
        </figure>
        <details class="x-more"><summary><span>${DT.esc(view === 'grower' ? T(`Meet ${f.name}`, `Conoce a ${f.name}`) : T(`Meet ${g.name}`, `Conoce ${g.name}`))}</span>${DT.icon('chevd')}</summary>
          <div class="x-morein">${I.whoLabel(g, view) || `<p class="dt-label x-who2">${DT.esc(g.name)}</p>`}<p class="dt-text" id="x-s-${id}">${DT.esc(DT.t(g.story))}</p><button type="button" class="x-read" data-x-read="${id}" aria-expanded="${open ? 'true' : 'false'}" aria-controls="x-s-${id}"><span>${DT.esc(open ? T('Read less', 'Leer menos') : T('Read more', 'Leer más'))}</span>${DT.icon('chevd')}</button>${I.quote(g)}${I.storyNote(g)}${I.follow(g)}</div>
        </details>
      </div>
      <div class="x-lots">
        ${I.lotsHead(g, { note: false, title: T('What it has today', 'Lo que tiene hoy') })}
        ${I.prods(g, { eager: i < 2, lots: r.lots })}
        ${I.F.cutNote(r)}
      </div>
      <div class="x-foot">${I.follow(g)}</div>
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
  /* closes a last row that is not full, only once nothing is left to load: what to do once every card has been seen */
  end(DT, pg, view) {
    const I = DT.idea; const T = I.T; const n = pg.items.length;
    const top = I.F.active() ? T('That is all for your search', 'Es todo lo de tu búsqueda') : T(`Those are the ${n} ${I.noun(view, n)}`, `Esas son las ${n} ${I.noun(view, n)}`);
    return `<div class="x-end"><span class="x-endi" aria-hidden="true">${DT.icon('search')}</span><p class="dt-eyebrow">${DT.esc(top)}</p>
      <p class="dt-title dt-title--sm">${DT.esc(T('Looking for something else?', '¿Buscas otra cosa?'))}</p>
      <p class="dt-text">${DT.esc(T('Search by variety, process or tasting note. If you like a farm, follow it and we let you know when it opens a lot.', 'Busca por variedad, proceso o nota de taza. Si te gusta una finca, síguela y te avisamos cuando abra un lote.'))}</p>
      <div class="x-endb"><button type="button" class="dt-btn dt-btn--sm" data-x-find>${DT.icon('search')}${DT.esc(T('Search a coffee', 'Buscar un café'))}</button><a href="#x-farms" class="dt-btn dt-btn--sm dt-btn--ghost">${DT.icon('up')}${DT.esc(T('See the portraits', 'Ver los retratos'))}</a></div></div>`;
  },
  list(DT, res, view) {
    const I = DT.idea; const T = I.T; if (!res.length) return '';
    const pg = I.F.page(res, I.F.size(this)); const n = pg.items.length;
    return `<div class="x-grid x-m2-${n % 2} x-m3-${n % 3}">${pg.items.map((r, i) => this.farm(DT, r, view, i)).join('')}${(n % 2 || n % 3) && !pg.rest ? this.end(DT, pg, view) : ''}</div>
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
        <button type="button" class="x-marr x-marr--prev" data-x-mscroll="-1" aria-label="${DT.esc(view === 'grower' ? T('Previous growers', 'Caficultores anteriores') : T('Previous farms', 'Fincas anteriores'))}" hidden>${DT.icon('arrow')}</button>
        <div class="x-minirow" data-x-chips>${this.chips(DT, res, view)}</div>
        <button type="button" class="x-marr x-marr--next" data-x-mscroll="1" aria-label="${DT.esc(view === 'grower' ? T('More growers', 'Más caficultores') : T('More farms', 'Más fincas'))}" hidden>${DT.icon('arrow')}</button>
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
  /* which farm is being read: its chip is marked; the strip shows only between the portraits and the end of the list.
     Cards share a row on computers: the row whose top passed the line is the one being read, and the farm picked last wins in it */
  spy(root, DT) {
    const I = DT.idea; const mini = root.querySelector('[data-x-mini]'); if (!mini) return;
    const head = I.headH(); const idx = root.querySelector('[data-x-idx]'); const list = root.querySelector('[data-x-list]');
    const blocks = [...root.querySelectorAll('[data-x-block]')];
    /* on from the moment the first farm reaches the place a jump leaves it, so jumping to the first farm keeps the strip */
    /* on wider screens the cards start higher on the page: the strip comes as soon as it would only cover the end of the portraits */
    const prow = idx && idx.querySelector('.x-row'); const gone = I.phone() || !prow ? false : prow.getBoundingClientRect().bottom <= head + 62;
    const on = !!blocks.length && !!idx && (gone || blocks[0].getBoundingClientRect().top <= head + (I.phone() ? 54 : 62) + 4) && list.getBoundingClientRect().bottom > head + 160;
    if (on !== mini.classList.contains('is-shown')) { mini.classList.toggle('is-shown', on); mini.setAttribute('aria-hidden', String(!on)); }
    if (!blocks.length) return;
    const line = head + 170; let rowTop = null;
    const tops = blocks.map((b) => b.getBoundingClientRect().top);
    tops.forEach((t) => { if (t <= line) rowTop = t; });
    const row = rowTop == null ? [blocks[0]] : blocks.filter((b, k) => Math.abs(tops[k] - rowTop) < 4);
    /* the keyboard wins: the card that holds the focus, while the focused control is on screen below the strip */
    const ae = document.activeElement; const fb = !I.phone() && ae && ae !== document.body && root.contains(ae) ? ae.closest('[data-x-block]') : null;
    const ar = fb && ae.getBoundingClientRect(); const held = fb && ar.bottom > head + 62 && ar.top < innerHeight ? fb : null;
    const cur = held || row.find((b) => b.getAttribute('data-x-block') === this._pick) || row[0];
    const id = cur.getAttribute('data-x-block'); if (id === this._cur) return; this._cur = id;
    /* on wider screens the chip stops clear of the strip's arrows */
    const edge = I.phone() ? 8 : 52; const back = I.phone() ? 16 : 60;
    root.querySelectorAll('[data-x-chip]').forEach((c) => {
      const is = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', is);
      if (is) { c.setAttribute('aria-current', 'true'); const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); if (cb.left < rb.left + edge || cb.right > rb.right - edge) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - back, behavior: I.reduced() ? 'auto' : 'smooth' }); } else c.removeAttribute('aria-current');
    });
  },
  /* the strip's edges on wider screens: the chips fade where it goes on, and an arrow there moves it along */
  edges(root) {
    const I = DT.idea; const r = root.querySelector('[data-x-chips]'); if (!r) return;
    const over = !I.phone() && r.scrollWidth > r.clientWidth + 4;
    const l = over && r.scrollLeft > 8; const rt = over && r.scrollLeft + r.clientWidth < r.scrollWidth - 8;
    r.classList.toggle('is-l', l); r.classList.toggle('is-r', rt);
    const prev = root.querySelector('[data-x-mscroll="-1"]'); const next = root.querySelector('[data-x-mscroll="1"]'); if (!prev || !next) return;
    const lost = (prev === document.activeElement && !l) || (next === document.activeElement && !rt);
    prev.hidden = !l; next.hidden = !rt;
    /* an arrow that goes away with the focus hands it to the other one, or to the chip that is on */
    if (lost) I.focus(!prev.hidden ? prev : !next.hidden ? next : r.querySelector('.x-chip.is-on') || r.querySelector('.x-chip'));
  },
  after(root, DT) {
    const I = DT.idea; this._row = I.row(root, '.x-row'); this._row.wire(); this._wide = null;
    const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`);
    this._cur = null; this.spy(root, DT); this.edges(root); this.fold(root, DT); this.roomy(root);
  },
  /* a card with fewer lots than its neighbour lends the spare room to the farmer's own words, right under its last lot */
  roomy(root) {
    const cards = [...root.querySelectorAll('[data-x-block]')];
    cards.forEach((c) => { c.classList.remove('is-roomy'); const q = c.querySelector('.x-morein>.dt-quote'); if (q) q.style.removeProperty('--q-top'); });
    if (!matchMedia('(min-width:900px)').matches) return;
    cards.forEach((c) => {
      const q = c.querySelector('.x-morein>.dt-quote'); const list = c.querySelector('.x-lots>.dt-prods,.x-lots>.dt-noprod'); if (!q || !list || c.classList.contains('is-read')) return;
      const h = c.offsetHeight; c.classList.add('is-roomy');
      q.style.setProperty('--q-top', `${Math.max(0, Math.round(list.getBoundingClientRect().bottom - q.getBoundingClientRect().top + 24))}px`);
      if (c.offsetHeight > h + 1) { c.classList.remove('is-roomy'); q.style.removeProperty('--q-top'); }
    });
  },
  /* the story is folded on phones and always open on wider screens (on computers it shows two lines until «Leer más») */
  fold(root, DT) { const wide = !DT.idea.phone(); if (wide === this._wide) return; this._wide = wide; root.querySelectorAll('.x-more').forEach((d) => { d.open = wide; }); },
  mount(root, DT) {
    const I = DT.idea; const T = I.T; this._read = this._read || new Set(); this.after(root, DT);
    const select = (id) => {
      const res = I.F.res(); const i = res.findIndex((r) => r.g.id === id); if (i < 0) return;
      DT.keep('sel', id); this._pick = id;
      if (I.F.upTo(i, I.F.size(this))) this.fill(root, DT);
      const b = root.querySelector(`#x-f-${CSS.escape(id)}`); if (!b) return;
      const y = b.getBoundingClientRect().top + window.scrollY - I.headH() - (I.phone() ? 54 : 62);
      window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(b.querySelector('.dt-title'));
    };
    I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => { if (this._row) this._row.arrows(); this.fold(root, DT); this.roomy(root); const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`); this.spy(root, DT); this.edges(root); } });
    this._root = root;
    /* the strip follows the keyboard into a card, and its edges follow its own scroll */
    this._onFocus = () => { if (root.isConnected) this.spy(root, DT); };
    this._onRowScroll = (e) => { if (e.target && e.target.matches && e.target.matches('[data-x-chips]')) this.edges(root); };
    root.addEventListener('focusin', this._onFocus); root.addEventListener('scroll', this._onRowScroll, true);
    this._onClick = (e) => {
      const ms = e.target.closest('[data-x-mscroll]');
      if (ms && root.contains(ms)) { const r = root.querySelector('[data-x-chips]'); if (r) r.scrollBy({ left: Number(ms.getAttribute('data-x-mscroll')) * Math.max(240, r.clientWidth * 0.75), behavior: I.reduced() ? 'auto' : 'smooth' }); return; }
      const rd = e.target.closest('[data-x-read]');
      if (rd && root.contains(rd)) {
        const id = rd.getAttribute('data-x-read'); const art = rd.closest('[data-x-block]'); const on = !(art && art.classList.contains('is-read')); if (!art) return;
        art.classList.toggle('is-read', on); rd.setAttribute('aria-expanded', String(on));
        const s = rd.querySelector('span'); if (s) s.textContent = on ? T('Read less', 'Leer menos') : T('Read more', 'Leer más');
        if (on) this._read.add(id); else this._read.delete(id);
        this.roomy(root); return;
      }
      if (!e.target.closest('[data-x-find]')) return;
      const bar = root.querySelector('.dt-tools'); const inp = root.querySelector('[data-f-q]'); if (!bar) return;
      window.scrollTo({ top: Math.max(0, bar.getBoundingClientRect().top + window.scrollY - I.headH() - 16), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(inp);
    };
    root.addEventListener('click', this._onClick);
    /* «Ver lotes» in the hero: on wider screens it leaves the first card where a jump leaves it, below the header and the strip,
       with the focus on its first lot (the phone keeps the kit's own landing) */
    this._onHero = (e) => {
      const a = e.target.closest && e.target.closest('a[href="#dt-lots"]'); if (!a || I.phone() || !root.isConnected) return;
      const card = root.querySelector('[data-x-block] [data-lotcard]'); const blk = card && card.closest('[data-x-block]'); if (!blk) return;
      e.preventDefault(); e.stopPropagation();
      window.scrollTo({ top: Math.max(0, blk.getBoundingClientRect().top + window.scrollY - I.headH() - 62), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(card);
    };
    document.addEventListener('click', this._onHero, true);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (root.isConnected) this.roomy(root); });
    let tick = 0;
    this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
    window.addEventListener('scroll', this._onScroll, { passive: true });
  },
  unmount() {
    DT.idea.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); if (this._onHero) document.removeEventListener('click', this._onHero, true);
    const r = this._root; if (r) { if (this._onClick) r.removeEventListener('click', this._onClick); if (this._onFocus) r.removeEventListener('focusin', this._onFocus); if (this._onRowScroll) r.removeEventListener('scroll', this._onRowScroll, true); }
    this._onScroll = null; this._onHero = null; this._onClick = null; this._onFocus = null; this._onRowScroll = null; this._root = null;
  }
});
