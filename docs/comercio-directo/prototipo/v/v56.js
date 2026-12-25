/* v56 · idea 4.10F «Todos los lotes», on top of v50 (4.10 Tienda por fincas).
   Next to the sort, computers get a switch: «Por finca» (4.10 exactly) or «Todos los lotes». In «Todos los lotes» every lot of
   the current results is one shop grid without farm groups; each card carries its farm (round photo, name, place) as a button
   that goes back to «Por finca» at that farm with its story open, and the sort orders the whole grid. Lots that cannot be
   bought today follow under their own heading; a short last row is finished by the farms behind the lots and «Ver por finca».
   The choice is remembered like the sort (DT.keep). «Por finca» stays the default, so every farm block, jump and test path of
   4.10 is unchanged; the portraits and the strip still reach any farm from both modes (from «Todos los lotes» they switch
   back to «Por finca» and jump, loading the right page with I.F.upTo).
   On tablets and small laptops (768–1279) the search, filters and sort make the first line and the switch and the view the
   second, in the order of the markup, so the keyboard follows what you see. With many farms cut by a search, one line
   («N fincas tienen más lotes…», «Verlos todos») replaces a note per farm; «Ver todos» focuses a lot that just appeared.
   Phones are exactly v34 (Todas a la vista): they have neither the sort nor the switch. */
/* v50 · Tienda por fincas (form 4.10). On computers the lots come first, as a shop grid grouped by farm: each farm
   opens with a bar that stays under the strip while you read its lots (photo, name, place, lots, Seguir and Historia), a short
   row is finished by the farm's land and its words, and a sort orders lots and farms by price or by kilos. The portrait row
   stays as the index and the strip becomes a full-width row of farm names, with arrows when they do not fit.
   Phones are exactly v34 (Todas a la vista). */
