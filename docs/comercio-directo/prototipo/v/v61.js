/* v61 · Barra arriba (form 4.11, on top of 4.10). Under the section title, a white bar with the store's tools (icon and name,
   the search field first) and right under it the strip of farms (round photos and names, «Ver todas», «Arriba»). Scrolling
   down, bar and strip stay fixed together under the site header as one compact block. Each tool opens a panel that drops
   down from the bar over the page, which dims behind it. Phones: the tools are round icons with a short name that you
   swipe, the strip sits under them, both fixed when you scroll; panels take the screen below the bar.
   The farms are 4.10's: on computers a shop grid by farm with its fixed bar, sort, story; on phones the cover first and its
   lots in a row. Every buyable lot carries a «Comparar» check (DT.herr). */
DT.register({
  id: 'v61', n: '4.11', lotPage: true, defView: 'farm',
  name: { es: 'Barra arriba', en: 'Bar on top' },
  idea: { es: 'En la computadora, bajo el título, una barra blanca con las funciones (ícono y nombre) y la tira de fincas; al bajar quedan fijas juntas y cada función abre un panel que baja de la barra. En el celular, íconos redondos que deslizas.', en: 'On the computer, under the title, a white bar with the tools (icon and name) and the strip of farms; scrolling down they stay fixed together and each tool opens a panel that drops from the bar. On the phone, round icons you swipe.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  /* six farms at a time on phones (as v34), ten on wider screens */
  pageSize() { return DT.idea.phone() ? 6 : 10; },
  css: `
.V .x-pick{padding-bottom:4px}
/* ================= the block: tools bar + strip of farms. In its place under the title; fixed under the header once it gets there ================= */
.V .y-dock{margin-top:20px}
.V .y-hold{position:relative}
.V .y-blk{position:relative;z-index:30}
.V .y-blk.is-fix{position:fixed;left:0;right:0;top:var(--i-head,80px);padding:0 16px;background:rgba(255,255,255,.97);border-bottom:1px solid var(--line);box-shadow:0 8px 22px rgba(22,21,19,.08);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.V .y-blkin{display:grid;gap:8px;max-width:1200px;margin:0 auto;padding:8px 0}
/* the tools bar */
.V .y-bar{display:flex;align-items:center;gap:10px;min-width:0;padding:6px;border:1px solid var(--line-2);border-radius:18px;background:#fff;box-shadow:0 6px 20px rgba(22,21,19,.06)}
.V .y-blk.is-fix .y-bar{box-shadow:none}
.V .y-bar .dt-find__q{flex:1 1 230px;max-width:340px;min-width:180px}
.V .y-bar .dt-find__in{height:44px;background:var(--paper);border-color:transparent}
.V .y-bar .dt-find__in:focus{background:#fff;border-color:var(--ink)}
/* the rows that scroll sideways keep 4px of room inside (taken back with a negative margin) so a focus ring is never cut */
.V .y-tools{display:flex;align-items:center;gap:2px;min-width:0;flex:1 1 auto;justify-content:flex-end;padding:4px;margin:-4px;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain}
.V .y-tools::-webkit-scrollbar{display:none}
.V .y-tools.is-r{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 24px),transparent 100%);mask-image:linear-gradient(90deg,#000 calc(100% - 24px),transparent 100%)}
.V .y-tools.is-l{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 24px);mask-image:linear-gradient(90deg,transparent 0,#000 24px)}
.V .y-tools.is-l.is-r{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 24px,#000 calc(100% - 24px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 24px,#000 calc(100% - 24px),transparent 100%)}
.V .y-sep{flex:none;width:1px;height:28px;margin:0 4px;background:var(--line-2)}
.V .y-fn{position:relative;flex:none;display:inline-flex;align-items:center;gap:7px;height:44px;padding:0 10px;border-radius:12px;font:500 13px/1.1 Poppins,sans-serif;color:var(--ink);white-space:nowrap;transition:background .15s,color .15s}
.V .y-fn:hover{background:var(--paper)}
.V .y-fn[aria-expanded=true]{background:var(--ink);color:#fff}
.V .y-fn__ic{position:relative;display:grid;place-items:center;flex:none}
.V .y-fn__ic .h-ico{width:21px;height:21px}
.V .y-fn .h-badge,.V .y-fn .dt-find__n{position:absolute;top:-7px;right:-11px;min-width:18px;height:18px;padding:0 5px;border:2px solid #fff;box-sizing:content-box;font-size:11px}
.V .y-fn .dt-find__n{display:inline-grid;place-items:center;border-radius:999px;background:var(--ink);color:#fff;font:600 11px/1 Poppins,sans-serif}
.V .y-fn .dt-find__n[hidden],.V .y-fn .h-badge[hidden]{display:none}
.V .y-fn[aria-expanded=true] .dt-find__n,.V .y-fn[aria-expanded=true] .h-badge{border-color:var(--ink);background:#fff;color:var(--ink)}
.V .y-fn:focus-visible{outline:2px solid var(--ink);outline-offset:1px}
/* the strip of farms */
.V .y-strip{display:flex;align-items:center;gap:6px;min-width:0}
.V .x-minirow{flex:1 1 auto;display:flex;gap:6px;min-width:0;overflow-x:auto;scrollbar-width:none;padding:4px;margin:-2px;scroll-padding:0 8px}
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
.V .y-sact{flex:none;display:flex;align-items:center;gap:6px}
.V .y-sbtn{position:relative;flex:none;display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 14px 0 11px;border-radius:999px;background:var(--paper);font:500 12.5px/1 Poppins,sans-serif;color:var(--ink);white-space:nowrap;transition:background .15s,color .15s}
.V .y-sbtn::after{content:"";position:absolute;left:0;right:0;top:50%;height:44px;transform:translateY(-50%)}
.V .y-sbtn .h-ico{width:18px;height:18px}
.V .y-sbtn:hover{background:var(--sand)}
.V .y-sbtn[aria-expanded=true]{background:var(--ink);color:#fff}
.V .y-sbtn--up{background:#fff;border:1px solid var(--line-2)}
/* under the block: the view, the sort, what the search found, the price note */
.V .y-view{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:14px}
.V .y-view__a{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px}
.V .y-view .dt-find__sum{flex:1 1 100%}
.V .y-view .dt-find__sum:not(.is-on){display:none}
.V .y-view .dt-find__sum.is-on{margin-top:0}
.V .y-view .dt-lotsnote{flex:1 1 100%}
/* ================= the panels: they drop down from the bar, over the page ================= */
.V .y-dim{position:fixed;left:0;right:0;top:var(--h-pt,0px);bottom:0;z-index:27;background:rgba(22,21,19,.42)}
.V .y-pnl{position:fixed;z-index:29;top:var(--h-pt,0px);left:var(--h-pl,0px);width:var(--h-pw,100%);max-height:calc(100vh - var(--h-pt,0px) - var(--h-pb,0px) - 16px);display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-top:0;border-radius:0 0 20px 20px;box-shadow:0 26px 50px rgba(22,21,19,.24)}
.V .y-pnl__in{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;padding:20px 26px 28px}
.V .y-pnl .h-b>:not(.h-ph){max-width:1080px}
.V .y-pnl[data-h-panel=comparar] .h-b>*,.V .y-pnl[data-h-panel=fincas] .h-b>*{max-width:none}
.V .y-pnl .dt-find__panel{margin:0;padding:0;background:none;gap:18px 40px}
/* «Todas las fincas» in the grower view: a grower without a portrait keeps the small placeholder inside its round photo */
.V .h-fb__ph{position:relative}
.V .h-fb__ph .dt-nopic{padding:0}
.V .h-fb__ph .dt-nopic__t{display:none}
.V .h-fb__ph .dt-nopic svg{width:62%}
.V .y-done{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding-top:4px}
.V .y-done p{font:500 13px/1.4 Poppins,sans-serif;color:var(--ink)}
@media (prefers-reduced-motion:no-preference){
  .V .y-pnl{opacity:0;transform:translateY(-10px);transition:opacity .18s ease,transform .22s ease}
  .V .y-pnl.is-in{opacity:1;transform:none}
  .V .y-dim{animation:y-fade .2s ease}
  @keyframes y-fade{from{opacity:0}to{opacity:1}}
}
/* wide computers: icon and name in a line; a count sits on the icon's corner and pushes the name a little */
@media (min-width:1240px){
  .V .y-fn .h-badge,.V .y-fn .dt-find__n{top:-9px;right:auto;left:10px;padding:0 4px}
  .V .y-fn__ic:has(>.h-badge:not([hidden])),.V .y-fn__ic:has(>.dt-find__n:not([hidden])){margin-right:16px}
}
/* tablets and small computers: the tools are an icon over a short name */
@media (min-width:768px) and (max-width:1239px){
  .V .y-fn{flex-direction:column;justify-content:center;gap:4px;height:54px;min-width:62px;padding:2px 8px;font-size:11.5px}
  .V .y-fn .h-badge,.V .y-fn .dt-find__n{right:-12px}
  .V .y-bar .dt-find__q{flex:1 1 200px;min-width:170px}
  .V .y-sep{height:36px}
  .V .y-tools{justify-content:flex-start}
}
/* narrow tablets: a shorter search and slimmer tools, so all eight fit without swiping */
@media (min-width:768px) and (max-width:899px){
  .V .y-bar .dt-find__q{flex:1 1 150px;min-width:140px}
  .V .y-fn{min-width:58px;padding:2px 5px}
}
/* ================= phones ================= */
@media (max-width:767px){
  .V .y-dock{margin-top:14px}
  .V .y-blk.is-fix{padding:0 12px}
  .V .y-blkin{gap:4px;padding:4px 0 3px}
  .V .y-bar{gap:4px;padding:4px 4px 4px 5px;border-radius:16px;box-shadow:0 4px 14px rgba(22,21,19,.06)}
  .V .y-bar .dt-find__q{flex:0 0 clamp(124px,39%,190px);min-width:0;max-width:none}
  .V .y-bar .dt-find__q>.dt-ico{left:11px;width:17px;height:17px;margin-top:-8.5px}
  .V .y-bar .dt-find__in{height:44px;padding:0 10px 0 34px;font-size:16px}
  .V .y-bar .dt-find__q:has(.dt-find__x:not([hidden])) .dt-find__in{padding-right:40px}
  .V .y-bar .dt-find__x{right:2px;width:40px;height:40px;margin-top:-20px}
  .V .y-tools{justify-content:flex-start;gap:0;padding-right:10px}
  .V .y-sep{display:none}
  .V .y-fn{flex-direction:column;gap:2px;width:auto;min-width:56px;height:50px;padding:0 3px;border-radius:12px;font-size:11px;line-height:1.1}
  .V .y-fn:hover{background:none}
  .V .y-fn__ic{width:34px;height:34px;border-radius:50%;background:var(--paper);transition:background .15s,color .15s}
  .V .y-fn__ic .h-ico{width:19px;height:19px}
  .V .y-fn[aria-expanded=true]{background:none;color:var(--ink)}
  .V .y-fn[aria-expanded=true] .y-fn__ic{background:var(--ink);color:#fff}
  .V .y-fn .h-badge,.V .y-fn .dt-find__n{top:-4px;right:-7px;border-color:#fff}
  .V .y-fn[aria-expanded=true] .dt-find__n,.V .y-fn[aria-expanded=true] .h-badge{border-color:#fff;background:var(--brown);color:#fff}
  .V .y-strip{gap:4px}
  .V .x-minirow{gap:5px;margin:-4px -2px -4px -4px}
  .V .y-sact{gap:4px}
  .V .x-chip{height:40px;padding:0 12px 0 4px;font-size:12px}
  .V .x-chip .dt-photo{width:30px;height:30px}
  .V .y-sbtn{padding:0 11px 0 9px;font-size:12px;gap:5px}
  .V .y-sbtn--up{display:none;width:40px;padding:0;justify-content:center}
  .V .y-blk.is-fix .y-sbtn--up{display:inline-flex}
  .V .y-sbtn--up .y-sbtn__t{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .V .y-view{margin-top:12px;gap:10px}
  .V .y-view__a{flex:1 1 100%}
  .V .y-view .dt-view{display:flex;width:100%}
  .V .y-view .dt-view__l{display:none}
  .V .y-view .dt-view>button{flex:1}
  .V .y-pnl{left:0;width:100%;height:calc(100vh - var(--h-pt,0px) - var(--h-pb,0px));height:calc(100dvh - var(--h-pt,0px) - var(--h-pb,0px));max-height:none;border-radius:0;border:0;box-shadow:0 18px 30px rgba(22,21,19,.18)}
  .V .y-pnl__in{padding:14px 16px 28px}
}
@media (max-width:359px){.V .y-bar .dt-find__q{flex-basis:118px}.V .y-fn{min-width:52px}}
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
  .V .dt-wrap--wide,.V .y-blkin{max-width:1400px}
  .V .y-pnl .h-b>:not(.h-ph){max-width:1240px}
  .V .x-fill:nth-child(5n+1){display:none}
  .V .x-fill:nth-child(5n+2){grid-column:span 4}
  .V .x-fill:nth-child(5n+3){grid-column:span 3}
  .V .x-fill:nth-child(5n+4){grid-column:span 2}
}
@media (min-width:768px) and (prefers-reduced-motion:no-preference){.V .x-bar__story .dt-ico{transition:transform .2s}}
@media (prefers-reduced-motion:reduce){.V .y-fn,.V .y-fn__ic,.V .y-sbtn,.V .x-chip{transition:none}}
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
    const n = I.F.n(); const items = H.items(); const it = (k) => items.find((x) => x.k === k);
    const fn = (k) => { const x = it(k); return `<button type="button" class="y-fn" data-h-open="${k}" aria-expanded="false" aria-controls="h-p-${k}"><span class="y-fn__ic">${x.ico}${k === 'comparar' ? H.badgeHtml('comparar') : ''}</span><span class="y-fn__t">${DT.esc(x.short)}</span></button>`; };
    const filters = `<button type="button" class="y-fn" data-f-toggle data-h-open="buscar" aria-expanded="false" aria-controls="h-p-buscar"><span class="y-fn__ic">${H.icon('filter')}<span class="dt-find__n" data-f-n${n ? '' : ' hidden'}>${n}</span></span><span class="y-fn__t">${DT.esc(T('Filters', 'Filtros'))}</span></button>`;
    const buscar = `<div class="h-b h-b--buscar" data-h-body="buscar">${H.head('buscar', { sub: T('Type above the name of a farm, a variety or a flavour; or narrow the farms here.', 'Escribe arriba el nombre de una finca, una variedad o un sabor; o acota las fincas aquí.') })}
      ${part('#dt-find-p').replace(' hidden>', '>')}
      <div class="y-done"><p role="status" data-h-fcount>${DT.esc(this.found(DT))}</p><button type="button" class="dt-btn dt-btn--sm" data-h-done>${DT.esc(T('See the farms', 'Ver las fincas'))}</button></div></div>`;
    const panels = H.KEYS.map((k) => `<section class="y-pnl" id="h-p-${k}" data-h-panel="${k}" aria-labelledby="h-t-${k}" hidden><div class="y-pnl__in h-scroll" data-h-pbody="${k}">${k === 'buscar' ? buscar : ''}</div></section>`).join('');
    return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. Use the tools in the bar, or tap a farm in the strip to jump to it.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Usa las funciones de la barra o toca una finca en la tira para ir a ella.'))}
      <div class="dt-find y-dock" data-f>
        <div class="y-top" data-h-top>
          <div class="y-hold" data-h-hold><div class="y-blk" data-h-blk><div class="y-blkin">
            <div class="y-bar" role="group" aria-label="${DT.esc(T('Store tools', 'Funciones de la tienda'))}">
              ${part('.dt-find__q')}
              <div class="y-tools" data-h-tools>${filters}<span class="y-sep" aria-hidden="true"></span>${['comparar', 'encuentra', 'escanea', 'diario', 'receta', 'comprar', 'fincas'].map(fn).join('')}</div>
            </div>
            <nav class="x-mini y-strip" aria-label="${DT.esc(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}" data-x-mini>
              <button type="button" class="x-marr x-marr--prev" data-x-sc="-1" aria-label="${DT.esc(T('Previous farms', 'Fincas anteriores'))}" hidden>${DT.icon('arrow')}</button>
              <div class="x-minirow" data-x-chips>${this.chips(DT, res, view)}</div>
              <button type="button" class="x-marr" data-x-sc="1" aria-label="${DT.esc(T('More farms', 'Más fincas'))}" hidden>${DT.icon('arrow')}</button>
              <div class="y-sact"><button type="button" class="y-sbtn" data-h-open="fincas" aria-expanded="false" aria-controls="h-p-fincas">${H.icon('fincas')}<span>${DT.esc(T('See all', 'Ver todas'))}</span></button>
              <button type="button" class="y-sbtn y-sbtn--up" data-h-up>${H.icon('up')}<span class="y-sbtn__t">${DT.esc(T('Top', 'Arriba'))}</span></button></div>
            </nav>
          </div></div></div>
          <div class="y-dim" data-h-dim hidden></div>
          <div class="y-pnls">${panels}</div>
        </div>
        <div class="y-view"><div class="y-view__a">${part('.dt-view')}${this.sortCtl(DT)}</div>${part('[data-f-sum]')}${I.priceNote()}</div>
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
    const c = root.querySelector('[data-h-fcount]'); if (c) c.textContent = this.found(DT);
    /* «Todas las fincas» open while the search changes: its list follows the search too */
    if (this._open === 'fincas') DT.herr.refresh('fincas');
    this.after(root, DT);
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
  /* where things stick: the block under the site header, the farm bars under the block */
  stick(root, DT) {
    const I = DT.idea; const head = I.headH(); const blk = root.querySelector('[data-h-blk]');
    if (blk) blk.style.setProperty('--i-head', `${head}px`);
    this._head = head; this._stick = head + (blk ? blk.offsetHeight : 0);
    root.style.setProperty('--x-stick', `${this._stick - 1}px`);
  },
  /* the panel sits right under the block, as wide as the bar (the whole screen on phones), above the version bar */
  place(root) {
    const blk = root.querySelector('[data-h-blk]'); const bar = root.querySelector('.y-bar'); if (!blk || !bar) return;
    const r = blk.getBoundingClientRect(); const b = bar.getBoundingClientRect();
    const vb = document.querySelector('.vb'); const vbh = vb && getComputedStyle(vb).display !== 'none' && vb.getBoundingClientRect().top < window.innerHeight ? Math.max(0, window.innerHeight - vb.getBoundingClientRect().top) : 0;
    root.style.setProperty('--h-pt', `${Math.round(r.bottom)}px`); root.style.setProperty('--h-pl', `${Math.round(b.left)}px`);
    root.style.setProperty('--h-pw', `${Math.round(b.width)}px`); root.style.setProperty('--h-pb', `${Math.round(vbh)}px`);
  },
  /* the block becomes fixed once it reaches the header; the farm being read is marked in the strip */
  spy(root, DT) {
    const I = DT.idea; const hold = root.querySelector('[data-h-hold]'); const blk = root.querySelector('[data-h-blk]'); const mini = root.querySelector('[data-x-mini]'); if (!hold || !blk) return;
    const head = this._head || I.headH(); const fix = hold.getBoundingClientRect().top <= head + 0.5;
    if (fix !== blk.classList.contains('is-fix')) {
      if (fix) hold.style.height = `${blk.offsetHeight}px`; else hold.style.height = '';
      blk.classList.toggle('is-fix', fix); if (mini) mini.classList.toggle('is-shown', fix);
      this.stick(root, DT); this.stripArrows(root, DT); this.toolsFade(root);
    }
    const blocks = [...root.querySelectorAll('[data-x-block]')]; if (!blocks.length) return;
    const stick = this._stick || head + 110; const phone = I.phone();
    if (!phone) blocks.forEach((b) => { const bar = b.querySelector('[data-x-bar]'); if (!bar) return; const bt = bar.getBoundingClientRect().top; const st = fix && bt <= stick + 1 && b.getBoundingClientRect().top < bt - 1; if (st !== bar.classList.contains('is-stuck')) bar.classList.toggle('is-stuck', st); });
    const line = stick + (phone ? 90 : 90); let cur = blocks[0];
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
  toolsFade(root) { const t = root.querySelector('[data-h-tools]'); if (!t) return; t.classList.toggle('is-r', t.scrollLeft + t.clientWidth < t.scrollWidth - 6); t.classList.toggle('is-l', t.scrollLeft > 6); },
  watchStrip(root, DT) {
    if (this._ro) this._ro.disconnect(); this._ro = null;
    const row = root.querySelector('[data-x-chips]'); if (!row || typeof ResizeObserver === 'undefined') return;
    let t = 0; this._ro = new ResizeObserver(() => { if (t) return; t = requestAnimationFrame(() => { t = 0; if (root.isConnected) { this.stripArrows(root, DT); this.toolsFade(root); this.hint(root, DT); } }); });
    this._ro.observe(row); const tools = root.querySelector('[data-h-tools]'); if (tools) this._ro.observe(tools); const q = root.querySelector('[data-f-q]'); if (q) this._ro.observe(q);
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
    this._wide = null; this._ph = DT.idea.phone(); this.hint(root, DT);
    this.stick(root, DT); this._cur = null; this.spy(root, DT); this.fold(root, DT); this.stripArrows(root, DT); this.toolsFade(root); this.watchStrip(root, DT);
  },
  /* ---------- the panels ---------- */
  panel(root, k) { return root.querySelector(`[data-h-panel="${k}"]`); },
  syncFilters(root, on) {
    const tg = root.querySelector('[data-f-toggle]'); const p = root.querySelector('#dt-find-p');
    if (tg) tg.setAttribute('aria-expanded', String(on)); if (p) p.hidden = !on; DT.keep('fopen', on ? 1 : 0);
  },
  open(root, DT, k, el) {
    const H = DT.herr; const I = DT.idea; const p = this.panel(root, k); if (!p) return;
    if (this._open === k) return;
    if (this._open) this.close(root, DT, { focus: false, swap: true });
    /* bring the block to its place under the header first, so the panel always drops from the same spot */
    const hold = root.querySelector('[data-h-hold]'); const head = I.headH(); const t = hold.getBoundingClientRect().top;
    if (t > head + 0.5) { if (this._y0 == null) this._y0 = window.scrollY; DT.jump(window.scrollY + t - head); this.spy(root, DT); }
    if (k === 'buscar') { this.syncFilters(root, true); const c = root.querySelector('[data-h-fcount]'); if (c) c.textContent = this.found(DT); }
    else p.querySelector('[data-h-pbody]').innerHTML = H.body(k, this);
    this.stick(root, DT); this.place(root);
    root.querySelectorAll('[data-h-open]').forEach((b) => b.setAttribute('aria-expanded', String(b.getAttribute('data-h-open') === k)));
    p.hidden = false; root.querySelector('[data-h-dim]').hidden = false; p.querySelector('[data-h-pbody]').scrollTop = 0;
    if (!this._locked) { H.lock(true); this._locked = true; }
    this._open = k; this._opener = (el && el.matches && el.matches('[data-h-open]') ? el : null) || root.querySelector(`.y-bar [data-h-open="${k}"]`) || root.querySelector(`[data-h-open="${k}"]`);
    requestAnimationFrame(() => p.classList.add('is-in'));
    H.focus(p);
  },
  close(root, DT, o = {}) {
    const k = this._open; if (!k) return; const H = DT.herr; const p = this.panel(root, k);
    if (p) { p.hidden = true; p.classList.remove('is-in'); }
    const dim = root.querySelector('[data-h-dim]'); if (dim) dim.hidden = true;
    root.querySelectorAll('[data-h-open]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    if (k === 'buscar') this.syncFilters(root, false);
    this._open = null; const opener = this._opener; this._opener = null;
    if (o.swap) return;
    if (this._locked) { H.lock(false); this._locked = false; }
    /* back where the buyer was before the panel moved the page, unless they chose somewhere to go */
    const y0 = this._y0; this._y0 = null;
    if (y0 != null && !o.stay && o.focus !== false) DT.jump(y0);
    this.spy(root, DT);
    if (o.focus !== false && opener && document.contains(opener)) try { opener.focus({ preventScroll: true }); } catch (e) {}
  },
  /* back up to the bar in its place under the title */
  up(root, DT) {
    const I = DT.idea; this.close(root, DT, { focus: false, stay: true });
    const sec = root.querySelector('#x-farms'); const h = sec && sec.querySelector('.dt-phead .dt-title'); if (!sec) return;
    window.scrollTo({ top: Math.max(0, sec.getBoundingClientRect().top + window.scrollY - I.headH()), behavior: I.reduced() ? 'auto' : 'smooth' });
    if (h) { h.setAttribute('tabindex', '-1'); I.focus(h); }
  },
  mount(root, DT) {
    const I = DT.idea; const H = DT.herr; this._root = root; this._open = null; this._y0 = null; this._locked = false; this.after(root, DT);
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
      this.fold(root, DT); this.stick(root, DT); this.stripArrows(root, DT); this.toolsFade(root); if (this._open) this.place(root);
      this.hint(root, DT); const ph = I.phone(); if (ph !== this._ph) { this._ph = ph; if (String(DT.kept('sort', 'rec')) !== 'rec') { this.fill(root, DT); return; } }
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
      const st = t.closest('[data-x-story]'); if (st && root.contains(st)) { e.preventDefault(); this.story(root, DT, st.getAttribute('data-x-story')); return; }
      const sc = t.closest('[data-x-sc]'); if (sc && root.contains(sc)) { if (sc.getAttribute('aria-disabled') === 'true') return; const row = root.querySelector('[data-x-chips]'); if (row) row.scrollBy({ left: Number(sc.getAttribute('data-x-sc')) * Math.max(200, row.clientWidth * 0.7), behavior: I.reduced() ? 'auto' : 'smooth' }); return; }
      if (t.closest('[data-h-dim]')) { this.close(root, DT); return; }
      if (t.closest('[data-h-up]')) { e.preventDefault(); this.up(root, DT); return; }
      if (t.closest('[data-h-done]')) {
        this.close(root, DT, { focus: false, stay: true }); this._y0 = null;
        const list = root.querySelector('#x-all'); if (list) window.scrollTo({ top: Math.max(0, list.getBoundingClientRect().top + window.scrollY - this._stick + 10), behavior: I.reduced() ? 'auto' : 'smooth' });
        const first = root.querySelector('[data-x-block]'); I.focus(first ? this.title(first) : root.querySelector('[data-f-clear="res"]')); return;
      }
      /* a filter pressed in the panel: say what is left */
      if (t.closest('[data-f-k],[data-f-clear]')) { const c = root.querySelector('[data-h-fcount]'); if (c) c.textContent = this.found(DT); }
    };
    this._onChange = (e) => {
      const s = e.target.closest && e.target.closest('[data-x-sort]'); if (!s) return;
      DT.keep('sort', s.value); this.fill(root, DT);
      const said = root.querySelector('[data-x-said]'); if (said) said.textContent = I.T(`Lots sorted: ${s.options[s.selectedIndex].text}`, `Lotes ordenados: ${s.options[s.selectedIndex].text}`);
    };
    this._onRowScroll = (e) => { const t = e.target; if (!t || !t.matches) return; if (t.matches('[data-x-chips]')) this.stripArrows(root, DT); else if (t.matches('[data-h-tools]')) this.toolsFade(root); };
    this._onKey = (e) => {
      if (!this._open || !root.isConnected) return;
      if (e.key === 'Escape') { if (document.querySelector('.dt-layer')) return; e.preventDefault(); this.close(root, DT); return; }
      if (e.key === 'Tab') H.trap(root.querySelector('[data-h-top]'), e);
    };
    /* every «Ver lotes» (the hero, the site menu, its photo card): land on the first farm right under the fixed block, so its lots are not hidden under it */
    this._onHero = (e) => {
      const a = e.target.closest && e.target.closest('a[href="#dt-lots"]'); if (!a || !root.isConnected) return;
      const b = root.querySelector('[data-x-block]'); const card = b && b.querySelector('[data-lotcard]'); if (!card) return;
      e.preventDefault(); e.stopPropagation();
      /* a link from the site menu closes the menu first, as the shell does for its own links */
      if (!a.closest('.dt-hero')) ['JMB_close', 'JMT_close'].forEach((f) => { if (typeof window[f] === 'function') try { window[f](); } catch (er) {} });
      if (this._open) this.close(root, DT, { focus: false, stay: true });
      const blk = root.querySelector('[data-h-blk]'); const stick = I.headH() + (blk ? blk.offsetHeight : 0);
      const target = I.phone() ? card.getBoundingClientRect().top + window.scrollY - stick - 10 : b.getBoundingClientRect().top + window.scrollY - stick;
      window.scrollTo({ top: Math.max(0, target), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(card);
    };
    root.addEventListener('click', this._onClick); root.addEventListener('change', this._onChange); root.addEventListener('scroll', this._onRowScroll, { capture: true, passive: true });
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
    if (r) { r.removeEventListener('click', this._onClick); r.removeEventListener('change', this._onChange); r.removeEventListener('scroll', this._onRowScroll, { capture: true }); }
    this._root = null;
  }
});
