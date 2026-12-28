/* v62 · Barra abajo, como app (form 4.12, on top of 4.10). Under the section title, a white bar with the store's tools (the
   search field first, then each tool as an icon over its name) and right under it the strip of farms. Scrolling down, the
   bar leaves its place and becomes a dock fixed at the bottom of the screen (white, rounded, in the style of 4.10G's compare
   tray, with the compare count as a badge), and the strip of farms stays fixed at the top. Each tool rises from the dock as
   a sheet (centred, about 780 px wide on computers); while one is open the page dims between the strip and the dock.
   Phones: in its place the bar shows the field and the eight tools in two rows; once you scroll it is an app tab bar of five
   (Buscar, Fincas, Comparar, Encuentra, Más) right above the version bar (or the iPhone home bar), and «Más» opens the rest.
   The farms are 4.10's: on computers a shop grid by farm with its fixed bar, sort, story; on phones the cover first and its
   lots in a row. Every buyable lot carries a «Comparar» check (DT.herr). */
DT.register({
  id: 'v62', n: '4.12', lotPage: true, defView: 'farm',
  name: { es: 'Barra abajo, como app', en: 'Bottom bar, app style' },
  idea: { es: 'En la computadora, la barra de funciones empieza bajo el título y al bajar se vuelve una barra abajo, como una app; cada función sube como un panel y la tira de fincas queda fija arriba. En el celular, 5 pestañas abajo y «Más».', en: 'On the computer, the tools bar starts under the title and, as you scroll, becomes a bar at the bottom, like an app; each tool rises as a panel and the strip of farms stays fixed on top. On the phone, 5 tabs at the bottom and «More».' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  /* six farms at a time on phones (as v34), ten on wider screens */
  pageSize() { return DT.idea.phone() ? 6 : 10; },
  css: `
.V .x-pick{padding-bottom:4px}
/* ================= the tools bar: in its place under the title; a dock at the bottom once you scroll past it ================= */
.V .z-find{margin-top:20px}
.V .z-hold{position:relative}
.V .z-bar{position:relative;z-index:31;display:flex;align-items:center;gap:10px;min-width:0;padding:8px 10px 8px 8px;border:1px solid var(--line-2);border-radius:22px;background:#fff;box-shadow:0 10px 28px rgba(22,21,19,.07)}
.V .z-q{flex:1 1 280px;min-width:210px;max-width:380px}
.V .z-q .dt-find__q{max-width:none}
.V .z-bar .dt-find__in,.V .z-pnl .dt-find__in{height:46px;background:var(--paper);border-color:transparent}
.V .z-bar .dt-find__in:focus,.V .z-pnl .dt-find__in:focus{background:#fff;border-color:var(--ink)}
.V .z-fns{flex:none;display:flex;align-items:stretch;gap:2px;min-width:0;margin-left:auto}
.V .z-sep{flex:none;align-self:center;width:1px;height:40px;margin:0 4px;background:var(--line-2)}
.V .z-fn{position:relative;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-width:72px;min-height:64px;padding:6px 8px;border-radius:14px;font:500 12px/1.15 Poppins,sans-serif;color:var(--ink);text-align:center;transition:background .15s,color .15s}
.V .z-fn:hover{background:var(--paper)}
.V .z-fn:focus-visible{outline:2px solid var(--ink);outline-offset:1px}
.V .z-fn__ic{position:relative;display:grid;place-items:center;flex:none;width:44px;height:30px;border-radius:15px;transition:background .15s,color .15s}
.V .z-fn__ic .h-ico{width:22px;height:22px}
.V .z-fn__i{display:grid;place-items:center}
.V .z-fn[aria-expanded=true] .z-fn__ic{background:var(--ink);color:#fff}
/* the count sits on the icon's top right corner, clear of the icon itself */
.V .z-fn .h-badge,.V .z-fn .dt-find__n{position:absolute;top:-8px;left:calc(50% + 6px);right:auto;min-width:17px;height:17px;padding:0 4px;border:2px solid #fff;box-sizing:content-box;font-size:11px}
.V .z-fn .dt-find__n{display:inline-grid;place-items:center;border-radius:999px;background:var(--ink);color:#fff;font:600 11px/1 Poppins,sans-serif}
.V .z-fn .dt-find__n[hidden],.V .z-fn .h-badge[hidden]{display:none}
.V .z-fn[aria-expanded=true] .dt-find__n{background:var(--brown)}
/* «Filtros» in its place and in the wide dock, «Buscar» where the dock has no room for the field; «Más» only on the phone dock */
.V .z-fn__i--s,.V .z-fn__t--s,.V .z-fn--more{display:none}
/* the dock: the same bar, fixed at the bottom, as narrow as its content */
.V .z-hold.is-dock .z-bar{position:fixed;left:50%;bottom:calc(var(--z-vb,0px) + 14px);transform:translateX(-50%);width:max-content;max-width:calc(100vw - 32px);gap:6px;padding:6px 8px 6px 6px;border-radius:20px;box-shadow:0 16px 40px rgba(22,21,19,.18),0 2px 6px rgba(22,21,19,.06)}
.V .z-hold.is-dock .z-q{flex:none;width:250px;min-width:0}
.V .z-hold.is-dock .z-bar .dt-find__in{height:44px}
.V .z-hold.is-dock .z-fn{min-width:68px;min-height:56px;padding:4px 6px;gap:3px}
.V .z-hold.is-dock .z-sep{height:34px}
/* ================= the strip of farms: under the bar; fixed under the site header once it gets there ================= */
.V .z-shold{margin-top:10px}
.V .z-strip{position:relative;z-index:30}
.V .z-strip.is-shown{position:fixed;left:0;right:0;top:var(--i-head,80px);padding:0 16px;background:rgba(255,255,255,.97);border-bottom:1px solid var(--line);box-shadow:0 8px 22px rgba(22,21,19,.08);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.V .z-stripin{display:flex;align-items:center;gap:6px;min-width:0;max-width:1200px;margin:0 auto;padding:6px 0}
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
.V .z-sbtn{position:relative;flex:none;display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 14px 0 11px;border-radius:999px;background:var(--paper);font:500 12.5px/1 Poppins,sans-serif;color:var(--ink);white-space:nowrap;transition:background .15s,color .15s}
.V .z-sbtn::after{content:"";position:absolute;left:0;right:0;top:50%;height:44px;transform:translateY(-50%)}
.V .z-sbtn .h-ico{width:18px;height:18px}
.V .z-sbtn:hover{background:var(--sand)}
.V .z-sbtn[aria-expanded=true]{background:var(--ink);color:#fff}
.V .z-sbtn--up{display:none;background:#fff;border:1px solid var(--line-2)}
.V .z-strip.is-shown .z-sbtn--up{display:inline-flex}
/* under the strip: the view, the sort, what the search found, the price note */
.V .z-view{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:14px}
.V .z-view__a{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px}
.V .z-view .dt-find__sum{flex:1 1 100%}
.V .z-view .dt-find__sum:not(.is-on){display:none}
.V .z-view .dt-find__sum.is-on{margin-top:0}
.V .z-view .dt-lotsnote{flex:1 1 100%}
/* ================= the panels: they rise from the dock as a sheet, the page dims between the strip and the dock ================= */
.V .z-dim{position:fixed;inset:0;z-index:28;background:rgba(22,21,19,.42)}
.V .z-pnl{position:fixed;z-index:29;left:50%;bottom:var(--z-pb,96px);width:min(780px,calc(100vw - 32px));max-height:calc(100vh - var(--z-pt,140px) - var(--z-pb,96px));display:flex;flex-direction:column;background:#fff;border-radius:22px;box-shadow:0 24px 60px rgba(22,21,19,.3);transform:translateX(-50%)}
.V .z-pnl[hidden]{display:none}
.V .z-pnl__in{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;padding:22px 26px 24px}
.V .z-pnl .dt-find__panel{margin:0;padding:0;background:none;gap:18px 40px}
.V .z-done{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding-top:4px}
.V .z-done p{font:500 13px/1.4 Poppins,sans-serif;color:var(--ink)}
/* the «Más» sheet: the four other tools, one per row */
.V .z-mlist{display:grid;gap:8px}
.V .z-mrow{display:flex;align-items:center;gap:14px;width:100%;min-height:64px;padding:8px 14px 8px 8px;border:1px solid var(--line);border-radius:14px;background:#fff;text-align:left;transition:border-color .2s}
.V .z-mrow:hover{border-color:var(--ink)}
.V .z-mrow__ic{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:var(--paper);color:var(--brown)}
.V .z-mrow__t{display:grid;gap:2px;flex:1;min-width:0}
.V .z-mrow__t b{font:600 14px/1.3 Poppins,sans-serif;color:var(--ink)}
.V .z-mrow__t span{font:400 12px/1.4 Poppins,sans-serif;color:var(--ink-3)}
.V .z-mrow>.h-ico{flex:none;width:18px;height:18px;color:var(--ink-3)}
/* «Todas las fincas» in the Caficultores view: a grower without a portrait gets the placeholder, which is absolutely placed;
   its round frame must hold it (else it fills the whole panel and covers the list), small, without its label (as v61) */
.V .h-fb__ph{position:relative}
.V .h-fb__ph .dt-nopic{padding:0}
.V .h-fb__ph .dt-nopic__t{display:none}
.V .h-fb__ph .dt-nopic svg{width:62%}
@media (prefers-reduced-motion:no-preference){
  .V .z-hold.is-dock .z-bar{animation:z-rise .24s ease}
  .V .z-pnl{opacity:0;transform:translate(-50%,22px);transition:opacity .18s ease,transform .24s ease}
  .V .z-pnl.is-in{opacity:1;transform:translateX(-50%)}
  .V .z-dim{animation:z-fade .2s ease}
  @keyframes z-rise{from{opacity:0;transform:translate(-50%,18px)}to{opacity:1;transform:translateX(-50%)}}
  @keyframes z-fade{from{opacity:0}to{opacity:1}}
}
@media (min-width:1600px){.V .z-stripin{max-width:1400px}}
/* tablets: in its place the field takes a row and the tools share the next one; in the dock too */
@media (min-width:768px) and (max-width:979px){
  .V .z-bar{flex-wrap:wrap;padding:10px}
  .V .z-q{flex:1 1 100%;max-width:none}
  .V .z-fns{flex:1 1 100%;justify-content:space-between;margin:0}
  .V .z-fn{flex:1 1 0;min-width:0}
  .V .z-hold.is-dock .z-bar{display:grid;gap:4px;padding:6px}
  .V .z-hold.is-dock .z-q{width:auto}
  .V .z-hold.is-dock .z-fns{display:flex}
  .V .z-hold.is-dock .z-fn{flex:none}
}
/* ================= phones ================= */
@media (max-width:767px){
  .V .z-find{margin-top:14px}
  .V .z-bar{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;padding:8px 6px 6px;border-radius:18px;box-shadow:0 6px 18px rgba(22,21,19,.06)}
  .V .z-q{min-width:0;max-width:none;padding:0 2px}
  .V .z-bar .dt-find__in,.V .z-pnl .dt-find__in{height:46px;font-size:16px}
  .V .dt-find__q:has(.dt-find__x:not([hidden])) .dt-find__in{padding-right:44px}
  .V .z-find .dt-find__x{right:3px;width:40px;height:40px;margin-top:-20px}
  .V .z-fns{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;margin:0}
  .V .z-sep{display:none}
  .V .z-fn{min-width:0;min-height:62px;padding:5px 2px;gap:4px;font-size:11px;line-height:1.15}
  .V .z-fn:hover{background:none}
  .V .z-fn__ic{width:44px;height:30px}
  /* the dock becomes an app tab bar: five tabs, right above the version bar, or above the iPhone home bar */
  .V .z-hold.is-dock .z-bar{left:0;right:0;bottom:var(--z-vb,0px);display:block;width:auto;max-width:none;padding:4px 4px calc(4px + var(--z-safe,0px));border:0;border-top:1px solid var(--line);border-radius:0;box-shadow:0 -6px 20px rgba(22,21,19,.08);transform:none}
  .V .z-hold.is-dock .z-q{width:auto;padding:2px 4px 3px}
  .V .z-hold.is-dock .z-bar .dt-find__in{height:42px}
  .V .z-hold.is-dock .z-fns{display:flex;gap:0}
  .V .z-hold.is-dock .z-fn{flex:1 1 0;min-width:0;min-height:54px;padding:3px 1px;gap:3px;white-space:nowrap}
  /* the tool opened from «Más» takes its slot, a little wider so «Cómo comprar» stays on one line */
  .V .z-hold.is-dock .z-fn[data-z-x][aria-expanded=true]{min-width:max-content;padding:3px 5px}
  .V .z-hold.is-dock .z-fn[data-z-x]{display:none}
  .V .z-hold.is-dock .z-fn[data-z-x][aria-expanded=true],.V .z-hold.is-dock .z-fn--more{display:flex}
  .V .z-hold.is-dock .z-bar.is-extra .z-fn--more{display:none}
  .V .z-hold.is-dock .z-fn[data-z-k=buscar]{order:1}
  .V .z-hold.is-dock .z-fn[data-z-k=fincas]{order:2}
  .V .z-hold.is-dock .z-fn[data-z-k=comparar]{order:3}
  .V .z-hold.is-dock .z-fn[data-z-k=encuentra]{order:4}
  .V .z-hold.is-dock .z-fn[data-z-x],.V .z-hold.is-dock .z-fn--more{order:5}
  .V .z-hold.is-dock .z-fn__i--f,.V .z-hold.is-dock .z-fn__t--f{display:none}
  .V .z-hold.is-dock .z-fn__i--s{display:grid}
  .V .z-hold.is-dock .z-fn__t--s{display:inline}
  .V .z-strip.is-shown{padding:0 12px}
  .V .z-stripin{gap:4px;padding:5px 0}
  .V .x-minirow{gap:5px;margin-left:-2px}
  .V .x-chip{height:40px;padding:0 12px 0 4px;font-size:12px}
  .V .x-chip .dt-photo{width:30px;height:30px}
  .V .z-sbtn{padding:0 11px 0 9px;font-size:12px;gap:5px}
  .V .z-sbtn--up{width:40px;padding:0;justify-content:center}
  .V .z-sbtn--up .z-sbtn__t{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .V .z-view{margin-top:12px;gap:10px}
  .V .z-view__a{flex:1 1 100%}
  .V .z-view .dt-view{display:flex;width:100%}
  .V .z-view .dt-view__l{display:none}
  .V .z-view .dt-view>button{flex:1}
  /* the sheet: full width, its top corners rounded, sitting on the tab bar */
  .V .z-pnl{left:0;right:0;width:auto;max-height:calc(100vh - var(--z-pt,140px) - var(--z-pb,120px));max-height:calc(100dvh - var(--z-pt,140px) - var(--z-pb,120px));border-radius:20px 20px 0 0;box-shadow:0 -10px 34px rgba(22,21,19,.22);transform:none}
  .V .z-pnl__in{padding:18px 16px 22px}
  .V .z-mrow{min-height:60px}
}
@media (max-width:767px) and (prefers-reduced-motion:no-preference){
  .V .z-hold.is-dock .z-bar{animation:z-rise2 .24s ease}
  .V .z-pnl{transform:translateY(22px)}
  .V .z-pnl.is-in{transform:none}
  @keyframes z-rise2{from{transform:translateY(100%)}to{transform:none}}
}
@media (prefers-reduced-motion:reduce){.V .z-fn,.V .z-fn__ic,.V .z-sbtn,.V .x-chip,.V .z-mrow{transition:none}}
/* the site's notices rise above the dock while it is there */
html.z-docked .dt-toast{bottom:var(--z-toast,84px)}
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
  /* the room under the dock and the version bar is the page's scroll-padding-bottom (place()), for this list and the rest of the page */
  .V .x-lots .dt-prod,.V .x-lots .h-cbox,.V .x-fill__btn,.V .x-lots .dt-cut .dt-link{scroll-margin-top:calc(var(--x-stick,190px) + 76px)}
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
  .V .dt-wrap--wide{max-width:1400px}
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
      <p class="x-top"><a href="#x-farms" class="dt-link">${DT.icon('up')}${DT.esc(T('Back to the top', 'Volver arriba'))}</a></p>`;
  },
  /* how many farms and lots the filters leave, shown in the search panel */
  found(DT) {
    const I = DT.idea; const T = I.T; const res = this.res(DT); const nl = res.reduce((a, r) => a + r.hit, 0); const view = I.view(this);
    return res.length ? T(`${res.length} ${I.noun(view, res.length)} · ${nl} ${nl === 1 ? 'lot' : 'lots'}`, `${res.length} ${I.noun(view, res.length)} · ${nl} ${nl === 1 ? 'lote' : 'lotes'}`) : T('No results', 'Sin resultados');
  },
  /* the tools that «Más» holds on the phone's tab bar */
  EXTRA: ['escanea', 'diario', 'receta', 'comprar'],
  moreIco: '<svg class="dt-ico h-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="4.5" y="4.5" width="6" height="6" rx="1.6"/><rect x="13.5" y="4.5" width="6" height="6" rx="1.6"/><rect x="4.5" y="13.5" width="6" height="6" rx="1.6"/><rect x="13.5" y="13.5" width="6" height="6" rx="1.6"/></svg>',
  render(DT) {
    const I = DT.idea; const T = I.T; const H = DT.herr; const view = I.view(this); const res = this.res(DT);
    /* one search for the whole page: I.F.bar is drawn once and its pieces go where this form wants them */
    DT.keep('fopen', 0);
    const tpl = document.createElement('template'); tpl.innerHTML = I.F.bar(this).trim();
    const box = tpl.content.firstElementChild; const part = (sel) => { const el = box.querySelector(sel); return el ? el.outerHTML : ''; };
    const n = I.F.n(); const items = H.items(); const it = (k) => items.find((x) => x.k === k);
    const fn = (k) => { const x = it(k); return `<button type="button" class="z-fn" data-h-open="${k}" data-z-k="${k}"${this.EXTRA.includes(k) ? ' data-z-x' : ''} aria-expanded="false" aria-controls="h-p-${k}"><span class="z-fn__ic">${x.ico}${k === 'comparar' ? H.badgeHtml('comparar') : ''}</span><span class="z-fn__t">${DT.esc(x.short)}</span></button>`; };
    const find = `<button type="button" class="z-fn" data-f-toggle data-h-open="buscar" data-z-k="buscar" aria-expanded="false" aria-controls="h-p-buscar"><span class="z-fn__ic"><span class="z-fn__i z-fn__i--f">${H.icon('filter')}</span><span class="z-fn__i z-fn__i--s">${H.icon('buscar')}</span><span class="dt-find__n" data-f-n${n ? '' : ' hidden'}>${n}</span></span><span class="z-fn__t z-fn__t--f">${DT.esc(T('Filters', 'Filtros'))}</span><span class="z-fn__t z-fn__t--s">${DT.esc(it('buscar').short)}</span></button>`;
    const more = `<button type="button" class="z-fn z-fn--more" data-z-more aria-expanded="false" aria-controls="z-more-p"><span class="z-fn__ic">${this.moreIco}</span><span class="z-fn__t">${DT.esc(T('More', 'Más'))}</span></button>`;
    const buscar = `<div class="h-b h-b--buscar" data-h-body="buscar">${H.head('buscar', { sub: T('A farm, a variety or a flavour; or narrow the farms with the filters.', 'Una finca, una variedad o un sabor; o acota las fincas con los filtros.') })}
      ${part('#dt-find-p')}
      <div class="z-done"><p role="status" data-z-fcount>${DT.esc(this.found(DT))}</p><button type="button" class="dt-btn dt-btn--sm" data-z-done>${DT.esc(T('See the farms', 'Ver las fincas'))}</button></div></div>`;
    const panels = H.KEYS.map((k) => `<section class="z-pnl" id="h-p-${k}" data-h-panel="${k}" aria-labelledby="h-t-${k}" hidden><div class="z-pnl__in h-scroll" data-z-pbody="${k}">${k === 'buscar' ? buscar : ''}</div></section>`).join('');
    const masRows = this.EXTRA.map((k) => { const x = it(k); return `<li><button type="button" class="z-mrow" data-h-open="${k}" aria-expanded="false" aria-controls="h-p-${k}"><span class="z-mrow__ic">${x.ico}</span><span class="z-mrow__t"><b>${DT.esc(x.label)}</b><span>${DT.esc(x.hint)}</span></span>${H.icon('chev')}</button></li>`; }).join('');
    const mas = `<section class="z-pnl z-pnl--more" id="z-more-p" data-z-panel="mas" aria-labelledby="z-t-mas" hidden><div class="z-pnl__in h-scroll"><div class="h-b">
      <div class="h-ph"><span class="h-ph__ico">${this.moreIco}</span><div class="h-ph__tx"><h2 class="h-ph__t" id="z-t-mas" tabindex="-1">${DT.esc(T('More tools', 'Más funciones'))}</h2></div><button type="button" class="h-x" data-h-close aria-label="${DT.esc(T('Close more tools', 'Cerrar más funciones'))}">${H.icon('x')}</button></div>
      <ul class="z-mlist">${masRows}</ul></div></div></section>`;
    return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. Use the tools in the bar, or tap a farm in the strip to jump to it.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Usa las funciones de la barra o toca una finca en la tira para ir a ella.'))}
      <div class="dt-find z-find" data-f>
        <div class="z-top" data-z-top>
          <div class="z-hold" data-z-hold>
            <div class="z-bar" data-z-bar role="group" aria-label="${DT.esc(T('Store tools', 'Funciones de la tienda'))}">
              <div class="z-q" data-z-qhome>${part('.dt-find__q')}</div>
              <div class="z-fns">${find}<span class="z-sep" aria-hidden="true"></span>${['comparar', 'encuentra', 'escanea', 'diario', 'receta', 'comprar', 'fincas'].map(fn).join('')}${more}</div>
            </div>
          </div>
          <div class="z-shold" data-z-shold>
            <nav class="x-mini z-strip" aria-label="${DT.esc(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}" data-x-mini><div class="z-stripin">
              <button type="button" class="x-marr x-marr--prev" data-x-sc="-1" aria-label="${DT.esc(T('Previous farms', 'Fincas anteriores'))}" hidden>${DT.icon('arrow')}</button>
              <div class="x-minirow" data-x-chips>${this.chips(DT, res, view)}</div>
              <button type="button" class="x-marr" data-x-sc="1" aria-label="${DT.esc(T('More farms', 'Más fincas'))}" hidden>${DT.icon('arrow')}</button>
              <button type="button" class="z-sbtn" data-h-open="fincas" aria-expanded="false" aria-controls="h-p-fincas">${H.icon('fincas')}<span>${DT.esc(T('See all', 'Ver todas'))}</span></button>
              <button type="button" class="z-sbtn z-sbtn--up" data-h-up>${H.icon('up')}<span class="z-sbtn__t">${DT.esc(T('Top', 'Arriba'))}</span></button>
            </div></nav>
          </div>
          <div class="z-dim" data-z-dim hidden></div>
          ${panels}${mas}
        </div>
        <div class="z-view"><div class="z-view__a">${part('.dt-view')}${this.sortCtl(DT)}</div>${part('[data-f-sum]')}${I.priceNote()}</div>
      </div>
    </div></section>
    <section class="dt-sec x-all" id="x-all">
      <div class="dt-wrap--wide" data-x-list>${this.list(DT, res, view)}</div>
    </section>
    <section class="dt-sec">${DT.howCard()}</section>`;
  },
  fill(root, DT) {
    const I = DT.idea; const view = I.view(this); const res = this.res(DT);
    const set = (sel, html) => { const el = root.querySelector(sel); if (el) el.innerHTML = html; };
    set('[data-x-chips]', this.chips(DT, res, view)); set('[data-x-list]', this.list(DT, res, view));
    const c = root.querySelector('[data-z-fcount]'); if (c) c.textContent = this.found(DT);
    this.after(root, DT);
    /* typing in the dock's field far down the page: the results are the page itself, so it shows them from their start,
       right under the strip (else a short result leaves you looking at the banners under the list) */
    const q = root.querySelector('[data-f-q]'); const list = root.querySelector('#x-all');
    if (this._dock && !this._open && q && list && document.activeElement === q) {
      const top = list.getBoundingClientRect().top; if (top < this._stick - 2) window.scrollTo({ top: Math.max(0, top + window.scrollY - this._stick), behavior: 'auto' });
    }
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
  /* where things stick: the strip under the site header, the farm bars under the strip */
  stick(root, DT) {
    const I = DT.idea; const head = I.headH(); const mini = root.querySelector('[data-x-mini]');
    if (mini) mini.style.setProperty('--i-head', `${head}px`);
    this._head = head; this._stick = head + (mini ? mini.offsetHeight : 0);
    root.style.setProperty('--x-stick', `${this._stick - 1}px`);
  },
  vbH() { const vb = document.querySelector('.vb'); if (!vb || getComputedStyle(vb).display === 'none') return 0; const t = vb.getBoundingClientRect().top; return t < window.innerHeight ? Math.max(0, Math.round(window.innerHeight - t)) : 0; },
  /* the room the dock takes at the bottom, and where a panel sits: between the strip (top) and the dock (bottom) */
  place(root) {
    const I = DT.idea; const phone = I.phone(); const vbh = this.vbH(); this._vbh = vbh;
    root.style.setProperty('--z-vb', `${vbh}px`); root.style.setProperty('--z-safe', vbh ? '0px' : 'env(safe-area-inset-bottom, 0px)');
    const bar = root.querySelector('[data-z-bar]'); const mini = root.querySelector('[data-x-mini]'); if (!bar || !mini) return;
    const head = this._head || I.headH();
    if (this._dock) {
      /* from the dock's own height, not its box: its rise animation must not move the panel */
      const dockTop = vbh + (phone ? 0 : 14) + bar.offsetHeight;
      root.style.setProperty('--z-pb', `${dockTop + (phone ? 0 : 10)}px`);
      document.documentElement.style.setProperty('--z-toast', `${dockTop + 12}px`);
    } else root.style.setProperty('--z-pb', `${vbh + 10}px`);
    root.style.setProperty('--z-pt', `${head + (this._fix ? mini.offsetHeight : 0) + (phone ? 6 : 10)}px`);
    document.documentElement.classList.toggle('z-docked', !!this._dock);
    /* the end of the page stays reachable above the dock */
    document.body.style.paddingBottom = `${vbh + Math.max(phone ? 62 : 92, this._dock ? bar.offsetHeight + (phone ? 6 : 26) : 0)}px`;
    /* what the keyboard reaches never stops under the dock: the page keeps the dock's room at its foot, measured while
       docked and guessed in its place (a Tab that scrolls the page also brings the dock in) */
    const gap = phone ? 0 : 14;
    if (this._dock) this._dockH = gap + bar.offsetHeight;
    else if (this._dockMode !== this.mode()) this._dockH = 0;
    this._dockMode = this.mode();
    const dockH = this._dockH || (phone ? 112 : this.mode() === 'tab' ? 136 : 86);
    document.documentElement.style.scrollPaddingBottom = `${vbh + dockH + 10}px`;
  },
  /* the dock has one shape on phones, one on tablets (two rows) and one on computers */
  mode() { const w = window.innerWidth; return DT.idea.phone() ? 'phone' : w < 980 ? 'tab' : 'pc'; },
  /* the bar becomes the dock once it has gone under the header, the strip becomes fixed once it reaches it; while a panel
     is open both are there (the dock holds the panel's button, the strip lets you jump to a farm) */
  spy(root, DT) {
    const I = DT.idea; const hold = root.querySelector('[data-z-hold]'); const shold = root.querySelector('[data-z-shold]'); const mini = root.querySelector('[data-x-mini]'); if (!hold || !shold || !mini) return;
    const head = this._head || I.headH(); const open = !!this._open;
    const dock = open || hold.getBoundingClientRect().bottom <= head + 0.5;
    const fix = open || shold.getBoundingClientRect().top <= head + 0.5;
    let moved = false;
    if (dock !== this._dock) { if (dock) hold.style.height = `${hold.offsetHeight}px`; else hold.style.height = ''; hold.classList.toggle('is-dock', dock); this._dock = dock; moved = true; this.hint(root, DT); }
    if (fix !== this._fix) { if (fix) shold.style.height = `${shold.offsetHeight}px`; else shold.style.height = ''; mini.classList.toggle('is-shown', fix); this._fix = fix; moved = true; this.stick(root, DT); this.stripArrows(root, DT); }
    /* the version bar can come and go (the site menu hides it): the dock follows it */
    if (moved || (this._dock && this.vbH() !== this._vbh)) this.place(root);
    const blocks = [...root.querySelectorAll('[data-x-block]')]; if (!blocks.length) return;
    const stick = this._stick || head + 60; const phone = I.phone();
    if (!phone) blocks.forEach((b) => { const bar = b.querySelector('[data-x-bar]'); if (!bar) return; const bt = bar.getBoundingClientRect().top; const st = fix && bt <= stick + 1 && b.getBoundingClientRect().top < bt - 1; if (st !== bar.classList.contains('is-stuck')) bar.classList.toggle('is-stuck', st); });
    const line = stick + 90; let cur = blocks[0];
    blocks.forEach((b) => { if (b.getBoundingClientRect().top <= line) cur = b; });
    const id = cur.getAttribute('data-x-block'); if (id === this._cur) return; this._cur = id;
    root.querySelectorAll('[data-x-chip]').forEach((c) => {
      const is = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', is);
      if (is) { c.setAttribute('aria-current', 'true'); const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); if (cb.left < rb.left + 8 || cb.right > rb.right - 8) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - (phone ? 12 : 40), behavior: I.reduced() ? 'auto' : 'smooth' }); } else c.removeAttribute('aria-current');
    });
  },
  /* the bar and the strip measured again in their place (after a resize their height may change) */
  remeasure(root, DT) {
    const hold = root.querySelector('[data-z-hold]'); const shold = root.querySelector('[data-z-shold]'); const mini = root.querySelector('[data-x-mini]'); if (!hold || !shold || !mini) return;
    if (this._dock) { hold.classList.remove('is-dock'); hold.style.height = ''; const h = hold.offsetHeight; hold.classList.add('is-dock'); hold.style.height = `${h}px`; }
    if (this._fix) { mini.classList.remove('is-shown'); shold.style.height = ''; const h = shold.offsetHeight; mini.classList.add('is-shown'); shold.style.height = `${h}px`; }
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
  watchStrip(root, DT) {
    if (this._ro) this._ro.disconnect(); this._ro = null;
    const row = root.querySelector('[data-x-chips]'); if (!row || typeof ResizeObserver === 'undefined') return;
    let t = 0; this._ro = new ResizeObserver(() => { if (t) return; t = requestAnimationFrame(() => { t = 0; if (root.isConnected) { this.stripArrows(root, DT); this.hint(root, DT); } }); });
    this._ro.observe(row); const q = root.querySelector('[data-f-q]'); if (q) this._ro.observe(q);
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
  /* when the search field is narrow (phones, tablets, the dock): a short hint that fits (its label stays the full one) */
  hint(root, DT) { const q = root.querySelector('[data-f-q]'); if (q) q.placeholder = DT.idea.phone() || q.parentElement.offsetWidth < 256 ? DT.idea.T('Search', 'Buscar') : DT.idea.T('Search farm or coffee', 'Buscar finca o café'); },
  after(root, DT) {
    /* a new drawing of the whole form (the Fincas/Caficultores switch): nothing is open or fixed in it yet */
    const top = root.querySelector('[data-z-top]');
    if (top !== this._top) { this._top = top; this._dock = null; this._fix = null; this._open = null; this._opener = null; if (this._locked) { DT.herr.lock(false); this._locked = false; } }
    this._wide = null; this._ph = DT.idea.phone(); this.hint(root, DT);
    this.stick(root, DT); this._cur = null; this.spy(root, DT); this.place(root); this.fold(root, DT); this.stripArrows(root, DT); this.watchStrip(root, DT);
  },
  /* ---------- the panels ---------- */
  panel(root, k) { return k === 'mas' ? root.querySelector('[data-z-panel="mas"]') : root.querySelector(`[data-h-panel="${k}"]`); },
  syncFilters(root, on) {
    const tg = root.querySelector('[data-f-toggle]'); const p = root.querySelector('#dt-find-p');
    if (tg) tg.setAttribute('aria-expanded', String(on)); if (p) p.hidden = !on; DT.keep('fopen', on ? 1 : 0);
  },
  shown(el) { return !!el && document.contains(el) && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden'; },
  open(root, DT, k, el) {
    const H = DT.herr; const I = DT.idea; const p = this.panel(root, k); if (!p || this._open === k) return;
    if (this._open) this.close(root, DT, { focus: false, swap: true });
    if (k === 'buscar') { this.syncFilters(root, true); const c = root.querySelector('[data-z-fcount]'); if (c) c.textContent = this.found(DT); }
    else if (k !== 'mas') p.querySelector('[data-z-pbody]').innerHTML = H.body(k, this);
    root.querySelectorAll('[data-h-open]').forEach((b) => b.setAttribute('aria-expanded', String(b.getAttribute('data-h-open') === k)));
    const more = root.querySelector('[data-z-more]'); if (more) more.setAttribute('aria-expanded', String(k === 'mas'));
    const bar = root.querySelector('[data-z-bar]'); if (bar) bar.classList.toggle('is-extra', this.EXTRA.includes(k));
    this._open = k; this.spy(root, DT); this.place(root);
    p.hidden = false; root.querySelector('[data-z-dim]').hidden = false; const sc = p.querySelector('.z-pnl__in'); if (sc) sc.scrollTop = 0;
    if (!this._locked) { H.lock(true); this._locked = true; }
    this._opener = (el && el.matches && (el.matches('[data-h-open]') || el.matches('[data-z-more]')) ? el : null) || root.querySelector(`[data-z-bar] [data-h-open="${k}"]`);
    requestAnimationFrame(() => p.classList.add('is-in'));
    if (k === 'mas') I.focus(p.querySelector('#z-t-mas'));
    else H.focus(p);
  },
  close(root, DT, o = {}) {
    const k = this._open; if (!k) return; const H = DT.herr; const p = this.panel(root, k);
    if (p) { p.hidden = true; p.classList.remove('is-in'); }
    const dim = root.querySelector('[data-z-dim]'); if (dim) dim.hidden = true;
    root.querySelectorAll('[data-h-open],[data-z-more]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    const bar = root.querySelector('[data-z-bar]'); if (bar) bar.classList.remove('is-extra');
    if (k === 'buscar') this.syncFilters(root, false);
    this._open = null; const opener = this._opener; this._opener = null;
    if (o.swap) return;
    if (this._locked) { H.lock(false); this._locked = false; }
    this.spy(root, DT);
    if (o.focus === false) return;
    /* back to the button that opened it; if the tab bar has hidden it again, to the tool in the bar, or to «Más» */
    const back = [opener, root.querySelector(`[data-z-bar] [data-h-open="${k}"]`), root.querySelector('[data-z-more]')].find((b) => this.shown(b));
    if (back) DT.idea.focus(back);
  },
  /* back up to the bar in its place under the title */
  up(root, DT) {
    const I = DT.idea; this.close(root, DT, { focus: false });
    const sec = root.querySelector('#x-farms'); const h = sec && sec.querySelector('.dt-phead .dt-title'); if (!sec) return;
    window.scrollTo({ top: Math.max(0, sec.getBoundingClientRect().top + window.scrollY - I.headH()), behavior: I.reduced() ? 'auto' : 'smooth' });
    if (h) { h.setAttribute('tabindex', '-1'); I.focus(h); }
  },
  mount(root, DT) {
    const I = DT.idea; const H = DT.herr; this._root = root; this._top = null; this._open = null; this._locked = false; this.after(root, DT);
    const select = (id) => {
      if (this._open) this.close(root, DT, { focus: false });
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
      this.fold(root, DT); this.remeasure(root, DT); this.stick(root, DT); this.stripArrows(root, DT); this.place(root);
      this.hint(root, DT); const ph = I.phone(); if (ph !== this._ph) { this._ph = ph; if (String(DT.kept('sort', 'rec')) !== 'rec') { this.fill(root, DT); return; } }
      this.spy(root, DT);
    } });
    this._hoff = H.wire(root, this, {
      open: (k, el) => {
        /* the filters toggle of I.F.bar: I.wire has already flipped it */
        if (k === 'buscar' && el && el.hasAttribute('data-f-toggle')) { if (el.getAttribute('aria-expanded') === 'true') { this.syncFilters(root, false); this.open(root, DT, 'buscar', el); } else if (this._open === 'buscar') this.close(root, DT); return; }
        if (this._open === k) this.close(root, DT); else this.open(root, DT, k, el);
      },
      close: (o) => this.close(root, DT, o),
      jump: (id) => select(id),
      changed: () => {}
    });
    this._onClick = (e) => {
      const t = e.target; if (!(t instanceof Element)) return;
      const st = t.closest('[data-x-story]'); if (st && root.contains(st)) { e.preventDefault(); this.story(root, DT, st.getAttribute('data-x-story')); return; }
      const sc = t.closest('[data-x-sc]'); if (sc && root.contains(sc)) { if (sc.getAttribute('aria-disabled') === 'true') return; const row = root.querySelector('[data-x-chips]'); if (row) row.scrollBy({ left: Number(sc.getAttribute('data-x-sc')) * Math.max(200, row.clientWidth * 0.7), behavior: I.reduced() ? 'auto' : 'smooth' }); return; }
      if (t.closest('[data-z-more]')) { if (this._open === 'mas') this.close(root, DT); else this.open(root, DT, 'mas', t.closest('[data-z-more]')); return; }
      if (t.closest('[data-z-dim]')) { this.close(root, DT); return; }
      if (t.closest('[data-h-up]')) { e.preventDefault(); this.up(root, DT); return; }
      if (t.closest('[data-z-done]')) {
        this.close(root, DT, { focus: false });
        const list = root.querySelector('#x-all'); if (list) window.scrollTo({ top: Math.max(0, list.getBoundingClientRect().top + window.scrollY - this._stick + 10), behavior: I.reduced() ? 'auto' : 'smooth' });
        const first = root.querySelector('[data-x-block]'); I.focus(first ? this.title(first) : root.querySelector('[data-f-clear="res"]')); return;
      }
      /* «Ver todas las fincas» from «No encontramos nada así»: back to the bar in its place, every farm under it again */
      if (t.closest('[data-f-clear="res"]') && !this._open) { const hold = root.querySelector('[data-z-hold]'); if (hold) window.scrollTo({ top: Math.max(0, hold.getBoundingClientRect().top + window.scrollY - (this._head || I.headH()) - 12), behavior: 'auto' }); }
      /* a filter pressed in the panel: say what is left */
      if (t.closest('[data-f-k],[data-f-clear]')) { const c = root.querySelector('[data-z-fcount]'); if (c) c.textContent = this.found(DT); }
    };
    /* typing in the dock's field, or tapping it, while another tool is open: the tool closes, the results are the page
       itself. Tab alone only passes through the field (it is part of the ring the open panel keeps Tab in) */
    this._onField = (e) => {
      const t = e.target; if (t && t.matches && t.matches('[data-f-q]') && this._open && this._open !== 'buscar') this.close(root, DT, { focus: false });
    };
    this._onChange = (e) => {
      const s = e.target.closest && e.target.closest('[data-x-sort]'); if (!s) return;
      DT.keep('sort', s.value); this.fill(root, DT);
      const said = root.querySelector('[data-x-said]'); if (said) said.textContent = I.T(`Lots sorted: ${s.options[s.selectedIndex].text}`, `Lotes ordenados: ${s.options[s.selectedIndex].text}`);
    };
    this._onRowScroll = (e) => { const t = e.target; if (t && t.matches && t.matches('[data-x-chips]')) this.stripArrows(root, DT); };
    this._onKey = (e) => {
      if (!this._open || !root.isConnected) return;
      if (e.key === 'Escape') { if (document.querySelector('.dt-layer')) return; e.preventDefault(); this.close(root, DT); return; }
      if (e.key === 'Tab') H.trap(root.querySelector('[data-z-top]'), e);
    };
    /* every «Ver lotes» (the hero, the site menu, its photo card): land on the first farm right under the fixed strip, so its lots are not hidden under it */
    this._onHero = (e) => {
      const a = e.target.closest && e.target.closest('a[href="#dt-lots"]'); if (!a || !root.isConnected) return;
      const b = root.querySelector('[data-x-block]'); const card = b && b.querySelector('[data-lotcard]'); if (!card) return;
      e.preventDefault(); e.stopPropagation(); if (!a.closest('.dt-hero')) ['JMB_close', 'JMT_close'].forEach((f) => { if (typeof window[f] === 'function') try { window[f](); } catch (er) {} }); if (this._open) this.close(root, DT, { focus: false });
      const mini = root.querySelector('[data-x-mini]'); const stick = I.headH() + (mini ? mini.offsetHeight : 0);
      const target = I.phone() ? card.getBoundingClientRect().top + window.scrollY - stick - 10 : b.getBoundingClientRect().top + window.scrollY - stick;
      window.scrollTo({ top: Math.max(0, target), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(card);
    };
    root.addEventListener('click', this._onClick); root.addEventListener('change', this._onChange); root.addEventListener('input', this._onField, true); root.addEventListener('pointerdown', this._onField, true); root.addEventListener('scroll', this._onRowScroll, { capture: true, passive: true });
    document.addEventListener('click', this._onHero, true); document.addEventListener('keydown', this._onKey);
    let tick = 0;
    this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
    window.addEventListener('scroll', this._onScroll, { passive: true });
    /* back from a lot opened inside a panel: the panel opens again */
    const again = H.resume(); if (again) requestAnimationFrame(() => { if (root.isConnected && !this._open) this.open(root, DT, again); });
  },
  unmount() {
    const r = this._root; const H = DT.herr;
    if (r && this._open) this.close(r, DT, { focus: false });
    if (this._locked) { H.lock(false); this._locked = false; }
    DT.idea.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); this._onScroll = null;
    if (this._onHero) document.removeEventListener('click', this._onHero, true); this._onHero = null;
    if (this._onKey) document.removeEventListener('keydown', this._onKey); this._onKey = null;
    if (this._hoff) this._hoff(); this._hoff = null;
    if (this._ro) this._ro.disconnect(); this._ro = null;
    if (r) { r.removeEventListener('click', this._onClick); r.removeEventListener('change', this._onChange); r.removeEventListener('input', this._onField, true); r.removeEventListener('pointerdown', this._onField, true); r.removeEventListener('scroll', this._onRowScroll, { capture: true }); }
    document.body.style.paddingBottom = ''; document.documentElement.classList.remove('z-docked'); document.documentElement.style.removeProperty('--z-toast'); document.documentElement.style.scrollPaddingBottom = '';
    this._root = null; this._top = null; this._dock = null; this._fix = null;
  }
});