DT.register({
  id: 'v56', n: '4.10F', lotPage: true, defView: 'farm',
  name: { es: 'Todos los lotes', en: 'All the lots' },
  idea: { es: 'En la computadora, junto a «Ordenar por», eliges «Por finca» (como en 4.10) o «Todos los lotes»: una sola vitrina con cada lote y su finca, ordenada entera por precio o por kilos. En el celular queda igual.', en: 'On a computer, next to «Sort by», you pick «By farm» (as in 4.10) or «All the lots»: one shop grid with every lot and its farm, sorted as a whole by price or kilos. On the phone it stays the same.' },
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
.V .x-sort,.V .x-bar,.V .x-fill,.V .x-marr{display:none}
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
  .V .x-alfill:nth-child(3n+1){display:none}
  .V .x-alfill:nth-child(3n+2){grid-column:span 2}
}
@media (min-width:980px) and (max-width:1599px){
  .V{--x-cols:4}
  .V .x-fill:nth-child(4n+1){display:none}
  .V .x-fill:nth-child(4n+2){grid-column:span 3}
  .V .x-fill:nth-child(4n+3){grid-column:span 2}
  .V .x-alfill:nth-child(4n+1){display:none}
  .V .x-alfill:nth-child(4n+2){grid-column:span 3}
  .V .x-alfill:nth-child(4n+3){grid-column:span 2}
}
@media (min-width:1600px){
  .V{--x-cols:5}
  .V .dt-wrap--wide,.V .x-minin{max-width:1400px}
  .V .x-fill:nth-child(5n+1){display:none}
  .V .x-fill:nth-child(5n+2){grid-column:span 4}
  .V .x-fill:nth-child(5n+3){grid-column:span 3}
  .V .x-fill:nth-child(5n+4){grid-column:span 2}
  .V .x-alfill:nth-child(5n+1){display:none}
  .V .x-alfill:nth-child(5n+2){grid-column:span 4}
  .V .x-alfill:nth-child(5n+3){grid-column:span 3}
  .V .x-alfill:nth-child(5n+4){grid-column:span 2}
}
@media (min-width:768px) and (prefers-reduced-motion:no-preference){.V .x-bar__story .dt-ico{transition:transform .2s}}
/* ================= 4.10F · «Por finca» or «Todos los lotes» =================
   The switch sits next to the sort; phones never show it (they never leave «Por finca»). */
.V .x-mode,.V .x-alls,.V .x-brk{display:none}
@media (min-width:768px){
  .V .x-mode{display:inline-flex;align-items:center;gap:2px;height:46px;padding:3px;border:1px solid var(--line-2);border-radius:999px;background:#fff}
  .V .x-mode>button{position:relative;display:inline-flex;align-items:center;gap:6px;height:38px;padding:0 12px 0 10px;border-radius:999px;font:500 13px/1 Poppins,sans-serif;color:var(--ink-2);white-space:nowrap;transition:background .2s,color .2s}
  .V .x-mode>button::after{content:"";position:absolute;left:0;right:0;top:50%;height:46px;transform:translateY(-50%)}
  .V .x-mode>button:hover:not([aria-pressed=true]){background:var(--paper);color:var(--ink)}
  .V .x-mode>button[aria-pressed=true]{background:var(--ink);color:#fff}
  .V .x-mode>button:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
  .V .x-mode .dt-ico{width:16px;height:16px}
  /* «Todos los lotes»: one grid, opened by a paper bar like the farms' (what there is, and in what order) */
  .V .x-alls{display:block;padding-top:26px}
  .V .x-alh{display:flex;align-items:center;flex-wrap:wrap;gap:4px 18px;min-height:52px;padding:8px 18px;border-radius:14px;background:var(--paper)}
  .V .x-alh__t{font-size:26px;line-height:1}
  .V .x-alh__t:focus{outline:none}
  .V .x-alh__n{font:500 12.5px/1.35 Poppins,sans-serif;color:var(--ink-2)}
  .V .x-alh__s{margin-left:auto;font:400 12.5px/1.35 Poppins,sans-serif;color:var(--ink-3)}
  .V .x-alg{grid-template-columns:repeat(var(--x-cols),minmax(0,1fr));gap:24px 20px;margin-top:16px}
  .V .x-alg .dt-prod__media{aspect-ratio:4/3}
  .V .x-al{display:flex;flex-direction:column;gap:4px;min-width:0}
  /* the farm of each lot: its photo, name and place, a button that takes you to it «Por finca» */
  .V .x-al__farm{display:flex;align-items:center;gap:9px;min-height:44px;min-width:0;padding:0 8px 0 0;border-radius:999px;text-align:left;color:var(--ink)}
  .V .x-al__ph{flex:none;width:34px;height:34px;border-radius:50%}
  .V .x-al__id{display:grid;gap:1px;min-width:0}
  .V .x-al__n{font:500 13px/1.25 Poppins,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .V .x-al__w{font:400 11.5px/1.25 Poppins,sans-serif;color:var(--ink-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .V .x-al__farm:hover .x-al__n{text-decoration:underline;text-underline-offset:3px}
  .V .x-al__farm:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
  /* the rest of a short last row: the farms behind the lots, and the way back to them (as 4.10 fills a farm's short row) */
  .V .x-alfill{display:flex;min-width:0}
  .V .x-alfill__in{flex:1;display:grid;align-content:center;justify-items:start;gap:14px;margin-top:48px;padding:22px 24px;border-radius:10px;background:var(--paper)}
  .V .x-alfill__ph{display:flex;padding-left:8px}
  .V .x-alfill__ph>.dt-photo{width:44px;height:44px;margin-left:-8px;border-radius:50%;box-shadow:0 0 0 3px var(--paper)}
  .V .x-alfill__t{max-width:30em;font:400 15px/1.5 Poppins,sans-serif;color:var(--ink);text-wrap:pretty}
  .V .x-alfill .dt-btn{background:#fff}
  .V .x-alfill{container-type:inline-size}
  /* what cannot be bought today comes after, under its own line */
  .V .x-alnx{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 16px;margin-top:40px;padding-top:20px;border-top:1px solid var(--line)}
  .V .x-alnx__t{font-size:22px;line-height:1}
  .V .x-alls .dt-cut{margin-top:16px}
  .V .x-al__farm,.V .x-alg .dt-prod{scroll-margin-top:calc(var(--x-stick,142px) + 14px);scroll-margin-bottom:72px}
  .V .x-alg .dt-prod{scroll-margin-top:calc(var(--x-stick,142px) + 62px)}
}
/* tablets and small laptops: search, filters and the sort on the first line; the switch and the view under them.
   A real break in the markup (not CSS order), so the keyboard goes through them in the order you see them */
@media (min-width:768px) and (max-width:1279px){
  .V .dt-tools{row-gap:0}
  .V .x-brk{display:block;flex:0 0 100%;height:0}
  .V .x-brk~.x-mode,.V .x-brk~.dt-view{margin-top:10px}
}
/* «Todos los lotes»: a wide rest of the last row shows the farms bigger, beside the words */
@container (min-width:520px){
  .V .x-alfill__in{grid-template-columns:auto minmax(0,1fr);align-items:center;column-gap:30px;padding:28px 40px}
  .V .x-alfill__ph{grid-row:1 / span 2;padding-left:12px}
  .V .x-alfill__ph>.dt-photo{width:68px;height:68px;margin-left:-12px}
  .V .x-alfill__t{font-size:17px;line-height:1.45}
}
/* wide screens: all on one line, also in Caficultores; the search gives up some room (it still grows up to its usual width) */
@media (min-width:1280px){
  .V .dt-tools{column-gap:8px}
  .V .dt-find__q{flex-basis:180px}
  .V .dt-find__q:has(.dt-find__x[hidden]) .dt-find__in{padding-right:16px}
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
  /* ---------- 4.10F: «Por finca» (4.10) or «Todos los lotes» (one shop grid). Phones always by farm ---------- */
  mode(DT) { return !DT.idea.phone() && String(DT.kept('mode', 'farm')) === 'all' ? 'all' : 'farm'; },
  modeCtl(DT, view) {
    const I = DT.idea; const T = I.T; const m = this.mode(DT);
    const ico = (d) => `<svg class="dt-ico" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
    const byFarm = ico('<path d="M4 5h16"/><rect x="4" y="9" width="7" height="10" rx="1.5"/><rect x="13" y="9" width="7" height="10" rx="1.5"/>');
    const all = ico('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>');
    const b = (id, icon, text) => `<button type="button" data-x-mode="${id}" aria-pressed="${m === id}">${icon}<span>${DT.esc(text)}</span></button>`;
    return `<div class="x-mode" role="group" aria-label="${DT.esc(T('Show the lots', 'Mostrar los lotes'))}">${b('farm', byFarm, view === 'grower' ? T('By grower', 'Por caficultor') : T('By farm', 'Por finca'))}${b('all', all, T('All the lots', 'Todos los lotes'))}</div>`;
  },
  syncMode(root, DT) { const m = this.mode(DT); root.querySelectorAll('[data-x-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-x-mode') === m))); },
  /* six rows of lots at a time: as many columns as the grid has */
  lotSize() { const mq = (q) => matchMedia(q).matches; return (mq('(min-width:1600px)') ? 5 : mq('(min-width:980px)') ? 4 : 3) * 6; },
  /* every lot of the results in one list. The lots on sale come first; the sort orders them as a whole. «Recomendado» takes
     one lot from each farm in turn (the farms in their usual order), so the first row already shows several farms */
  allLots(DT) {
    const I = DT.idea; const k = this.sortKey(DT); const res = I.F.res(); const items = [];
    res.forEach((r, fi) => r.lots.forEach((l, li) => items.push({ l, r, fi, li })));
    const val = (l) => (k === 'price' ? DT.fromPrice(l) : -DT.avail(l));
    const cmp = (a, b) => (a === b ? 0 : a < b ? -1 : 1);
    items.sort((a, b) => {
      const ra = I.rank(a.l); const d = ra - I.rank(b.l); if (d) return d;
      if (ra === 0) { if (k !== 'rec') { const v = cmp(val(a.l), val(b.l)); if (v) return v; } else if (a.li !== b.li) return a.li - b.li; }
      return (a.fi - b.fi) || (a.li - b.li);
    });
    return { res, items };
  },
  allCell(DT, x, view, i) {
    const I = DT.idea; const T = I.T; const g = x.r.g; const f = I.face(g, view);
    const meet = view === 'grower' ? T(`Meet ${f.name}: the story and all the lots`, `Conoce a ${f.name}: su historia y todos sus lotes`) : T(`Meet ${f.name}: its story and all its lots`, `Conoce ${f.name}: su historia y todos sus lotes`);
    return `<li class="x-al" data-x-g="${DT.esc(g.id)}"><button type="button" class="x-al__farm" data-i-farm="${DT.esc(g.id)}" data-x-meet aria-label="${DT.esc(meet)}"><span class="dt-photo x-al__ph">${I.photo(g, view, { sizes: '40px', sm: true })}</span><span class="x-al__id"><span class="x-al__n">${DT.esc(f.name)}</span><span class="x-al__w">${DT.esc(f.sub)}</span></span></button>${DT.prodCard(x.l, { eager: i < 8 })}</li>`;
  },
  allFill(DT, res, view) {
    const I = DT.idea; const T = I.T; const gs = res.filter((r) => r.lots.length).slice(0, 5).map((r) => r.g);
    return `<li class="x-alfill"><div class="x-alfill__in"><span class="x-alfill__ph" aria-hidden="true">${gs.map((g) => `<span class="dt-photo">${I.photo(g, view, { sizes: '48px', sm: true })}</span>`).join('')}</span>
      <p class="x-alfill__t">${DT.esc(view === 'grower' ? T('Behind every lot there is someone who grows it. Tap their name to meet them and see all their lots.', 'Detrás de cada lote hay quien lo cultiva. Toca su nombre para conocer su historia y todos sus lotes.') : T('Behind every lot there is a farm. Tap its name to meet it and see all its lots.', 'Detrás de cada lote hay una finca. Toca su nombre para conocer su historia y todos sus lotes.'))}</p>
      <button type="button" class="dt-btn dt-btn--sm dt-btn--ghost" data-x-tofarm>${DT.esc(view === 'grower' ? T('See by grower', 'Ver por caficultor') : T('See by farm', 'Ver por finca'))}</button></div></li>`;
  },
  allList(DT, view) {
    const I = DT.idea; const T = I.T; const { res, items } = this.allLots(DT); if (!res.length) return '';
    const pg = I.F.page(items, this.lotSize()); const k = this.sortKey(DT);
    const open = pg.items.filter((x) => I.rank(x.l) === 0); const off = pg.items.filter((x) => I.rank(x.l) !== 0);
    const nf = res.filter((r) => r.lots.length).length;
    const how = k === 'price' ? T('Cheapest first', 'Del más barato al más caro') : k === 'kilos' ? T('Most kilos first', 'Primero los que tienen más kilos') : view === 'grower' ? T('One from each grower, in turn', 'Uno de cada caficultor, por turnos') : T('One from each farm, in turn', 'Uno de cada finca, por turnos');
    const grid = (list, label, at, end) => (list.length ? `<ul class="dt-prods x-alg" aria-label="${DT.esc(label)}">${list.map((x, i) => this.allCell(DT, x, view, at + i)).join('')}${end || ''}</ul>` : '');
    const shown = new Set(pg.items.map((x) => x.r.g.id)); const cut = res.filter((r) => r.cut && shown.has(r.g.id)); const nc = cut.length;
    const cuts = nc > 3 ? `<p class="dt-small dt-cut">${DT.esc(T(`${nc} ${I.noun(view, nc)} have more lots that do not match your search.`, `${nc} ${I.noun(view, nc)} tienen más lotes que no coinciden con tu búsqueda.`))} <button type="button" class="dt-link" data-x-fullall="${DT.esc(cut.map((r) => r.g.id).join(' '))}" aria-label="${DT.esc(view === 'grower' ? T(`See every lot of these ${nc} growers`, `Ver todos los lotes de esos ${nc} caficultores`) : T(`See every lot of these ${nc} farms`, `Ver todos los lotes de esas ${nc} fincas`))}">${DT.esc(T('See them all', 'Verlos todos'))}</button></p>`
      : cut.map((r) => `<p class="dt-small dt-cut">${DT.esc(T(`Showing ${r.lots.length} of the ${r.all.length} lots of ${r.g.name}.`, `Mostramos ${r.lots.length} de los ${r.all.length} lotes de ${r.g.name}.`))} <button type="button" class="dt-link" data-f-full="${DT.esc(r.g.id)}" aria-label="${DT.esc(T(`See all the lots of ${r.g.name}`, `Ver todos los lotes de ${r.g.name}`))}">${DT.esc(T('See them all', 'Ver todos'))}</button></p>`).join('');
    const nm = Math.min(pg.size, pg.rest);
    const more = pg.rest ? `<div class="dt-more"><button type="button" class="dt-btn dt-btn--ghost" data-f-more>${DT.esc(T(`Show ${nm} more ${nm === 1 ? 'lot' : 'lots'}`, `Ver ${nm} ${nm === 1 ? 'lote' : 'lotes'} más`))}</button><p class="dt-small">${DT.esc(T(`Showing ${pg.items.length} of ${pg.total} lots`, `Mostrando ${pg.items.length} de ${pg.total} lotes`))}</p></div>` : '';
    return `<section class="x-alls" data-x-lots aria-labelledby="x-al-t">
        <div class="x-alh"><h3 class="dt-title x-alh__t" id="x-al-t" tabindex="-1">${DT.esc(T('All the lots', 'Todos los lotes'))}</h3><p class="x-alh__n">${DT.esc(`${I.counts(null, items.map((x) => x.l))} · ${T(`from ${nf} ${I.noun(view, nf)}`, `de ${nf} ${I.noun(view, nf)}`)}`)}</p><p class="x-alh__s">${DT.esc(how)}</p></div>
        ${grid(open, T('Lots on sale today', 'Lotes a la venta hoy'), 0, this.allFill(DT, res, view))}
        ${off.length ? `<div class="x-alnx"><h4 class="dt-title x-alnx__t">${DT.esc(T('Not for sale right now', 'Por ahora no se venden'))}</h4><p class="dt-small">${DT.esc(`${I.counts(null, off.map((x) => x.l))}. ${T('On next-harvest lots you can ask for a notice.', 'En los de próxima cosecha puedes pedir aviso.')}`)}</p></div>${grid(off, T('Lots not for sale right now', 'Lotes que por ahora no se venden'), open.length)}` : ''}
        ${cuts}
      </section>
      ${more}
      <p class="x-top"><a href="#x-farms" class="dt-link">${DT.icon('up')}${DT.esc(T('Back to the top', 'Volver arriba'))}</a></p>`;
  },
  /* the farm's bar: it stays under the strip while you read its lots */
  bar(DT, g, view, f) {
    const I = DT.idea; const T = I.T; const id = DT.esc(g.id);
    return `<div class="x-bar" data-x-bar>
        <span class="dt-photo x-bar__ph">${I.photo(g, view, { sizes: '48px', sm: true })}</span>
        <div class="x-bar__id"><h3 class="dt-title x-bar__t" id="x-b-${id}" tabindex="-1">${DT.esc(f.name)}</h3><p class="x-bar__where">${DT.esc(f.where)}</p></div>
        <p class="x-bar__n">${DT.esc(I.counts(g))}</p>
        <div class="x-bar__act"><button type="button" class="dt-btn dt-btn--sm dt-btn--ghost x-bar__story" data-x-story="${id}" aria-expanded="false" aria-controls="x-s-${id}" aria-label="${DT.esc(T(`Story of ${f.name}`, `Historia de ${f.name}`))}"><span>${DT.esc(T('Story', 'Historia'))}</span>${DT.icon('chevd')}</button>${DT.followBtn(g.id)}</div>
      </div>`;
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
    const I = DT.idea; const cur = this.mode(DT) === 'all' ? '' : this._cur || I.sel();
    return res.map((r) => `<button type="button" class="x-chip${r.g.id === cur ? ' is-on' : ''}" data-i-farm="${DT.esc(r.g.id)}" data-x-chip${r.g.id === cur ? ' aria-current="true"' : ''}><span class="dt-photo">${I.photo(r.g, view, { sizes: '40px', sm: true })}</span>${DT.esc(I.face(r.g, view).name)}</button>`).join('');
  },
  list(DT, res, view) {
    const I = DT.idea; const T = I.T; if (!res.length) return '';
    if (this.mode(DT) === 'all') return this.allList(DT, view);
    const pg = I.F.page(res, I.F.size(this));
    return `${pg.items.map((r, i) => this.farm(DT, r, view, i)).join('')}
      ${I.F.moreBtn(pg, view)}
      <p class="x-top"><a href="#x-farms" class="dt-link">${DT.icon('up')}${DT.esc(T('Back to the top', 'Volver arriba'))}</a></p>`;
  },
  render(DT) {
    const I = DT.idea; const T = I.T; const view = I.view(this); const res = this.res(DT);
    const bar = I.F.bar(this).replace('<div class="dt-view"', `${this.sortCtl(DT)}<span class="x-brk" aria-hidden="true"></span>${this.modeCtl(DT, view)}<div class="dt-view"`);
    return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. They are all below: search, or tap a portrait to jump to one.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Están todas aquí abajo: busca o toca un retrato para ir a una.'))}
      ${bar}
      <div data-x-idx>${this.index(DT, res, view)}</div>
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
    <section class="dt-sec">${DT.howCard()}</section>`;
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
    if (kind === 'more' && this.mode(DT) === 'all') { const c = root.querySelectorAll('[data-x-lots] [data-lotcard]')[this.lotSize() * DT.idea.F.more()]; if (c) return c; }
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
    /* on from the moment the first farm (or, in «Todos los lotes», the grid) reaches the place a jump leaves it */
    const first = blocks[0] || root.querySelector('[data-x-lots]');
    const on = !!first && !!idx && first.getBoundingClientRect().top <= (phone ? head + 54 + 4 : stick + 4) && list.getBoundingClientRect().bottom > head + 160;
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
    const I = DT.idea; this._row = I.row(root, '.x-row'); this._row.wire(); this._wide = null; this._ph = I.phone(); this._cols = this.lotSize(); this.syncMode(root, DT);
    this.stick(root, DT); this._cur = null; this.spy(root, DT); this.fold(root, DT); this.stripArrows(root, DT); this.watchStrip(root, DT);
  },
  mount(root, DT) {
    const I = DT.idea; const T = I.T; this._root = root; this.after(root, DT);
    const say = (txt) => { const s = root.querySelector('[data-x-said]'); if (s) s.textContent = txt; };
    /* a portrait, a name on the strip or the farm on a lot: in «Todos los lotes» it goes back to «Por finca», at that farm.
       The farm on a lot also opens that farm's story under its bar: the buyer asked who grows that lot */
    const select = (id, el) => {
      const res = this.res(DT); const i = res.findIndex((r) => r.g.id === id); if (i < 0) return;
      DT.keep('sel', id);
      const back = this.mode(DT) === 'all'; if (back) { DT.keep('mode', 'farm'); DT.keep('more', 0); }
      const meet = back && !!el && el.hasAttribute('data-x-meet'); if (meet) DT.keep('story', [...new Set(this.stories(DT).concat(id))]);
      if (I.F.upTo(i, I.F.size(this)) || back) this.fill(root, DT);
      if (back) { const nm = I.face(res[i].g, I.view(this)).name; const by = I.view(this) === 'grower' ? T('Lots by grower', 'Lotes por caficultor') : T('Lots by farm', 'Lotes por finca'); say(`${by}: ${nm}${meet ? T(', with the story open', ', con su historia abierta') : ''}`); }
      const b = root.querySelector(`#x-f-${CSS.escape(id)}`); if (!b) return;
      const y = b.getBoundingClientRect().top + window.scrollY - (I.phone() ? I.headH() + 54 : this._stick);
      window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(this.title(b));
    };
    I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => {
      if (this._row) this._row.arrows(); this.fold(root, DT); this.stick(root, DT); this.stripArrows(root, DT);
      /* crossing to or from the phone changes the order when a sort is on */
      const ph = I.phone(); if (ph !== this._ph) { this._ph = ph; if (String(DT.kept('sort', 'rec')) !== 'rec' || String(DT.kept('mode', 'farm')) === 'all') { this.fill(root, DT); return; } }
      /* «Todos los lotes» shows six full rows: draw again when the number of columns changes */
      if (this.mode(DT) === 'all' && this.lotSize() !== this._cols) { this.fill(root, DT); return; }
      this.spy(root, DT);
    } });
    this._onClick = (e) => {
      /* «Por finca» or «Todos los lotes»: the lots are drawn again under the bar, which stays where it is */
      const md = e.target.closest('[data-x-mode]');
      if (md && root.contains(md)) {
        const to = md.getAttribute('data-x-mode') === 'all' ? 'all' : 'farm'; if (to === this.mode(DT)) return;
        DT.keep('mode', to); DT.keep('more', 0); this.fill(root, DT);
        say(to === 'all' ? T(`All the lots in one grid: ${this.allLots(DT).items.length}`, `Todos los lotes juntos: ${this.allLots(DT).items.length}`) : I.view(this) === 'grower' ? T('Lots by grower', 'Lotes por caficultor') : T('Lots by farm', 'Lotes por finca'));
        return;
      }
      /* «Ver por finca» at the end of the grid: back to the farms, at the first one */
      if (e.target.closest('[data-x-tofarm]')) {
        DT.keep('mode', 'farm'); DT.keep('more', 0); this.fill(root, DT);
        const b = root.querySelector('[data-x-block]'); say(I.view(this) === 'grower' ? T('Lots by grower', 'Lotes por caficultor') : T('Lots by farm', 'Lotes por finca'));
        if (b) { window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + window.scrollY - this._stick), behavior: I.reduced() ? 'auto' : 'smooth' }); I.focus(this.title(b)); }
        return;
      }
      /* «Ver todos» of a farm cut by the search (or «Verlos todos» of several), in «Todos los lotes»: the focus goes to the
         first lot that was not shown before (else the farm's first lot), brought into view under the strip */
      const ff = e.target.closest('[data-f-full],[data-x-fullall]');
      if (ff && this.mode(DT) === 'all') {
        const all = ff.hasAttribute('data-x-fullall'); const ids = (all ? ff.getAttribute('data-x-fullall') : ff.getAttribute('data-f-full')).split(' ').filter(Boolean);
        if (all) { const was = DT.kept('full', []); DT.keep('full', [...new Set((Array.isArray(was) ? was.map(String) : []).concat(ids))]); this.fill(root, DT); I.F.sync(root, this); }
        const seen = this._seen || new Set(); this._seen = null;
        const cards = [...root.querySelectorAll('[data-x-lots] [data-x-g]')].filter((x) => ids.includes(x.getAttribute('data-x-g'))).map((x) => x.querySelector('[data-lotcard]')).filter(Boolean);
        const c = cards.find((x) => !seen.has(x.getAttribute('data-lotcard'))) || cards[0]; if (!c) return;
        I.focus(c); const r = c.getBoundingClientRect();
        if (r.top < this._stick + 56 || r.bottom > window.innerHeight - 24) window.scrollTo({ top: Math.max(0, r.top + window.scrollY - this._stick - 62), behavior: I.reduced() ? 'auto' : 'smooth' });
        return;
      }
      const st = e.target.closest('[data-x-story]'); if (st && root.contains(st)) { e.preventDefault(); this.story(root, DT, st.getAttribute('data-x-story')); return; }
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
    this._onPre = (e) => { const ff = e.target.closest && e.target.closest('[data-f-full],[data-x-fullall]'); this._seen = ff && root.contains(ff) && this.mode(DT) === 'all' ? new Set([...root.querySelectorAll('[data-x-lots] [data-lotcard]')].map((c) => c.getAttribute('data-lotcard'))) : null; };
    this._onRowScroll = (e) => { if (e.target && e.target.matches && e.target.matches('[data-x-chips]')) this.stripArrows(root, DT); };
    /* the hero's «Ver lotes»: on wider screens land on the first farm's bar, so its lots are not hidden under the strip */
    this._onHero = (e) => {
      const a = e.target.closest && e.target.closest('a[href="#dt-lots"]'); if (!a || I.phone() || !root.isConnected) return;
      const b = root.querySelector('[data-x-block]') || root.querySelector('[data-x-lots]'); const card = b && b.querySelector('[data-lotcard]'); if (!card) return;
      e.preventDefault(); e.stopPropagation();
      window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + window.scrollY - this._stick), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(card);
    };
    root.addEventListener('click', this._onPre, true); root.addEventListener('click', this._onClick); root.addEventListener('change', this._onChange); root.addEventListener('scroll', this._onRowScroll, { capture: true, passive: true });
    document.addEventListener('click', this._onHero, true);
    let tick = 0;
    this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
    window.addEventListener('scroll', this._onScroll, { passive: true });
  },
  unmount() {
    DT.idea.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); this._onScroll = null;
    if (this._onHero) document.removeEventListener('click', this._onHero, true); this._onHero = null;
    if (this._ro) this._ro.disconnect(); this._ro = null;
    const r = this._root; if (r) { r.removeEventListener('click', this._onPre, true); r.removeEventListener('click', this._onClick); r.removeEventListener('change', this._onChange); r.removeEventListener('scroll', this._onRowScroll, { capture: true }); }
    this._root = null;
  }
});
