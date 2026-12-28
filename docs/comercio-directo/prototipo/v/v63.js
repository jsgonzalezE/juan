/* v63 · Herramientas al costado (form 4.13, on top of 4.10). Computers: the store's tools are a slim column on the left
   (icon over its name) that stays in view while you read; on top of the farms, one bar with the search field and the strip
   of farms (round photos and names, «Ver todas», «Arriba») that stays under the site header. Each tool opens as a drawer
   right next to the column: the farms move over and stay in view beside it, so you can keep scrolling and ticking
   «Comparar» while it is open (not modal: Escape and its ✕ close it, the focus goes in and back, Tab is never held).
   From 1024 px the drawer has its own column (narrower below 1200 px), so every computer keeps the farms beside it.
   Tablets (768-1023 px) keep the column; the drawer then floats over the farms, under the bar.
   Phones: a compact row with the search, «Herramientas» and the round icons of every tool, and the strip of farms under
   it, both fixed once you scroll. «Herramientas» slides in a full-screen panel from the side with every tool (icon, name
   and one line on what it does) and «← Volver»; each tool opens the same way.
   The farms are 4.10's: on computers a shop grid by farm with its fixed bar, sort, story; on phones the cover first and its
   lots in a row. Every buyable lot carries a «Comparar» check (DT.herr). */
