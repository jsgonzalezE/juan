/* v65 · Pestañas (form 4.15, on top of 4.10). Under the section title, a row of tabs with their icons: Fincas, Comparar,
   Encuentra, Escanea, Diario, Receta, Cómo comprar. «Fincas» is the page as it was: the search and the filters at its top,
   then the strip of farms and the farms (4.10's shop grid by farm on computers, the cover and its lots on phones). Any other
   tab swaps the farms for that tool, full size, in the page (no layer), with «← Volver a las fincas». The tabs stay fixed
   under the site header when you scroll, and on the Fincas tab the strip stays fixed under them. Phones: the tabs are a row
   you swipe, an icon over a short name. Every buyable lot carries a «Comparar» check (DT.herr). */
DT.register({
  id: 'v65', n: '4.15', lotPage: true, defView: 'farm',
  name: { es: 'Pestañas', en: 'Tabs' },
  idea: { es: 'En la computadora, bajo el título, pestañas con ícono: Fincas es la página de siempre con su tira de fincas, y cada otra pestaña pone su función en el lugar de las fincas. En el celular, pestañas que deslizas, fijas arriba.', en: 'On the computer, under the title, tabs with icons: Farms is the usual page with its strip of farms, and each other tab puts its tool in the place of the farms. On the phone, tabs you swipe, fixed at the top.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  /* six farms at a time on phones (as v34), ten on wider screens */
  pageSize() { return DT.idea.phone() ? 6 : 10; },
  /* the tools that take the place of the farms; «Fincas» is the first tab and «buscar» lives inside it */
  TOOLS: ['comparar', 'encuentra', 'escanea', 'diario', 'receta', 'comprar'],
  css: `
.V .x-pick{padding-bottom:22px}
/* ================= the tabs: a white band under the title, fixed under the header once it gets there ================= */
.V .z-tabs{position:sticky;top:var(--z-head,80px);z-index:32;padding:0 16px;background:#fff;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.V .z-tabs.is-low{box-shadow:0 10px 22px -14px rgba(22,21,19,.32)}
.V .z-tabsin{max-width:1200px;margin:0 auto}
.V .z-tablist{display:flex;align-items:stretch;min-width:0;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain}
.V .z-tablist::-webkit-scrollbar{display:none}
.V .z-tab{position:relative;flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;gap:9px;height:58px;padding:0 10px;color:var(--ink-3);font:500 13px/1.1 Oswald,sans-serif;letter-spacing:1.1px;text-transform:uppercase;white-space:nowrap;transition:color .15s,background .15s}
.V .z-tab::after{content:"";position:absolute;left:12px;right:12px;bottom:-1px;height:3px;border-radius:3px 3px 0 0;background:transparent;transition:background .15s}
.V .z-tab:hover{color:var(--ink);background:var(--paper)}
.V .z-tab[aria-selected=true]{color:var(--ink)}
.V .z-tab[aria-selected=true]::after{background:var(--ink)}
.V .z-tab[aria-selected=true] .z-tab__ic{color:var(--brown)}
.V .z-tab:focus-visible{outline:2px solid var(--ink);outline-offset:-4px;border-radius:10px}
.V .z-tab__ic{position:relative;flex:none;display:grid;place-items:center}
.V .z-tab__ic .h-ico{width:22px;height:22px}
.V .z-tab .h-badge{position:absolute;top:-8px;right:-13px;min-width:17px;height:17px;padding:0 4px;border:2px solid #fff;box-sizing:content-box;font-size:11px}
.V .z-tab .h-badge[hidden]{display:none}
/* in a row (computers) a count on the icon's corner pushes the name a little, so it never sits on it */
@media (min-width:1100px){.V .z-tab__ic:has(>.h-badge:not([hidden])){margin-right:10px}}
/* names cut at an edge fade out, where more tabs wait (phones) */
.V .z-tablist.is-r{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent 100%);mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent 100%)}
.V .z-tablist.is-l{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 28px);mask-image:linear-gradient(90deg,transparent 0,#000 28px)}
.V .z-tablist.is-l.is-r{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 28px,#000 calc(100% - 28px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 28px,#000 calc(100% - 28px),transparent 100%)}
/* ================= the Fincas tab: search and filters on top, then the strip and the farms ================= */
.V .z-fincas[hidden],.V .z-tp[hidden],.V .z-acc[hidden]{display:none}
.V .z-area{padding:18px 16px 4px}
.V .z-find{margin-top:0}
.V .z-find .dt-find__btn{min-width:126px;justify-content:center}
/* the button keeps its name on narrow phones too (it has the room): it is the «Buscar» function's opener */
@media (max-width:379px){.V .z-find .dt-find__bl{position:static;width:auto;height:auto;overflow:visible;clip:auto}}
.V .z-find .dt-find__sum.is-on{margin-top:12px}
.V .z-area .dt-lotsnote{margin-top:10px}
/* the filters and «Ver todas» open in place, as a card under their button */
.V .z-acc{margin-top:12px;padding:18px 22px 20px;border:1px solid var(--line-2);border-radius:16px;background:#fff;box-shadow:0 12px 30px -10px rgba(22,21,19,.16);overflow:auto;overscroll-behavior:contain}
.V .z-acc .dt-find__panel{margin:0;padding:0;background:none;gap:18px 40px}
.V .z-acc--fincas{margin:6px 0 0}
.V .z-done{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px}
.V .z-done p{font:500 13px/1.4 Poppins,sans-serif;color:var(--ink)}
/* the strip of farms: under the search; fixed under the tabs once it gets there */
.V .z-strip{position:sticky;top:calc(var(--z-head,80px) + var(--z-tabsh,58px));z-index:31;padding:0 16px;background:#fff;border-bottom:1px solid transparent}
.V .z-strip.is-shown{border-bottom-color:var(--line);box-shadow:0 10px 22px -14px rgba(22,21,19,.32)}
.V .z-stripin{display:flex;align-items:center;gap:8px;max-width:1200px;margin:0 auto;padding:8px 0}
.V .x-minirow{flex:1 1 auto;display:flex;gap:6px;min-width:0;overflow-x:auto;scrollbar-width:none;padding:2px;scroll-padding:0 8px}
.V .x-minirow::-webkit-scrollbar{display:none}
.V .x-chip{flex:none;display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 14px 0 4px;border:1px solid var(--line-2);border-radius:999px;background:#fff;font:500 12.5px/1.2 Poppins,sans-serif;color:var(--ink-2);white-space:nowrap;transition:background .2s,color .2s,border-color .2s}
.V .x-chip .dt-photo{flex:none;width:32px;height:32px;border-radius:50%}
.V .x-chip:hover{border-color:var(--ink);color:var(--ink)}
.V .x-chip.is-on{background:var(--ink);border-color:var(--ink);color:#fff}
.V .x-chip:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.V .x-minirow.is-l{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 28px);mask-image:linear-gradient(90deg,transparent 0,#000 28px)}
.V .x-minirow.is-r{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent 100%);mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent 100%)}
.V .x-minirow.is-l.is-r{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 28px,#000 calc(100% - 28px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 28px,#000 calc(100% - 28px),transparent 100%)}
.V .x-marr{position:relative;display:none;flex:none;width:40px;height:40px;border-radius:50%;border:1px solid var(--line-2);background:#fff;color:var(--ink);place-items:center}
.V .x-marr:not([hidden]){display:grid}
.V .x-marr::after{content:"";position:absolute;inset:-2px}
.V .x-marr:hover:not([aria-disabled=true]){border-color:var(--ink)}
.V .x-marr[aria-disabled=true]{opacity:.35;cursor:default}
.V .x-marr .dt-ico{width:17px;height:17px}
.V .x-marr--prev .dt-ico{transform:rotate(180deg)}
.V .z-strip .x-find{position:relative;display:none;flex:none;width:40px;height:40px;border-radius:50%;place-items:center;border:1px solid var(--line-2);background:#fff;color:var(--ink)}
.V .z-strip .x-find::after{content:"";position:absolute;inset:-2px}
.V .z-strip .x-find:hover{border-color:var(--ink)}
.V .z-strip .x-find .dt-ico{width:18px;height:18px}
.V .z-strip.is-shown .x-find{display:grid}
.V .z-sbtn{position:relative;flex:none;display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 15px 0 12px;border-radius:999px;background:var(--paper);font:500 12.5px/1 Poppins,sans-serif;color:var(--ink);white-space:nowrap;transition:background .15s,color .15s}
.V .z-sbtn::after{content:"";position:absolute;left:0;right:0;top:50%;height:44px;transform:translateY(-50%)}
.V .z-sbtn .h-ico{width:18px;height:18px}
.V .z-sbtn:hover{background:var(--sand)}
.V .z-sbtn[aria-expanded=true]{background:var(--ink);color:#fff}
.V .z-sbtn:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.V .z-up{display:none;background:#fff;border:1px solid var(--line-2)}
.V .z-up:hover{background:#fff;border-color:var(--ink)}
.V .z-strip.is-shown .z-up{display:inline-flex}
.V .x-top .dt-link{display:inline-flex;align-items:center;gap:6px;min-height:44px}
/* ================= the other tabs: the tool, full size, in the place of the farms ================= */
.V .z-tp{padding:0 16px;min-height:calc(100vh - var(--z-top,138px))}
.V .z-tpin{max-width:1200px;margin:0 auto;padding:16px 0 56px}
.V .z-back{margin-bottom:16px}
.V .z-backb{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px 0 13px;border-radius:999px;background:var(--paper);font:500 13px/1 Poppins,sans-serif;color:var(--ink);transition:background .15s}
.V .z-backb:hover{background:var(--sand)}
.V .z-backb .dt-ico{width:17px;height:17px;transform:rotate(180deg)}
.V .z-backb:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
/* in a tab the way out is «Volver a las fincas» (or another tab), so the kit's ✕ is not shown */
.V .z-tp .h-ph .h-x{display:none}
.V .z-tp .h-b>:not(.h-ph){max-width:1080px}
.V .z-tp[data-h-panel=comparar] .h-b>*{max-width:none}
@media (prefers-reduced-motion:no-preference){
  .V .z-tp:not([hidden]) .z-tpin,.V .z-acc:not([hidden]){animation:z-in .2s ease}
  @keyframes z-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
}
/* tablets and small computers: the icon over the name, so the seven tabs share the row; the search starts narrower
   (it still grows), so search, Filtros, the sort and the view share one line from 1024 px */
@media (min-width:768px) and (max-width:1099px){
  .V .z-tools .dt-find__q{flex-basis:240px}
  .V .z-tab{flex-direction:column;gap:5px;height:62px;padding:0 4px;font-size:11.5px;letter-spacing:.8px}
  .V .z-tab::after{left:8px;right:8px}
}
/* ================= phones ================= */
@media (max-width:767px){
  .V .x-pick{padding-bottom:16px}
  .V .z-tabs{padding:0}
  .V .z-tablist{padding:0 6px;scroll-padding:0 24px}
  .V .z-tab{flex:none;flex-direction:column;gap:3px;min-width:62px;height:52px;padding:0 8px;font-size:11.5px;letter-spacing:.6px}
  .V .z-tab:hover{background:none}
  .V .z-tab::after{left:6px;right:6px}
  .V .z-tab__ic .h-ico{width:21px;height:21px}
  .V .z-tab .h-badge{top:-6px;right:-11px}
  .V .z-area{padding:14px 16px 2px}
  .V .z-acc{padding:14px 14px 16px;border-radius:14px}
  .V .z-strip{padding:0 12px}
  .V .z-stripin{gap:5px;padding:4px 0}
  .V .x-minirow{gap:5px;margin-left:-2px}
  .V .x-chip{padding:0 12px 0 4px;font-size:12px}
  .V .x-chip .dt-photo{width:30px;height:30px}
  .V .z-sbtn{padding:0 11px 0 9px;font-size:12px;gap:5px}
  /* on phones the search button is also the way back up (to the search, under the tabs): one button less in the strip */
  .V .z-strip.is-shown .z-up{display:none}
  .V .z-tp{height:calc(100vh - var(--z-top,144px) - var(--z-vb,0px));height:calc(100dvh - var(--z-top,144px) - var(--z-vb,0px));min-height:0;overflow-y:auto;overscroll-behavior:contain}
  .V .z-tpin{padding:12px 0 28px}
  .V .z-back{margin-bottom:12px}
}
@media (max-width:359px){.V .z-tab{min-width:58px;padding:0 6px}}
@media (prefers-reduced-motion:reduce){.V .z-tab,.V .z-tab::after,.V .z-sbtn,.V .x-chip,.V .z-backb{transition:none}}
/* ---------- one farm after another (4.10) ---------- */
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
/* phones: cover, then the products in a row you swipe, then the story folded */
@media (max-width:767px){
  .V .x-farm{grid-template-columns:1fr;gap:16px;padding:30px 0 26px}
  .V .x-farm{scroll-margin-top:calc(var(--x-stick,200px) + 8px)}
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
  .V .x-lots .dt-prod,.V .x-lots .h-cbox{scroll-margin-top:calc(var(--x-stick,200px) + 12px)}
}
/* ================= computers and tablets: the lots first, as a shop grid grouped by farm (4.10) ================= */
.V .x-sort,.V .x-bar,.V .x-fill{display:none}
.V .x-sa,.V .x-sb{display:contents}
@media (min-width:768px){
  .V{--x-cols:3}
  .V .x-sort{position:relative;display:inline-flex;align-items:center;height:44px;border:1px solid var(--line-2);border-radius:999px;background:#fff;transition:border-color .2s}
  .V .x-sort:hover{border-color:var(--ink)}
  .V .x-sort:has(select:focus-visible){outline:2px solid rgba(22,21,19,.55);outline-offset:2px;border-color:var(--ink)}
  .V .x-sort__l{padding:0 2px 0 16px;font:500 11px/1 Oswald,sans-serif;letter-spacing:1.4px;text-transform:uppercase;color:var(--ink-3);white-space:nowrap;cursor:pointer}
  .V .x-sort__s{height:42px;padding:0 40px 0 6px;border:0;border-radius:0 999px 999px 0;background:transparent;font:500 13px/1 Poppins,sans-serif;color:var(--ink);cursor:pointer;-webkit-appearance:none;appearance:none}
  .V .x-sort__s:focus-visible{outline:none}
  .V .x-sort>.dt-ico{position:absolute;right:16px;top:50%;width:16px;height:16px;margin-top:-8px;pointer-events:none}
  .V .x-farm{display:block;padding:0;margin-top:44px;border:0}
  .V .x-farm:first-of-type{margin-top:26px}
  .V .x-side{display:contents}
  .V .x-cover{display:none}
  .V .x-bar{position:sticky;top:var(--x-stick,190px);z-index:6;display:flex;align-items:center;gap:8px 16px;min-height:62px;padding:8px 12px 8px 9px}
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
  .V .x-more{display:block}
  .V .x-more[open]{margin-top:10px}
  .V .x-morein{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:16px 48px;align-items:start;padding:22px 26px 24px;border-radius:14px;background:var(--paper)}
  .V .x-sa,.V .x-sb{display:grid;gap:10px;align-content:start}
  .V .x-sb .dt-followrow{display:none}
  .V .x-lots .dt-lotshead{display:none}
  .V .x-lots .dt-prods{grid-template-columns:repeat(var(--x-cols),minmax(0,1fr));gap:26px 20px;margin-top:14px}
  .V .x-lots .dt-noprod{margin-top:14px}
  .V .x-lots .dt-noprod .dt-btn{display:none}
  .V .x-lots .dt-prod__media{aspect-ratio:4/3}
  .V .x-fill{display:block;min-width:0;container-type:inline-size}
  .V .x-fill__in{height:100%;min-height:220px;border-radius:10px}
  .V .x-fill__in>img{position:absolute;inset:0}
  .V .x-fill__shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(22,21,19,0) 25%,rgba(22,21,19,.66) 100%);pointer-events:none}
  .V .x-fill__txt{position:absolute;left:0;right:0;bottom:0;display:grid;gap:12px;justify-items:start;padding:18px 20px 20px}
  .V .x-fill__say{display:grid;gap:8px;justify-items:start}
  .V .x-fill__q{font:400 15px/1.5 Poppins,sans-serif;color:#fff;text-wrap:pretty}
  .V .x-fill__btn:focus-visible{outline-color:#fff}
  .V .x-lots .dt-prod,.V .x-lots .h-cbox,.V .x-fill__btn,.V .x-lots .dt-cut .dt-link{scroll-margin-top:calc(var(--x-stick,190px) + 76px);scroll-margin-bottom:72px}
  .V .x-bar__act .dt-btn,.V .x-top .dt-link,.V [data-f-more]{scroll-margin-bottom:72px}
  .V .x-fill__who{display:none;gap:4px;justify-items:start;margin:0;color:#fff}
  .V .x-fill__name{font-size:26px;line-height:1;color:inherit}
  .V .x-fill__where{font:400 13px/1.35 Poppins,sans-serif;color:rgba(255,255,255,.9)}
  .V .x-farm.is-story .x-fill__say{display:none}
  .V .x-farm.is-story .x-fill__who{display:grid}
}
@media (min-width:1100px){
  .V .x-pick .dt-phead{max-width:none}
  .V .x-bar{min-height:52px;padding:6px 10px 6px 7px}
  .V .x-bar__ph{width:40px;height:40px}
  .V .x-bar__id{display:flex;align-items:baseline;flex-wrap:wrap;column-gap:14px}
  .V .x-bar__where{margin-top:0;font-size:12.5px}
}
@container (min-width:430px){.V .x-fill__txt{padding:24px 28px 26px;gap:14px}.V .x-fill__q{max-width:34em;font-size:18px;line-height:1.45}}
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
@media (min-width:768px) and (max-width:979px){
  .V .x-bar{display:grid;grid-template-columns:44px minmax(0,1fr) auto;align-items:center;column-gap:14px;row-gap:3px}
  .V .x-bar__ph{grid-row:1 / span 2}
  .V .x-bar__id{grid-column:2}
  .V .x-bar__n{grid-column:2;margin:0;text-align:left;font-size:12px;color:var(--ink-3)}
  .V .x-bar__act{grid-column:3;grid-row:1 / span 2}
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
  .V .dt-wrap--wide,.V .z-tabsin,.V .z-stripin,.V .z-tpin{max-width:1400px}
  .V .z-tp .h-b>:not(.h-ph){max-width:1240px}
  .V .x-fill:nth-child(5n+1){display:none}
  .V .x-fill:nth-child(5n+2){grid-column:span 4}
  .V .x-fill:nth-child(5n+3){grid-column:span 3}
  .V .x-fill:nth-child(5n+4){grid-column:span 2}
}
@media (min-width:768px) and (prefers-reduced-motion:no-preference){.V .x-bar__story .dt-ico{transition:transform .2s}}
`,
  /* the order of the farms and of their lots. Phones keep the recommended order (they have no sort control) */
  sortKey(DT) { const k = String(DT.kept('sort', 'rec')); return DT.idea.phone() || !/^(price|kilos)$/.test(k) ? 'rec' : k; },
  res(DT) {
    const I = DT.idea; const res = I.F.res(); const k = this.sortKey(DT); if (k === 'rec') return res;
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
  bar(DT, g, view, f) {
    const I = DT.idea; const T = I.T; const id = DT.esc(g.id);
    return `<div class="x-bar" data-x-bar>
        <span class="dt-photo x-bar__ph">${I.photo(g, view, { sizes: '48px', sm: true })}</span>
        <div class="x-bar__id"><h3 class="dt-title x-bar__t" id="x-b-${id}" tabindex="-1">${DT.esc(f.name)}</h3><p class="x-bar__where">${DT.esc(f.where)}</p></div>
        <p class="x-bar__n">${DT.esc(I.counts(g))}</p>
        <div class="x-bar__act"><button type="button" class="dt-btn dt-btn--sm dt-btn--ghost x-bar__story" data-x-story="${id}" aria-expanded="false" aria-controls="x-s-${id}" aria-label="${DT.esc(T(`Story of ${f.name}`, `Historia de ${f.name}`))}"><span>${DT.esc(T('Story', 'Historia'))}</span>${DT.icon('chevd')}</button>${DT.followBtn(g.id)}</div>
      </div>`;
  },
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
    let prods = DT.herr.withCmp(I.prods(g, { eager: i < 2, lots: r.lots }));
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
  chips(DT, res, view) {
    const I = DT.idea; const cur = this._cur || I.sel();
    return res.map((r) => `<button type="button" class="x-chip${r.g.id === cur ? ' is-on' : ''}" data-i-farm="${DT.esc(r.g.id)}" data-x-chip${r.g.id === cur ? ' aria-current="true"' : ''}><span class="dt-photo">${I.photo(r.g, view, { sizes: '40px', sm: true })}</span>${DT.esc(I.face(r.g, view).name)}</button>`).join('');
  },
  list(DT, res, view) {
    const I = DT.idea; const T = I.T; if (!res.length) return I.F.empty();
    const pg = I.F.page(res, I.F.size(this));
    return `${pg.items.map((r, i) => this.farm(DT, r, view, i)).join('')}
      ${I.F.moreBtn(pg, view)}
      <p class="x-top"><button type="button" class="dt-link" data-h-up>${DT.icon('up')}${DT.esc(T('Back to the top', 'Volver arriba'))}</button></p>`;
  },
  /* how many farms and lots the filters leave, said in the filters card */
  found(DT) {
    const I = DT.idea; const T = I.T; const res = this.res(DT); const nl = res.reduce((a, r) => a + r.hit, 0); const view = I.view(this);
    return res.length ? T(`${res.length} ${I.noun(view, res.length)} · ${nl} ${nl === 1 ? 'lot' : 'lots'}`, `${res.length} ${I.noun(view, res.length)} · ${nl} ${nl === 1 ? 'lote' : 'lotes'}`) : T('No results', 'Sin resultados');
  },
  render(DT) {
    const I = DT.idea; const T = I.T; const H = DT.herr; const esc = DT.esc; const view = I.view(this); const res = this.res(DT);
    /* one search for the whole page: I.F.bar is drawn once and its pieces go where this form wants them */
    DT.keep('fopen', 0);
    const tpl = document.createElement('template'); tpl.innerHTML = I.F.bar(this).trim();
    const box = tpl.content.firstElementChild; const part = (sel) => { const el = box.querySelector(sel); return el ? el.outerHTML : ''; };
    const items = H.items(); const it = (k) => items.find((x) => x.k === k);
    /* the tabs. «Fincas» shows the farms; the others carry the kit's [data-h-open] and swap the farms for their tool */
    const tab = (k) => {
      const x = it(k); const f = k === 'fincas';
      return `<button type="button" role="tab" class="z-tab" id="z-tab-${k}" data-z-tab="${k}"${f ? '' : ` data-h-open="${k}"`} aria-selected="${f}" aria-controls="${f ? 'z-p-fincas' : `h-p-${k}`}" tabindex="${f ? 0 : -1}"><span class="z-tab__ic">${x.ico}${k === 'comparar' ? H.badgeHtml('comparar') : ''}</span><span class="z-tab__t">${esc(x.short)}</span></button>`;
    };
    const filters = part('.dt-find__btn').replace(/data-f-toggle(="")?/, 'data-f-toggle="" data-h-open="buscar"').replace('aria-controls="dt-find-p"', 'aria-controls="h-p-buscar"');
    const buscar = `<section class="z-acc h-scroll" id="h-p-buscar" data-h-panel="buscar" aria-labelledby="h-t-buscar" hidden><div class="h-b h-b--buscar" data-h-body="buscar">${H.head('buscar', { sub: T('Narrow the farms by town, process or variety.', 'Acota las fincas por municipio, proceso o variedad.') })}
      ${part('#dt-find-p')}
      <div class="z-done"><p role="status" data-z-fcount>${esc(this.found(DT))}</p><button type="button" class="dt-btn dt-btn--sm" data-z-done>${esc(T('See the farms', 'Ver las fincas'))}</button></div></div></section>`;
    const tool = (k) => `<section class="z-tp h-scroll" role="tabpanel" id="h-p-${k}" data-h-panel="${k}" aria-labelledby="z-tab-${k}" hidden><div class="z-tpin">
        <div class="z-back"><button type="button" class="z-backb" data-h-close>${DT.icon('arrow')}<span>${esc(T('Back to the farms', 'Volver a las fincas'))}</span></button></div>
        <div data-z-pbody="${k}"></div></div></section>`;
    return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. The tabs hold the store\'s tools; in Farms, tap a farm in the strip to jump to it.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Las pestañas tienen las funciones de la tienda; en Fincas, toca una finca en la tira para ir a ella.'))}
    </div></section>
    <div class="z-tabs" data-z-tabs><div class="z-tabsin"><div class="z-tablist" role="tablist" aria-label="${esc(T('Store tools', 'Funciones de la tienda'))}" data-z-tablist>${['fincas'].concat(this.TOOLS).map(tab).join('')}</div></div></div>
    <div class="z-fincas" role="tabpanel" id="z-p-fincas" aria-labelledby="z-tab-fincas" data-z-fincas>
      <div class="z-area" data-z-area><div class="dt-wrap--wide">
        <div class="dt-find z-find" data-f>
          <div class="dt-tools z-tools" data-z-tools>${part('.dt-find__q')}${filters}${this.sortCtl(DT)}${part('.dt-view')}</div>
          ${buscar}
          ${part('[data-f-sum]')}
        </div>
        ${I.priceNote()}
      </div></div>
      <nav class="x-mini z-strip" aria-label="${esc(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}" data-x-mini><div class="z-stripin">
        <button type="button" class="x-find" data-x-find data-h-up aria-label="${esc(T('Search a farm or a coffee', 'Buscar una finca o un café'))}">${DT.icon('search')}</button>
        <button type="button" class="x-marr x-marr--prev" data-x-sc="-1" aria-label="${esc(T('Previous farms', 'Fincas anteriores'))}" hidden>${DT.icon('arrow')}</button>
        <div class="x-minirow" data-x-chips>${this.chips(DT, res, view)}</div>
        <button type="button" class="x-marr" data-x-sc="1" aria-label="${esc(T('More farms', 'Más fincas'))}" hidden>${DT.icon('arrow')}</button>
        <button type="button" class="z-sbtn" data-h-open="fincas" aria-expanded="false" aria-controls="h-p-fincas">${H.icon('fincas')}<span>${esc(T('See all', 'Ver todas'))}</span></button>
        <button type="button" class="z-sbtn z-up" data-h-up>${H.icon('up')}<span class="z-up__t">${esc(T('Top', 'Arriba'))}</span></button>
      </div></nav>
      <section class="dt-sec x-all" id="x-all"><div class="dt-wrap--wide">
        <section class="z-acc z-acc--fincas h-scroll" id="h-p-fincas" data-h-panel="fincas" aria-labelledby="h-t-fincas" hidden><div data-z-pbody="fincas"></div></section>
        <div data-x-list>${this.list(DT, res, view)}</div>
      </div></section>
      <section class="dt-sec">${DT.howCard()}</section>
    </div>
    ${this.TOOLS.map(tool).join('')}`;
  },
  fill(root, DT) {
    const I = DT.idea; const view = I.view(this); const res = this.res(DT);
    const set = (sel, html) => { const el = root.querySelector(sel); if (el) el.innerHTML = html; };
    set('[data-x-chips]', this.chips(DT, res, view)); set('[data-x-list]', this.list(DT, res, view));
    const c = root.querySelector('[data-z-fcount]'); if (c) c.textContent = this.found(DT);
    this.post(root, DT);
  },
  /* the visible title of a farm block: the bar on computers, the cover on phones */
  title(b) { return b && (DT.idea.phone() ? b.querySelector('.x-cover .dt-title') : b.querySelector('.x-bar__t')); },
  item(root, i, kind) {
    if (kind === 'more') {
      if (DT.idea.phone()) { const b = root.querySelectorAll('[data-x-block] .x-cover .dt-title')[i]; if (b) return b; }
      else { const b = this.title(root.querySelectorAll('[data-x-block]')[i]); if (b) return b; }
    }
    return root.querySelector('[data-x-chip]') || root.querySelector('[data-f-q]');
  },
  /* where things stick: the tabs under the site header, the strip under the tabs, the farm bars under the strip */
  stick(root, DT) {
    const I = DT.idea; const head = I.headH(); const tabs = root.querySelector('[data-z-tabs]'); const strip = root.querySelector('[data-x-mini]');
    const th = tabs ? tabs.offsetHeight : 0; const sh = strip && strip.getClientRects().length ? strip.offsetHeight : 0;
    const vb = document.querySelector('.vb'); let vbh = 0;
    if (vb && getComputedStyle(vb).display !== 'none') { const t = vb.getBoundingClientRect().top; if (t < window.innerHeight) vbh = window.innerHeight - t; }
    this._head = head; this._th = th; this._vb = vbh; this._stick = head + th + sh;
    const s = root.style; s.setProperty('--z-head', `${head}px`); s.setProperty('--z-tabsh', `${th}px`); s.setProperty('--z-top', `${head + th}px`);
    s.setProperty('--z-vb', `${Math.round(vbh)}px`); s.setProperty('--x-stick', `${this._stick - 1}px`);
  },
  /* the scroll position at which the tabs reach their place under the header (what sits under them starts there) */
  tabsY(root) { const sec = root.querySelector('#x-farms'); return sec ? Math.max(0, sec.getBoundingClientRect().bottom + window.scrollY - this._head) : window.scrollY; },
  /* the tabs and the strip are fixed once they reach their place; the farm being read is marked in the strip */
  spy(root, DT) {
    const I = DT.idea; const tabs = root.querySelector('[data-z-tabs]'); const sec = root.querySelector('#x-farms'); if (!tabs || !sec) return;
    const head = this._head || I.headH(); const th = this._th || tabs.offsetHeight;
    const tt = tabs.getBoundingClientRect().top; const fix = tt <= head + 0.5 && sec.getBoundingClientRect().bottom < tt - 0.5;
    const mini = root.querySelector('[data-x-mini]'); const area = root.querySelector('[data-z-area]'); let shown = false;
    /* the strip counts as fixed (with its search and «Arriba») from the moment the search row above it has gone under the tabs */
    if (mini && area && !this._tool) shown = area.getBoundingClientRect().bottom <= head + th + 1;
    tabs.classList.toggle('is-fix', fix); tabs.classList.toggle('is-low', fix && !shown);
    if (mini && shown !== mini.classList.contains('is-shown')) { mini.classList.toggle('is-shown', shown); this.stripArrows(root, DT); }
    if (this._tool) return;
    const blocks = [...root.querySelectorAll('[data-x-block]')]; if (!blocks.length) return;
    const stick = this._stick || head + th + 56; const phone = I.phone();
    if (!phone) blocks.forEach((b) => { const bar = b.querySelector('[data-x-bar]'); if (!bar) return; const bt = bar.getBoundingClientRect().top; const st = shown && bt <= stick + 1 && b.getBoundingClientRect().top < bt - 1; if (st !== bar.classList.contains('is-stuck')) bar.classList.toggle('is-stuck', st); });
    const line = stick + 90; let cur = blocks[0];
    blocks.forEach((b) => { if (b.getBoundingClientRect().top <= line) cur = b; });
    const id = cur.getAttribute('data-x-block'); if (id === this._cur) return; this._cur = id;
    root.querySelectorAll('[data-x-chip]').forEach((c) => {
      const is = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', is);
      if (is) { c.setAttribute('aria-current', 'true'); const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); if (cb.left < rb.left + 8 || cb.right > rb.right - 8) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - (phone ? 12 : 40), behavior: I.reduced() ? 'auto' : 'smooth' }); } else c.removeAttribute('aria-current');
    });
  },
  /* arrows on the strip on computers when the names do not fit; on every width a soft edge where more waits */
  stripArrows(root, DT) {
    const row = root.querySelector('[data-x-chips]'); const btns = [...root.querySelectorAll('[data-x-sc]')]; if (!row || btns.length < 2) return;
    const shown = !btns[0].hidden; const gap = parseFloat(getComputedStyle(row.parentElement).columnGap) || 0;
    const room = row.clientWidth + (shown ? btns.reduce((a, b) => a + b.offsetWidth + gap, 0) : 0);
    const over = !DT.idea.phone() && row.scrollWidth > room + 4;
    if (over !== shown) btns.forEach((b) => { b.hidden = !over; });
    const more = row.scrollWidth > row.clientWidth + 4;
    const l = more && row.scrollLeft >= 8; const r = more && row.scrollLeft + row.clientWidth <= row.scrollWidth - 8;
    row.classList.toggle('is-l', l); row.classList.toggle('is-r', r);
    btns[0].setAttribute('aria-disabled', String(!l)); btns[1].setAttribute('aria-disabled', String(!r));
  },
  /* phones: the row of tabs is cut through a tab at its right edge (about 60 % of it in view), whatever the width and the language, so
     it is plain that more tabs wait there (the tabs before it grow a little, all by the same amount) */
  fitTabs(root) {
    const list = root.querySelector('[data-z-tablist]'); if (!list) return; const tabs = [...list.querySelectorAll('[data-z-tab]')];
    tabs.forEach((t) => { t.style.minWidth = ''; }); if (!DT.idea.phone()) return;
    const W = list.clientWidth; const pad = parseFloat(getComputedStyle(list).paddingLeft) || 0; const w = tabs.map((t) => t.getBoundingClientRect().width);
    let x = pad; let i = 0; for (; i < w.length && x + w[i] <= W; i++) x += w[i];
    if (i >= w.length) return;
    const f = 0.6; let k = i; let sk = x; if (W - x < f * w[i]) { k = i - 1; sk = x - w[k]; } if (k < 1) return;
    const e = (W - sk - f * w[k]) / (k + f); if (!(e > 0.5)) return;
    tabs.forEach((t, j) => { t.style.minWidth = `${(w[j] + e).toFixed(1)}px`; });
  },
  tabsFade(root) {
    const t = root.querySelector('[data-z-tablist]'); if (!t) return; const more = t.scrollWidth > t.clientWidth + 4;
    t.classList.toggle('is-r', more && t.scrollLeft + t.clientWidth < t.scrollWidth - 6); t.classList.toggle('is-l', more && t.scrollLeft > 6);
  },
  watchStrip(root, DT) {
    if (this._ro) this._ro.disconnect(); this._ro = null;
    const row = root.querySelector('[data-x-chips]'); if (!row || typeof ResizeObserver === 'undefined') return;
    let t = 0; this._ro = new ResizeObserver(() => { if (t) return; t = requestAnimationFrame(() => { t = 0; if (root.isConnected) { this.stripArrows(root, DT); this.tabsFade(root); } }); });
    this._ro.observe(row); const tl = root.querySelector('[data-z-tablist]'); if (tl) this._ro.observe(tl);
  },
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
    const b = d.closest('[data-x-block]'); const bar = b && b.querySelector('[data-x-bar]'); const top = d.getBoundingClientRect().top;
    if (b && bar && (top < this._stick + bar.offsetHeight || top > window.innerHeight - 140)) window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + window.scrollY - this._stick), behavior: I.reduced() ? 'auto' : 'smooth' });
  },
  /* after the farms are drawn again (a search, a filter, «ver más»): measure and mark again */
  post(root, DT) {
    this._wide = null; this._ph = DT.idea.phone();
    this.fitTabs(root); this.stick(root, DT); this._cur = null; this.spy(root, DT); this.fold(root, DT); this.stripArrows(root, DT); this.tabsFade(root); this.watchStrip(root, DT);
  },
  /* a fresh page (mount, or the view switch that draws everything again): nothing is open */
  after(root, DT) {
    if (this._locked) { DT.herr.lock(false); this._locked = false; }
    this._open = null; this._tool = null; this._opener = null; this._y0 = null;
    this.post(root, DT);
  },
  /* ---------- the tabs and the panels ---------- */
  panel(root, k) { return root.querySelector(`[data-h-panel="${k}"]`); },
  syncFilters(root, on) {
    const tg = root.querySelector('[data-f-toggle]'); const p = root.querySelector('#dt-find-p');
    if (tg) tg.setAttribute('aria-expanded', String(on)); if (p) p.hidden = !on; DT.keep('fopen', on ? 1 : 0);
  },
  /* the selected tab (one tab stop: the selected one) and, on phones, the tab brought into the row's view */
  setTab(root, k) {
    let el = null;
    root.querySelectorAll('[data-z-tab]').forEach((b) => { const on = b.getAttribute('data-z-tab') === k; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; if (on) el = b; });
    const list = root.querySelector('[data-z-tablist]');
    if (el && list && list.scrollWidth > list.clientWidth + 4) {
      const lb = list.getBoundingClientRect(); const tb = el.getBoundingClientRect();
      if (tb.left < lb.left + 28 || tb.right > lb.right - 28) list.scrollTo({ left: Math.max(0, list.scrollLeft + (tb.left - lb.left) - (lb.width - tb.width) / 2), behavior: 'auto' });
    }
    this.tabsFade(root);
  },
  /* the farms come back in place of a tool */
  showFincas(root, DT) {
    const fin = root.querySelector('[data-z-fincas]'); if (fin) fin.hidden = false; this._tool = null;
    this.setTab(root, 'fincas'); if (this._locked) { DT.herr.lock(false); this._locked = false; }
    this.stick(root, DT);
  },
  /* an open card (filters, all farms) fits above the version bar and scrolls inside when it is long */
  place(root) {
    const k = this._open; if (!k || this._tool) return; const p = this.panel(root, k); if (!p) return;
    const floor = window.innerHeight - (this._vb || 0) - 12; const room = Math.floor(floor - p.getBoundingClientRect().top);
    p.style.maxHeight = `${Math.max(DT.idea.phone() ? 240 : 320, room)}px`;
  },
  open(root, DT, k, el, o = {}) {
    const H = DT.herr; const I = DT.idea; const p = this.panel(root, k); if (!p) return;
    /* a tab that is already open keeps the focus where it is; a link to it from elsewhere takes the focus into it */
    if (this._open === k) { if (!o.keep && !(el && el.matches && el.matches('[data-z-tab]'))) H.focus(p); return; }
    const tool = this.TOOLS.includes(k); const wasTool = !!this._tool;
    if (this._open) this.close(root, DT, { focus: false, swap: true });
    if (tool) {
      /* where the farms were being read, to come back to it (kept across a lot page opened from the tool) */
      if (!wasTool) { if (this._y0 == null) this._y0 = window.scrollY; DT.keep('zy0', this._y0); }
      const fin = root.querySelector('[data-z-fincas]'); if (fin) fin.hidden = true;
      p.querySelector('[data-z-pbody]').innerHTML = H.body(k, this);
      p.hidden = false; p.scrollTop = 0; this._tool = k; this.setTab(root, k); this.stick(root, DT);
      DT.jump(this.tabsY(root));
      if (I.phone() && !this._locked) { H.lock(true); this._locked = true; }
    } else {
      if (wasTool) { this.showFincas(root, DT); this._y0 = null; DT.keep('zy0', null); }
      /* where the buyer was, read before the card shows: a card that opens above what is in view makes the browser move the
         page down by its height to keep that in place, and coming back to that moved spot would land a card's height too low */
      const y0 = window.scrollY;
      if (k === 'buscar') { this.syncFilters(root, true); const c = root.querySelector('[data-z-fcount]'); if (c) c.textContent = this.found(DT); }
      else p.querySelector('[data-z-pbody]').innerHTML = H.body(k, this);
      p.hidden = false; p.scrollTop = 0; p.style.maxHeight = '';
      root.querySelectorAll(`[data-h-open="${k}"]:not([role=tab])`).forEach((b) => b.setAttribute('aria-expanded', 'true'));
      /* the card opens under its button: bring the search row (or the strip) up under the tabs when it would not fit */
      this.stick(root, DT); const y = window.scrollY; let to = null;
      if (k === 'buscar') { const r = p.getBoundingClientRect(); if (I.phone() || r.bottom > window.innerHeight - (this._vb || 0) - 8) to = this.tabsY(root); }
      else { const area = root.querySelector('[data-z-area]'); if (area) to = area.getBoundingClientRect().bottom + y - this._head - this._th; }
      if (to != null && Math.abs(to - y) > 2) { if (this._y0 == null) this._y0 = y0; DT.jump(to); }
    }
    this._open = k;
    this._opener = (el && el.matches && el.matches('[data-h-open]') && !p.contains(el) ? el : null) || root.querySelector(`[data-z-tab="${k}"]`) || root.querySelector(`[data-x-mini] [data-h-open="${k}"]`) || root.querySelector(`[data-h-open="${k}"]`);
    this.spy(root, DT); this.place(root);
    if (!o.keep) H.focus(p);
  },
  close(root, DT, o = {}) {
    const k = this._open; if (!k) return; const p = this.panel(root, k); const tool = this.TOOLS.includes(k);
    if (p) { p.hidden = true; p.style.maxHeight = ''; }
    if (k === 'buscar') this.syncFilters(root, false);
    else { const b = p && p.querySelector('[data-z-pbody]'); if (b) b.innerHTML = ''; }
    if (!tool) root.querySelectorAll(`[data-h-open="${k}"]:not([role=tab])`).forEach((b) => b.setAttribute('aria-expanded', 'false'));
    this._open = null; let opener = this._opener; this._opener = null;
    /* a button in the tool that goes back to the farms («Volver a las fincas», «Seguir eligiendo»: the kit passes it as o.via)
       hands the focus to the Fincas tab, the one now selected; Escape gives it back to the tool's own tab */
    if (tool && o.via) opener = root.querySelector('[data-z-tab="fincas"]') || opener;
    if (o.swap) return;
    if (tool) this.showFincas(root, DT);
    /* back where the buyer was before the panel moved the page, unless they chose somewhere to go */
    const y0 = this._y0; this._y0 = null; if (tool && !o.keepY) DT.keep('zy0', null);
    if (y0 != null && !o.stay && (o.focus !== false || o.restore)) DT.jump(y0);
    this.spy(root, DT);
    if (o.focus !== false && opener && document.contains(opener)) try { opener.focus({ preventScroll: true }); } catch (e) {}
  },
  /* the arrow keys move along the tabs and show each one (the focus stays on the tab) */
  arrow(root, DT, tab, key) {
    const tabs = [...root.querySelectorAll('[data-z-tab]')]; const i = tabs.indexOf(tab); if (i < 0) return;
    const j = key === 'Home' ? 0 : key === 'End' ? tabs.length - 1 : (i + (key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    const nt = tabs[j]; const k = nt.getAttribute('data-z-tab');
    if (k === 'fincas') { if (this._tool) this.close(root, DT, { focus: false, restore: true }); else this.setTab(root, 'fincas'); }
    else this.open(root, DT, k, nt, { keep: true });
    DT.idea.focus(nt);
  },
  /* back up to the title of the store, with the tabs and the search under it */
  up(root, DT) {
    const I = DT.idea; if (this._open) this.close(root, DT, { focus: false, stay: true });
    const sec = root.querySelector('#x-farms'); const h = sec && sec.querySelector('.dt-phead .dt-title'); if (!sec) return;
    window.scrollTo({ top: Math.max(0, sec.getBoundingClientRect().top + window.scrollY - I.headH()), behavior: I.reduced() ? 'auto' : 'smooth' });
    if (h) { h.setAttribute('tabindex', '-1'); I.focus(h); }
  },
  mount(root, DT) {
    const I = DT.idea; const H = DT.herr; this._root = root; this.after(root, DT);
    const smooth = () => (I.reduced() ? 'auto' : 'smooth');
    const select = (id) => {
      if (this._open) this.close(root, DT, { focus: false });
      const res = this.res(DT); const i = res.findIndex((r) => r.g.id === id); if (i < 0) return;
      DT.keep('sel', id);
      if (I.F.upTo(i, I.F.size(this))) this.fill(root, DT);
      const b = root.querySelector(`#x-f-${CSS.escape(id)}`); if (!b) return;
      this.stick(root, DT);
      window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + window.scrollY - this._stick), behavior: smooth() });
      I.focus(this.title(b));
    };
    I.wire(root, this, { select, onResize: () => {
      this.fold(root, DT); this.fitTabs(root); this.stick(root, DT); this.stripArrows(root, DT); this.tabsFade(root); this.place(root);
      /* a tool on a phone has its own scroll and holds the page still; on wider screens the page scrolls. Either way the tool
         stays right under the tabs when the page is held still or let go (the title above them changes height with the width,
         so the old spot would cut the tool's top off) */
      if (this._tool) { const ph = I.phone(); if (ph && !this._locked) { H.lock(true); this._locked = true; } else if (!ph && this._locked) { H.lock(false); this._locked = false; DT.jump(this.tabsY(root)); } if (ph) DT.jump(this.tabsY(root)); }
      const ph = I.phone(); if (ph !== this._ph) { this._ph = ph; if (!this._tool && String(DT.kept('sort', 'rec')) !== 'rec') { this.fill(root, DT); return; } }
      this.spy(root, DT);
    } });
    this._hoff = H.wire(root, this, {
      open: (k, el) => {
        /* I.F.wire has already flipped the filters button: follow it */
        if (k === 'buscar' && el && el.hasAttribute('data-f-toggle')) { if (el.getAttribute('aria-expanded') === 'true') this.open(root, DT, 'buscar', el); else if (this._open === 'buscar') this.close(root, DT, { stay: true }); return; }
        if (k === 'fincas' && this._open === 'fincas' && el && el.closest('[data-x-mini]')) { this.close(root, DT); return; }
        this.open(root, DT, k, el);
      },
      close: (o) => this.close(root, DT, o),
      jump: (id) => select(id),
      changed: () => {}
    });
    this._onClick = (e) => {
      const t = e.target; if (!(t instanceof Element)) return;
      const zt = t.closest('[data-z-tab="fincas"]'); if (zt && root.contains(zt)) { if (this._tool) this.close(root, DT, { focus: false, restore: true }); else this.setTab(root, 'fincas'); I.focus(zt); return; }
      const st = t.closest('[data-x-story]'); if (st && root.contains(st)) { e.preventDefault(); this.story(root, DT, st.getAttribute('data-x-story')); return; }
      const sc = t.closest('[data-x-sc]'); if (sc && root.contains(sc)) { if (sc.getAttribute('aria-disabled') === 'true') return; const row = root.querySelector('[data-x-chips]'); if (row) row.scrollBy({ left: Number(sc.getAttribute('data-x-sc')) * Math.max(200, row.clientWidth * 0.7), behavior: smooth() }); return; }
      if (t.closest('[data-x-find]')) {
        if (this._open) this.close(root, DT, { focus: false, stay: true });
        window.scrollTo({ top: this.tabsY(root), behavior: smooth() }); I.focus(root.querySelector('[data-f-q]')); return;
      }
      if (t.closest('[data-h-up]')) { e.preventDefault(); this.up(root, DT); return; }
      if (t.closest('[data-z-done]')) {
        this.close(root, DT, { focus: false, stay: true }); this.stick(root, DT);
        const first = root.querySelector('[data-x-block]'); if (first) window.scrollTo({ top: Math.max(0, first.getBoundingClientRect().top + window.scrollY - this._stick), behavior: smooth() });
        I.focus(first ? this.title(first) : root.querySelector('[data-f-clear="res"]')); return;
      }
      if (t.closest('[data-f-k],[data-f-clear]')) { const c = root.querySelector('[data-z-fcount]'); if (c) c.textContent = this.found(DT); }
    };
    this._onChange = (e) => {
      const s = e.target.closest && e.target.closest('[data-x-sort]'); if (!s) return;
      DT.keep('sort', s.value); this.fill(root, DT);
      const said = root.querySelector('[data-x-said]'); if (said) said.textContent = I.T(`Lots sorted: ${s.options[s.selectedIndex].text}`, `Lotes ordenados: ${s.options[s.selectedIndex].text}`);
    };
    this._onRowScroll = (e) => { const t = e.target; if (!t || !t.matches) return; if (t.matches('[data-x-chips]')) this.stripArrows(root, DT); else if (t.matches('[data-z-tablist]')) this.tabsFade(root); };
    /* the arrow keys on the tabs belong to the tabs: they stop here, before the prototype's version bar (which listens on
       the document and would switch to another version) */
    this._onTabKey = (e) => {
      const t = e.target; if (!(t instanceof Element) || !t.matches('[data-z-tab]') || !/^(ArrowLeft|ArrowRight|Home|End)$/.test(e.key)) return;
      e.preventDefault(); e.stopPropagation(); this.arrow(root, DT, t, e.key);
    };
    this._onKey = (e) => {
      if (!root.isConnected) return;
      if (e.key === 'Escape' && this._open) { if (document.querySelector('.dt-layer') || document.documentElement.classList.contains('dt-lock')) return; e.preventDefault(); this.close(root, DT); }
    };
    /* every «Ver lotes» (the hero, the site menu, its photo card): land on the first farm right under the tabs and the strip, so its lots are not hidden */
    this._onHero = (e) => {
      const a = e.target.closest && e.target.closest('a[href="#dt-lots"]'); if (!a || !root.isConnected) return;
      const b = root.querySelector('[data-x-block]'); const card = b && b.querySelector('[data-lotcard]'); if (!card) return;
      e.preventDefault(); e.stopPropagation(); if (!a.closest('.dt-hero')) ['JMB_close', 'JMT_close'].forEach((f) => { if (typeof window[f] === 'function') try { window[f](); } catch (er) {} }); if (this._open) this.close(root, DT, { focus: false, stay: true });
      this.stick(root, DT);
      const target = I.phone() ? card.getBoundingClientRect().top + window.scrollY - this._stick - 10 : b.getBoundingClientRect().top + window.scrollY - this._stick;
      window.scrollTo({ top: Math.max(0, target), behavior: smooth() });
      I.focus(card);
    };
    root.addEventListener('click', this._onClick); root.addEventListener('change', this._onChange); root.addEventListener('scroll', this._onRowScroll, { capture: true, passive: true }); root.addEventListener('keydown', this._onTabKey);
    document.addEventListener('click', this._onHero, true); document.addEventListener('keydown', this._onKey);
    let tick = 0;
    this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
    window.addEventListener('scroll', this._onScroll, { passive: true });
    /* the tab names use a web font: fit the row again once it is in */
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (root.isConnected && this._root === root) { this.fitTabs(root); this.tabsFade(root); } });
    /* back from a lot opened inside a tool: the tool opens again, and «Volver a las fincas» still knows where the farms were */
    const again = H.resume();
    if (again) requestAnimationFrame(() => {
      if (!root.isConnected || this._open) return;
      const y0 = DT.kept('zy0', null); if (this.TOOLS.includes(again) && y0 !== null && y0 !== '' && !isNaN(Number(y0))) this._y0 = Number(y0);
      this.open(root, DT, again);
    });
  },
  unmount() {
    const r = this._root; const H = DT.herr;
    if (r && this._open) this.close(r, DT, { focus: false, stay: true, keepY: true });
    if (this._locked) { H.lock(false); this._locked = false; }
    H.lock.reset();
    DT.idea.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); this._onScroll = null;
    if (this._onHero) document.removeEventListener('click', this._onHero, true); this._onHero = null;
    if (this._onKey) document.removeEventListener('keydown', this._onKey); this._onKey = null;
    if (this._hoff) this._hoff(); this._hoff = null;
    if (this._ro) this._ro.disconnect(); this._ro = null;
    if (r) { r.removeEventListener('click', this._onClick); r.removeEventListener('change', this._onChange); r.removeEventListener('scroll', this._onRowScroll, { capture: true }); r.removeEventListener('keydown', this._onTabKey); }
    this._root = null;
  }
});
