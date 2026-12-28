/* v58 · idea 4.10H «Confianza a la vista», on top of v50 (4.10 Tienda por fincas). On computers and tablets:
   - a slim band above the lots says the three real buying rules (charged only if the farm confirms within 24 h; each lot
     is a separate order; next harvests only take notices), with a link to the «Cómo funciona» card lower on the page;
   - each farm's fixed bar adds the farm's own record from data.js (responds, sales, since), marked «Datos de ejemplo».
   Nothing else changes from 4.10, and phones stay exactly v34. */
/* v50 · Tienda por fincas (form 4.10). On computers the lots come first, as a shop grid grouped by farm: each farm
   opens with a bar that stays under the strip while you read its lots (photo, name, place, lots, Seguir and Historia), a short
   row is finished by the farm's land and its words, and a sort orders lots and farms by price or by kilos. The portrait row
   stays as the index and the strip becomes a full-width row of farm names, with arrows when they do not fit.
   Phones are exactly v34 (Todas a la vista). */
DT.register({
  id: 'v58', n: '4.10H', lotPage: true, defView: 'farm',
  name: { es: 'Confianza a la vista', en: 'Trust in plain view' },
  idea: { es: 'En la computadora, encima de los lotes, una franja dice las tres reglas de compra y lleva a «Cómo funciona»; la barra fija de cada finca muestra en cuánto suele confirmar, sus ventas y desde cuándo vende. En el celular queda igual.', en: 'On a computer, above the lots, a slim band states the three buying rules and links to «How it works»; each farm\'s fixed bar shows how fast it usually confirms, its sales and since when it sells. On the phone it stays the same.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  /* six farms at a time on phones (as v34), ten on wider screens */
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
}/* ================= v50 · computers and tablets: the lots first, as a shop grid grouped by farm =================
   Everything below is new; the phone keeps the rules above untouched. New pieces are hidden on phones. */
.V .x-sort,.V .x-bar,.V .x-fill,.V .x-marr,.V .x-rules{display:none}
.V .x-sa,.V .x-sb{display:contents}
@media (min-width:768px){
  .V{--x-cols:3}
  /* the Filters button keeps the room of its count, so turning a filter on does not push the bar onto a new line */
  .V .dt-find__btn{min-width:126px;justify-content:center}
  /* sort, next to the search and the filters */
  .V .x-sort{position:relative;display:inline-flex;align-items:center;height:46px;border:1px solid var(--line-2);border-radius:999px;background:#fff;transition:border-color .2s}
  .V .x-sort:hover{border-color:var(--ink)}
  .V .x-sort:has(select:focus-visible){outline:2px solid rgba(22,21,19,.55);outline-offset:2px;border-color:var(--ink)}
  .V .x-sort__l{padding:0 2px 0 16px;font:500 11px/1 Oswald,sans-serif;letter-spacing:1.4px;text-transform:uppercase;color:var(--ink-3);white-space:nowrap;cursor:pointer}
  .V .x-sort__s{height:44px;padding:0 40px 0 6px;border:0;border-radius:0 999px 999px 0;background:transparent;font:500 13px/1 Poppins,sans-serif;color:var(--ink);cursor:pointer;-webkit-appearance:none;appearance:none}
  .V .x-sort__s:focus-visible{outline:none}
  .V .x-sort>.dt-ico{position:absolute;right:16px;top:50%;width:16px;height:16px;margin-top:-8px;pointer-events:none}
  /* the strip: a compact row of farm names, like the options of a select laid out in a row */
  .V .x-minin{gap:8px;padding:6px 0}
  .V .x-find{width:46px;height:46px}
  /* the row runs the full width, like the bars below it: the names share the room, and a long list scrolls */
  .V .x-minirow{flex:1 1 auto;gap:2px;padding:2px;border:1px solid var(--line-2);border-radius:999px;background:#fff}
  .V .x-chip{flex:1 0 auto;justify-content:center;min-height:40px;padding:0 16px;border:0;border-radius:999px;font:500 13px/1 Poppins,sans-serif}
  .V .x-minirow:has(>.x-chip:only-child){flex-grow:0}
  .V .x-chip:only-child{flex-grow:0}
  .V .x-chip .dt-photo{display:none}
  .V .x-chip:hover{background:var(--paper);border-color:transparent}
  .V .x-chip.is-on{background:var(--ink);color:#fff}
  .V .x-minirow .x-chip:focus-visible{outline:2px solid var(--ink);outline-offset:-2px;box-shadow:inset 0 0 0 4px #fff}
  /* names cut at an edge fade out, on the side where more farms wait */
  .V .x-minirow.is-l{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 28px);mask-image:linear-gradient(90deg,transparent 0,#000 28px)}
  .V .x-minirow.is-r{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent 100%);mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent 100%)}
  .V .x-minirow.is-l.is-r{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 28px,#000 calc(100% - 28px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 28px,#000 calc(100% - 28px),transparent 100%)}
  .V .x-marr{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--line-2);background:#fff;color:var(--ink);place-items:center}
  .V .x-marr:not([hidden]){display:grid}
  .V .x-marr:hover:not([aria-disabled=true]){border-color:var(--ink)}
  .V .x-marr[aria-disabled=true]{opacity:.35;cursor:default}
  .V .x-marr--prev .dt-ico{transform:rotate(180deg)}
  /* one group per farm: a bar that stays under the strip while you are in the group, then its lots */
  .V .x-farm{display:block;padding:0;margin-top:44px;border:0}
  .V .x-farm:first-of-type{margin-top:26px}
  .V .x-side{display:contents}
  .V .x-cover{display:none}
  .V .x-bar{position:sticky;top:var(--x-stick,139px);z-index:6;display:flex;align-items:center;gap:8px 16px;min-height:62px;padding:8px 12px 8px 9px}
  /* a white shelf behind the paper bar, so lots sliding under it are cut cleanly and never peek through its corners */
  .V .x-bar::before,.V .x-bar::after{content:"";position:absolute;z-index:-1;left:0;right:0;pointer-events:none}
  .V .x-bar::before{top:-1px;bottom:-8px;background:#fff}
  .V .x-bar::after{top:0;bottom:0;border-radius:14px;background:var(--paper)}
  .V .x-bar.is-stuck::after{border-radius:0 0 14px 14px;box-shadow:0 10px 18px -10px rgba(22,21,19,.22)}
  .V .x-bar__ph{flex:none;width:44px;height:44px;border-radius:50%}
  .V .x-bar__id{min-width:0}
  .V .x-bar__t{font-size:26px;line-height:1}
  .V .x-bar__t:focus{outline:none}
  .V .x-bar__where{margin-top:4px;font:400 12px/1.3 Poppins,sans-serif;color:var(--ink-3)}
  .V .x-bar__n{margin-left:auto;font:500 12.5px/1.35 Poppins,sans-serif;color:var(--ink-2);text-align:right}
  .V .x-bar__act{flex:none;display:flex;gap:8px}
  .V .x-bar .dt-btn--ghost{background:#fff}
  .V .x-bar__story .dt-ico{width:16px;height:16px}
  .V .x-bar__story[aria-expanded=true] .dt-ico{transform:rotate(180deg)}
  /* the story opens inline, under the bar */
  .V .x-more{display:block}
  .V .x-more[open]{margin-top:10px}
  .V .x-morein{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:16px 48px;align-items:start;padding:22px 26px 24px;border-radius:14px;background:var(--paper)}
  .V .x-sa,.V .x-sb{display:grid;gap:10px;align-content:start}
  .V .x-sb .dt-followrow{display:none}
  /* the lots: compact shop cards */
  .V .x-lots .dt-lotshead{display:none}
  .V .x-lots .dt-prods{grid-template-columns:repeat(var(--x-cols),minmax(0,1fr));gap:26px 20px;margin-top:14px}
  .V .x-lots .dt-noprod{margin-top:14px}
  .V .x-lots .dt-noprod .dt-btn{display:none}
  .V .x-lots .dt-prod__media{aspect-ratio:4/3}
  /* the rest of a short row: the farm's land and its words, so the farmer fills the gap */
  .V .x-fill{display:block;min-width:0;container-type:inline-size}
  .V .x-fill__in{height:100%;min-height:220px;border-radius:10px}
  .V .x-fill__in>img{position:absolute;inset:0}
  .V .x-fill__shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(22,21,19,0) 25%,rgba(22,21,19,.66) 100%);pointer-events:none}
  .V .x-fill__txt{position:absolute;left:0;right:0;bottom:0;display:grid;gap:12px;justify-items:start;padding:18px 20px 20px}
  .V .x-fill__say{display:grid;gap:8px;justify-items:start}
  .V .x-fill__q{font:400 15px/1.5 Poppins,sans-serif;color:#fff;text-wrap:pretty}
  .V .x-fill__btn:focus-visible{outline-color:#fff}
  /* what you tab to never hides under the strip and the bar */
  .V .x-lots .dt-prod,.V .x-fill__btn,.V .x-lots .dt-cut .dt-link{scroll-margin-top:calc(var(--x-stick,142px) + 76px);scroll-margin-bottom:72px}
  .V .x-bar__act .dt-btn,.V .x-top .dt-link,.V [data-f-more],.V .dt-tools :is(input,button,select){scroll-margin-bottom:72px}
  .V .x-fill__who{display:none;gap:4px;justify-items:start;margin:0;color:#fff}
  .V .x-fill__name{font-size:26px;line-height:1;color:inherit}
  .V .x-fill__where{font:400 13px/1.35 Poppins,sans-serif;color:rgba(255,255,255,.9)}
  .V .x-farm.is-story .x-fill__say{display:none}
  .V .x-farm.is-story .x-fill__who{display:grid}
}
/* computers: a shorter index, so the shop grid starts higher; a slimmer bar, with the place on the line of the name,
   so the header, the strip and the bar take less of the screen while you read the lots */
@media (min-width:1100px){
  .V .x-pick .dt-phead{max-width:none}
  .V .x-row .dt-tile__ph{aspect-ratio:3/2}
  .V .x-under:has(.dt-arrs[hidden]){min-height:0}
  .V .x-bar{min-height:52px;padding:6px 10px 6px 7px}
  .V .x-bar__ph{width:40px;height:40px}
  .V .x-bar__id{display:flex;align-items:baseline;flex-wrap:wrap;column-gap:14px}
  .V .x-bar__where{margin-top:0;font-size:12.5px}
}
/* a wide rest of the row lets the farmer's words breathe */
@container (min-width:430px){.V .x-fill__txt{padding:24px 28px 26px;gap:14px}.V .x-fill__q{max-width:34em;font-size:18px;line-height:1.45}}
/* a very wide rest (a farm with one lot): the words on paper and the land beside them, so the lot stays the first thing */
@container (min-width:600px){
  .V .x-fill__in>img{left:auto;width:44%;border-radius:0 10px 10px 0}
  .V .x-fill__shade{display:none}
  .V .x-fill__txt{top:0;right:44%;align-content:center;padding:26px 36px 28px}
  .V .x-fill__q,.V .x-fill__who{color:var(--ink)}
  .V .x-fill__where{color:var(--ink-3)}
  .V .x-fill .dt-ex{background:#fff}
  .V .x-fill__btn{color:#fff;background:var(--ink);border-color:var(--ink)}
  .V .x-fill__btn:focus-visible{outline-color:var(--ink)}
}
/* tablets and small laptops: the search starts narrower (it still grows), so search, Filters and the sort share one line */
@media (min-width:768px) and (max-width:1099px){.V .dt-find__q{flex-basis:240px}}
/* tablets: the bar keeps the name, the place and the lots on the left, the buttons on the right */
@media (min-width:768px) and (max-width:979px){
  .V .x-bar{display:grid;grid-template-columns:44px minmax(0,1fr) auto;align-items:center;column-gap:14px;row-gap:3px}
  .V .x-bar__ph{grid-row:1 / span 2}
  .V .x-bar__id{grid-column:2}
  .V .x-bar__n{grid-column:2;margin:0;text-align:left;font-size:12px;color:var(--ink-3)}
  .V .x-bar__act{grid-column:3;grid-row:1 / span 2}
}
@media (min-width:768px) and (max-width:979px){
  .V .x-fill:nth-child(3n+1){display:none}
  .V .x-fill:nth-child(3n+2){grid-column:span 2}
}
@media (min-width:980px) and (max-width:1599px){
  .V{--x-cols:4}
  .V .x-fill:nth-child(4n+1){display:none}
  .V .x-fill:nth-child(4n+2){grid-column:span 3}
  .V .x-fill:nth-child(4n+3){grid-column:span 2}
}
@media (min-width:1600px){
  .V{--x-cols:5}
  .V .dt-wrap--wide,.V .x-minin{max-width:1400px}
  .V .x-fill:nth-child(5n+1){display:none}
  .V .x-fill:nth-child(5n+2){grid-column:span 4}
  .V .x-fill:nth-child(5n+3){grid-column:span 3}
  .V .x-fill:nth-child(5n+4){grid-column:span 2}
}
@media (min-width:768px) and (prefers-reduced-motion:no-preference){.V .x-bar__story .dt-ico{transition:transform .2s}}
/* ================= v58 · the buying rules above the lots, and each farm's record in its bar ================= */
@media (min-width:768px){
  /* the band: three rules in plain words and the way to «Cómo funciona» */
  .V .x-rules{display:flex;align-items:center;gap:8px 16px;margin-top:20px;padding:6px 6px 6px 18px;min-height:56px;border:1px solid var(--line-2);border-radius:14px;background:#fff}
  .V .x-rules__h{flex:none;font:500 11px/1.2 Oswald,sans-serif;letter-spacing:1.4px;text-transform:uppercase;color:var(--ink-3);white-space:nowrap}
  .V .x-rules__l{flex:1 1 auto;min-width:0;display:flex;align-items:center;flex-wrap:wrap;gap:6px 0}
  .V .x-rules__l>li{display:flex;align-items:center;gap:9px;padding:0 18px;font:500 13px/1.35 Poppins,sans-serif;color:var(--ink)}
  .V .x-rules__l>li:first-child{padding-left:0}
  .V .x-rules__l>li+li{border-left:1px solid var(--line-2)}
  .V .x-rules__l .dt-ico{width:20px;height:20px;color:var(--copper)}
  .V .x-rules__more{flex:none;margin-left:auto;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border-radius:999px;font:500 13px/1 Poppins,sans-serif;white-space:nowrap}
  .V .x-rules__more:hover{background:var(--paper);text-decoration-color:var(--ink)}
  .V .x-rules__more .dt-ico{width:16px;height:16px}
  .V .x-how .dt-how .dt-title:focus{outline:none}
  /* the farm's record: a second line of the fixed bar, under the name, running under the counts too */
  .V .x-bar__rec{display:flex;align-items:center;flex-wrap:wrap;gap:2px 8px;min-width:0;padding-right:4px;font:400 12px/1.35 Poppins,sans-serif;color:var(--ink-3)}
  .V .x-bar__rec>span{display:inline-flex;align-items:center;gap:5px}
  .V .x-bar__rec .dt-ex{height:18px;margin:0 2px 0 0;background:#fff}
  .V .x-bar__rec b{font-weight:500;color:var(--ink-2)}
  .V .x-bar__rec .dt-ico{width:14px;height:14px;color:var(--copper)}
}
@media (min-width:980px){
  .V .x-bar{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;align-items:center;column-gap:16px;row-gap:10px}
  .V .x-bar__ph{grid-row:1 / span 2}
  .V .x-bar__id{grid-column:2;grid-row:1;align-self:baseline}
  .V .x-bar__n{grid-column:3;grid-row:1;margin:0;align-self:baseline}
  .V .x-bar__act{grid-column:4;grid-row:1 / span 2}
  .V .x-bar__rec{grid-column:2 / span 2;grid-row:2;justify-self:start}
}
/* tablets: name and counts beside the photo with the buttons on the right; the record runs under them all */
@media (min-width:768px) and (max-width:979px){
  .V .x-bar__ph{grid-row:1 / span 3}
  .V .x-bar__act{grid-row:1 / span 2}
  .V .x-bar__id{grid-row:1}
  .V .x-bar__n{grid-row:2}
  .V .x-bar__rec{grid-column:2 / span 2;grid-row:3;margin-top:3px;justify-self:start}
}
/* the record makes the fixed bar taller: a lot reached with Tab stops under the bar, never behind it */
@media (min-width:768px){.V .x-lots .dt-prod,.V .x-fill__btn,.V .x-lots .dt-cut .dt-link{scroll-margin-top:calc(var(--x-stick,142px) + 122px)}}
@media (min-width:980px){.V .x-lots .dt-prod,.V .x-fill__btn,.V .x-lots .dt-cut .dt-link{scroll-margin-top:calc(var(--x-stick,142px) + 106px)}}
@media (min-width:1100px){.V .x-lots .dt-prod,.V .x-fill__btn,.V .x-lots .dt-cut .dt-link{scroll-margin-top:calc(var(--x-stick,142px) + 82px)}}
/* tablets: the title and the link on top, the rules under them in three short columns */
@media (min-width:768px) and (max-width:1099px){
  .V .x-rules{flex-wrap:wrap;gap:0 16px;padding:4px 6px 16px 18px}
  .V .x-rules__h{flex:1 1 auto}
  .V .x-rules__more{order:1}
  .V .x-rules__l{order:2;flex-basis:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:10px 0}
  .V .x-rules__l>li{align-items:flex-start;padding:0 14px;font-size:12.5px}
  .V .x-rules__l .dt-ico{width:18px;height:18px}
}
/* computers: one slim line; the title stays for screen readers (the icons and words say what the band is) */
@media (min-width:1100px) and (max-width:1599px){
  .V .x-rules__h{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
}
/* wide screens have room for the title too */
@media (min-width:1600px){.V .x-rules{gap:22px;padding-left:22px}.V .x-rules__h{padding-right:22px;border-right:1px solid var(--line-2);line-height:20px}}
@media (min-width:1100px) and (max-width:1279px){
  .V .x-rules{padding-left:14px;gap:12px}
  .V .x-rules__l>li{gap:8px;padding:0 14px;font-size:12.5px}
  .V .x-rules__l .dt-ico{width:18px;height:18px}
}
`,
  /* the order of the farms and of their lots. Phones keep the recommended order (they have no sort control) */
  sortKey(DT) { const k = String(DT.kept('sort', 'rec')); return DT.idea.phone() || !/^(price|kilos)$/.test(k) ? 'rec' : k; },
  res(DT) {
    const I = DT.idea; const res = I.F.res(); const k = this.sortKey(DT); if (k === 'rec') return res;
    /* lower is better: the price of a 340 g bag, or minus the grams of green left */
    const val = (l) => (k === 'price' ? DT.fromPrice(l) : -DT.avail(l));
    const cmp = (a, b) => (a === b ? 0 : a < b ? -1 : 1);
    return res.map((r, i) => {
      const lots = r.lots.map((l, j) => [l, j]).sort((a, b) => (I.rank(a[0]) - I.rank(b[0])) || (I.rank(a[0]) === 0 ? cmp(val(a[0]), val(b[0])) : 0) || (a[1] - b[1])).map((x) => x[0]);
      const open = lots.filter(DT.isOpen);
      return Object.assign({}, r, { lots, best: open.length ? Math.min(...open.map(val)) : Infinity, at: i });
    }).sort((a, b) => cmp(a.best, b.best) || (a.at - b.at));
  },
  sortCtl(DT) {
    const I = DT.idea; const T = I.T; const k = this.sortKey(DT);
    const opts = [['rec', T('Recommended', 'Recomendado')], ['price', T('Price: low to high', 'Precio: menor a mayor')], ['kilos', T('Most kilos available', 'Más kilos disponibles')]];
    return `<div class="x-sort"><label class="x-sort__l" for="x-sort">${DT.esc(T('Sort by', 'Ordenar por'))}</label><select id="x-sort" class="x-sort__s" data-x-sort>${opts.map(([v, t]) => `<option value="${v}"${v === k ? ' selected' : ''}>${DT.esc(t)}</option>`).join('')}</select>${DT.icon('chevd')}<p class="dt-sr" role="status" data-x-said></p></div>`;
  },
  /* the farm's bar: it stays under the strip while you read its lots */
  bar(DT, g, view, f) {
    const I = DT.idea; const T = I.T; const id = DT.esc(g.id);
    return `<div class="x-bar" data-x-bar>
        <span class="dt-photo x-bar__ph">${I.photo(g, view, { sizes: '48px', sm: true })}</span>
        <div class="x-bar__id"><h3 class="dt-title x-bar__t" id="x-b-${id}" tabindex="-1">${DT.esc(f.name)}</h3><p class="x-bar__where">${DT.esc(f.where)}</p></div>${this.rec(DT, g)}
        <p class="x-bar__n">${DT.esc(I.counts(g))}</p>
        <div class="x-bar__act"><button type="button" class="dt-btn dt-btn--sm dt-btn--ghost x-bar__story" data-x-story="${id}" aria-expanded="false" aria-controls="x-s-${id}" aria-label="${DT.esc(T(`Story of ${f.name}`, `Historia de ${f.name}`))}"><span>${DT.esc(T('Story', 'Historia'))}</span>${DT.icon('chevd')}</button>${DT.followBtn(g.id)}</div>
      </div>`;
  },
  /* v58 · the farm's own record from data.js (how fast it usually confirms, sales, since), always marked as sample data */
  rec(DT, g) {
    const T = DT.idea.T; const parts = [];
    if (g.responds) parts.push(`${DT.icon('clock')}<b>${DT.esc(DT.t(g.responds))}</b>`);
    if (typeof g.sales === 'number') parts.push(DT.esc(T(`${DT.n(g.sales)} ${g.sales === 1 ? 'sale' : 'sales'}`, `${DT.n(g.sales)} ${g.sales === 1 ? 'venta' : 'ventas'}`)));
    if (g.since) parts.push(DT.esc(T(`selling here since ${g.since}`, `en la tienda desde ${g.since}`)));
    if (!parts.length) return '';
    return `<p class="x-bar__rec">${DT.exTag(T('Sample data', 'Datos de ejemplo'))}${parts.map((x) => `<span>${x}</span>`).join('<span aria-hidden="true">·</span>')}</p>`;
  },
  /* v58 · the three buying rules (README «Reglas de compra»), above the lots, with a way to the «Cómo funciona» card */
  rules(DT) {
    const T = DT.idea.T;
    const R = [
      ['shield', T('Charged only if the farm confirms within 24 h', 'Se cobra solo si la finca confirma en 24 h')],
      ['bag', T('Each lot is a separate order', 'Cada lote es un pedido aparte')],
      ['bell', T('Next harvests only take alerts', 'Las próximas cosechas solo reciben avisos')]
    ];
    return `<div class="x-rules"><p class="x-rules__h" id="x-rules-h">${DT.esc(T('Before you buy', 'Antes de comprar'))}</p>
      <ul class="x-rules__l" aria-labelledby="x-rules-h">${R.map(([ic, t]) => `<li>${DT.icon(ic)}<span>${DT.esc(t)}</span></li>`).join('')}</ul>
      <a href="#x-how" class="dt-link x-rules__more" data-x-how>${DT.esc(T('How it works', 'Cómo funciona'))}${DT.icon('chevd')}</a></div>`;
  },
  /* what is left of a short row: the farm's land and its words (with the story open above: its name and place) */
  fillCell(DT, g, f) {
    const I = DT.idea; const T = I.T; const id = DT.esc(g.id);
    const lab = g.real ? T('Text to confirm', 'Texto por confirmar') : T('Example story', 'Historia de ejemplo');
    return `<li class="x-fill"><div class="dt-photo x-fill__in">${DT.pic(g.cover || g.photo, '', { sizes: '(max-width:767px) 10px, 560px' })}<span class="x-fill__shade"></span>
      <div class="x-fill__txt"><div class="x-fill__say">${DT.exTag(lab)}<blockquote class="x-fill__q">“${DT.esc(DT.t(g.quote))}”</blockquote></div>
        <p class="x-fill__who"><span class="dt-title x-fill__name">${DT.esc(f.name)}</span><span class="x-fill__where">${DT.esc(f.where)}</span></p>
        <button type="button" class="dt-btn dt-btn--sm dt-btn--light x-fill__btn" data-x-story="${id}" aria-expanded="false" aria-controls="x-s-${id}" aria-labelledby="x-sl-${id} x-b-${id}"><span id="x-sl-${id}" data-x-slabel>${DT.esc(T('Read the story', 'Leer su historia'))}</span></button></div></div></li>`;
  },
  farm(DT, r, view, i) {
    const I = DT.idea; const T = I.T; const g = r.g; const f = I.face(g, view); const id = DT.esc(g.id);
    let prods = I.prods(g, { eager: i < 2, lots: r.lots });
    if (r.lots.length) prods = prods.replace(/<\/ul>\s*$/, `${this.fillCell(DT, g, f)}</ul>`);
    return `<article class="x-farm" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
      ${this.bar(DT, g, view, f)}
      <div class="x-side">
        <figure class="dt-photo x-cover">${DT.pic(f.img || g.cover, f.img ? f.alt : DT.t(g.coverAlt), { eager: i < 2, sizes: '(max-width:767px) 100vw, 340px' })}<span class="dt-shade"></span>
          <figcaption class="dt-on-photo"><p class="dt-eyebrow">${DT.esc(f.where)}</p><h3 class="dt-title dt-title--md" id="x-t-${id}" tabindex="-1">${DT.esc(f.name)}</h3></figcaption>
        </figure>
        <details class="x-more" id="x-s-${id}" data-x-s="${id}"><summary><span>${DT.esc(view === 'grower' ? T(`Meet ${f.name}`, `Conoce a ${f.name}`) : T(`Meet ${g.name}`, `Conoce ${g.name}`))}</span>${DT.icon('chevd')}</summary>
          <div class="x-morein"><div class="x-sa">${I.whoLabel(g, view)}<p class="dt-text">${DT.esc(DT.t(g.story))}</p></div><div class="x-sb">${I.quote(g)}${I.storyNote(g)}${I.follow(g)}</div></div>
        </details>
      </div>
      <div class="x-lots">
        ${I.lotsHead(g, { note: false, title: T('What it has today', 'Lo que tiene hoy') })}
        ${prods}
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
    const I = DT.idea; const T = I.T; const view = I.view(this); const res = this.res(DT);
    const bar = I.F.bar(this).replace('<div class="dt-view"', `${this.sortCtl(DT)}<div class="dt-view"`);
    return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. They are all below: search, or tap a portrait to jump to one.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Están todas aquí abajo: busca o toca un retrato para ir a una.'))}
      ${bar}
      <div data-x-idx>${this.index(DT, res, view)}</div>
      ${this.rules(DT)}
    </div></section>
    <section class="dt-sec x-all" id="x-all">
      <nav class="x-mini" aria-label="${DT.esc(T('Jump to a farm', 'Ir a una finca'))}" data-x-mini><div class="x-minin">
        <button type="button" class="x-find" data-x-find aria-label="${DT.esc(T('Search a farm or a coffee', 'Buscar una finca o un café'))}">${DT.icon('search')}</button>
        <button type="button" class="x-marr x-marr--prev" data-x-sc="-1" aria-label="${DT.esc(T('Previous farms', 'Fincas anteriores'))}" hidden>${DT.icon('arrow')}</button>
        <div class="x-minirow" data-x-chips>${this.chips(DT, res, view)}</div>
        <button type="button" class="x-marr" data-x-sc="1" aria-label="${DT.esc(T('More farms', 'Más fincas'))}" hidden>${DT.icon('arrow')}</button>
      </div></nav>
      <div class="dt-wrap--wide" data-x-list>${this.list(DT, res, view)}</div>
    </section>
    <section class="dt-sec x-how" id="x-how">${DT.howCard()}</section>`;
  },
  fill(root, DT) {
    const I = DT.idea; const view = I.view(this); const res = this.res(DT);
    const set = (sel, html) => { const el = root.querySelector(sel); if (el) el.innerHTML = html; };
    set('[data-x-idx]', this.index(DT, res, view)); set('[data-x-chips]', this.chips(DT, res, view)); set('[data-x-list]', this.list(DT, res, view));
    this.after(root, DT);
  },
  /* the visible title of a farm block: the bar on computers, the cover on phones */
  title(b) { return b && (DT.idea.phone() ? b.querySelector('.dt-title') : b.querySelector('.x-bar__t')); },
  item(root, i, kind) {
    if (kind === 'more') {
      if (DT.idea.phone()) { const b = root.querySelectorAll('[data-x-block] .dt-title')[i]; if (b) return b; }
      else { const b = this.title(root.querySelectorAll('[data-x-block]')[i]); if (b) return b; }
    }
    return root.querySelector('.x-row .dt-tile') || root.querySelector('[data-f-q]');
  },
  /* where the bars stick: under the site header and the strip */
  stick(root, DT) {
    const I = DT.idea; const head = I.headH(); const mini = root.querySelector('[data-x-mini]');
    if (mini) mini.style.setProperty('--i-head', `${head - 1}px`);
    this._stick = head - 1 + (mini && !I.phone() ? mini.offsetHeight : 0);
    root.style.setProperty('--x-stick', `${this._stick}px`);
  },
  /* which farm is being read: its name is marked; the strip shows only between the portraits and the end of the list */
  spy(root, DT) {
    const I = DT.idea; const mini = root.querySelector('[data-x-mini]'); if (!mini) return;
    const head = I.headH(); const idx = root.querySelector('[data-x-idx]'); const list = root.querySelector('[data-x-list]');
    const blocks = [...root.querySelectorAll('[data-x-block]')]; const phone = I.phone(); const stick = this._stick || head + 59;
    /* on from the moment the first farm reaches the place a jump leaves it, so jumping to the first farm keeps the strip */
    const on = !!blocks.length && !!idx && blocks[0].getBoundingClientRect().top <= (phone ? head + 54 + 4 : stick + 4) && list.getBoundingClientRect().bottom > head + 160;
    if (on !== mini.classList.contains('is-shown')) { mini.classList.toggle('is-shown', on); mini.setAttribute('aria-hidden', String(!on)); }
    if (!blocks.length) return;
    if (!phone) blocks.forEach((b) => { const bar = b.querySelector('[data-x-bar]'); if (!bar) return; const bt = bar.getBoundingClientRect().top; const st = on && bt <= stick + 1 && b.getBoundingClientRect().top < bt - 1; if (st !== bar.classList.contains('is-stuck')) bar.classList.toggle('is-stuck', st); });
    const line = phone ? head + 170 : stick + 90; let cur = blocks[0];
    blocks.forEach((b) => { if (b.getBoundingClientRect().top <= line) cur = b; });
    const id = cur.getAttribute('data-x-block'); if (id === this._cur) return; this._cur = id;
    root.querySelectorAll('[data-x-chip]').forEach((c) => {
      const is = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', is);
      if (is) { c.setAttribute('aria-current', 'true'); const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); if (cb.left < rb.left + 8 || cb.right > rb.right - 8) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - (phone ? 16 : 44), behavior: I.reduced() ? 'auto' : 'smooth' }); } else c.removeAttribute('aria-current');
    });
  },
  /* arrows on the strip when the names do not fit (many farms). The arrows take room from the row, so the room is
     counted as if they were out, they are shown or hidden, and only then the ends are measured */
  stripArrows(root, DT) {
    const row = root.querySelector('[data-x-chips]'); const btns = [...root.querySelectorAll('[data-x-sc]')]; if (!row || btns.length < 2) return;
    const shown = !btns[0].hidden; const gap = parseFloat(getComputedStyle(row.parentElement).columnGap) || 0;
    const room = row.clientWidth + (shown ? btns.reduce((a, b) => a + b.offsetWidth + gap, 0) : 0);
    const over = !DT.idea.phone() && row.scrollWidth > room + 4;
    if (over !== shown) btns.forEach((b) => { b.hidden = !over; });
    const l = over && row.scrollLeft >= 8; const r = over && row.scrollLeft + row.clientWidth <= row.scrollWidth - 8;
    row.classList.toggle('is-l', l); row.classList.toggle('is-r', r);
    /* aria-disabled, not disabled: an arrow that reaches the end keeps the keyboard focus */
    btns[0].setAttribute('aria-disabled', String(!l)); btns[1].setAttribute('aria-disabled', String(!r));
  },
  /* the names change width when the fonts arrive or the list is redrawn: measure again then too */
  watchStrip(root, DT) {
    if (this._ro) this._ro.disconnect(); this._ro = null;
    const row = root.querySelector('[data-x-chips]'); if (!row || typeof ResizeObserver === 'undefined') return;
    let t = 0; this._ro = new ResizeObserver(() => { if (t) return; t = requestAnimationFrame(() => { t = 0; if (root.isConnected) this.stripArrows(root, DT); }); });
    this._ro.observe(row); row.querySelectorAll('[data-x-chip]').forEach((c) => this._ro.observe(c));
  },
  /* the stories: folded on phones (as before); on wider screens each one opens with «Historia» and is remembered */
  stories(DT) { const s = DT.kept('story', []); return Array.isArray(s) ? s.map(String) : []; },
  syncStory(root, DT) {
    const T = DT.idea.T;
    root.querySelectorAll('[data-x-block]').forEach((b) => {
      const d = b.querySelector('.x-more'); const on = !!d && d.open; b.classList.toggle('is-story', on);
      b.querySelectorAll('[data-x-story]').forEach((x) => x.setAttribute('aria-expanded', String(on)));
      const s = b.querySelector('[data-x-slabel]'); if (s) s.textContent = on ? T('Close the story', 'Cerrar la historia') : T('Read the story', 'Leer su historia');
    });
  },
  fold(root, DT) {
    const wide = !DT.idea.phone(); if (wide === this._wide) return; this._wide = wide;
    const keep = new Set(this.stories(DT));
    root.querySelectorAll('.x-more').forEach((d) => { d.open = wide && keep.has(d.getAttribute('data-x-s')); });
    this.syncStory(root, DT);
  },
  story(root, DT, id) {
    const I = DT.idea; const d = root.querySelector(`#x-s-${CSS.escape(id)}`); if (!d) return;
    d.open = !d.open; const keep = new Set(this.stories(DT)); if (d.open) keep.add(id); else keep.delete(id); DT.keep('story', [...keep]);
    this.syncStory(root, DT);
    if (!d.open) return;
    /* the story opens above the lots: bring it into view if it opened out of sight */
    const b = d.closest('[data-x-block]'); const bar = b && b.querySelector('[data-x-bar]'); const top = d.getBoundingClientRect().top;
    if (b && bar && (top < this._stick + bar.offsetHeight || top > window.innerHeight - 140)) window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + window.scrollY - this._stick), behavior: I.reduced() ? 'auto' : 'smooth' });
  },
  after(root, DT) {
    const I = DT.idea; this._row = I.row(root, '.x-row'); this._row.wire(); this._wide = null; this._ph = I.phone();
    this.stick(root, DT); this._cur = null; this.spy(root, DT); this.fold(root, DT); this.stripArrows(root, DT); this.watchStrip(root, DT);
  },
  mount(root, DT) {
    const I = DT.idea; this._root = root; this.after(root, DT);
    const select = (id) => {
      const res = this.res(DT); const i = res.findIndex((r) => r.g.id === id); if (i < 0) return;
      DT.keep('sel', id);
      if (I.F.upTo(i, I.F.size(this))) this.fill(root, DT);
      const b = root.querySelector(`#x-f-${CSS.escape(id)}`); if (!b) return;
      const y = b.getBoundingClientRect().top + window.scrollY - (I.phone() ? I.headH() + 54 : this._stick);
      window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(this.title(b));
    };
    I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => {
      if (this._row) this._row.arrows(); this.fold(root, DT); this.stick(root, DT); this.stripArrows(root, DT);
      /* crossing to or from the phone changes the order when a sort is on */
      const ph = I.phone(); if (ph !== this._ph) { this._ph = ph; if (String(DT.kept('sort', 'rec')) !== 'rec') { this.fill(root, DT); return; } }
      this.spy(root, DT);
    } });
    this._onClick = (e) => {
      const st = e.target.closest('[data-x-story]'); if (st && root.contains(st)) { e.preventDefault(); this.story(root, DT, st.getAttribute('data-x-story')); return; }
      /* «Cómo funciona»: the page scrolls to the card (DT's in-page link); the keyboard focus goes to its title */
      const hw = e.target.closest('[data-x-how]'); if (hw && root.contains(hw)) { const h = root.querySelector('#x-how .dt-title'); if (h) { if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1'); I.focus(h); } return; }
      const sc = e.target.closest('[data-x-sc]'); if (sc && root.contains(sc)) { if (sc.getAttribute('aria-disabled') === 'true') return; const row = root.querySelector('[data-x-chips]'); if (row) row.scrollBy({ left: Number(sc.getAttribute('data-x-sc')) * Math.max(200, row.clientWidth * 0.7), behavior: I.reduced() ? 'auto' : 'smooth' }); return; }
      if (!e.target.closest('[data-x-find]')) return;
      const bar = root.querySelector('.dt-tools'); const inp = root.querySelector('[data-f-q]'); if (!bar) return;
      window.scrollTo({ top: Math.max(0, bar.getBoundingClientRect().top + window.scrollY - I.headH() - 16), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(inp);
    };
    this._onChange = (e) => {
      const s = e.target.closest && e.target.closest('[data-x-sort]'); if (!s) return;
      DT.keep('sort', s.value); this.fill(root, DT);
      const said = root.querySelector('[data-x-said]'); if (said) said.textContent = I.T(`Lots sorted: ${s.options[s.selectedIndex].text}`, `Lotes ordenados: ${s.options[s.selectedIndex].text}`);
    };
    this._onRowScroll = (e) => { if (e.target && e.target.matches && e.target.matches('[data-x-chips]')) this.stripArrows(root, DT); };
    /* the hero's «Ver lotes»: on wider screens land on the first farm's bar, so its lots are not hidden under the strip */
    this._onHero = (e) => {
      const a = e.target.closest && e.target.closest('a[href="#dt-lots"]'); if (!a || I.phone() || !root.isConnected) return;
      const b = root.querySelector('[data-x-block]'); const card = b && b.querySelector('[data-lotcard]'); if (!card) return;
      e.preventDefault(); e.stopPropagation();
      window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + window.scrollY - this._stick), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(card);
    };
    root.addEventListener('click', this._onClick); root.addEventListener('change', this._onChange); root.addEventListener('scroll', this._onRowScroll, { capture: true, passive: true });
    document.addEventListener('click', this._onHero, true);
    let tick = 0;
    this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
    window.addEventListener('scroll', this._onScroll, { passive: true });
  },
  unmount() {
    DT.idea.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); this._onScroll = null;
    if (this._onHero) document.removeEventListener('click', this._onHero, true); this._onHero = null;
    if (this._ro) this._ro.disconnect(); this._ro = null;
    const r = this._root; if (r) { r.removeEventListener('click', this._onClick); r.removeEventListener('change', this._onChange); r.removeEventListener('scroll', this._onRowScroll, { capture: true }); }
    this._root = null;
  }
});
