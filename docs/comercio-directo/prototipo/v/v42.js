/* v42 · Filtros de tienda. Form 4 («Todas a la vista») refined for computers in the manner of the shop's own category pages:
   a sticky column on the left with the search and the filters as checkboxes, each with its count of lots, and the results on the
   right: the portrait row as the index, then the farms one after another in compact blocks. The strip of farms still appears
   at the top of the results as you scroll. On phones it is v34 exactly: same DOM order, same CSS. Tablets keep v34's order,
   with the compact blocks from 1024 px and a strip that fades and gets arrows when its farms do not fit. */
DT.register({
  id: 'v42', n: '4.2', lotPage: true, defView: 'farm',
  name: { es: 'Filtros de tienda', en: 'Shop filters' },
  idea: { es: 'En el computador los filtros quedan a la izquierda, como en la tienda: buscador, municipio, proceso y variedad, cada uno con sus lotes. A la derecha, las fincas más compactas. En el celular queda igual.', en: 'On a computer the filters sit on the left, as in the shop: search, town, process and variety, each with its count of lots. On the right, the farms in compact blocks. On the phone it stays the same.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  /* from 1024 px the blocks are about half as tall, so a page shows more farms. Phones and tablets keep 6 */
  pageSize() { return matchMedia('(min-width:1024px)').matches ? 10 : 6; },
  css: `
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
.V .x-sarr{display:none}
/* ---------- one farm after another ---------- */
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
/* tablets and small computers: the column and the results header do not exist, their contents sit where v34 has them */
@media (max-width:1199px){
  .V .x-aside,.V .x-res{display:contents}
  .V .x-rhead{display:none}
  .V .x-all{padding-top:6px}
}
@media (max-width:1023px){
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
/* =================== tablets and computers =================== */
@media (min-width:768px){
  /* the strip fades at the edge where more farms hide and gets two arrows, so the last chip is never just cut */
  .V .x-minirow.is-more{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 48px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 48px),transparent)}
  .V .x-minirow.is-less{-webkit-mask-image:linear-gradient(90deg,transparent,#000 48px);mask-image:linear-gradient(90deg,transparent,#000 48px)}
  .V .x-minirow.is-less.is-more{-webkit-mask-image:linear-gradient(90deg,transparent,#000 48px,#000 calc(100% - 48px),transparent);mask-image:linear-gradient(90deg,transparent,#000 48px,#000 calc(100% - 48px),transparent)}
  .V .x-sarr{display:flex;flex:none;gap:6px;margin-left:auto;padding-left:4px}
  .V .x-sarr[hidden]{display:none}
  .V .x-sarr .dt-arr{width:40px;height:40px}
  /* a lot reached with the keyboard stops below the site header and the strip, and above the bottom bar */
  .V .x-farm a,.V .x-farm button{scroll-margin-top:calc(var(--x-head,80px) + 78px);scroll-margin-bottom:calc(var(--x-bot,16px) + 8px)}
}
/* =================== from 1024 px: compact farm blocks =================== */
@media (min-width:1024px){
  /* a farm: cover, name and story on the left; its coffees on the right, as many columns as lots, so no empty column */
  .V [data-x-list]{container:xlist / inline-size}
  .V .x-farm{--cw:clamp(160px,20cqi,216px);--g:18px;grid-template-columns:minmax(0,1fr) calc(var(--k,3) * var(--cw) + (var(--k,3) - 1) * var(--g));gap:0 32px;align-items:stretch;padding:30px 0}
  .V .x-side{gap:16px}
  .V .x-cover{aspect-ratio:16/9}
  .V .x-cover .dt-shade{background:linear-gradient(180deg,rgba(0,0,0,0) 18%,rgba(0,0,0,.7) 100%)}
  .V .x-cover .dt-on-photo{left:18px;right:18px;bottom:16px}
  .V .x-cover .dt-title{font-size:30px}
  .V .x-more{display:block;align-self:start}
  .V .x-morein{gap:10px}
  .V .x-morein .dt-text{font-size:13.5px;line-height:1.6}
  .V .x-morein .dt-quote{font-size:15px;line-height:1.5}
  .V .x-morein .dt-followrow{margin-top:2px}
  .V .x-lots .dt-lotshead .dt-title--sm{font-size:23px}
  .V .x-lots .dt-prods{grid-template-columns:repeat(var(--k,3),minmax(0,1fr));gap:22px var(--g);margin-top:14px}
  .V .x-lots .dt-noprod{margin-top:14px;padding:22px}
  .V .x-lots .dt-prod{gap:8px}
  .V .x-lots .dt-prod__name{font-size:14.5px}
  /* one lot (or two, when there is room): the cover and the story sit side by side and the block keeps the full width */
  .V .x-farm[data-k="1"] .x-side{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-content:stretch;gap:0 22px}
  .V .x-farm[data-k="1"] .x-cover{aspect-ratio:auto;height:100%;min-height:260px}
  .V .x-farm[data-k="1"] .x-cover .dt-shade,.V .x-farm[data-k="2"] .x-cover .dt-shade{background:linear-gradient(180deg,rgba(0,0,0,0) 50%,rgba(0,0,0,.62) 100%)}
  .V .x-top{margin-top:10px}
  .V .dt-more{margin-top:24px}
}
@container xlist (min-width:860px){
  .V .x-farm[data-k="2"] .x-side{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-content:stretch;gap:0 22px}
  .V .x-farm[data-k="2"] .x-cover{aspect-ratio:auto;height:100%;min-height:260px}
}
/* =================== from 1200 px: the shop's category page, filters in a column =================== */
@media (min-width:1200px){
  .V .x-pick{padding:34px 32px 44px}
  .V .x-shop{--x-side:232px;--x-gap:36px;display:grid;grid-template-columns:var(--x-side) minmax(0,1fr);column-gap:var(--x-gap);align-items:start}
  .V .x-shop>.dt-phead{grid-column:1/-1;margin-bottom:28px}
  /* the column: search on top, then the filters as checkboxes. It stays in view while the results scroll; when the screen
     is short it scrolls on its own and fades at the bottom. The wheel is never held: once the column is at its end (or
     when it fits) the page scrolls, as it does anywhere else */
  .V .x-aside{grid-column:1;position:sticky;top:calc(var(--x-head,80px) + 3px);max-height:calc(100vh - var(--x-head,80px) - 3px - var(--x-bot,16px));overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--line-2) transparent;margin:-4px;padding:4px 4px 26px}
  .V .x-aside::after{content:"";position:sticky;bottom:-26px;display:block;height:34px;margin:-8px -4px -26px;background:linear-gradient(rgba(255,255,255,0),#fff 75%);pointer-events:none}
  .V .x-aside .dt-find{margin-top:0}
  .V .x-aside .dt-tools{display:block}
  .V .x-aside .dt-find__q{max-width:none}
  .V .x-aside .dt-find__btn{display:none}
  .V .x-aside .dt-find__panel{display:block;margin:18px 0 0;padding:0;border-radius:0;background:none}
  .V .x-fhead{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:24px;margin-bottom:6px}
  .V .x-fht{font:600 20px/1 "Yanone Kaffeesatz",sans-serif;letter-spacing:.01em;text-transform:uppercase;color:var(--ink)}
  .V .x-clear{position:relative;font-size:12.5px;line-height:1.3}
  .V .x-clear::after{content:"";position:absolute;left:-6px;right:-6px;top:50%;height:40px;transform:translateY(-50%)}
  .V .x-aside .dt-find__g{display:block;width:100%;margin-top:12px}
  .V .x-aside .dt-find__g legend{margin-bottom:4px}
  .V .x-aside .dt-find__g:not(:last-child) .dt-find__opts{padding-bottom:12px;border-bottom:1px solid var(--line)}
  .V .x-aside .dt-find__opts{display:grid;gap:0}
  .V .x-aside .dt-chipf{display:flex;align-items:center;gap:10px;width:100%;height:auto;min-height:40px;padding:0 8px 0 6px;border:0;border-radius:8px;background:none;font:400 13.5px/1.3 Poppins,sans-serif;color:var(--ink);white-space:normal;text-align:left}
  .V .x-aside .dt-chipf::after{display:none}
  .V .x-aside .dt-chipf:hover{background:var(--paper)}
  .V .x-aside .dt-chipf[aria-pressed=true]{background:none;color:var(--ink);font-weight:500}
  .V .x-aside .dt-chipf[aria-pressed=true]:hover{background:var(--paper)}
  .V .x-ck{flex:none;display:grid;place-items:center;width:18px;height:18px;border:1.5px solid rgba(22,21,19,.4);border-radius:5px;background:#fff;color:#fff}
  .V .x-ck .dt-ico{width:13px;height:13px;stroke-width:2.6;opacity:0}
  .V .dt-chipf:hover .x-ck{border-color:var(--ink)}
  .V .dt-chipf[aria-pressed=true] .x-ck{background:var(--ink);border-color:var(--ink)}
  .V .dt-chipf[aria-pressed=true] .x-ck .dt-ico{opacity:1}
  .V .x-lab{flex:1;min-width:0}
  .V .x-n{flex:none;min-width:22px;padding:0 6px;border-radius:999px;background:var(--paper);font:500 11.5px/20px Poppins,sans-serif;text-align:center;color:var(--ink-3);font-variant-numeric:tabular-nums}
  .V .dt-chipf:hover .x-n{background:#fff}
  .V .dt-chipf.is-zero:not([aria-pressed=true]){color:var(--ink-3)}
  .V .dt-chipf.is-zero:not([aria-pressed=true]) .x-ck{border-color:rgba(22,21,19,.22)}
  /* the search summary stays for screen readers (it is the live count); the column shows the state itself */
  .V .x-aside .dt-find__sum{position:absolute;width:1px;height:1px;margin:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .V .x-aside .dt-find__chips{display:none}
  /* the results: a header line like the shop's, the portraits as the index, then the farms */
  .V .x-res{grid-column:2;min-width:0}
  .V .x-rhead{display:flex;align-items:center;justify-content:space-between;gap:10px 20px;flex-wrap:wrap;min-height:46px}
  .V .x-rcount{font:400 13.5px/1.4 Poppins,sans-serif;color:var(--ink-3)}
  .V .x-rcount b{font-weight:500;color:var(--ink)}
  .V .x-vslot{display:flex;margin-left:auto}
  .V .x-res .x-row{margin-top:16px}
  .V .x-res .x-row .dt-tile__name{font-size:22px}
  /* a portrait still to come: the tiles here are narrower than v34's, so its tag moves to the corner (where «Lote nuevo»
     goes on the others) and the drawn figure takes only the room above the name, which can be two lines */
  .V .x-res .x-row .dt-nopic{padding:42px 8px 86px}
  .V .x-res .x-row .dt-nopic svg{width:auto;height:100%;max-height:84px;min-height:0}
  .V .x-res .x-row .dt-nopic__t{position:absolute;top:12px;left:12px;max-width:calc(100% - 24px);overflow:hidden;text-overflow:ellipsis}
  .V .x-under{margin-top:10px}
  .V .x-all{position:relative}
  /* the strip lives in the results column: it sticks under the site header and is as wide as the results */
  .V .x-mini{position:sticky;left:auto;right:auto;top:var(--i-head,79px);height:61px;margin:0 0 -61px;padding:0;box-shadow:0 12px 18px -14px rgba(22,21,19,.2)}
  .V .x-minin{max-width:none;padding:8px 0}
  .V .x-find{display:none}
}
@media (min-width:1200px) and (prefers-reduced-motion:no-preference){.V .x-ck{transition:background .15s,border-color .15s}}
@media (min-width:1440px){
  .V .x-shop{--x-side:248px;--x-gap:44px;max-width:1320px}
  .V .dt-how{max-width:1320px}
}
@media (min-width:1800px){
  .V .x-shop{--x-side:264px;--x-gap:48px;max-width:1400px}
  .V .dt-how{max-width:1400px}
}`,
  farm(DT, r, view, i) {
    const I = DT.idea; const T = I.T; const g = r.g; const f = I.face(g, view);
    /* how many product columns the block needs on a computer: 1–3, so a farm with one or two lots never leaves a gap */
    const k = Math.min(3, Math.max(1, r.lots.length || 2));
    return `<article class="x-farm" id="x-f-${DT.esc(g.id)}" data-x-block="${DT.esc(g.id)}" data-k="${k}" style="--k:${k}" aria-labelledby="x-t-${DT.esc(g.id)}">
      <div class="x-side">
        <figure class="dt-photo x-cover">${DT.pic(f.img || g.cover, f.img ? f.alt : DT.t(g.coverAlt), { eager: i < 2, sizes: '(max-width:767px) 100vw, 340px' })}<span class="dt-shade"></span>
          <figcaption class="dt-on-photo"><p class="dt-eyebrow">${DT.esc(f.where)}</p><h3 class="dt-title dt-title--md" id="x-t-${DT.esc(g.id)}" tabindex="-1">${DT.esc(f.name)}</h3></figcaption>
        </figure>
        <details class="x-more"><summary><span>${DT.esc(view === 'grower' ? T(`Meet ${f.name}`, `Conoce a ${f.name}`) : T(`Meet ${g.name}`, `Conoce ${g.name}`))}</span>${DT.icon('chevd')}</summary>
          <div class="x-morein">${I.whoLabel(g, view)}<p class="dt-text">${DT.esc(DT.t(g.story))}</p>${I.quote(g)}${I.storyNote(g)}${I.follow(g)}</div>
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
    return res.map((r) => `<button type="button" class="x-chip${r.g.id === cur ? ' is-on' : ''}" data-i-farm="${DT.esc(r.g.id)}" data-x-chip${r.g.id === cur ? ' aria-current="true"' : ''}><span class="dt-photo" aria-hidden="true">${I.photo(r.g, view, { sizes: '40px', sm: true })}</span>${DT.esc(I.face(r.g, view).name)}</button>`).join('');
  },
  /* the lots that answer the search as it is («Ver todos» on a farm left aside): how many are listed and how many can be
     bought today. The page's eyebrow and the portraits count the ones you can buy, so the results line does too */
  tally(DT) {
    const F = DT.idea.F; const raw = DT.kept('full', []); let res;
    try { DT.keep('full', []); res = F.res(); } finally { DT.keep('full', raw); }
    return { nf: res.length, nl: res.reduce((a, r) => a + r.hit, 0), no: res.reduce((a, r) => a + r.lots.filter(DT.isOpen).length, 0) };
  },
  /* the results line on a computer: how many farms answer and their lots, like the shop's «Mostrando…».
     «9 lotes disponibles · 12 publicados»: the first number is the eyebrow's, the second is what a filter's count shows */
  count(DT, res, view) {
    const I = DT.idea; const T = I.T; const t = this.tally(DT); const nf = t.nf; const tot = DT.growers.length;
    const farms = I.F.active() ? T(`${nf} of ${tot} ${I.noun(view, tot)}`, `${nf} de ${tot} ${I.noun(view, tot)}`) : `${nf} ${I.noun(view, nf)}`;
    if (!nf) return `<b>${DT.esc(farms)}</b>`;
    const open = T(`${t.no} ${t.no === 1 ? 'lot' : 'lots'} available`, `${t.no} ${t.no === 1 ? 'lote disponible' : 'lotes disponibles'}`);
    const listed = T(`${t.nl} listed`, `${t.nl} ${t.nl === 1 ? 'publicado' : 'publicados'}`);
    return `<b>${DT.esc(farms)}</b><span class="dt-dot">·</span>${DT.esc(open)}<span class="dt-dot">·</span>${DT.esc(listed)}`;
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
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide x-shop">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. They are all below: search, or tap a portrait to jump to one.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Están todas aquí abajo: busca o toca un retrato para ir a una.'))}
      <div class="x-aside">${I.F.bar(this)}</div>
      <div class="x-res">
        <div class="x-rhead"><p class="x-rcount" data-x-rcount>${this.count(DT, res, view)}</p><div class="x-vslot" data-x-vslot></div></div>
        <div data-x-idx>${this.index(DT, res, view)}</div>
        <div class="x-all" id="x-all">
          <nav class="x-mini" aria-label="${DT.esc(view === 'grower' ? T('Jump to a grower', 'Ir a un caficultor') : T('Jump to a farm', 'Ir a una finca'))}" data-x-mini><div class="x-minin">
            <button type="button" class="x-find" data-x-find aria-label="${DT.esc(T('Search a farm or a coffee', 'Buscar una finca o un café'))}">${DT.icon('search')}</button>
            <div class="x-minirow" data-x-chips>${this.chips(DT, res, view)}</div>
            <div class="x-sarr" data-x-sarr hidden><button type="button" class="dt-arr dt-arr--prev" data-x-sscroll="-1" aria-label="${DT.esc(view === 'grower' ? T('Previous growers', 'Caficultores anteriores') : T('Previous farms', 'Fincas anteriores'))}">${DT.icon('arrow')}</button><button type="button" class="dt-arr" data-x-sscroll="1" aria-label="${DT.esc(view === 'grower' ? T('More growers', 'Más caficultores') : T('More farms', 'Más fincas'))}">${DT.icon('arrow')}</button></div>
          </div></nav>
          <div data-x-list>${this.list(DT, res, view)}</div>
        </div>
      </div>
    </div></section>
    <section class="dt-sec">${DT.howCard()}</section>`;
  },
  fill(root, DT) {
    const I = DT.idea; const view = I.view(this); const res = I.F.res();
    const set = (sel, html) => { const el = root.querySelector(sel); if (el) el.innerHTML = html; };
    set('[data-x-idx]', this.index(DT, res, view)); set('[data-x-chips]', this.chips(DT, res, view)); set('[data-x-list]', this.list(DT, res, view)); set('[data-x-rcount]', this.count(DT, res, view));
    this.after(root, DT);
  },
  item(root, i, kind) {
    if (kind === 'more') { const b = root.querySelectorAll('[data-x-block] .dt-title')[i]; if (b) return b; }
    return root.querySelector('.x-row .dt-tile') || root.querySelector('[data-f-q]');
  },
  wide: () => matchMedia('(min-width:1200px)').matches,
  /* how many lots each filter option would show with the rest of the search as it is (the shop's layered counts) */
  counts(DT) {
    const F = DT.idea.F; const raw = DT.kept('flt', null); const f = F.f(); const o = F.opts(); const out = {};
    try {
      ['town', 'proc', 'vari'].forEach((k) => { out[k] = {}; o[k].forEach(([val]) => { DT.keep('flt', Object.assign({}, f, { [k]: [val] })); out[k][val] = F.res().reduce((a, r) => a + r.hit, 0); }); });
    } finally { DT.keep('flt', raw); }
    return out;
  },
  /* on a computer the shared bar becomes the column: filters always open, a box and a count on each option, a «Borrar filtros»
     and the view switch moved to the results line. Below 1200 px everything goes back to where I.F.bar draws it */
  paint(root, DT) {
    const I = DT.idea; const T = I.T; const wide = this.wide();
    const box = root.querySelector('[data-f]'); const panel = root.querySelector('#dt-find-p'); if (!box || !panel) return;
    const sw = root.querySelector('.dt-view'); const slot = root.querySelector('[data-x-vslot]'); const tools = box.querySelector('.dt-tools');
    if (sw && slot && tools) { const to = wide ? slot : tools; if (sw.parentElement !== to) to.appendChild(sw); }
    const opts = box.querySelectorAll('.dt-chipf[data-f-k]'); let head = panel.querySelector('[data-x-fhead]');
    if (!wide) {
      panel.hidden = String(DT.kept('fopen', 0)) !== '1';
      opts.forEach((b) => { if (b.hasAttribute('data-x-lab')) { b.textContent = b.getAttribute('data-x-lab'); b.removeAttribute('data-x-lab'); b.removeAttribute('aria-label'); b.classList.remove('is-zero'); } });
      if (head) head.remove();
      return;
    }
    panel.hidden = false;
    if (!head) {
      panel.insertAdjacentHTML('afterbegin', `<div class="x-fhead" data-x-fhead><p class="x-fht">${DT.esc(T('Filter by', 'Filtrar por'))}</p><button type="button" class="dt-link x-clear" data-x-clear>${DT.esc(T('Clear filters', 'Borrar filtros'))}</button></div>`);
      head = panel.querySelector('[data-x-fhead]');
    }
    head.querySelector('[data-x-clear]').hidden = !I.F.n();
    const c = this.counts(DT);
    opts.forEach((b) => {
      if (!b.hasAttribute('data-x-lab')) { const lab = b.textContent; b.setAttribute('data-x-lab', lab); b.innerHTML = `<span class="x-ck" aria-hidden="true">${DT.icon('check')}</span><span class="x-lab">${DT.esc(lab)}</span><span class="x-n" aria-hidden="true"></span>`; }
      const n = (c[b.getAttribute('data-f-k')] || {})[b.getAttribute('data-f-v')] || 0;
      /* the button's name says the label and then the count, apart: «Gigante, 5 lotes publicados» */
      const el = b.querySelector('.x-n'); if (el && el.textContent !== String(n)) el.textContent = String(n);
      const name = `${b.getAttribute('data-x-lab')}, ${n} ${T(n === 1 ? 'lot listed' : 'lots listed', n === 1 ? 'lote publicado' : 'lotes publicados')}`;
      if (b.getAttribute('aria-label') !== name) b.setAttribute('aria-label', name);
      b.classList.toggle('is-zero', !n);
    });
  },
  /* the strip's arrows, on tablets and computers when the farms do not fit */
  sarr(root) {
    const box = root.querySelector('[data-x-sarr]'); const row = root.querySelector('[data-x-chips]'); if (!box || !row) return;
    const over = !DT.idea.phone() && row.scrollWidth > row.clientWidth + 4;
    const less = over && row.scrollLeft > 8; const more = over && row.scrollLeft + row.clientWidth < row.scrollWidth - 8;
    row.classList.toggle('is-less', less); row.classList.toggle('is-more', more);
    if (box.hidden === over) box.hidden = !over; if (!over) return;
    const [p, n] = box.querySelectorAll('button'); p.disabled = !less; n.disabled = !more;
  },
  measure(root, DT) {
    const I = DT.idea; const h = I.headH();
    const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${h - 1}px`);
    const shop = root.querySelector('.x-shop'); if (!shop) return;
    /* the prototype's version bar covers the bottom of the screen: the column stops above it */
    const vb = document.querySelector('.dt-chrome .vb'); const bh = vb && vb.getClientRects().length ? Math.round(vb.getBoundingClientRect().height) : 0;
    shop.style.setProperty('--x-head', `${h}px`); shop.style.setProperty('--x-bot', `${bh + 14}px`);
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
    /* the reading line: v34's on phones; lower on wider screens, about where the eye rests, so the farm that fills the view is the marked one */
    const line = I.phone() ? head + 170 : Math.max(head + 170, Math.round(window.innerHeight * 0.38)); let cur = blocks[0];
    blocks.forEach((b) => { if (b.getBoundingClientRect().top <= line) cur = b; });
    const id = cur.getAttribute('data-x-block'); if (id === this._cur) return; this._cur = id;
    /* from tablets up the strip row fades at its edges, so the current farm is kept clear of the fade */
    const fade = !I.phone();
    root.querySelectorAll('[data-x-chip]').forEach((c) => {
      const is = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', is);
      if (is) { c.setAttribute('aria-current', 'true'); const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); const e = fade ? 48 : 8; if (cb.left < rb.left + e || cb.right > rb.right - e) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - (fade ? 56 : 16), behavior: I.reduced() ? 'auto' : 'smooth' }); } else c.removeAttribute('aria-current');
    });
  },
  after(root, DT) {
    const I = DT.idea; this._row = I.row(root, '.x-row'); this._row.wire(); this._wide = null;
    this.measure(root, DT); this.paint(root, DT);
    const sr = root.querySelector('[data-x-chips]'); if (sr && !sr._x) { sr._x = 1; sr.addEventListener('scroll', () => this.sarr(root), { passive: true }); }
    this._cur = null; this.spy(root, DT); this.fold(root, DT); this.sarr(root);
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
      const y = b.getBoundingClientRect().top + window.scrollY - I.headH() - (I.phone() ? 54 : 62);
      window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(b.querySelector('.dt-title'));
    };
    I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => { if (this._row) this._row.arrows(); this.fold(root, DT); this.measure(root, DT); this.paint(root, DT); this.spy(root, DT); this.sarr(root); } });
    root.addEventListener('click', (e) => {
      const clr = e.target.closest('[data-x-clear]');
      if (clr) {
        /* «Borrar filtros» clears the boxes and keeps what was typed */
        DT.keep('flt', {}); I.F.reset(); this.fill(root, DT); I.F.sync(root, this);
        I.focus(root.querySelector('[data-f] .dt-chipf')); return;
      }
      const sc = e.target.closest('[data-x-sscroll]');
      if (sc) { const r = root.querySelector('[data-x-chips]'); if (r) r.scrollBy({ left: Number(sc.getAttribute('data-x-sscroll')) * Math.max(200, r.clientWidth * 0.7), behavior: I.reduced() ? 'auto' : 'smooth' }); return; }
      if (!e.target.closest('[data-x-find]')) return;
      const bar = root.querySelector('.dt-tools'); const inp = root.querySelector('[data-f-q]'); if (!bar) return;
      window.scrollTo({ top: Math.max(0, bar.getBoundingClientRect().top + window.scrollY - I.headH() - 16), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(inp);
    });
    let tick = 0;
    this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
    window.addEventListener('scroll', this._onScroll, { passive: true });
  },
  unmount() { DT.idea.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); this._onScroll = null; }
});
