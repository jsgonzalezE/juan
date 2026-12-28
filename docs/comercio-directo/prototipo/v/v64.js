/* v64 · Paneles en la página (form 4.14, on top of 4.10). One bar with two rows stays fixed under the site header: row 1 the
   search and the store's tools (icon and name), row 2 the strip of farms. A tool opens its panel inside the page, right under
   the bar, and pushes the farms down like an accordion: no layer over the page, no dimming, a «Cerrar» at its foot. On
   computers the panel stops short enough for the first farm's bar to peek out under it, and the comparison uses small photos
   so its prices and kilos show without scrolling the panel. With a phone grid «Fincas» is a wide tile closing the third row.
   Phones: row 1 is the search and a «Funciones» button; under it a grid of icon tiles (three per row) that folds and unfolds
   in place (and drops down under row 1 once you have scrolled past it); row 2 the strip. A panel opens under the bar while the
   tiles shrink to one row you swipe.
   Closing a panel takes the buyer back to where they were reading, also after a lot opened from it; «Encuentra» brings its
   suggested lots into view once its three questions have an answer.
   The farms are 4.10's: on computers a shop grid by farm with its fixed bar, sort, story; on phones the cover first and its
   lots in a row. Every buyable lot carries a «Comparar» check (DT.herr). */