DT.register({
  id: 'v63', n: '4.13', lotPage: true, defView: 'farm',
  name: { es: 'Herramientas al costado', en: 'Tools on the side' },
  idea: { es: 'En la computadora, una columna fija a la izquierda con las funciones; cada una abre un panel al lado y las fincas siguen a la vista. En el celular, una fila con el buscador y Herramientas, que abre un panel de lado.', en: 'On the computer, a fixed column on the left holds the tools; each one opens a panel beside it and the farms stay in view. On the phone, a row with the search and Tools, which opens a panel from the side.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  /* six farms at a time on phones (as v34), ten on wider screens */
  pageSize() { return DT.idea.phone() ? 6 : 10; },
  css: `
.V .x-pick{padding-bottom:26px}
.V .z-app{margin-top:22px}
/* ================= the tools ================= */
.V .z-tools{display:flex;min-width:0}
.V .z-rlab{display:none}
.V .z-menu{display:none}
.V .z-fns{display:flex;min-width:0}
.V .z-fn{position:relative;flex:none;display:flex;align-items:center;color:var(--ink);font:500 11.5px/1.15 Poppins,sans-serif;transition:background .15s,color .15s}
.V .z-fn__ic{position:relative;flex:none;display:grid;place-items:center;transition:background .15s,color .15s}
.V .z-fn__ic .h-ico{width:21px;height:21px}
.V .z-fn .h-badge,.V .z-fn .dt-find__n{position:absolute;top:-7px;left:calc(50% + 5px);min-width:18px;height:18px;padding:0 4px;border:2px solid #fff;box-sizing:content-box;font-size:11px}
.V .z-fn .dt-find__n{display:inline-grid;place-items:center;border-radius:999px;background:var(--ink);color:#fff;font:600 11px/1 Poppins,sans-serif}
.V .z-fn .dt-find__n[hidden],.V .z-fn .h-badge[hidden]{display:none}
.V .z-fn:focus-visible,.V .z-menu:focus-visible{outline:2px solid var(--ink);outline-offset:1px}
/* ================= the strip of farms (and the search field, on computers, in the same bar) ================= */
.V .z-strip{display:flex;align-items:center;gap:6px;min-width:0}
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
.V .z-sb{position:relative;flex:none;display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 14px 0 11px;border-radius:999px;background:var(--paper);font:500 12.5px/1 Poppins,sans-serif;color:var(--ink);white-space:nowrap;transition:background .15s,color .15s}
.V .z-sb::after{content:"";position:absolute;left:0;right:0;top:50%;height:44px;transform:translateY(-50%)}
.V .z-sb .h-ico{width:18px;height:18px}
.V .z-sb:hover{background:var(--sand)}
.V .z-sb[aria-expanded=true]{background:var(--ink);color:#fff}
.V .z-sb--up{background:#fff;border:1px solid var(--line-2)}
/* under the bar: the view, the sort, what the search found, the price note */
.V .z-view{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:14px}
.V .z-view__a{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px}
.V .z-view .dt-find__sum{flex:1 1 100%}
.V .z-view .dt-find__sum:not(.is-on){display:none}
.V .z-view .dt-find__sum.is-on{margin-top:0}
.V .z-view .dt-lotsnote{flex:1 1 100%}
/* ================= the panels ================= */
.V .z-pnl[hidden]{display:none}
.V .z-pnl{display:flex;flex-direction:column;background:#fff}
.V .z-pnl__in{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain}
.V .z-back{display:none}
.V .z-pnl .dt-find__panel{margin:0;padding:0;background:none;flex-direction:column;gap:18px}
.V .z-done{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding-top:4px}
.V .z-done p{font:500 13px/1.4 Poppins,sans-serif;color:var(--ink)}
/* the list of every tool (phones) */
.V .z-mh{display:grid;gap:4px;margin-bottom:16px}
.V .z-mt{font-family:"Yanone Kaffeesatz",sans-serif;font-weight:600;font-size:28px;line-height:1;text-transform:uppercase;color:var(--ink);outline:none}
.V .z-ms{font-size:12.5px;line-height:1.45;color:var(--ink-3)}
.V .z-ml{display:grid;gap:8px}
.V .z-mi{display:flex;align-items:center;gap:12px;width:100%;min-height:66px;padding:10px 12px 10px 10px;border:1px solid var(--line);border-radius:14px;background:#fff;text-align:left;color:var(--ink);transition:border-color .2s}
.V .z-mi:hover{border-color:var(--ink)}
.V .z-mi__ic{position:relative;flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--paper);color:var(--brown)}
.V .z-mi__ic .h-badge{position:absolute;top:-4px;right:-6px;border:2px solid #fff;box-sizing:content-box}
.V .z-mi__ic .h-badge[hidden]{display:none}
.V .z-mi__t{display:grid;gap:2px;flex:1;min-width:0}
.V .z-mi__t b{font:600 14px/1.3 Poppins,sans-serif}
.V .z-mi__t span{font-size:12.5px;line-height:1.4;color:var(--ink-3)}
.V .z-mi__go{flex:none;width:18px;height:18px;color:var(--ink-3)}
/* ================= computers and tablets: the column, the drawer beside it, the bar on top of the farms ================= */
@media (min-width:768px){
  .V .z-app{--z-rw:96px;--z-dw:0px;--z-qw:214px;--z-bar:62px;display:grid;grid-template-columns:var(--z-rw) var(--z-dw) var(--z-qw) minmax(0,1fr);grid-template-rows:var(--z-bar) auto 1fr;align-items:start}
  .V .z-top,.V .z-hold,.V .z-blk{display:contents}
  /* the column: it starts beside the bar and stays in view under the header */
  .V .z-tools{grid-column:1;grid-row:1 / -1;position:sticky;top:calc(var(--z-head,80px) + 10px);z-index:20;flex-direction:column;align-items:stretch;width:calc(var(--z-rw) - 16px);padding:10px 6px 8px;border:1px solid var(--line-2);border-radius:18px;background:#fff;box-shadow:0 6px 20px rgba(22,21,19,.05)}
  /* on a very short screen the column scrolls inside itself, so its last tool never hides under the bottom edge */
  .V .z-tools{max-height:calc(100vh - var(--z-head,80px) - 20px - var(--z-vb,0px));overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
  .V .z-rlab{display:block;margin:0 0 8px;font:500 11px/1.2 Oswald,sans-serif;letter-spacing:1px;text-transform:uppercase;color:var(--ink-3);text-align:center}
  .V .z-fns{flex-direction:column;gap:2px}
  .V .z-sep{display:block;height:1px;margin:4px 10px;background:var(--line)}
  .V .z-fn{flex-direction:column;justify-content:center;gap:5px;width:100%;min-height:60px;padding:7px 2px;border-radius:12px;text-align:center}
  .V .z-fn__ic{width:40px;height:28px}
  .V .z-fn:hover{background:var(--paper)}
  .V .z-fn[aria-expanded=true]{background:var(--ink);color:#fff}
  .V .z-fn[aria-expanded=true] .dt-find__n,.V .z-fn[aria-expanded=true] .h-badge{border-color:var(--ink);background:#fff;color:var(--ink)}
  /* one bar on top of the farms: the search field, then the strip */
  .V .z-blk>.dt-find__q{grid-column:3;grid-row:1 / -1;position:sticky;top:var(--z-head,80px);z-index:31;display:flex;align-items:center;height:var(--z-bar);max-width:none;background:#fff}
  .V .z-blk>.dt-find__q .dt-find__in{height:44px;padding-right:40px}
  .V .z-strip{grid-column:4;grid-row:1 / -1;position:sticky;top:var(--z-head,80px);z-index:31;height:var(--z-bar);padding:0 0 0 10px;background:#fff}
  .V .z-strip .x-chip{height:42px;padding-right:15px}
  .V .z-strip .x-chip .dt-photo{width:34px;height:34px}
  .V .z-app.is-stuck .z-blk>.dt-find__q,.V .z-app.is-stuck .z-strip{box-shadow:0 1px 0 var(--line),0 12px 16px -14px rgba(22,21,19,.3)}
  .V .z-view{grid-column:3 / -1;grid-row:2;margin-top:12px}
  .V .z-list{grid-column:3 / -1;grid-row:3;min-width:0;container:z-main / inline-size}
  /* the drawer: one panel at a time, its own scroll */
  .V .z-pnl{border:1px solid var(--line-2);border-radius:18px;box-shadow:0 16px 36px rgba(22,21,19,.12)}
  .V .z-pnl__in{padding:18px 20px 24px}
  .V .z-pnl--menu{display:none!important}
  .V .z-pnl .h-ph__t{font-size:28px}
}
@media (min-width:768px) and (prefers-reduced-motion:no-preference){
  .V .z-pnl{opacity:0;transform:translateX(-14px);transition:opacity .18s ease,transform .22s ease}
  .V .z-pnl.is-in{opacity:1;transform:none}
}
/* computers: the drawer takes its own column and the farms move over, still in view (two lots a row below 1200 px) */
@media (min-width:1024px){
  .V .z-app.is-drw{--z-dw:376px;--z-qw:168px}
  /* with the drawer open the bar is shorter: «Ver todas» and «Arriba» keep only their icon, so the farms keep the room */
  .V .z-app.is-drw .z-sb{width:42px;height:42px;padding:0;justify-content:center}
  .V .z-app.is-drw .z-sb>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .V .z-drawer{grid-column:2;grid-row:1 / -1;position:sticky;top:calc(var(--z-head,80px) + 10px);z-index:25;width:calc(var(--z-dw) - 20px);height:calc(100vh - var(--z-head,80px) - 22px - var(--z-vb,0px))}
  .V .z-app:not(.is-drw) .z-drawer{display:none}
  .V .z-pnl{height:100%}
}
@media (min-width:1200px){.V .z-app.is-drw{--z-dw:400px;--z-qw:212px}}
/* tablets: the drawer floats beside the column, over the farms and under the bar */
@media (min-width:768px) and (max-width:1023px){
  .V .z-drawer{grid-column:2;grid-row:1;width:0;height:0}
  .V .z-pnl{position:fixed;z-index:32;top:var(--z-pt,150px);left:var(--z-pl,120px);width:var(--z-pw,380px);height:var(--z-ph,60vh)}
}
@media (min-width:1100px){
  .V .z-wrap{max-width:1312px}
  .V .z-app{--z-rw:112px;--z-qw:262px}
  .V .z-fn{font-size:12px}
}
/* tablets: no label over the column (the names say it), a shorter search field, «Ver todas» and «Arriba» as round
   icons (their names stay for screen readers and as a tip), so the strip keeps room for the farms */
@media (min-width:768px) and (max-width:1099px){
  .V .z-rlab{display:none}
}
@media (min-width:768px) and (max-width:1023px){
  .V .z-app{--z-qw:168px}
  .V .z-sb{width:42px;height:42px;padding:0;justify-content:center}
  .V .z-sb>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
}
/* short screens (laptops): a tighter column, so all of it stays in view */
@media (min-width:768px) and (max-height:820px){
  .V .z-fn{min-height:50px;padding:4px 2px;gap:3px}
  .V .z-rlab{margin-bottom:4px}
  .V .z-tools{padding-top:8px;padding-bottom:6px}
}
@media (min-width:1600px){
  .V .z-wrap{max-width:1512px}
  .V .z-app.is-drw{--z-dw:440px}
}
/* ================= phones ================= */
@media (max-width:767px){
  .V .z-app{margin-top:14px}
  .V .z-hold{position:relative}
  .V .z-blk{position:relative;z-index:30;display:flex;flex-wrap:wrap;align-items:center;gap:5px}
  .V .z-blk.is-fix{position:fixed;left:0;right:0;top:var(--z-head,88px);padding:5px 12px 4px;background:rgba(255,255,255,.97);border-bottom:1px solid var(--line);box-shadow:0 8px 22px rgba(22,21,19,.08);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
  /* the row: search, «Herramientas», the round icons you swipe */
  .V .z-blk>.dt-find__q{order:1;flex:0 0 clamp(104px,31%,170px);min-width:0;max-width:none}
  .V .z-blk>.dt-find__q>.dt-ico{left:11px;width:17px;height:17px;margin-top:-8.5px}
  .V .z-blk>.dt-find__q .dt-find__in{height:44px;padding:0 8px 0 33px;font-size:16px;background:var(--paper);border-color:transparent}
  .V .z-blk>.dt-find__q .dt-find__in:focus{background:#fff;border-color:var(--ink)}
  .V .z-blk>.dt-find__q:has(.dt-find__x:not([hidden])) .dt-find__in{padding-right:40px}
  .V .z-blk>.dt-find__q .dt-find__x{right:2px;width:40px;height:40px;margin-top:-20px}
  .V .z-tools{order:2;flex:1 1 0;align-items:center;gap:4px}
  .V .z-menu{position:relative;flex:none;display:inline-flex;align-items:center;gap:6px;height:44px;padding:0 12px 0 10px;border-radius:999px;background:var(--ink);color:#fff;font:500 12.5px/1 Poppins,sans-serif;white-space:nowrap}
  .V .z-menu .z-ico{width:18px;height:18px;stroke-width:1.7}
  .V .z-menu[aria-expanded=true]{background:var(--brown)}
  .V .z-fns{flex:1 1 auto;gap:2px;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain;padding:2px 0}
  .V .z-fns::-webkit-scrollbar{display:none}
  .V .z-fns.is-r{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 22px),transparent 100%);mask-image:linear-gradient(90deg,#000 calc(100% - 22px),transparent 100%)}
  .V .z-fns.is-l{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 22px);mask-image:linear-gradient(90deg,transparent 0,#000 22px)}
  .V .z-fns.is-l.is-r{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 22px,#000 calc(100% - 22px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 22px,#000 calc(100% - 22px),transparent 100%)}
  .V .z-sep{display:none}
  .V .z-fn{width:42px;height:42px;justify-content:center;border-radius:50%}
  .V .z-fn__ic{width:40px;height:40px;border-radius:50%;background:var(--paper)}
  .V .z-fn__ic .h-ico{width:20px;height:20px}
  .V .z-fn__t{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .V .z-fn[aria-expanded=true] .z-fn__ic{background:var(--ink);color:#fff}
  .V .z-fn .h-badge,.V .z-fn .dt-find__n{top:-3px;left:auto;right:-4px}
  /* the strip under it */
  .V .z-strip{order:3;flex:1 1 100%;gap:4px}
  .V .x-minirow{gap:5px;margin-left:-2px}
  .V .x-chip{height:40px;padding:0 12px 0 4px;font-size:12px}
  .V .x-chip .dt-photo{width:30px;height:30px}
  .V .z-sb{padding:0 11px 0 9px;font-size:12px;gap:5px}
  .V .z-sb--up{display:none;width:40px;padding:0;justify-content:center}
  .V .z-blk.is-fix .z-sb--up{display:inline-flex}
  .V .z-sb--up .z-sb__t{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .V .z-view{margin-top:12px;gap:10px}
  .V .z-view__a{flex:1 1 100%}
  .V .z-view .dt-view{display:flex;width:100%}
  .V .z-view .dt-view__l{display:none}
  .V .z-view .dt-view>button{flex:1}
  /* a tool takes the whole screen under the row, sliding in from the side */
  .V .z-pnl{position:fixed;z-index:31;left:0;right:0;top:var(--z-pt,150px);bottom:var(--z-pb,0px);box-shadow:0 18px 30px rgba(22,21,19,.18)}
  .V .z-back{display:flex;align-items:center;flex:none;min-height:52px;padding:4px 8px;border-bottom:1px solid var(--line)}
  .V .z-backb{position:relative;display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 16px 0 10px;border-radius:999px;font:500 13.5px/1 Poppins,sans-serif;color:var(--ink)}
  .V .z-backb:hover{background:var(--paper)}
  .V .z-backb .dt-ico{width:18px;height:18px;transform:rotate(180deg)}
  .V .z-pnl__in{padding:16px 16px 28px}
}
@media (max-width:767px) and (prefers-reduced-motion:no-preference){
  .V .z-pnl{transform:translateX(100%);transition:transform .26s cubic-bezier(.2,.7,.2,1)}
  .V .z-pnl.is-in{transform:none}
}
@media (max-width:359px){.V .z-blk>.dt-find__q{flex-basis:100px}.V .z-menu{padding:0 10px 0 9px}}
/* ---------- one farm after another (4.10) ---------- */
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
  .V .x-farm{--x-cols:3}
  .V .x-sort{position:relative;display:inline-flex;align-items:center;height:44px;border:1px solid var(--line-2);border-radius:999px;background:#fff;transition:border-color .2s}
  .V .x-sort:hover{border-color:var(--ink)}
  .V .x-sort:has(select:focus-visible){outline:2px solid rgba(22,21,19,.55);outline-offset:2px;border-color:var(--ink)}
  .V .x-sort__l{padding:0 2px 0 16px;font:500 11px/1 Oswald,sans-serif;letter-spacing:1.4px;text-transform:uppercase;color:var(--ink-3);white-space:nowrap;cursor:pointer}
  .V .x-sort__s{height:42px;padding:0 40px 0 6px;border:0;border-radius:0 999px 999px 0;background:transparent;font:500 13px/1 Poppins,sans-serif;color:var(--ink);cursor:pointer;-webkit-appearance:none;appearance:none}
  .V .x-sort__s:focus-visible{outline:none}
  .V .x-sort>.dt-ico{position:absolute;right:16px;top:50%;width:16px;height:16px;margin-top:-8px;pointer-events:none}
  .V .x-farm{display:block;padding:0;margin-top:40px;border:0}
  .V .x-farm:first-of-type{margin-top:22px}
  .V .x-side{display:contents}
  .V .x-cover{display:none}
  .V .x-bar{position:sticky;top:var(--x-stick,141px);z-index:6;display:flex;align-items:center;gap:8px 16px;min-height:62px;padding:8px 12px 8px 9px}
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
  .V .x-lots .dt-prod,.V .x-lots .h-cbox,.V .x-fill__btn,.V .x-lots .dt-cut .dt-link{scroll-margin-top:calc(var(--x-stick,141px) + 76px);scroll-margin-bottom:72px}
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
/* the room the farms have (it changes when the drawer opens): as many lots in a row as fit, the rest of a short row
   filled by the farm's land and its words, a narrower bar when the room is short */
@container z-main (max-width:599px){
  .V .x-farm{--x-cols:2}
  .V .x-fill:nth-child(2n+1){display:none}
}
@container z-main (min-width:600px) and (max-width:939px){
  .V .x-fill:nth-child(3n+1){display:none}
  .V .x-fill:nth-child(3n+2){grid-column:span 2}
}
@container z-main (min-width:940px) and (max-width:1299px){
  .V .x-farm{--x-cols:4}
  .V .x-fill:nth-child(4n+1){display:none}
  .V .x-fill:nth-child(4n+2){grid-column:span 3}
  .V .x-fill:nth-child(4n+3){grid-column:span 2}
}
@container z-main (min-width:1300px){
  .V .x-farm{--x-cols:5}
  .V .x-fill:nth-child(5n+1){display:none}
  .V .x-fill:nth-child(5n+2){grid-column:span 4}
  .V .x-fill:nth-child(5n+3){grid-column:span 3}
  .V .x-fill:nth-child(5n+4){grid-column:span 2}
}
@container z-main (max-width:799px){
  .V .x-bar{display:grid;grid-template-columns:40px minmax(0,1fr) auto;align-items:center;column-gap:14px;row-gap:3px}
  .V .x-bar__ph{grid-row:1 / span 2}
  .V .x-bar__id{grid-column:2;display:block}
  .V .x-bar__where{margin-top:3px}
  .V .x-bar__n{grid-column:2;margin:0;text-align:left;font-size:12px;color:var(--ink-3)}
  .V .x-bar__act{grid-column:3;grid-row:1 / span 2}
}
@media (min-width:768px) and (prefers-reduced-motion:no-preference){.V .x-bar__story .dt-ico{transition:transform .2s}}
@media (prefers-reduced-motion:reduce){.V .z-fn,.V .z-fn__ic,.V .z-sb,.V .x-chip,.V .z-mi{transition:none}}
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
  /* «Herramientas»: four squares, in DT.icon's line style */
  ico() { return '<svg class="dt-ico z-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="4" y="4" width="6.6" height="6.6" rx="1.7"/><rect x="13.4" y="4" width="6.6" height="6.6" rx="1.7"/><rect x="4" y="13.4" width="6.6" height="6.6" rx="1.7"/><rect x="13.4" y="13.4" width="6.6" height="6.6" rx="1.7"/></svg>'; },
  render(DT) {
    const I = DT.idea; const T = I.T; const H = DT.herr; const view = I.view(this); const res = this.res(DT); const esc = DT.esc;
    /* one search for the whole page: I.F.bar is drawn once and its pieces go where this form wants them */
    DT.keep('fopen', 0);
    const tpl = document.createElement('template'); tpl.innerHTML = I.F.bar(this).trim();
    const box = tpl.content.firstElementChild; const part = (sel) => { const el = box.querySelector(sel); return el ? el.outerHTML : ''; };
    const n = I.F.n(); const items = H.items(); const it = (k) => items.find((x) => x.k === k);
    const fn = (k) => { const x = it(k); return `<button type="button" class="z-fn" data-h-open="${k}" aria-expanded="false" aria-controls="h-p-${k}"><span class="z-fn__ic">${x.ico}${k === 'comparar' ? H.badgeHtml('comparar') : ''}</span><span class="z-fn__t">${esc(x.short)}</span></button>`; };
    const filters = `<button type="button" class="z-fn" data-f-toggle data-h-open="buscar" aria-expanded="false" aria-controls="h-p-buscar"><span class="z-fn__ic">${H.icon('filter')}<span class="dt-find__n" data-f-n${n ? '' : ' hidden'}>${n}</span></span><span class="z-fn__t">${esc(T('Filters', 'Filtros'))}</span></button>`;
    const back = `<div class="z-back"><button type="button" class="z-backb" data-z-back>${DT.icon('arrow')}<span>${esc(T('Back', 'Volver'))}</span></button></div>`;
    const buscar = `<div class="h-b h-b--buscar" data-h-body="buscar">${H.head('buscar', { sub: T('Type a farm, a variety or a flavour in the search field; or narrow the farms here.', 'Escribe en el buscador una finca, una variedad o un sabor; o acota las fincas aquí.') })}
      ${part('#dt-find-p').replace(' hidden>', '>')}
      <div class="z-done"><p role="status" data-h-fcount>${esc(this.found(DT))}</p><button type="button" class="dt-btn dt-btn--sm" data-h-done>${esc(T('See the farms', 'Ver las fincas'))}</button></div></div>`;
    const menu = `<section class="z-pnl z-pnl--menu" id="z-p-menu" aria-labelledby="z-t-menu" data-z-list hidden>${back}<div class="z-pnl__in h-scroll">
        <div class="z-mh"><h2 class="z-mt" id="z-t-menu" tabindex="-1">${esc(T('Tools', 'Herramientas'))}</h2><p class="z-ms">${esc(T('Everything you can do in the store, without leaving this page.', 'Todo lo que puedes hacer en la tienda, sin salir de esta página.'))}</p></div>
        <ul class="z-ml">${items.map((x) => `<li><button type="button" class="z-mi" data-h-open="${x.k}" aria-expanded="false" aria-controls="h-p-${x.k}"><span class="z-mi__ic">${x.ico}${x.k === 'comparar' ? H.badgeHtml('comparar') : ''}</span><span class="z-mi__t"><b>${esc(x.label)}</b><span>${esc(x.hint)}</span></span>${H.icon('chev', 'z-mi__go')}</button></li>`).join('')}</ul>
      </div></section>`;
    const panels = H.KEYS.map((k) => `<section class="z-pnl" id="h-p-${k}" data-h-panel="${k}" aria-labelledby="h-t-${k}" hidden>${back}<div class="z-pnl__in h-scroll" data-h-pbody="${k}">${k === 'buscar' ? buscar : ''}</div></section>`).join('');
    return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide z-wrap">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. Use the tools to search, compare or find your coffee, or tap a farm in the strip to jump to it.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Usa las herramientas para buscar, comparar o encontrar tu café, o toca una finca en la tira para ir a ella.'))}
      <div class="z-app" data-f data-z-app>
        <div class="z-top" data-z-top>
          <div class="z-hold" data-z-hold><div class="z-blk" data-z-blk>
            <div class="z-tools" role="group" aria-label="${esc(T('Store tools', 'Herramientas de la tienda'))}" data-z-tools>
              <p class="z-rlab" aria-hidden="true">${esc(T('Tools', 'Herramientas'))}</p>
              <button type="button" class="z-menu" data-z-menu aria-expanded="false" aria-controls="z-p-menu">${this.ico()}<span>${esc(T('Tools', 'Herramientas'))}</span></button>
              <div class="z-fns" data-z-fns>${filters}<span class="z-sep" aria-hidden="true"></span>${['comparar', 'encuentra', 'escanea', 'diario', 'receta', 'comprar', 'fincas'].map(fn).join('')}</div>
            </div>
            ${part('.dt-find__q')}
            <nav class="x-mini z-strip" aria-label="${esc(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}" data-x-mini>
              <button type="button" class="x-marr x-marr--prev" data-x-sc="-1" aria-label="${esc(T('Previous farms', 'Fincas anteriores'))}" hidden>${DT.icon('arrow')}</button>
              <div class="x-minirow" data-x-chips>${this.chips(DT, res, view)}</div>
              <button type="button" class="x-marr" data-x-sc="1" aria-label="${esc(T('More farms', 'Más fincas'))}" hidden>${DT.icon('arrow')}</button>
              <button type="button" class="z-sb" data-h-open="fincas" aria-expanded="false" aria-controls="h-p-fincas" title="${esc(T('See all the farms', 'Ver todas las fincas'))}">${H.icon('fincas')}<span>${esc(T('See all', 'Ver todas'))}</span></button>
              <button type="button" class="z-sb z-sb--up" data-h-up title="${esc(T('Back to the top', 'Volver arriba'))}">${H.icon('up')}<span class="z-sb__t">${esc(T('Top', 'Arriba'))}</span></button>
            </nav>
          </div></div>
          <div class="z-drawer" data-z-drawer>${menu}${panels}</div>
        </div>
        <div class="z-view"><div class="z-view__a">${part('.dt-view')}${this.sortCtl(DT)}</div>${part('[data-f-sum]')}${I.priceNote()}</div>
        <div class="z-list" data-x-list>${this.list(DT, res, view)}</div>
      </div>
    </div></section>
    <section class="dt-sec">${DT.howCard()}</section>`;
  },
  fill(root, DT) {
    const I = DT.idea; const view = I.view(this); const res = this.res(DT);
    const set = (sel, html) => { const el = root.querySelector(sel); if (el) el.innerHTML = html; };
    set('[data-x-chips]', this.chips(DT, res, view)); set('[data-x-list]', this.list(DT, res, view));
    const c = root.querySelector('[data-h-fcount]'); if (c) c.textContent = this.found(DT);
    /* «Todas las fincas» follows the search while it is open beside the farms */
    if (this._open === 'fincas') DT.herr.refresh('fincas', { sub: DT.herr.item('fincas').hint });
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
  /* phone: the row and the strip in one block · 768-1023: the drawer floats · wider: the drawer has its own column */
  mode() { const I = DT.idea; return I.phone() ? 'phone' : matchMedia('(min-width:1024px)').matches ? 'split' : 'over'; },
  /* where things stick: the bar (or the phone block) under the site header, the farm bars under it */
  stick(root, DT) {
    const I = DT.idea; const head = I.headH(); const blk = root.querySelector('[data-z-blk]'); const s = root.querySelector('[data-x-mini]');
    root.style.setProperty('--z-head', `${head}px`);
    this._head = head; this._stick = head + (I.phone() ? (blk ? blk.offsetHeight : 0) : (s ? s.offsetHeight : 62));
    root.style.setProperty('--x-stick', `${this._stick - 1}px`);
  },
  /* the version bar's room; where the panel goes on phones (under the row) and on tablets (beside the column, under the bar) */
  place(root, DT) {
    const I = DT.idea; const mode = this.mode(); const head = this._head || I.headH();
    const vb = document.querySelector('.vb'); const vbh = vb && getComputedStyle(vb).display !== 'none' && vb.getBoundingClientRect().top < window.innerHeight ? Math.max(0, window.innerHeight - vb.getBoundingClientRect().top) : 0;
    root.style.setProperty('--z-vb', `${Math.round(vbh)}px`);
    const q = root.querySelector('[data-z-blk] > .dt-find__q');
    if (mode === 'phone') {
      const t = root.querySelector('[data-z-tools]');
      const top = Math.max(q ? q.getBoundingClientRect().bottom : 0, t ? t.getBoundingClientRect().bottom : 0) + 5;
      root.style.setProperty('--z-pt', `${Math.round(top)}px`); root.style.setProperty('--z-pb', `${Math.round(vbh)}px`);
    } else if (mode === 'over') {
      const s = root.querySelector('[data-x-mini]'); if (!s || !q) return;
      const sb = s.getBoundingClientRect(); const left = q.getBoundingClientRect().left; const top = Math.max(sb.bottom, head) + 8;
      root.style.setProperty('--z-pt', `${Math.round(top)}px`); root.style.setProperty('--z-pl', `${Math.round(left)}px`);
      root.style.setProperty('--z-pw', `${Math.round(Math.min(400, sb.right - left - 24))}px`);
      root.style.setProperty('--z-ph', `${Math.round(Math.max(240, window.innerHeight - top - vbh - 12))}px`);
    }
  },
  /* the phone block becomes fixed once it reaches the header; on wider screens the bar sticks by itself and is marked
     stuck; the farm being read is marked in the strip */
  spy(root, DT) {
    const I = DT.idea; const app = root.querySelector('[data-z-app]'); const mini = root.querySelector('[data-x-mini]'); if (!app || !mini) return;
    const head = this._head || I.headH(); const phone = I.phone(); const hold = root.querySelector('[data-z-hold]'); const blk = root.querySelector('[data-z-blk]');
    let fix;
    if (phone) {
      fix = hold.getBoundingClientRect().top <= head + 0.5;
      if (fix !== blk.classList.contains('is-fix')) {
        hold.style.height = fix ? `${blk.offsetHeight}px` : ''; blk.classList.toggle('is-fix', fix);
        this.stick(root, DT); this.stripArrows(root, DT); this.toolsFade(root);
      }
    } else {
      if (blk.classList.contains('is-fix')) { blk.classList.remove('is-fix'); hold.style.height = ''; }
      fix = app.getBoundingClientRect().top <= head + 0.5;
    }
    if (fix !== mini.classList.contains('is-shown')) mini.classList.toggle('is-shown', fix);
    app.classList.toggle('is-stuck', fix && !phone);
    if (this._open && this.mode() === 'over') this.place(root, DT);
    const blocks = [...root.querySelectorAll('[data-x-block]')]; if (!blocks.length) return;
    const stick = this._stick || head + 62;
    if (!phone) blocks.forEach((b) => { const bar = b.querySelector('[data-x-bar]'); if (!bar) return; const bt = bar.getBoundingClientRect().top; const st = fix && bt <= stick + 1 && b.getBoundingClientRect().top < bt - 1; if (st !== bar.classList.contains('is-stuck')) bar.classList.toggle('is-stuck', st); });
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
    const over = !DT.idea.phone() && !matchMedia('(pointer:coarse)').matches && row.scrollWidth > room + 4;
    if (over !== shown) btns.forEach((b) => { b.hidden = !over; });
    const more = row.scrollWidth > row.clientWidth + 4;
    const l = more && row.scrollLeft >= 8; const r = more && row.scrollLeft + row.clientWidth <= row.scrollWidth - 8;
    row.classList.toggle('is-l', l); row.classList.toggle('is-r', r);
    btns[0].setAttribute('aria-disabled', String(!l)); btns[1].setAttribute('aria-disabled', String(!r));
  },
  /* the phone's round icons: a soft edge where more wait */
  toolsFade(root) { const t = root.querySelector('[data-z-fns]'); if (!t) return; const ph = DT.idea.phone(); t.classList.toggle('is-r', ph && t.scrollLeft + t.clientWidth < t.scrollWidth - 6); t.classList.toggle('is-l', ph && t.scrollLeft > 6); },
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
    this._wide = null; this._ph = DT.idea.phone(); this.hint(root, DT); this.stick(root, DT); this.place(root, DT); this._cur = null;
    /* drawn again in place (the view switch): the open drawer stays open, quietly */
    if (this._open && !root.querySelector(`[data-h-panel="${this._open}"]:not([hidden])`)) { this.show(root, DT, this._open); this._opener = root.querySelector(`[data-z-fns] [data-h-open="${this._open}"]`); }
    if (this._menu && root.querySelector('[data-z-list][hidden]')) { this._menu = false; if (this._locked) { DT.herr.lock(false); this._locked = false; } }
    this.spy(root, DT); this.fold(root, DT); this.stripArrows(root, DT); this.toolsFade(root); this.watchStrip(root, DT);
  },
  /* ---------- the panels ---------- */
  panel(root, k) { return root.querySelector(`[data-h-panel="${k}"]`); },
  syncFilters(root, on) {
    const tg = root.querySelector('[data-f-toggle]'); const p = root.querySelector('#dt-find-p');
    if (tg) tg.setAttribute('aria-expanded', String(on)); if (p) p.hidden = !on; DT.keep('fopen', on ? 1 : 0);
  },
  /* the page behind a phone panel is left out of reach (Tab stays in the row and the panel) */
  inert(root, on) { ['[data-x-mini]', '.z-view', '[data-x-list]'].forEach((s) => { const el = root.querySelector(s); if (el) el.inert = !!on; }); },
  /* the reader's place: the first lot (or farm bar) in view under the bar, to keep it still when the farms move over */
  anchor(root) {
    const app = root.querySelector('[data-z-app]'); if (!app || app.getBoundingClientRect().top > (this._head || 80) + 1) return null;
    const line = (this._stick || 140) + 4;
    /* a farm bar stuck under the strip stays put whatever the layout does: the anchor is what scrolls with the page */
    const el = [...root.querySelectorAll('[data-x-block] [data-x-bar], [data-x-block] [data-lotcard]')].find((e) => { if (e.classList.contains('is-stuck')) return false; const r = e.getBoundingClientRect(); return r.height > 0 && r.bottom > line && r.top < window.innerHeight; });
    return el ? { el, top: el.getBoundingClientRect().top } : null;
  },
  reanchor(a) { if (!a || !a.el.isConnected) return; const d = a.el.getBoundingClientRect().top - a.top; if (Math.abs(d) > 1) DT.jump(window.scrollY + d); },
  /* before a panel opens: the block (phones) or the bar (wider screens) goes to its place under the header */
  toPlace(root, DT, mode) {
    const I = DT.idea; const head = I.headH();
    const ref = mode === 'phone' ? root.querySelector('[data-z-hold]') : root.querySelector('[data-z-app]'); if (!ref) return;
    const t = ref.getBoundingClientRect().top;
    if (t > head + 0.5) { if (this._y0 == null) this._y0 = window.scrollY; DT.jump(window.scrollY + t - head); this._yset = window.scrollY; this.spy(root, DT); }
  },
  /* the panel's DOM state only (also used to draw it again after a redraw) */
  show(root, DT, k) {
    const H = DT.herr; const I = DT.idea; const p = this.panel(root, k); if (!p) return;
    if (k === 'buscar') { this.syncFilters(root, true); const c = root.querySelector('[data-h-fcount]'); if (c) c.textContent = this.found(DT); }
    else p.querySelector('[data-h-pbody]').innerHTML = H.body(k, this, { sub: H.item(k).hint });
    root.querySelectorAll('[data-h-open]').forEach((b) => b.setAttribute('aria-expanded', String(b.getAttribute('data-h-open') === k)));
    p.hidden = false; const app = root.querySelector('[data-z-app]'); if (app) app.classList.add('is-drw');
    this.stick(root, DT); this.place(root, DT); p.querySelector('[data-h-pbody]').scrollTop = 0;
    if (I.reduced()) p.classList.add('is-in'); else requestAnimationFrame(() => p.classList.add('is-in'));
  },
  open(root, DT, k, el, o = {}) {
    const H = DT.herr; const p = this.panel(root, k); if (!p || this._open === k) return;
    const mode = this.mode(); const fromMenu = !!(el && el.closest && el.closest('[data-z-list]'));
    if (this._menu) this.closeMenu(root, DT, { swap: true });
    const keep = mode === 'split' && !o.quiet && !this._open ? this.anchor(root) : null;
    if (this._open) this.close(root, DT, { focus: false, swap: true });
    if (!o.quiet) this.toPlace(root, DT, mode);
    this.show(root, DT, k);
    if (keep) this.reanchor(keep);
    if (mode === 'phone') { if (!this._locked) { H.lock(true); this._locked = true; } this.inert(root, true); this.showFn(root, k); }
    this._open = k; this._from = fromMenu ? 'menu' : '';
    this._opener = fromMenu ? root.querySelector('[data-z-menu]') : (el && el.matches && el.matches('[data-h-open]') ? el : null) || root.querySelector(`[data-z-fns] [data-h-open="${k}"]`);
    if (!o.quiet || o.focus) H.focus(p);
  },
  /* phones: the round icon of the open tool comes into view in the row you swipe */
  showFn(root, k) {
    const row = root.querySelector('[data-z-fns]'); const b = row && row.querySelector(`[data-h-open="${k}"]`); if (!b) return;
    const rb = row.getBoundingClientRect(); const bb = b.getBoundingClientRect();
    if (bb.left < rb.left + 4 || bb.right > rb.right - 4) row.scrollTo({ left: Math.max(0, row.scrollLeft + (bb.left - rb.left) - (rb.width - bb.width) / 2), behavior: DT.idea.reduced() ? 'auto' : 'smooth' });
  },
  close(root, DT, o = {}) {
    const k = this._open; if (!k) return; const H = DT.herr; const p = this.panel(root, k); const mode = this.mode();
    const had = !!p && p.contains(document.activeElement);
    const keep = !o.swap && !o.keep && mode === 'split' ? this.anchor(root) : null;
    if (p) { p.hidden = true; p.classList.remove('is-in'); }
    root.querySelectorAll('[data-h-open]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    if (k === 'buscar') this.syncFilters(root, false);
    this._open = null; const opener = this._opener; this._opener = null; this._from = '';
    if (o.swap) return;
    const app = root.querySelector('[data-z-app]'); if (app) app.classList.remove('is-drw');
    if (this._locked) { H.lock(false); this._locked = false; } this.inert(root, false);
    if (keep) this.reanchor(keep);
    /* back where the buyer was before the panel moved the page, unless they went on reading or chose somewhere to go */
    const y0 = this._y0; this._y0 = null;
    if (y0 != null && !o.stay && o.focus !== false && Math.abs(window.scrollY - (this._yset || 0)) < 2) DT.jump(y0);
    this.stick(root, DT); this.spy(root, DT);
    if (o.focus !== false && (had || mode === 'phone') && opener && document.contains(opener)) try { opener.focus({ preventScroll: true }); } catch (e) {}
  },
  /* phones: «Herramientas», the list of every tool */
  openMenu(root, DT) {
    const H = DT.herr; const I = DT.idea; const box = root.querySelector('[data-z-list]'); if (!box || !I.phone()) return;
    if (this._open) this.close(root, DT, { focus: false, swap: true });
    this.toPlace(root, DT, 'phone');
    box.hidden = false; this._menu = true; this.stick(root, DT); this.place(root, DT); box.querySelector('.z-pnl__in').scrollTop = 0;
    root.querySelectorAll('[data-h-open]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    const m = root.querySelector('[data-z-menu]'); if (m) m.setAttribute('aria-expanded', 'true');
    if (!this._locked) { H.lock(true); this._locked = true; } this.inert(root, true);
    if (I.reduced()) box.classList.add('is-in'); else requestAnimationFrame(() => box.classList.add('is-in'));
  },
  closeMenu(root, DT, o = {}) {
    if (!this._menu) return; this._menu = false; const H = DT.herr; const box = root.querySelector('[data-z-list]');
    if (box) { box.hidden = true; box.classList.remove('is-in'); }
    const m = root.querySelector('[data-z-menu]'); if (m) m.setAttribute('aria-expanded', 'false');
    if (o.swap) return;
    if (this._locked) { H.lock(false); this._locked = false; } this.inert(root, false);
    const y0 = this._y0; this._y0 = null;
    if (y0 != null && !o.stay && Math.abs(window.scrollY - (this._yset || 0)) < 2) DT.jump(y0);
    this.spy(root, DT);
    if (o.focus !== false && m) try { m.focus({ preventScroll: true }); } catch (e) {}
  },
  /* «← Volver» in a tool: back to the list it was chosen from, or back to the page */
  back(root, DT) {
    const k = this._open; if (!k) { this.closeMenu(root, DT); return; }
    if (this._from !== 'menu') { this.close(root, DT); return; }
    this.close(root, DT, { focus: false, swap: true }); this.openMenu(root, DT);
    const b = root.querySelector(`[data-z-list] [data-h-open="${k}"]`); DT.idea.focus(b || root.querySelector('#z-t-menu'));
  },
  /* back up to the bar in its place under the title */
  up(root, DT) {
    const I = DT.idea; this.closeMenu(root, DT, { focus: false, stay: true }); if (this.mode() !== 'split') this.close(root, DT, { focus: false, stay: true });
    const sec = root.querySelector('#x-farms'); const h = sec && sec.querySelector('.dt-phead .dt-title'); if (!sec) return;
    window.scrollTo({ top: Math.max(0, sec.getBoundingClientRect().top + window.scrollY - I.headH()), behavior: I.reduced() ? 'auto' : 'smooth' });
    if (h) { h.setAttribute('tabindex', '-1'); I.focus(h); }
  },
  mount(root, DT) {
    const I = DT.idea; const H = DT.herr; this._root = root; this._open = null; this._menu = false; this._y0 = null; this._locked = false; this._mode = this.mode();
    this.after(root, DT);
    /* a drawer left open on a computer to open a lot (or to change the language) opens again before the page puts the
       reader back where they were, so the farms are laid out as they were; back from a lot opened inside a panel, that
       panel opens again (any width). Read once: a reload or another version starts with the drawer closed */
    const again = H.resume(); const kept = String(DT.kept('zopen', '') || ''); if (kept) DT.keep('zopen', '');
    if (this._mode === 'split' && H.KEYS.includes(again || kept)) this.open(root, DT, again || kept, null, { quiet: true, focus: !!again });
    else if (again) requestAnimationFrame(() => { if (root.isConnected && !this._open) this.open(root, DT, again); });
    const select = (id) => {
      const mode = this.mode();
      if (this._menu) this.closeMenu(root, DT, { focus: false, stay: true });
      if (this._open && mode !== 'split') this.close(root, DT, { focus: false, stay: true });
      const res = this.res(DT); const i = res.findIndex((r) => r.g.id === id); if (i < 0) return;
      DT.keep('sel', id);
      if (I.F.upTo(i, I.F.size(this))) this.fill(root, DT);
      const b = root.querySelector(`#x-f-${CSS.escape(id)}`); if (!b) return;
      this.stick(root, DT);
      let y = b.getBoundingClientRect().top + window.scrollY - this._stick;
      /* on phones the block is fixed once there: count it as fixed */
      if (I.phone() && !root.querySelector('[data-z-blk].is-fix')) y -= 9;
      window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(this.title(b));
    };
    I.wire(root, this, { select, onResize: () => {
      const m = this.mode(); if (m !== this._mode) { this._mode = m; this.closeMenu(root, DT, { focus: false, stay: true }); this.close(root, DT, { focus: false, stay: true }); }
      this.fold(root, DT); this.stick(root, DT); this.stripArrows(root, DT); this.toolsFade(root); this.place(root, DT);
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
      if (t.closest('[data-z-menu]')) { e.preventDefault(); if (this._menu) this.closeMenu(root, DT); else { this.openMenu(root, DT); I.focus(root.querySelector('#z-t-menu')); } return; }
      if (t.closest('[data-z-back]')) { e.preventDefault(); this.back(root, DT); return; }
      if (t.closest('[data-h-up]')) { e.preventDefault(); this.up(root, DT); return; }
      if (t.closest('[data-h-done]')) {
        this.close(root, DT, { focus: false, stay: true }); this._y0 = null;
        const list = root.querySelector('[data-x-list]'); if (list) window.scrollTo({ top: Math.max(0, list.getBoundingClientRect().top + window.scrollY - this._stick + 10), behavior: I.reduced() ? 'auto' : 'smooth' });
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
    this._onRowScroll = (e) => { const t = e.target; if (!t || !t.matches) return; if (t.matches('[data-x-chips]')) this.stripArrows(root, DT); else if (t.matches('[data-z-fns]')) this.toolsFade(root); };
    /* Escape closes what is open; on computers the focus goes back to the column only if it was in the drawer.
       Phones hold Tab in the row and the panel (the page behind is out of reach); tablets hold it in the column, the bar
       and the drawer, because the drawer floats over the farms there and the next control would sit under it.
       Computers never hold it: the farms are beside the drawer */
    this._onKey = (e) => {
      if (!root.isConnected || (!this._open && !this._menu)) return;
      if (e.key === 'Escape') {
        if (document.querySelector('.dt-layer')) return; e.preventDefault();
        if (this._menu) { this.closeMenu(root, DT); return; }
        this.close(root, DT); return;
      }
      if (e.key === 'Tab' && this.mode() !== 'split') H.trap(root.querySelector('[data-z-top]'), e);
    };
    /* every «Ver lotes» (the hero, the site menu, its photo card): land on the first farm right under the bar (or the phone block), so its lots are not hidden */
    this._onHero = (e) => {
      const a = e.target.closest && e.target.closest('a[href="#dt-lots"]'); if (!a || !root.isConnected) return;
      const b = root.querySelector('[data-x-block]'); const card = b && b.querySelector('[data-lotcard]'); if (!card) return;
      e.preventDefault(); e.stopPropagation(); if (!a.closest('.dt-hero')) ['JMB_close', 'JMT_close'].forEach((f) => { if (typeof window[f] === 'function') try { window[f](); } catch (er) {} }); this.closeMenu(root, DT, { focus: false, stay: true }); if (this._open && this.mode() !== 'split') this.close(root, DT, { focus: false, stay: true });
      const blk = root.querySelector('[data-z-blk]'); const s = root.querySelector('[data-x-mini]');
      const stick = I.headH() + (I.phone() ? (blk ? blk.offsetHeight + (blk.classList.contains('is-fix') ? 0 : 9) : 0) : (s ? s.offsetHeight : 62));
      const target = I.phone() ? card.getBoundingClientRect().top + window.scrollY - stick - 10 : b.getBoundingClientRect().top + window.scrollY - stick;
      window.scrollTo({ top: Math.max(0, target), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(card);
    };
    root.addEventListener('click', this._onClick); root.addEventListener('change', this._onChange); root.addEventListener('scroll', this._onRowScroll, { capture: true, passive: true });
    document.addEventListener('click', this._onHero, true); document.addEventListener('keydown', this._onKey);
    let tick = 0;
    this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
    window.addEventListener('scroll', this._onScroll, { passive: true });
  },
  unmount() {
    const r = this._root; const H = DT.herr;
    /* the open drawer is remembered only when this form is drawn again right away: its lot page (and back), the other
       language, a redraw. Leaving for another version forgets it, also from the lot page */
    const same = new RegExp(`^#${this.id}(?![\\w])`).test(location.hash);
    if (r) DT.keep('zopen', same && this._open ? this._open : ''); else if (!same) DT.keep('zopen', '');
    if (r && this._menu) this.closeMenu(r, DT, { focus: false, stay: true });
    if (r && this._open) this.close(r, DT, { focus: false, stay: true, keep: true });
    if (this._locked) { H.lock(false); this._locked = false; }
    DT.idea.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); this._onScroll = null;
    if (this._onHero) document.removeEventListener('click', this._onHero, true); this._onHero = null;
    if (this._onKey) document.removeEventListener('keydown', this._onKey); this._onKey = null;
    if (this._hoff) this._hoff(); this._hoff = null;
    if (this._ro) this._ro.disconnect(); this._ro = null;
    if (r) { r.removeEventListener('click', this._onClick); r.removeEventListener('change', this._onChange); r.removeEventListener('scroll', this._onRowScroll, { capture: true }); }
    this._open = null; this._menu = false; this._opener = null; this._root = null;
  }
});
