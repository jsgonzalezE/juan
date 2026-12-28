/* v44 · Lista para comparar. Form 4 for buyers who compare lots. On a computer each farm is a short header (round photo,
   name, town and altitude, one line of its story, Follow) above a table of its lots whose columns line up from one farm
   to the next: variety and process, tasting notes, harvest, price, green kilos left and status. A switch next to «Ver por»
   brings back small product cards (remembered with DT.keep). The filters stay open on computers. Phones get exactly v34. */
(() => {
  const ICO = {
    cards: '<rect x="4.5" y="4.5" width="6" height="6" rx="1.3"/><rect x="13.5" y="4.5" width="6" height="6" rx="1.3"/><rect x="4.5" y="13.5" width="6" height="6" rx="1.3"/><rect x="13.5" y="13.5" width="6" height="6" rx="1.3"/>',
    list: '<path d="M9 6.5h11M9 12h11M9 17.5h11M4 6.5h1.6M4 12h1.6M4 17.5h1.6"/>'
  };
  const ico = (k) => `<svg class="dt-ico" viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;

  DT.register({
    id: 'v44', n: '4.4', lotPage: true, defView: 'farm',
    name: { es: 'Lista para comparar', en: 'List to compare' },
    idea: { es: 'En el computador cada finca es una cabecera corta y una tabla de sus lotes: precio, kilos y estado en columnas alineadas de finca a finca. Puedes volver a las tarjetas. En el celular queda igual.', en: 'On a computer each farm is a short header and a table of its lots: price, kilos and status in columns that line up from farm to farm. You can switch back to cards. On the phone it stays the same.' },
    hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
    /* phones keep v34's six farms per page; the shorter blocks of a computer take ten */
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
  /* v44: the lots switch only exists from 768 px up */
  .V .x-lv{display:none}
}
/* ================= v44 · from 768 px up: a short farm header, then its lots as a table (or small cards) ================= */
@media (min-width:768px){
  /* one lead column (72 px) and one gap for the farm header and its table: bags sit under the farmer's photo, lot names start where the farm name starts */
  .V{--x-lead:72px;--x-gap:14px;--x-rule:linear-gradient(var(--line),var(--line)) no-repeat 12px 100% / calc(100% - 24px) 1px}
  /* the switch Tarjetas / Lista, drawn like «Ver por» and placed just before it */
  .V .x-lv{display:inline-flex;align-items:center;gap:2px;padding:3px;margin-left:auto;border:1px solid var(--line-2);border-radius:999px;background:#fff}
  .V .x-lv:not([hidden])+.dt-view{margin-left:0}
  /* keyboard: whatever takes the focus scrolls clear of the fixed bars (site header 80 px, strip 61 px under it), with room
     to see the whole row; at the top of the page only the site header is there */
  .V [data-x-block] a,.V [data-x-block] button,.V [data-f-more],.V .x-top a{scroll-margin:172px 0 84px}
  .V [data-x-block] a.x-go{scroll-margin:204px 0 108px}
  .V .x-pick a,.V .x-pick button,.V .x-pick input{scroll-margin:104px 0 84px}
  /* the strip fades at the side where more farms wait */
  .V .x-chip{scroll-margin-inline:48px}
  .V .x-minirow.is-r{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 56px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 56px),transparent)}
  .V .x-minirow.is-l{-webkit-mask-image:linear-gradient(90deg,transparent,#000 56px);mask-image:linear-gradient(90deg,transparent,#000 56px)}
  .V .x-minirow.is-l.is-r{-webkit-mask-image:linear-gradient(90deg,transparent,#000 56px,#000 calc(100% - 56px),transparent);mask-image:linear-gradient(90deg,transparent,#000 56px,#000 calc(100% - 56px),transparent)}
  .V .x-lv__l{padding:0 6px 0 12px;font:500 11px/1 Oswald,sans-serif;letter-spacing:1.4px;text-transform:uppercase;color:var(--ink-3)}
  .V .x-lv[hidden]{display:none}
  .V .x-lv>button{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 15px 0 12px;border-radius:999px;font:500 13px/1 Poppins,sans-serif;color:var(--ink-2);white-space:nowrap}
  .V .x-lv>button::after{content:"";position:absolute;left:0;right:0;top:50%;height:46px;transform:translateY(-50%)}
  .V .x-lv>button:hover{color:var(--ink)}
  .V .x-lv>button[aria-pressed=true]{background:var(--ink);color:#fff}
  .V .x-lv .dt-ico{width:16px;height:16px}

  /* the farm header: round photo, where, name and counts, Follow; one line of story that opens in place */
  .V .x-farm.x-farm--d{display:block;padding:30px 0 24px}
  .V .x-fh{display:grid;grid-template-columns:var(--x-lead) minmax(0,1fr) auto;column-gap:var(--x-gap);row-gap:6px;align-items:center}
  .V .x-fh__ph{grid-row:span 2;align-self:start;width:var(--x-lead);height:var(--x-lead);border-radius:50%}
  .V .x-fh__ph .dt-nopic{padding:0}
  .V .x-fh__id{min-width:0}
  .V .x-fh__top{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 16px}
  .V .x-fh__nm{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 14px;margin-top:4px}
  .V .x-fh .dt-title:focus{outline:none}
  .V .x-fh__act{justify-self:end;align-self:center}
  .V .x-fh__act .dt-followrow{flex-direction:row-reverse;flex-wrap:nowrap}
  .V .x-sto{grid-column:2 / -1;display:flex;align-items:baseline;gap:2px 14px;min-width:0}
  .V .x-sto__line{flex:0 1 auto;min-width:0;max-width:860px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font:400 13.5px/1.6 Poppins,sans-serif;color:var(--ink-2)}
  .V .x-sto__ex .dt-ex{margin-right:8px}
  .V .x-sto__btn{flex:none;display:inline-flex;align-items:center;gap:4px;font-size:13px;white-space:nowrap}
  .V .x-sto__btn .dt-ico{width:15px;height:15px}
  .V .x-sto__more{flex-basis:100%;display:grid;justify-items:start;gap:10px;padding:2px 0 4px}
  .V .x-sto__more>*{max-width:760px}
  .V .x-sto__more[hidden]{display:none}
  .V .x-sto.is-open{flex-wrap:wrap;row-gap:8px}
  .V .x-sto.is-open .x-sto__line{flex-basis:100%;max-width:760px;white-space:normal;font-size:14px}
  .V .x-sto.is-open .x-sto__ex{display:none}
  .V .x-sto.is-open .x-sto__btn .dt-ico{transform:rotate(180deg)}
  .V .x-farm--d .x-lots{margin-top:20px}
  .V .x-farm--cards .x-lots{margin-top:22px;padding-bottom:8px}
  .V .x-farm--d .x-lots .dt-noprod{margin-top:0}
  /* «Mostramos 1 de 3 lotes…» starts where the lot names start */
  .V .x-farm--list .dt-cut{margin-top:10px;padding-left:calc(var(--x-lead) + var(--x-gap))}

  /* the table: one grid for every farm, so prices and kilos line up down the page */
  .V .x-tbl{display:block;width:auto;margin:0 -12px}
  .V .x-tbl>thead,.V .x-tbl>tbody{display:block}
  .V .x-tr{position:relative;display:grid;column-gap:var(--x-gap);row-gap:2px;align-items:center;padding:10px 12px;border-radius:12px}
  .V .x-tr>.x-c{display:block;min-width:0}
  .V .x-c-ph{grid-area:ph;justify-self:center}.V .x-c-name{grid-area:name}.V .x-c-notes{grid-area:notes}.V .x-c-hv{grid-area:hv}.V .x-c-pr{grid-area:pr}.V .x-c-kg{grid-area:kg}.V .x-c-st{grid-area:st}.V .x-c-go{grid-area:go;justify-self:end}
  .V .x-tr--h{padding-top:0;padding-bottom:8px;border-radius:0;background:var(--x-rule)}
  .V .x-tr--h>.x-c{font:500 11px/1.3 Oswald,sans-serif;letter-spacing:1.2px;text-transform:uppercase;color:var(--ink-3);white-space:nowrap}
  .V .x-tbl tbody .x-tr{background:var(--x-rule)}
  .V .x-tbl tbody .x-tr:last-child{background:none}
  .V .x-tbl tbody .x-tr:hover{background:var(--x-rule),#f8f4ee}
  .V .x-tbl tbody .x-tr:last-child:hover{background:#f8f4ee}
  .V .x-bag{display:block;width:48px;height:60px;overflow:hidden;border-radius:8px;border:1px solid rgba(72,41,34,.12);background:#fff}
  .V .x-bag>img{width:100%;height:100%;object-fit:cover}
  .V .x-tr.is-off .x-bag>img{filter:saturate(.3);opacity:.82}
  .V .x-tr>.x-c-name{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}
  .V .x-nm{font:600 15px/1.3 var(--sans);letter-spacing:-.02em;color:#482922}
  .V .x-tr:hover .x-nm{color:#9c5b3b}
  .V .x-new{height:20px;padding:0 7px}
  .V .x-c-notes,.V .x-c-hv{font:400 12.5px/1.45 Poppins,sans-serif;color:rgba(72,41,34,.8)}
  .V .x-pr{font:600 15px/1.3 var(--sans);letter-spacing:-.02em;color:#482922;font-variant-numeric:tabular-nums;white-space:nowrap}
  .V .x-pr small{font:400 12px/1 Poppins,sans-serif;letter-spacing:0;color:rgba(72,41,34,.74)}
  .V .x-mut{font:400 12.5px/1.4 Poppins,sans-serif;color:rgba(72,41,34,.7)}
  .V .x-kg{display:block;font:600 14.5px/1.3 var(--sans);letter-spacing:-.01em;color:#482922;font-variant-numeric:tabular-nums}
  .V .x-c-kg .dt-meter{max-width:92px;margin-top:6px;background:rgba(72,41,34,.12)}
  .V .x-st{height:22px}
  .V .x-st--ok::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--copper)}
  .V .x-st--low{background:#482922;color:#ffeede}
  .V .x-st--next{background:none;box-shadow:inset 0 0 0 1px var(--hair);color:var(--ink-2)}
  .V .x-st--off{background:none;box-shadow:inset 0 0 0 1px var(--hair);color:var(--ink-3)}
  .V .x-go{display:inline-flex;align-items:center;gap:6px;min-height:40px;font:500 13px/1 Poppins,sans-serif;color:#482922;white-space:nowrap}
  .V .x-go::after{content:"";position:absolute;inset:0;border-radius:10px}
  .V .x-go:focus-visible{outline:none}
  .V .x-go:focus-visible::after{outline:2px solid #482922;outline-offset:-2px}
  .V .x-go__t{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:rgba(72,41,34,.35)}
  .V .x-tr:hover .x-go__t{text-decoration-color:#482922}
  .V .x-go .dt-ico{width:16px;height:16px}
  /* tablets: what the coffee is, its notes and harvest stack in one column */
  .V .x-tr{grid-template-columns:var(--x-lead) minmax(0,1fr) 128px 104px 132px 76px;grid-template-areas:"ph name pr kg st go" "ph notes pr kg st go" "ph hv pr kg st go"}
  .V .x-tr--h{grid-template-areas:"ph name pr kg st go"}
  .V .x-tr--h>.x-c-notes,.V .x-tr--h>.x-c-hv{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
  .V .x-c-ph{align-self:start}
  .V .x-tr:not(.x-tr--h)>.x-c-ph{grid-row:1 / span 3}
  .V .x-fh__act .dt-followrow{flex-direction:column;align-items:flex-end;gap:4px}
  .V .x-fh__act .dt-small{max-width:220px;text-align:right}
  /* tablets: the bag size goes under the price, so «desde US$20» keeps its column */
  .V .x-pr__u{display:block;margin-top:4px}
  .V .x-pr__d{display:none}

  /* the cards: v34's products, smaller */
  .V .x-lots .dt-prods.x-cards{grid-template-columns:repeat(4,minmax(0,1fr));gap:26px 16px;margin-top:0}
  .V .x-cards .dt-prod__media{aspect-ratio:1}
  .V .x-cards .dt-prod__name{font-size:14.5px}
}
/* narrow tablets: «Ver lote» keeps its name for screen readers and shows only the arrow */
@media (min-width:768px) and (max-width:899px){
  .V .x-tr{grid-template-columns:var(--x-lead) minmax(0,1fr) 124px 98px 128px 40px}
  .V .x-go{min-width:40px;justify-content:flex-end}
  .V .x-go__t{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
}
@media (prefers-reduced-motion:no-preference) and (min-width:768px){
  .V .x-lv>button{transition:background .2s,color .2s}
  .V .x-nm{transition:color .18s}
  .V .x-go .dt-ico{transition:transform .2s}
  .V .x-tr:hover .x-go .dt-ico{transform:translateX(3px)}
  .V .x-tbl tbody .x-tr{transition:background .15s}
}
@media (prefers-reduced-motion:reduce) and (min-width:768px){.V .x-chip{transition:none}}
/* computers: the filters stay open, the portraits get lower, the table takes its full columns */
@media (min-width:1100px){
  .V .dt-find__btn{display:none}
  .V .dt-find__panel{gap:12px 36px;margin-top:14px;padding:14px 20px 16px}
  .V .dt-find__g legend{margin-bottom:8px}
  .V .x-row .dt-tile__ph{aspect-ratio:4/3}
  .V{--x-gap:18px}
  .V .x-tr{grid-template-columns:var(--x-lead) minmax(160px,1fr) minmax(170px,1.3fr) 140px 112px 132px 86px;grid-template-areas:"ph name notes pr kg st go" "ph hv notes pr kg st go"}
  .V .x-tr--h{grid-template-areas:"ph name notes pr kg st go"}
  .V .x-tr--h>.x-c-notes{position:static;width:auto;height:auto;overflow:visible;clip:auto}
  .V .x-tr:not(.x-tr--h)>.x-c-ph{grid-row:1 / span 2}
  .V .x-fh__act .dt-followrow{flex-direction:row-reverse;align-items:center;gap:8px 14px}
  .V .x-fh__act .dt-small{max-width:none}
  .V .x-pr__u{display:inline;margin-top:0}
  .V .x-pr__d{display:inline}
  /* cards: the farm header on the left and its cards beside it, as many as it has (up to four in a row), so no empty columns */
  .V{--x-card:180px}
  .V .x-farm.x-farm--cards{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:44px;align-items:start}
  .V .x-farm--cards .x-fh{grid-template-columns:var(--x-lead) minmax(0,1fr);row-gap:12px}
  .V .x-farm--cards .x-fh__ph{grid-row:1 / span 2}
  .V .x-farm--cards .x-fh__id{grid-column:2;grid-row:1}
  .V .x-farm--cards .x-sto{grid-column:2;grid-row:2;display:grid;justify-items:start;gap:6px}
  .V .x-farm--cards .x-sto__line{max-width:640px;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;line-clamp:3}
  .V .x-farm--cards .x-sto.is-open .x-sto__line{display:block;-webkit-line-clamp:unset;line-clamp:none}
  .V .x-farm--cards .x-fh__act{grid-column:2;grid-row:3;justify-self:start;margin-top:4px}
  .V .x-farm--cards .x-fh__act .dt-followrow{flex-direction:row;justify-content:flex-start;flex-wrap:wrap}
  .V .x-farm--cards .x-lots{grid-column:2;grid-row:1;margin-top:0;padding-bottom:0;min-width:var(--x-card);max-width:calc(var(--x-card) * 4 + 48px)}
  .V .x-lots .dt-prods.x-cards{display:flex;flex-wrap:wrap;gap:24px 16px}
  .V .x-lots .dt-prods.x-cards>li{flex:none;width:var(--x-card)}
  .V .x-farm--cards .x-lots>:not(.dt-prods){width:0;min-width:100%}
}
@media (min-width:1280px){
  .V .x-tr{grid-template-columns:var(--x-lead) minmax(168px,.95fr) minmax(190px,1.25fr) minmax(148px,.62fr) 140px 112px 132px 86px;grid-template-areas:"ph name notes hv pr kg st go"}
  .V .x-tr--h{grid-template-areas:"ph name notes hv pr kg st go"}
  .V .x-tr--h>.x-c-hv{position:static;width:auto;height:auto;overflow:visible;clip:auto}
  .V .x-tr:not(.x-tr--h)>.x-c-ph{grid-row:auto}
  .V .x-c-ph{align-self:center}
  .V{--x-card:192px}
}
@media (min-width:1440px){
  .V .dt-wrap--wide,.V .x-minin{max-width:1320px}
  .V{--x-gap:20px}
  /* the farmer a little larger; the bags stay centred under the photo */
  .V{--x-lead:84px;--x-card:204px}
}
@media (min-width:1800px){.V .dt-wrap--wide,.V .x-minin{max-width:1400px}.V{--x-card:212px}}`,
    /* ---------- phones: v34's block, untouched ---------- */
    farmPhone(DT, r, view, i) {
      const I = DT.idea; const T = I.T; const g = r.g; const f = I.face(g, view);
      return `<article class="x-farm" id="x-f-${DT.esc(g.id)}" data-x-block="${DT.esc(g.id)}" aria-labelledby="x-t-${DT.esc(g.id)}">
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
    /* how the lots are drawn: v34 on phones; from 768 px up a table (the default) or small cards */
    mode() { return DT.idea.phone() ? 'phone' : (DT.kept('lv', 'list') === 'cards' ? 'cards' : 'list'); },
    wide() { return matchMedia('(min-width:1100px)').matches; },
    /* a lot's state in four plain words (plus «En pausa» while the farm checks its balance) */
    status(l) {
      const T = DT.idea.T;
      if (DT.isNext(l)) return ['next', T('Next harvest', 'Próxima cosecha')];
      if (DT.isPaused(l)) return ['next', T('Paused', 'En pausa')];
      if (!DT.isOpen(l)) return ['off', T('Sold out', 'Agotado')];
      if (DT.isLow(l)) return ['low', T('Last kilos', 'Últimos kilos')];
      return ['ok', T('Available', 'Disponible')];
    },
    /* the farm's lots as a table; each row is one link (the «Ver lote» cell) that covers the whole row */
    table(DT, r, eager) {
      const I = DT.idea; const T = I.T; const E = DT.esc; const g = r.g; const lots = r.lots;
      if (!lots.length) return I.prods(g, { lots });
      const unit = DT.t(DT.data.formats.roasted.sizes[0]);
      const cols = [['ph', T('Bag', 'Bolsa'), 1], ['name', T('Coffee', 'Café')], ['notes', T('Tasting notes', 'Notas de taza')], ['hv', T('Harvest', 'Cosecha')], ['pr', T('Price', 'Precio')], ['kg', T('Green left', 'Verde disponible')], ['st', T('Status', 'Estado')], ['go', T('Lot page', 'Ficha del lote'), 1]];
      const head = `<thead role="rowgroup"><tr class="x-tr x-tr--h" role="row">${cols.map(([k, t, sr]) => `<th class="x-c x-c-${k}" role="columnheader" scope="col">${sr ? `<span class="dt-sr">${E(t)}</span>` : E(t)}</th>`).join('')}</tr></thead>`;
      const rows = lots.map((l, j) => {
        const open = DT.isOpen(l); const next = DT.isNext(l); const [sk, st] = this.status(l);
        const none = `<span class="x-mut" aria-hidden="true">—</span><span class="dt-sr">${E(st)}</span>`;
        const price = open ? `<span class="x-pr"><small>${E(T('from', 'desde'))}</small> ${DT.money(DT.fromPrice(l))} <small class="x-pr__u"><span class="x-pr__d">· </span>${E(unit)}</small></span>` : next ? `<span class="x-mut">${E(T('Price when it opens', 'Precio al abrir'))}</span>` : none;
        const kg = open ? `<span class="x-kg">${E(DT.kgText(DT.avail(l)))}</span>${DT.meter(l)}` : next ? `<span class="x-mut">${E(T('Not picked yet', 'Aún sin recoger'))}</span>` : none;
        return `<tr class="x-tr${open ? '' : ' is-off'}" role="row">
          <td class="x-c x-c-ph" role="cell"><span class="x-bag">${DT.bag(l, { eager: eager && j < 3 })}</span></td>
          <td class="x-c x-c-name" role="cell"><span class="x-nm">${E(DT.lotTitle(l))}</span>${l.isNew && open ? `<span class="dt-tag dt-tag--ink x-new">${E(T('New', 'Nuevo'))}</span>` : ''}</td>
          <td class="x-c x-c-notes" role="cell">${E(DT.notesText(l))}</td>
          <td class="x-c x-c-hv" role="cell">${E(DT.harvest(l))}</td>
          <td class="x-c x-c-pr" role="cell">${price}</td>
          <td class="x-c x-c-kg" role="cell">${kg}</td>
          <td class="x-c x-c-st" role="cell"><span class="dt-tag x-st x-st--${sk}">${E(st)}</span></td>
          <td class="x-c x-c-go" role="cell"><a class="x-go${open ? '' : ' is-off'}" href="${DT.lotHref(l.id)}" data-lotcard="${E(l.id)}"><span class="x-go__t">${E(T('See lot', 'Ver lote'))}</span><span class="dt-sr">: ${E(DT.lotTitle(l))}, ${E(g.name)}</span>${DT.icon('arrow')}</a></td>
        </tr>`;
      }).join('');
      return `<table class="x-tbl" role="table" data-i-lots="${E(g.id)}" aria-label="${E(T(`Coffees of ${g.name}`, `Cafés de ${g.name}`))}">${head}<tbody role="rowgroup">${rows}</tbody></table>`;
    },
    /* the farm's header on a computer: the farmer first, then one line of story that opens where it is */
    head(DT, r, view) {
      const I = DT.idea; const T = I.T; const E = DT.esc; const g = r.g; const f = I.face(g, view); const id = E(g.id);
      const open = !!(this._open && this._open.has(g.id));
      const ph = view === 'grower' ? I.photo(g, view, { sizes: '80px', sm: true }) : DT.pic(g.photo, '', { sizes: '80px' });
      const ex = DT.exTag(g.real ? T('Text to confirm', 'Texto por confirmar') : T('Example story', 'Historia de ejemplo'));
      return `<header class="x-fh">
        <span class="dt-photo x-fh__ph">${ph}</span>
        <div class="x-fh__id"><div class="x-fh__top"><p class="dt-eyebrow">${E(f.where)}</p>${I.whoLabel(g, view)}</div>
          <div class="x-fh__nm"><h3 class="dt-title dt-title--sm" id="x-t-${id}" tabindex="-1">${E(f.name)}</h3><p class="dt-small">${E(I.counts(g))}</p></div></div>
        <div class="x-fh__act">${I.follow(g)}</div>
        <div class="x-sto${open ? ' is-open' : ''}">
          <p class="x-sto__line"><span class="x-sto__ex">${ex}</span>${E(DT.t(g.story))}</p>
          <div class="x-sto__more" id="x-s-${id}"${open ? '' : ' hidden'}>${I.quote(g)}${I.storyNote(g)}</div>
          <button type="button" class="dt-link x-sto__btn" data-x-sto="${id}" aria-expanded="${open}" aria-controls="x-s-${id}"><span>${E(open ? T('Close the story', 'Cerrar historia') : T('Read the story', 'Leer historia'))}</span>${DT.icon('chevd')}</button>
        </div>
      </header>`;
    },
    farm(DT, r, view, i) {
      if (this._mode === 'phone') return this.farmPhone(DT, r, view, i);
      const I = DT.idea; const g = r.g; const id = DT.esc(g.id);
      const lots = this._mode === 'cards' ? I.prods(g, { eager: i < 2, lots: r.lots, cls: 'x-cards' }) : this.table(DT, r, i < 2);
      return `<article class="x-farm x-farm--d x-farm--${this._mode}" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
      ${this.head(DT, r, view)}
      <div class="x-lots">${lots}${I.F.cutNote(r)}</div>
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
      const I = DT.idea; const T = I.T; this._mode = this.mode(); if (!res.length) return '';
      const pg = I.F.page(res, I.F.size(this));
      return `${pg.items.map((r, i) => this.farm(DT, r, view, i)).join('')}
      ${I.F.moreBtn(pg, view)}
      <p class="x-top"><a href="#x-farms" class="dt-link">${DT.icon('up')}${DT.esc(T('Back to the top', 'Volver arriba'))}</a></p>`;
    },
    /* the shared bar, with the switch Tarjetas / Lista just before «Ver por» (hidden on phones) */
    bar(DT) {
      const I = DT.idea; const T = I.T; const lv = DT.kept('lv', 'list') === 'cards' ? 'cards' : 'list';
      const b = (k, en, es) => `<button type="button" data-x-lv="${k}" aria-pressed="${lv === k}">${ico(k)}<span>${DT.esc(T(en, es))}</span></button>`;
      const sw = `<div class="x-lv" role="group" aria-label="${DT.esc(T('Show the lots as', 'Mostrar los lotes como'))}"><span class="x-lv__l" aria-hidden="true">${DT.esc(T('Show', 'Mostrar'))}</span>${b('cards', 'Cards', 'Tarjetas')}${b('list', 'List', 'Lista')}</div>`;
      return I.F.bar(this).replace('<div class="dt-view"', `${sw}<div class="dt-view"`);
    },
    render(DT) {
      const I = DT.idea; const T = I.T; const view = I.view(this); const res = I.F.res();
      return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. They are all below: search, or tap a portrait to jump to one.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Están todas aquí abajo: busca o toca un retrato para ir a una.'))}
      ${this.bar(DT)}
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
      if (kind === 'more') {
        /* phones: v34's lookup, as it was; computers: the title of the i-th farm */
        if (this._mode === 'phone') { const b = root.querySelectorAll('[data-x-block] .dt-title')[i]; if (b) return b; }
        else { const bl = root.querySelectorAll('[data-x-block]')[i]; const b = bl && bl.querySelector('.dt-title'); if (b) return b; }
      }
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
      const line = head + 170; let cur = blocks[0];
      blocks.forEach((b) => { if (b.getBoundingClientRect().top <= line) cur = b; });
      const id = cur.getAttribute('data-x-block'); if (id === this._cur) return; this._cur = id;
      /* on a computer the active chip stops clear of the strip's fades */
      const ph = I.phone();
      root.querySelectorAll('[data-x-chip]').forEach((c) => {
        const is = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', is);
        if (is) { c.setAttribute('aria-current', 'true'); const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); const m = ph ? 8 : 56; if (cb.left < rb.left + m || cb.right > rb.right - m) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - (ph ? 16 : 60), behavior: I.reduced() ? 'auto' : 'smooth' }); } else c.removeAttribute('aria-current');
      });
    },
    /* computers have room for the filters: the panel stays open there and the «Filtros» button is not drawn */
    filters(root) {
      const p = root.querySelector('#dt-find-p'); if (!p) return;
      if (this.wide()) { p.hidden = false; return; }
      const open = String(DT.kept('fopen', 0)) === '1'; p.hidden = !open;
      const tg = root.querySelector('[data-f-toggle]'); if (tg) tg.setAttribute('aria-expanded', String(open));
    },
    after(root, DT) {
      const I = DT.idea; this._row = I.row(root, '.x-row'); this._row.wire(); this._wide = null;
      const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`);
      this._cur = null; this.spy(root, DT); this.fold(root, DT); this.filters(root); this.edges(root);
      /* with no results there are no lots to show as cards or a list */
      const lv = root.querySelector('.x-lv'); if (lv) lv.hidden = !I.F.res().length;
    },
    /* the strip fades at the side where more farms wait */
    edges(root) {
      const r = root.querySelector('[data-x-chips]'); if (!r) return;
      const max = r.scrollWidth - r.clientWidth;
      r.classList.toggle('is-l', max > 2 && r.scrollLeft > 2); r.classList.toggle('is-r', max > 2 && r.scrollLeft < max - 2);
    },
    /* the story is folded on phones and always open on wider screens */
    fold(root, DT) { const wide = !DT.idea.phone(); if (wide === this._wide) return; this._wide = wide; root.querySelectorAll('.x-more').forEach((d) => { d.open = wide; }); },
    mount(root, DT) {
      const I = DT.idea; const T = I.T; this._open = new Set(); this.after(root, DT);
      const select = (id) => {
        const res = I.F.res(); const i = res.findIndex((r) => r.g.id === id); if (i < 0) return;
        DT.keep('sel', id);
        if (I.F.upTo(i, I.F.size(this))) this.fill(root, DT);
        const b = root.querySelector(`#x-f-${CSS.escape(id)}`); if (!b) return;
        const y = b.getBoundingClientRect().top + window.scrollY - I.headH() - (I.phone() ? 54 : 62);
        window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
        I.focus(b.querySelector('.dt-title'));
      };
      I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => {
        if (this.mode() !== this._mode) this.fill(root, DT);
        else { if (this._row) this._row.arrows(); this.fold(root, DT); this.filters(root); }
        const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`); this.spy(root, DT); this.edges(root);
      } });
      this._root = root;
      this._onClick = (e) => {
        const t = e.target;
        if (t.closest('[data-x-find]')) {
          const bar = root.querySelector('.dt-tools'); const inp = root.querySelector('[data-f-q]'); if (!bar) return;
          window.scrollTo({ top: Math.max(0, bar.getBoundingClientRect().top + window.scrollY - I.headH() - 16), behavior: I.reduced() ? 'auto' : 'smooth' });
          I.focus(inp); return;
        }
        const lv = t.closest('[data-x-lv]');
        if (lv && root.contains(lv)) {
          const to = lv.getAttribute('data-x-lv'); if (to === (DT.kept('lv', 'list') === 'cards' ? 'cards' : 'list')) return;
          DT.keep('lv', to); root.querySelectorAll('[data-x-lv]').forEach((x) => x.setAttribute('aria-pressed', String(x.getAttribute('data-x-lv') === to)));
          this.fill(root, DT); return;
        }
        const sb = t.closest('[data-x-sto]');
        if (sb && root.contains(sb)) {
          const id = sb.getAttribute('data-x-sto'); const box = sb.closest('.x-sto'); const open = !box.classList.contains('is-open');
          box.classList.toggle('is-open', open); sb.setAttribute('aria-expanded', String(open));
          box.querySelectorAll('.x-sto__more').forEach((m) => { m.hidden = !open; });
          sb.firstElementChild.textContent = open ? T('Close the story', 'Cerrar historia') : T('Read the story', 'Leer historia');
          if (open) this._open.add(id); else this._open.delete(id); return;
        }
        /* with the panel open on a computer, removing a filter chip returns the focus to that option (the hidden «Filtros» cannot take it) */
        const rm = t.closest('[data-f-rm],[data-f-clear="bar"]');
        if (rm && this.wide() && !root.contains(document.activeElement)) {
          const k = rm.getAttribute('data-f-rm'); const v = rm.getAttribute('data-f-v');
          const to = k && k !== 'q' ? [...root.querySelectorAll('.dt-chipf[data-f-k]')].find((x) => x.getAttribute('data-f-k') === k && x.getAttribute('data-f-v') === v) : null;
          I.focus(to || root.querySelector('[data-f-q]'));
        }
      };
      root.addEventListener('click', this._onClick);
      let tick = 0;
      this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
      window.addEventListener('scroll', this._onScroll, { passive: true });
      this._onRowScroll = (e) => { if (e.target && e.target.matches && e.target.matches('[data-x-chips]')) this.edges(root); };
      root.addEventListener('scroll', this._onRowScroll, { capture: true, passive: true });
    },
    unmount() {
      DT.idea.unwire(this);
      if (this._onScroll) window.removeEventListener('scroll', this._onScroll); this._onScroll = null;
      if (this._root && this._onClick) this._root.removeEventListener('click', this._onClick);
      if (this._root && this._onRowScroll) this._root.removeEventListener('scroll', this._onRowScroll, { capture: true });
      this._root = null; this._onClick = null; this._onRowScroll = null;
      this._open = null;
    }
  });
})();