DT.register({
  id: 'v64', n: '4.14', lotPage: true, defView: 'farm',
  name: { es: 'Paneles en la página', en: 'Panels in the page' },
  idea: { es: 'En la computadora, una barra fija de dos filas: buscador y funciones con ícono y nombre, y la tira de fincas. Cada función abre su panel ahí debajo y corre las fincas hacia abajo. En el celular, «Funciones» abre una cuadrícula de íconos.', en: 'On the computer, one fixed bar with two rows: the search and the tools with icon and name, then the strip of farms. Each tool opens its panel right below and pushes the farms down. On the phone, «Tools» opens a grid of icons.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  /* six farms at a time on phones (as v34), ten on wider screens */
  pageSize() { return DT.idea.phone() ? 6 : 10; },
  css: `
.V{overflow-anchor:none}
.V .x-pick{padding-bottom:22px}
/* the how-to-buy card sits inside the bar's reach, so the bar stays until the end of the store */
.V .z-how{padding-top:52px}
@media (max-width:767px){.V .z-how{padding-top:38px}}
/* ================= the bar: two rows that stay fixed under the site header (computers and tablets) ================= */
.V .z-wrap{margin-top:20px}
.V .z-bar{position:sticky;top:var(--z-head,80px);z-index:30;margin:0 -16px;padding:0 16px;transition:background-color .15s,box-shadow .15s}
.V .z-wrap.is-stuck .z-bar{background:rgba(255,255,255,.97);box-shadow:0 1px 0 var(--line),0 8px 22px rgba(22,21,19,.08);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.V .z-bin{display:grid;grid-template-columns:minmax(180px,280px) minmax(0,1fr);gap:8px 0;max-width:1200px;margin:0 auto;padding:8px 0}
/* row 1 is one white card: the search and the tools */
.V .z-bin::before{content:"";grid-column:1 / -1;grid-row:1;border:1px solid var(--line-2);border-radius:18px;background:#fff;box-shadow:0 6px 20px rgba(22,21,19,.06)}
.V .z-wrap.is-stuck .z-bin::before{box-shadow:none}
.V .z-r1{grid-column:1;grid-row:1;position:relative;z-index:1;display:flex;align-items:center;gap:6px;min-width:0;padding:6px 0 6px 6px}
.V .z-r1 .dt-find__q{flex:1 1 auto;min-width:0;max-width:none}
.V .z-r1 .dt-find__in{height:44px;background:var(--paper);border-color:transparent}
.V .z-r1 .dt-find__in:focus{background:#fff;border-color:var(--ink)}
.V .z-more,.V .z-sc{display:none}
.V .z-fns{grid-column:2;grid-row:1;position:relative;z-index:1;display:flex;align-items:center;gap:2px;min-width:0;padding:6px 6px 6px 10px;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain}
.V .z-fns::-webkit-scrollbar{display:none}
.V .z-fns>:first-child{margin-left:auto}
.V .z-fns.is-r{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 24px),transparent 100%);mask-image:linear-gradient(90deg,#000 calc(100% - 24px),transparent 100%)}
.V .z-fns.is-l{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 24px);mask-image:linear-gradient(90deg,transparent 0,#000 24px)}
.V .z-fns.is-l.is-r{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 24px,#000 calc(100% - 24px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 24px,#000 calc(100% - 24px),transparent 100%)}
.V .z-sep{flex:none;width:1px;height:28px;margin:0 4px;background:var(--line-2)}
.V .z-fn{position:relative;flex:none;display:inline-flex;align-items:center;gap:6px;height:44px;padding:0 9px;border-radius:12px;font:500 13px/1.1 Poppins,sans-serif;color:var(--ink);white-space:nowrap;transition:background-color .15s,color .15s}
.V .z-fn:hover{background:var(--paper)}
.V .z-fn[aria-expanded=true]{background:var(--ink);color:#fff}
.V .z-fn__ic{position:relative;display:grid;place-items:center;flex:none}
.V .z-fn__ic .h-ico{width:21px;height:21px}
.V .z-fn .h-badge,.V .z-fn .dt-find__n{position:absolute;top:-9px;left:10px;min-width:18px;height:18px;padding:0 4px;border:2px solid #fff;box-sizing:content-box;font-size:11px}
.V .z-fn .dt-find__n{display:inline-grid;place-items:center;border-radius:999px;background:var(--ink);color:#fff;font:600 11px/1 Poppins,sans-serif}
.V .z-fn .dt-find__n[hidden],.V .z-fn .h-badge[hidden]{display:none}
.V .z-fn__ic:has(>.h-badge:not([hidden])),.V .z-fn__ic:has(>.dt-find__n:not([hidden])){margin-right:14px}
.V .z-fn[aria-expanded=true] .dt-find__n,.V .z-fn[aria-expanded=true] .h-badge{border-color:var(--ink);background:#fff;color:var(--ink)}
.V .z-fn:focus-visible,.V .z-more:focus-visible,.V .z-sc:focus-visible{outline:2px solid var(--ink);outline-offset:1px}
/* row 2: the strip of farms */
.V .z-strip{grid-column:1 / -1;grid-row:2;display:flex;align-items:center;gap:6px;min-width:0}
.V .x-minirow{flex:1 1 auto;display:flex;gap:6px;min-width:0;overflow-x:auto;scrollbar-width:none;padding:2px;scroll-padding:0 8px}
.V .x-minirow::-webkit-scrollbar{display:none}
.V .x-chip{flex:none;display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 14px 0 4px;border:1px solid var(--line-2);border-radius:999px;background:#fff;font:500 12.5px/1.2 Poppins,sans-serif;color:var(--ink-2);white-space:nowrap;transition:background-color .2s,color .2s,border-color .2s}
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
.V .z-sbtn{position:relative;flex:none;display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 14px 0 11px;border-radius:999px;background:var(--paper);font:500 12.5px/1 Poppins,sans-serif;color:var(--ink);white-space:nowrap;transition:background-color .15s,color .15s}
.V .z-sbtn::after{content:"";position:absolute;left:0;right:0;top:50%;height:44px;transform:translateY(-50%)}
.V .z-sbtn .h-ico{width:18px;height:18px}
.V .z-sbtn:hover{background:var(--sand)}
.V .z-sbtn[aria-expanded=true]{background:var(--ink);color:#fff}
.V .z-up{background:#fff;border:1px solid var(--line-2)}
.V .z-wrap:not(.is-stuck) .z-up{display:none}
/* ================= the panels: inside the page, right under the bar; the farms move down ================= */
.V .z-pnls{position:relative;z-index:2}
.V .z-pnl{display:flex;flex-direction:column;margin-top:10px;max-height:var(--z-pmax,560px);background:#fff;border:1px solid var(--line-2);border-radius:18px;box-shadow:0 16px 36px rgba(22,21,19,.11);overflow:hidden}
.V .z-pnl[hidden]{display:none}
.V .z-pnl__in{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;padding:22px 26px 20px}
.V .z-pnl .h-b>:not(.h-ph){max-width:1080px}
.V .z-pnl[data-h-panel=comparar] .h-b>*,.V .z-pnl[data-h-panel=fincas] .h-b>*{max-width:none}
.V .z-pnl .dt-find__panel{margin:0;padding:0;background:none;gap:18px 40px}
.V .z-done{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding-top:4px}
.V .z-done p{font:500 13px/1.4 Poppins,sans-serif;color:var(--ink)}
.V .z-pfoot{flex:none;display:flex;align-items:center;justify-content:space-between;gap:10px 16px;padding:9px 12px 9px 26px;border-top:1px solid var(--line);background:var(--paper)}
.V .z-pfoot__t{display:inline-flex;align-items:center;gap:7px;font:400 12.5px/1.35 Poppins,sans-serif;color:var(--ink-3)}
.V .z-pfoot__t .dt-ico{width:15px;height:15px}
.V .z-pclose{background:#fff}
.V .z-pclose .h-ico{width:16px;height:16px}
/* in the page the comparison opens with small photos, so the prices and kilos show without scrolling the panel */
@media (min-width:768px){
  .V .z-pnl .h-cc--lot{display:grid;grid-template-columns:76px minmax(0,1fr);grid-auto-rows:min-content;column-gap:14px;row-gap:3px;align-content:start}
  .V .z-pnl .h-cc--lot>.h-cimg{grid-row:1 / span 4;aspect-ratio:1;margin:0}
  .V .z-pnl .h-cc--lot>:not(.h-cimg){grid-column:2;min-width:0}
  .V .z-pnl .h-cc--lot .h-cact{margin-top:4px}
  .V .z-pnl .h-cc--slot{grid-auto-flow:column;justify-content:center;gap:10px;padding:14px 12px}
}
@media (prefers-reduced-motion:no-preference){
  .V .z-pnl.is-in{animation:z-drop .22s ease-out}
  @keyframes z-drop{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
}
/* under the bar: the view, the sort, what the search found, the price note */
.V .z-view{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:16px}
.V .z-view__a{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px}
.V .z-view .dt-find__sum{flex:1 1 100%}
.V .z-view .dt-find__sum:not(.is-on){display:none}
.V .z-view .dt-find__sum.is-on{margin-top:0}
.V .z-view .dt-lotsnote{flex:1 1 100%}
/* tablets and small computers: the tools are an icon over a short name, in a row that slides when it does not fit */
@media (min-width:768px) and (max-width:1279px){
  .V .z-bin{grid-template-columns:minmax(150px,230px) minmax(0,1fr)}
  .V .z-fn{flex-direction:column;justify-content:center;gap:4px;height:54px;min-width:60px;padding:2px 7px;font-size:11.5px}
  .V .z-fn .h-badge,.V .z-fn .dt-find__n{left:auto;right:-22px;top:-8px}
  .V .z-fn__ic:has(>.h-badge:not([hidden])),.V .z-fn__ic:has(>.dt-find__n:not([hidden])){margin-right:0}
  .V .z-sep{height:36px}
}
/* narrow tablets: a shorter search and «Cómo comprar» on two lines, so the eight tools fit without sliding */
@media (min-width:768px) and (max-width:979px){
  .V .z-bin{grid-template-columns:minmax(140px,176px) minmax(0,1fr)}
  .V .z-fns{padding-left:6px}
  .V .z-fn{min-width:56px;padding:2px 5px;white-space:normal;text-align:center}
  .V .z-fn__t{max-width:66px;line-height:1.05}
  .V .z-sep{margin:0 2px}
}
@media (min-width:1600px){.V .z-bin{grid-template-columns:minmax(200px,340px) minmax(0,1fr)}}
/* ================= phones: row 1 search + «Funciones», the tiles under it, row 2 the strip ================= */
@media (max-width:767px){
  .V .z-wrap{margin-top:14px}
  .V .z-bar,.V .z-bin{display:contents}
  .V .z-bin::before{content:none}
  .V .z-r1{position:sticky;top:var(--z-head,88px);z-index:33;margin:0 -16px;padding:6px 12px;background:#fff}
  .V .z-wrap.is-stuck .z-r1{box-shadow:0 1px 0 var(--line)}
  .V .z-r1 .dt-find__q>.dt-ico{left:12px;width:17px;height:17px;margin-top:-8.5px}
  .V .z-r1 .dt-find__in{height:44px;padding:0 10px 0 36px;font-size:16px}
  .V .z-r1 .dt-find__q:has(.dt-find__x:not([hidden])) .dt-find__in{padding-right:40px}
  .V .z-r1 .dt-find__x{right:2px;width:40px;height:40px;margin-top:-20px}
  .V .z-more{position:relative;flex:none;display:inline-flex;align-items:center;gap:6px;height:44px;padding:0 10px 0 11px;border:1px solid var(--line-2);border-radius:12px;background:#fff;font:500 13px/1 Poppins,sans-serif;color:var(--ink);white-space:nowrap}
  .V .z-more .z-gico{width:19px;height:19px;stroke-width:1.6}
  .V .z-more>.dt-ico:last-child{width:15px;height:15px}
  .V .z-more[aria-expanded=true]>.dt-ico:last-child{transform:rotate(180deg)}
  .V .z-sc{position:relative;flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:var(--paper);color:var(--ink)}
  .V .z-sc:has(>.h-badge[hidden]){display:none}
  .V .z-sc .h-ico{width:21px;height:21px}
  .V .z-sc .h-badge{position:absolute;top:-5px;right:-5px;border:2px solid #fff;box-sizing:content-box;min-width:16px;height:16px;padding:0 3px}
  .V .z-sc[aria-expanded=true]{background:var(--ink);color:#fff}
  /* the tiles: three per row, in place under row 1 */
  .V .z-fns{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:0;padding:6px 0 10px;overflow:visible}
  .V .z-fns>:first-child{margin-left:0}
  .V .z-sep{display:none}
  .V .z-fn{flex-direction:column;justify-content:center;gap:5px;height:auto;min-height:62px;padding:8px 4px 7px;border:1px solid var(--line-2);border-radius:14px;background:#fff;font-size:11.5px;line-height:1.15;white-space:normal;text-align:center}
  .V .z-fn:hover{background:#fff}
  .V .z-fn__ic .h-ico{width:22px;height:22px}
  .V .z-fn[aria-expanded=true]{background:var(--ink);border-color:var(--ink);color:#fff}
  .V .z-fn .h-badge,.V .z-fn .dt-find__n{left:auto;top:-8px;right:-21px;min-width:14px;height:16px;padding:0 3px;line-height:16px}
  .V .z-fn__ic:has(>.h-badge:not([hidden])),.V .z-fn__ic:has(>.dt-find__n:not([hidden])){margin-right:0}
  /* «Fincas» closes the grid as a wide tile, so the three rows are full */
  .V .z-wrap:not(.is-pnl) .z-fns>[data-h-open=fincas]{grid-column:span 2;flex-direction:row;gap:9px}
  .V .z-wrap.is-fold .z-fns{display:none}
  /* once row 1 is fixed, «Funciones» drops the tiles under it */
  .V .z-wrap.is-drop .z-fns{position:sticky;top:calc(var(--z-head,88px) + var(--z-r1h,56px));z-index:32;display:grid;margin:0 -16px;padding:6px 12px 12px;background:#fff;box-shadow:0 1px 0 var(--line),0 16px 24px -14px rgba(22,21,19,.3)}
  /* with a panel open: the tiles shrink to one row you swipe */
  .V .z-wrap.is-pnl .z-fns{position:sticky;top:calc(var(--z-head,88px) + var(--z-r1h,56px));z-index:32;display:flex;gap:4px;margin:0 -16px;padding:2px 12px 6px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;background:#fff}
  .V .z-wrap.is-pnl .z-fn{flex:none;min-width:68px;min-height:54px;padding:5px 6px 4px;border-color:transparent;background:var(--paper);gap:3px;font-size:11px}
  .V .z-wrap.is-pnl .z-fn[aria-expanded=true]{background:var(--ink);color:#fff}
  .V .z-wrap.is-pnl .z-fn__ic .h-ico{width:20px;height:20px}
  .V .z-wrap.is-pnl .z-fn .h-badge,.V .z-wrap.is-pnl .z-fn .dt-find__n{top:-6px;right:-20px}
  /* row 2: the strip, fixed under row 1 (and under the tiles while they are dropped or in a row) */
  .V .z-strip{position:sticky;top:calc(var(--z-head,88px) + var(--z-r1h,56px));z-index:31;gap:4px;margin:0 -16px;padding:3px 12px 6px;background:#fff}
  .V .z-wrap.is-drop .z-strip,.V .z-wrap.is-pnl .z-strip{top:calc(var(--z-head,88px) + var(--z-r1h,56px) + var(--z-fh,0px))}
  .V .z-wrap.is-stuck .z-strip{box-shadow:0 1px 0 var(--line),0 8px 16px -10px rgba(22,21,19,.22)}
  .V .x-minirow{gap:5px;margin-left:-2px}
  .V .x-chip{height:40px;padding:0 12px 0 4px;font-size:12px}
  .V .x-chip .dt-photo{width:30px;height:30px}
  .V .z-sbtn{padding:0 11px 0 9px;font-size:12px;gap:5px}
  .V .z-up{width:40px;padding:0;justify-content:center}
  .V .z-up .z-sbtn__t{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .V .z-pnl{margin-top:8px;border-radius:16px;box-shadow:0 12px 26px rgba(22,21,19,.14)}
  .V .z-pnl__in{padding:14px 14px 16px}
  /* the comparison keeps small photos here too, so the prices show in the panel without scrolling */
  .V .z-pnl .h-cc--lot>.h-cimg{width:72px;aspect-ratio:1}
  .V .z-pfoot{padding:7px 8px 7px 14px}
  .V .z-pfoot__t{font-size:12px}
  .V .z-view{margin-top:12px;gap:10px}
  .V .z-view__a{flex:1 1 100%}
  .V .z-view .dt-view{display:flex;width:100%}
  .V .z-view .dt-view__l{display:none}
  .V .z-view .dt-view>button{flex:1}
}
@media (max-width:359px){.V .z-more{padding:0 8px}.V .z-more>span{font-size:12.5px}}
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
  .V .dt-wrap--wide,.V .z-bin{max-width:1400px}
  .V .z-pnl .h-b>:not(.h-ph){max-width:1240px}
  .V .x-fill:nth-child(5n+1){display:none}
  .V .x-fill:nth-child(5n+2){grid-column:span 4}
  .V .x-fill:nth-child(5n+3){grid-column:span 3}
  .V .x-fill:nth-child(5n+4){grid-column:span 2}
}
@media (min-width:768px) and (prefers-reduced-motion:no-preference){.V .x-bar__story .dt-ico{transition:transform .2s}}
@media (max-width:767px) and (prefers-reduced-motion:no-preference){.V .z-more>.dt-ico:last-child{transition:transform .2s}}
@media (prefers-reduced-motion:reduce){.V .z-bar,.V .z-fn,.V .z-sbtn,.V .x-chip{transition:none}}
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
      <p class="x-top"><a href="#x-farms" class="dt-link">${DT.icon('up')}${DT.esc(T('Back to the top', 'Volver arriba'))}</a></p>`;
  },
  /* how many farms and lots the filters leave, shown in the filters panel */
  found(DT) {
    const I = DT.idea; const T = I.T; const res = this.res(DT); const nl = res.reduce((a, r) => a + r.hit, 0); const view = I.view(this);
    return res.length ? T(`${res.length} ${I.noun(view, res.length)} · ${nl} ${nl === 1 ? 'lot' : 'lots'}`, `${res.length} ${I.noun(view, res.length)} · ${nl} ${nl === 1 ? 'lote' : 'lotes'}`) : T('No results', 'Sin resultados');
  },
  render(DT) {
    const I = DT.idea; const T = I.T; const H = DT.herr; const view = I.view(this); const res = this.res(DT);
    /* one search for the whole page: I.F.bar is drawn once and its pieces go where this form wants them */
    DT.keep('fopen', 0);
    const tpl = document.createElement('template'); tpl.innerHTML = I.F.bar(this).trim();
    const box = tpl.content.firstElementChild; const part = (sel) => { const el = box.querySelector(sel); return el ? el.outerHTML : ''; };
    const n = I.F.n(); const it = (k) => H.item(k);
    const fn = (k) => { const x = it(k); return `<button type="button" class="z-fn" data-h-open="${k}" aria-expanded="false" aria-controls="h-p-${k}"><span class="z-fn__ic">${x.ico}${k === 'comparar' ? H.badgeHtml('comparar') : ''}</span><span class="z-fn__t">${DT.esc(x.short)}</span></button>`; };
    const filters = `<button type="button" class="z-fn" data-f-toggle data-h-open="buscar" aria-expanded="false" aria-controls="h-p-buscar"><span class="z-fn__ic">${H.icon('filter')}<span class="dt-find__n" data-f-n${n ? '' : ' hidden'}>${n}</span></span><span class="z-fn__t">${DT.esc(T('Filters', 'Filtros'))}</span></button>`;
    const grid = '<svg class="dt-ico z-gico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/></svg>';
    const buscar = `<div class="h-b h-b--buscar" data-h-body="buscar">${H.head('buscar', { sub: T('Type in the search of the bar, or narrow the farms here.', 'Escribe en el buscador de la barra o acota las fincas aquí.') })}
      ${part('#dt-find-p')}
      <div class="z-done"><p role="status" data-z-fcount>${DT.esc(this.found(DT))}</p><button type="button" class="dt-btn dt-btn--sm" data-z-done>${DT.esc(T('See the farms', 'Ver las fincas'))}</button></div></div>`;
    const foot = (k) => { const cl = it(k).close || T('Close', 'Cerrar'); return `<div class="z-pfoot"><p class="z-pfoot__t">${DT.icon('chevd')}${DT.esc(T('The farms continue below.', 'Las fincas siguen aquí debajo.'))}</p><button type="button" class="dt-btn dt-btn--sm dt-btn--ghost z-pclose" data-h-close aria-label="${DT.esc(cl)}">${H.icon('up')}<span>${DT.esc(T('Close', 'Cerrar'))}</span></button></div>`; };
    const panels = H.KEYS.map((k) => `<section class="z-pnl" id="h-p-${k}" data-h-panel="${k}" aria-labelledby="h-t-${k}" hidden><div class="z-pnl__in h-scroll" data-z-pbody="${k}">${k === 'buscar' ? buscar : ''}</div>${foot(k)}</section>`).join('');
    return `
    <section class="dt-sec x-pick" id="x-farms">
      <div class="dt-wrap--wide">${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. The bar keeps the search, the tools and the farms at hand; each tool opens right under it.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. La barra tiene a mano el buscador, las funciones y las fincas; cada función se abre justo debajo.'))}</div>
      <div class="dt-find z-wrap" data-f data-z-wrap>
        <div class="z-bar" data-z-bar><div class="z-bin">
          <div class="z-r1" data-z-r1>
            ${part('.dt-find__q')}
            <button type="button" class="z-sc" data-h-open="comparar" aria-expanded="false" aria-controls="h-p-comparar">${H.icon('comparar')}<span class="dt-sr">${DT.esc(T('Compare', 'Comparar'))}</span>${H.badgeHtml('comparar')}</button>
            <button type="button" class="z-more" data-z-more aria-expanded="true" aria-controls="z-fns">${grid}<span>${DT.esc(T('Tools', 'Funciones'))}</span>${DT.icon('chevd')}</button>
          </div>
          <div class="z-fns" id="z-fns" data-z-fns role="group" aria-label="${DT.esc(T('Store tools', 'Funciones de la tienda'))}">${filters}<span class="z-sep" aria-hidden="true"></span>${['comparar', 'encuentra', 'escanea', 'diario', 'receta', 'comprar', 'fincas'].map(fn).join('')}</div>
          <nav class="x-mini z-strip" aria-label="${DT.esc(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}" data-x-mini>
            <button type="button" class="x-marr x-marr--prev" data-x-sc="-1" aria-label="${DT.esc(T('Previous farms', 'Fincas anteriores'))}" hidden>${DT.icon('arrow')}</button>
            <div class="x-minirow" data-x-chips>${this.chips(DT, res, view)}</div>
            <button type="button" class="x-marr" data-x-sc="1" aria-label="${DT.esc(T('More farms', 'Más fincas'))}" hidden>${DT.icon('arrow')}</button>
            <button type="button" class="z-sbtn" data-h-open="fincas" aria-expanded="false" aria-controls="h-p-fincas">${H.icon('fincas')}<span>${DT.esc(T('See all', 'Ver todas'))}</span></button>
            <button type="button" class="z-sbtn z-up" data-h-up>${H.icon('up')}<span class="z-sbtn__t">${DT.esc(T('Top', 'Arriba'))}</span></button>
          </nav>
        </div></div>
        <div class="z-pnls dt-wrap--wide" data-z-pnls>${panels}</div>
        <div class="z-view dt-wrap--wide"><div class="z-view__a">${part('.dt-view')}${this.sortCtl(DT)}</div>${part('[data-f-sum]')}${I.priceNote()}</div>
        <div class="dt-wrap--wide x-all" id="x-all" data-x-list>${this.list(DT, res, view)}</div>
        <div class="z-how">${DT.howCard()}</div>
      </div>
    </section>`;
  },
  fill(root, DT) {
    const I = DT.idea; const view = I.view(this); const res = this.res(DT);
    const set = (sel, html) => { const el = root.querySelector(sel); if (el) el.innerHTML = html; };
    set('[data-x-chips]', this.chips(DT, res, view)); set('[data-x-list]', this.list(DT, res, view));
    this.count(root, DT);
    this.after(root, DT);
  },
  count(root, DT) { const c = root.querySelector('[data-z-fcount]'); if (c) c.textContent = this.found(DT); },
  /* the visible title of a farm block: the bar on computers, the cover on phones */
  title(b) { return b && (DT.idea.phone() ? b.querySelector('.x-cover .dt-title') : b.querySelector('.x-bar__t')); },
  item(root, i, kind) {
    if (kind === 'more') {
      if (DT.idea.phone()) { const b = root.querySelectorAll('[data-x-block] .x-cover .dt-title')[i]; if (b) return b; }
      else { const b = this.title(root.querySelectorAll('[data-x-block]')[i]); if (b) return b; }
    }
    return root.querySelector('[data-x-chip]') || root.querySelector('[data-f-q]');
  },
  els(root) { return { wrap: root.querySelector('[data-z-wrap]'), bar: root.querySelector('[data-z-bar]'), r1: root.querySelector('[data-z-r1]'), fns: root.querySelector('[data-z-fns]'), strip: root.querySelector('[data-x-mini]'), more: root.querySelector('[data-z-more]'), list: root.querySelector('[data-x-list]') }; },
  vbTop() { const v = document.querySelector('.vb'); if (!v || getComputedStyle(v).display === 'none') return window.innerHeight; return Math.min(window.innerHeight, v.getBoundingClientRect().top); },
  /* where things stick: the bar under the site header, the farm bars under the bar. Phones: row 1, then the tiles while they
     are dropped or in a row, then the strip */
  stick(root, DT) {
    const I = DT.idea; const e = this.els(root); if (!e.wrap) return; const head = I.headH(); const phone = I.phone();
    const r1h = e.r1 ? e.r1.offsetHeight : 0; const sh = e.strip ? e.strip.offsetHeight : 0;
    const up = phone && e.fns && (e.wrap.classList.contains('is-drop') || e.wrap.classList.contains('is-pnl'));
    const fh = up ? e.fns.offsetHeight : 0;
    e.wrap.style.setProperty('--z-head', `${head}px`); e.wrap.style.setProperty('--z-r1h', `${r1h}px`); e.wrap.style.setProperty('--z-fh', `${fh}px`);
    this._head = head; this._stick = phone ? head + r1h + fh + sh : head + (e.bar ? e.bar.offsetHeight : 0);
    root.style.setProperty('--x-stick', `${this._stick - 1}px`);
  },
  /* the bar is "stuck" once the page has gone past its place; the farm being read is marked in the strip */
  spy(root, DT) {
    const I = DT.idea; const e = this.els(root); if (!e.wrap) return;
    const head = this._head || I.headH(); const stuck = e.wrap.getBoundingClientRect().top < head - 1;
    if (stuck !== e.wrap.classList.contains('is-stuck')) {
      e.wrap.classList.toggle('is-stuck', stuck); if (e.strip) e.strip.classList.toggle('is-shown', stuck);
      this.stick(root, DT); this.stripArrows(root, DT); this.toolsFade(root);
    }
    if (I.phone()) this.syncMore(root);
    const blocks = [...root.querySelectorAll('[data-x-block]')]; if (!blocks.length) return;
    const stick = this._stick || head + 110; const phone = I.phone();
    if (!phone) blocks.forEach((b) => { const bar = b.querySelector('[data-x-bar]'); if (!bar) return; const bt = bar.getBoundingClientRect().top; const st = stuck && bt <= stick + 1 && b.getBoundingClientRect().top < bt - 1; if (st !== bar.classList.contains('is-stuck')) bar.classList.toggle('is-stuck', st); });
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
  toolsFade(root) { const t = root.querySelector('[data-z-fns]'); if (!t) return; const over = t.scrollWidth > t.clientWidth + 4; t.classList.toggle('is-r', over && t.scrollLeft + t.clientWidth < t.scrollWidth - 6); t.classList.toggle('is-l', over && t.scrollLeft > 6); },
  watchStrip(root, DT) {
    if (this._ro) this._ro.disconnect(); this._ro = null;
    const row = root.querySelector('[data-x-chips]'); if (!row || typeof ResizeObserver === 'undefined') return;
    let t = 0; this._ro = new ResizeObserver(() => { if (t) return; t = requestAnimationFrame(() => { t = 0; if (root.isConnected) { this.stripArrows(root, DT); this.toolsFade(root); this.hint(root, DT); } }); });
    this._ro.observe(row); const tools = root.querySelector('[data-z-fns]'); if (tools) this._ro.observe(tools); const q = root.querySelector('[data-f-q]'); if (q) this._ro.observe(q);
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
  /* when the search field is narrow (phones, tablets): a short hint that fits (its label stays the full one) */
  hint(root, DT) { const q = root.querySelector('[data-f-q]'); if (q) q.placeholder = DT.idea.phone() || q.parentElement.offsetWidth < 236 ? DT.idea.T('Search', 'Buscar') : DT.idea.T('Search farm or coffee', 'Buscar finca o café'); },
  after(root, DT) {
    this._wide = null; this._ph = DT.idea.phone(); this._cur = null; this.hint(root, DT); this.syncMore(root);
    this.stick(root, DT); this.spy(root, DT); this.fold(root, DT); this.stripArrows(root, DT); this.toolsFade(root); this.watchStrip(root, DT);
    /* drawn again (the view switch) while a panel was open: it stays open, without moving the page */
    if (this._open) { const p = this.panel(root, this._open); if (p && p.hidden) { const k = this._open; const fs = this._fstate; this._open = null; this.open(root, DT, k, null, { silent: true }); this._fstate = fs; } }
  },
  /* ---------- «Funciones» on phones: the tiles fold and unfold in place, or drop under row 1 once it is fixed ---------- */
  syncMore(root) {
    const e = this.els(root); if (!e.wrap) return;
    e.wrap.classList.toggle('is-fold', !!this._fold);
    const up = e.wrap.classList.contains('is-drop') || e.wrap.classList.contains('is-pnl');
    let on = up || !this._fold;
    /* unfolded in their place but left behind above the fixed row once you read on: nothing shows, so «Funciones» offers
       to bring them (its arrow points down) instead of saying they are open */
    if (on && !up && e.fns && e.r1 && DT.idea.phone()) on = e.fns.getBoundingClientRect().bottom > e.r1.getBoundingClientRect().bottom + 12;
    if (e.more && e.more.getAttribute('aria-expanded') !== String(on)) e.more.setAttribute('aria-expanded', String(on));
  },
  /* the tiles drop under row 1 (or go back to their place): the farms in view do not move */
  drop(root, DT, on) {
    const e = this.els(root); if (!e.wrap || on === e.wrap.classList.contains('is-drop')) return;
    const t0 = e.list ? e.list.getBoundingClientRect().top : 0;
    e.wrap.classList.toggle('is-drop', on); this.syncMore(root); this.stick(root, DT);
    const d = e.list ? e.list.getBoundingClientRect().top - t0 : 0; if (Math.abs(d) > 0.5) DT.jump(window.scrollY + d);
    this._dropY = window.scrollY; this.spy(root, DT);
  },
  more(root, DT) {
    const I = DT.idea; const e = this.els(root); if (!e.wrap || !e.fns || !e.r1) return;
    if (this._open) { this.close(root, DT); I.focus(e.more); return; }
    if (e.wrap.classList.contains('is-drop')) { this.drop(root, DT, false); return; }
    const head = this._head || I.headH(); const home = e.wrap.getBoundingClientRect().top >= head - 1;
    if (!this._fold) {
      const fr = e.fns.getBoundingClientRect(); const r1b = e.r1.getBoundingClientRect().bottom;
      if (fr.top >= r1b - 1 && fr.top < this.vbTop() - 30) { this._fold = true; this.syncMore(root); this.stick(root, DT); this.spy(root, DT); } else this.drop(root, DT, true);
    } else if (home) { this._fold = false; this.syncMore(root); this.stick(root, DT); this.spy(root, DT); } else this.drop(root, DT, true);
  },
  /* ---------- the panels ---------- */
  panel(root, k) { return root.querySelector(`[data-h-panel="${k}"]`); },
  syncFilters(root, on) {
    const tg = root.querySelector('[data-f-toggle]'); const p = root.querySelector('#dt-find-p');
    if (tg) tg.setAttribute('aria-expanded', String(on)); if (p) p.hidden = !on; DT.keep('fopen', on ? 1 : 0);
  },
  /* as tall as fits between the bar and the version bar; on computers the first farm's bar still peeks out under it, so
     the buyer sees the farms waiting right below */
  size(root) {
    const k = this._open; const p = k && this.panel(root, k); const e = this.els(root); if (!p || !e.wrap) return;
    const phone = DT.idea.phone(); const pr = p.getBoundingClientRect(); const top = (this._head || DT.idea.headH()) + (pr.top - e.wrap.getBoundingClientRect().top);
    let keep = 10;
    if (!phone) { const b = root.querySelector('[data-x-block]'); keep = b ? Math.min(220, Math.max(84, b.getBoundingClientRect().top - pr.bottom + 58)) : 84; }
    const room = this.vbTop() - top - keep;
    p.style.setProperty('--z-pmax', `${Math.max(phone ? 240 : 320, Math.round(room))}px`);
  },
  /* phones: the open tool's tile is brought into the row */
  showTile(root, k) {
    const f = root.querySelector('[data-z-fns]'); const b = f && f.querySelector(`[data-h-open="${k}"]`); if (!b || !DT.idea.phone()) return;
    const fr = f.getBoundingClientRect(); const br = b.getBoundingClientRect();
    if (br.left < fr.left + 8 || br.right > fr.right - 8) f.scrollLeft += br.left - fr.left - (fr.width - br.width) / 2;
  },
  /* «Encuentra»: the panel is shorter than its questions and lots together, so once the three questions have an answer the
     suggested lots come up into view inside the panel (otherwise they wait below its edge, unseen) */
  reveal(root) {
    const p = this.panel(root, 'encuentra'); if (!p || p.hidden) return;
    const st = DT.kept('hfind', {}) || {}; if (!st.brew || !st.taste || !st.fmt) return;
    const box = p.querySelector('[data-z-pbody]'); const res = box && box.querySelector('[data-h-res]'); if (!res) return;
    const br = box.getBoundingClientRect(); const rr = res.getBoundingClientRect();
    if (rr.top < br.top + br.height * 0.55) return;
    box.scrollTo({ top: box.scrollTop + rr.top - br.top - 14, behavior: DT.idea.reduced() ? 'auto' : 'smooth' });
  },
  open(root, DT, k, el, o = {}) {
    const H = DT.herr; const I = DT.idea; const p = this.panel(root, k); const e = this.els(root); if (!p || !e.wrap) return;
    if (this._open === k) return;
    if (this._open) this.close(root, DT, { focus: false, swap: true });
    else { this._fstate = e.wrap.classList.contains('is-drop') ? 'drop' : 'place'; if (this._y0 == null && !o.silent) this._y0 = window.scrollY; }
    e.wrap.classList.remove('is-drop'); e.wrap.classList.add('is-pnl');
    if (k === 'buscar') { this.syncFilters(root, true); this.count(root, DT); }
    else p.querySelector('[data-z-pbody]').innerHTML = H.body(k, this);
    root.querySelectorAll('[data-h-open]').forEach((b) => b.setAttribute('aria-expanded', String(b.getAttribute('data-h-open') === k)));
    p.hidden = false; p.querySelector('[data-z-pbody]').scrollTop = 0;
    this._open = k;
    this._opener = (el && el.matches && el.matches('[data-h-open]') ? el : null) || root.querySelector(`[data-z-fns] [data-h-open="${k}"]`);
    this.syncMore(root); this.stick(root, DT);
    /* the bar goes to its place under the header, so the panel always opens in the same spot, right under it */
    if (!o.silent) { const t = e.wrap.getBoundingClientRect().top; const head = I.headH(); if (Math.abs(t - head) > 1) DT.jump(window.scrollY + t - head); }
    this.size(root); this.spy(root, DT); this.showTile(root, k); this.toolsFade(root);
    if (!o.silent) { p.classList.remove('is-in'); void p.offsetWidth; p.classList.add('is-in'); H.focus(p); }
  },
  close(root, DT, o = {}) {
    const k = this._open; if (!k) return; const I = DT.idea; const p = this.panel(root, k); const e = this.els(root);
    const pr = p ? p.getBoundingClientRect() : null; const lt0 = e.list ? e.list.getBoundingClientRect().top : 0; const stack0 = this._stick || 0;
    if (p) { p.hidden = true; p.classList.remove('is-in'); }
    root.querySelectorAll('[data-h-open]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    if (k === 'buscar') this.syncFilters(root, false);
    this._open = null;
    if (o.swap) return;
    const opener = this._opener; this._opener = null; const fs = this._fstate; this._fstate = null; const y0 = this._y0; this._y0 = null;
    const back = !o.stay && o.focus !== false;
    if (e.wrap) { e.wrap.classList.remove('is-pnl'); if (back && fs === 'drop' && I.phone()) e.wrap.classList.add('is-drop'); }
    if (e.fns) e.fns.scrollLeft = 0;
    this.syncMore(root); this.stick(root, DT);
    if (back) {
      /* the panel was in view: back where the buyer was before it opened; they had read on past it: the farms stay put */
      const seen = pr && pr.bottom > stack0 + 24 && pr.top < window.innerHeight;
      if (seen && y0 != null) DT.jump(y0);
      else if (e.list) { const d = e.list.getBoundingClientRect().top - lt0; if (Math.abs(d) > 0.5) DT.jump(window.scrollY + d); }
    }
    this._dropY = window.scrollY; this.spy(root, DT); this.toolsFade(root);
    if (o.focus === false) return;
    const vis = (b) => !!b && document.contains(b) && b.getClientRects().length > 0 && (() => { const r = b.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight; })();
    const tile = root.querySelector(`[data-z-fns] [data-h-open="${k}"]`);
    const to = [opener, tile, I.phone() ? e.more : null].find(vis);
    if (to) I.focus(to);
  },
  /* back up to the bar in its place under the title */
  up(root, DT) {
    const I = DT.idea; this.close(root, DT, { focus: false, stay: true });
    const e = this.els(root); if (e.wrap) e.wrap.classList.remove('is-drop'); this.syncMore(root); this.stick(root, DT);
    const sec = root.querySelector('#x-farms'); const h = sec && sec.querySelector('.dt-phead .dt-title'); if (!sec) return;
    window.scrollTo({ top: Math.max(0, sec.getBoundingClientRect().top + window.scrollY - I.headH()), behavior: I.reduced() ? 'auto' : 'smooth' });
    if (h) { h.setAttribute('tabindex', '-1'); I.focus(h); }
  },
  mount(root, DT) {
    const I = DT.idea; const H = DT.herr; this._root = root; this._open = null; this._y0 = null; this._fstate = null; this._opener = null; this.after(root, DT);
    const select = (id) => {
      if (this._open) this.close(root, DT, { focus: false });
      const e = this.els(root); if (e.wrap && e.wrap.classList.contains('is-drop')) { e.wrap.classList.remove('is-drop'); this.syncMore(root); }
      const res = this.res(DT); const i = res.findIndex((r) => r.g.id === id); if (i < 0) return;
      DT.keep('sel', id);
      if (I.F.upTo(i, I.F.size(this))) this.fill(root, DT);
      const b = root.querySelector(`#x-f-${CSS.escape(id)}`); if (!b) return;
      this.stick(root, DT);
      const y = b.getBoundingClientRect().top + window.scrollY - this._stick;
      window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(this.title(b));
    };
    I.wire(root, this, { select, onResize: () => {
      const ph = I.phone(); const e = this.els(root);
      if (!ph && e.wrap && e.wrap.classList.contains('is-drop')) { e.wrap.classList.remove('is-drop'); this.syncMore(root); }
      this.fold(root, DT); this.stick(root, DT); this.stripArrows(root, DT); this.toolsFade(root); this.hint(root, DT); if (this._open) this.size(root);
      if (ph !== this._ph) { this._ph = ph; if (String(DT.kept('sort', 'rec')) !== 'rec') { this.fill(root, DT); return; } }
      this.spy(root, DT);
    } });
    this._hoff = H.wire(root, this, {
      open: (k, el) => {
        if (k === 'buscar' && el && el.hasAttribute('data-f-toggle')) { if (el.getAttribute('aria-expanded') === 'true') { this.syncFilters(root, false); this.open(root, DT, 'buscar', el); } else if (this._open === 'buscar') this.close(root, DT); return; }
        if (this._open === k) this.close(root, DT); else this.open(root, DT, k, el);
      },
      close: (o) => this.close(root, DT, o),
      jump: (id) => select(id),
      changed: () => {}
    });
    this._onClick = (e) => {
      const t = e.target; if (!(t instanceof Element)) return;
      /* an answer in «Encuentra»: the kit draws the lots after this listener, so look once it has */
      if (t.closest('[data-h-panel="encuentra"] [data-h-q]')) requestAnimationFrame(() => { if (root.isConnected) this.reveal(root); });
      const st = t.closest('[data-x-story]'); if (st && root.contains(st)) { e.preventDefault(); this.story(root, DT, st.getAttribute('data-x-story')); return; }
      const sc = t.closest('[data-x-sc]'); if (sc && root.contains(sc)) { if (sc.getAttribute('aria-disabled') === 'true') return; const row = root.querySelector('[data-x-chips]'); if (row) row.scrollBy({ left: Number(sc.getAttribute('data-x-sc')) * Math.max(200, row.clientWidth * 0.7), behavior: I.reduced() ? 'auto' : 'smooth' }); return; }
      if (t.closest('[data-z-more]')) { e.preventDefault(); this.more(root, DT); return; }
      if (t.closest('[data-h-up]')) { e.preventDefault(); this.up(root, DT); return; }
      if (t.closest('[data-z-done]')) {
        this.close(root, DT, { focus: false, stay: true });
        const list = root.querySelector('#x-all'); this.stick(root, DT); if (list) window.scrollTo({ top: Math.max(0, list.getBoundingClientRect().top + window.scrollY - this._stick + 10), behavior: I.reduced() ? 'auto' : 'smooth' });
        const first = root.querySelector('[data-x-block]'); I.focus(first ? this.title(first) : root.querySelector('[data-f-clear="res"]')); return;
      }
      /* a filter pressed in the panel: say what is left */
      if (t.closest('[data-f-k],[data-f-clear]')) this.count(root, DT);
    };
    this._onChange = (e) => {
      const s = e.target.closest && e.target.closest('[data-x-sort]'); if (!s) return;
      DT.keep('sort', s.value); this.fill(root, DT);
      const said = root.querySelector('[data-x-said]'); if (said) said.textContent = I.T(`Lots sorted: ${s.options[s.selectedIndex].text}`, `Lotes ordenados: ${s.options[s.selectedIndex].text}`);
    };
    this._onRowScroll = (e) => { const t = e.target; if (!t || !t.matches) return; if (t.matches('[data-x-chips]')) this.stripArrows(root, DT); else if (t.matches('[data-z-fns]')) this.toolsFade(root); };
    /* Escape closes the open panel, or the dropped tiles */
    this._onKey = (e) => {
      if (e.key !== 'Escape' || !root.isConnected || document.querySelector('.dt-layer')) return;
      if (this._open) { e.preventDefault(); this.close(root, DT); return; }
      const w = root.querySelector('[data-z-wrap]'); if (w && w.classList.contains('is-drop')) { e.preventDefault(); this.drop(root, DT, false); I.focus(root.querySelector('[data-z-more]')); }
    };
    /* every «Ver lotes» (the hero, the site menu, its photo card): land on the first farm right under the fixed bar, so its lots are not hidden under it */
    this._onHero = (e) => {
      const a = e.target.closest && e.target.closest('a[href="#dt-lots"]'); if (!a || !root.isConnected) return;
      const b = root.querySelector('[data-x-block]'); const card = b && b.querySelector('[data-lotcard]'); if (!card) return;
      e.preventDefault(); e.stopPropagation(); if (!a.closest('.dt-hero')) ['JMB_close', 'JMT_close'].forEach((f) => { if (typeof window[f] === 'function') try { window[f](); } catch (er) {} }); if (this._open) this.close(root, DT, { focus: false, stay: true });
      const w = root.querySelector('[data-z-wrap]'); if (w) w.classList.remove('is-drop'); this.syncMore(root); this.stick(root, DT);
      const target = I.phone() ? card.getBoundingClientRect().top + window.scrollY - this._stick - 10 : b.getBoundingClientRect().top + window.scrollY - this._stick;
      window.scrollTo({ top: Math.max(0, target), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(card);
    };
    root.addEventListener('click', this._onClick); root.addEventListener('change', this._onChange); root.addEventListener('scroll', this._onRowScroll, { capture: true, passive: true });
    document.addEventListener('click', this._onHero, true); document.addEventListener('keydown', this._onKey);
    let tick = 0;
    this._onScroll = () => {
      if (tick) return; tick = requestAnimationFrame(() => {
        tick = 0; if (!root.isConnected) return; this.spy(root, DT);
        /* the dropped tiles go back once the buyer scrolls on */
        const w = root.querySelector('[data-z-wrap]'); if (w && w.classList.contains('is-drop') && Math.abs(window.scrollY - (this._dropY || 0)) > 80) this.drop(root, DT, false);
      });
    };
    window.addEventListener('scroll', this._onScroll, { passive: true });
    /* back from a lot opened inside a panel: the panel opens again, and closing it still takes the buyer back to the farm
       they were reading before they first opened it (DT brings the page back to the panel's spot, not to that farm) */
    const again = H.resume(); const backY = this._backY; this._backY = null;
    if (again) requestAnimationFrame(() => { if (root.isConnected && !this._open) { this.open(root, DT, again); if (backY != null && this._open === again) this._y0 = backY; } });
  },
  unmount() {
    const r = this._root;
    /* a panel open when the page is drawn again (language, a lot page): the page goes back where it was before it opened */
    /* (DT calls unmount a second time when it leaves a lot page, with nothing mounted: _backY survives that one) */
    if (r && this._open) { const y0 = this._y0; this._backY = y0; this.close(r, DT, { focus: false }); if (y0 != null) DT.jump(y0); }
    DT.idea.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); this._onScroll = null;
    if (this._onHero) document.removeEventListener('click', this._onHero, true); this._onHero = null;
    if (this._onKey) document.removeEventListener('keydown', this._onKey); this._onKey = null;
    if (this._hoff) this._hoff(); this._hoff = null;
    if (this._ro) this._ro.disconnect(); this._ro = null;
    if (r) { r.removeEventListener('click', this._onClick); r.removeEventListener('change', this._onChange); r.removeEventListener('scroll', this._onRowScroll, { capture: true }); }
    this._root = null;
  }
});
