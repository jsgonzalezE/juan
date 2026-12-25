/* DT.grande: the common base of the forms 4.16-4.20 (v66-v70). The farms come in large photos, as in 4.10, and the search
   is an ordinary one: a single field with its filters inside. The store's tools (DT.herr) stay out of the way until they are
   asked for, and open in one panel inside the page: from the right on computers, from below on phones.
   Load order: data, dt.js, idea.js, herr.js, grande.js.

   A form is DT.register(DT.grande({ id, n, name, idea, css, top(DT, p) {...} })). It only decides where things go:
     top(DT, p)        the part above the lots. p = the ready pieces, as HTML:
                         head    eyebrow, title and one line of text
                         search  the field with «Filtros» inside        view   Fincas | Caficultores, as two quiet tabs
                         filters the filters, closed                    sum    what the search found, with its chips
                         tiles   the farms in large photos              all    «Ver todas», when some farms are out of sight
                         note    «precios de ejemplo»                   sort   the order of the lots (computers)
                         menu    the button «Herramientas»              tool(k, cls)  a button that opens the tool k
     mini(DT)          optional: what goes at the right end of the thin strip of farms
     foot(DT)          optional: a section after the lots
     inline            optional: on computers a tool opened from [data-g-line] unfolds in [data-g-slot], in the page itself
     on.mount / on.fill / on.unmount / on.click   optional extras of the form
   Pieces of the page: [data-g-menu] opens the list of tools, [data-h-open=k] opens the tool k (the kit's convention),
   [data-h-up] goes back up to the search. Own classes start with "g-"; "x-" names are the ones 4.10 already used. */
(function () {
  'use strict';
  const DT = window.DT; if (!DT || !DT.herr || DT.grande) return;
  const I = DT.idea; const H = DT.herr; const T = I.T; const esc = (s) => DT.esc(s);
  const TOOLS = ['comparar', 'encuentra', 'escanea', 'diario', 'receta', 'comprar'];
  const ICO = {
    tools: '<circle cx="6" cy="6" r="1.7"/><circle cx="12" cy="6" r="1.7"/><circle cx="18" cy="6" r="1.7"/><circle cx="6" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18" cy="12" r="1.7"/><circle cx="6" cy="18" r="1.7"/><circle cx="12" cy="18" r="1.7"/><circle cx="18" cy="18" r="1.7"/>'
  };
  const ico = (k) => `<svg class="dt-ico g-ico g-ico--${k}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICO[k]}</svg>`;
  const wide = '(min-width:768px)';

  const STYLE = `
/* ================= above the lots ================= */
.V{--g-gap:16px}
.V .x-pick{padding-bottom:0}
.V .dt-phead{max-width:none}
.V .dt-phead .dt-title{margin:6px 0 8px}
.V .g-row{display:flex;align-items:center;gap:12px 20px;margin-top:20px}
.V .g-row .dt-view{margin-left:auto}
/* the search: one field, with the filters inside it */
.V .g-search{display:flex;align-items:center;flex:1 1 auto;min-width:0;max-width:540px;height:48px;border:1px solid var(--line-2);border-radius:999px;background:#fff;transition:border-color .2s,box-shadow .2s}
.V .g-search:hover{border-color:rgba(22,21,19,.34)}
.V .g-search:focus-within{border-color:var(--ink);box-shadow:0 0 0 3px rgba(22,21,19,.08)}
.V .g-search .dt-find__q{flex:1 1 auto;min-width:0;max-width:none}
.V .g-search .dt-find__q>.dt-ico{left:18px}
.V .g-search .dt-find__in{height:46px;padding:0 40px 0 46px;border:0;background:transparent}
.V .g-search .dt-find__in:focus-visible{outline:none}
.V .g-search .dt-find__btn{position:relative;flex:none;min-width:0;height:46px;padding:0 18px 0 16px;border:0;border-radius:0 999px 999px 0;background:none}
.V .g-search .dt-find__btn::before{content:"";position:absolute;left:0;top:13px;bottom:13px;width:1px;background:var(--line-2)}
.V .g-search .dt-find__btn:hover,.V .g-search .dt-find__btn[aria-expanded=true]{color:var(--copper)}
.V .g-search .dt-find__btn:focus-visible{outline:2px solid var(--ink);outline-offset:-4px;border-radius:999px}
.V .dt-find__panel{margin-top:12px}
/* Fincas | Caficultores: two quiet tabs */
.V .dt-view{flex:none;gap:22px;padding:0;border:0;border-radius:0;background:none}
.V .dt-view__l{display:none}
.V .dt-view>button{position:relative;flex:none;height:44px;padding:0;border-radius:0;background:none;color:var(--ink-3);font:500 14px/1 Poppins,sans-serif}
.V .dt-view>button::before{content:"";position:absolute;left:0;right:0;bottom:7px;height:2px;border-radius:2px;background:var(--ink);transform:scaleX(0);transform-origin:0 50%}
.V .dt-view>button:hover{color:var(--ink)}
.V .dt-view>button[aria-pressed=true]{background:none;color:var(--ink)}
.V .dt-view>button[aria-pressed=true]::before{transform:none}
.V .dt-view>button:focus-visible{outline:2px solid var(--ink);outline-offset:3px;border-radius:4px}
/* a quiet button: icon and name, no box */
.V .g-brk{display:none}
.V .g-btn{position:relative;flex:none;display:inline-flex;align-items:center;gap:9px;height:46px;padding:0 14px;border-radius:999px;font:500 14px/1 Poppins,sans-serif;color:var(--ink);white-space:nowrap;transition:background .15s}
.V .g-btn:hover,.V .g-btn[aria-expanded=true]{background:var(--paper)}
.V .g-btn:focus-visible{outline:2px solid var(--ink);outline-offset:0}
.V .g-btn .dt-ico{width:20px;height:20px}
.V .g-ico--tools circle{fill:currentColor;stroke:none}
.V .g-btn .h-badge{background:var(--ink)}
/* ---------- the farms, large. The shade only covers the words, so the land and the people keep their light ---------- */
.V .x-row .dt-shade{background:linear-gradient(180deg,rgba(22,21,19,0) 28%,rgba(22,21,19,.5) 60%,rgba(22,21,19,.8) 100%)}
.V .x-cover .dt-shade{background:linear-gradient(180deg,rgba(22,21,19,0) 34%,rgba(22,21,19,.72) 100%)}
.V .x-row{gap:var(--g-gap);margin:22px -6px 0;padding:6px;scroll-padding:0 6px}
.V .x-row .dt-tile{width:calc((100% - 4 * var(--g-gap)) / 5)}
.V .x-row .dt-tile__ph{aspect-ratio:4/5;border-radius:18px}
.V .x-row .dt-tile__ph .dt-on-photo{left:18px;right:16px;bottom:18px}
.V .x-row .dt-tile__name{font-size:30px;line-height:.95}
.V .x-row .dt-tile__sub{margin-top:6px;font-size:13px}
.V .x-row .dt-tile__cap b{font-size:14px}
.V .x-row .dt-tile:focus-visible{outline:2px solid var(--ink);outline-offset:4px}
.V .g-under{display:flex;align-items:center;gap:6px 20px;flex-wrap:wrap;min-height:44px;margin-top:16px}
.V .g-under .dt-lotsnote{margin:0}
.V .g-under .dt-arrs{order:3}
.V .g-under__r{display:flex;align-items:center;gap:8px 20px;margin-left:auto}
.V .g-all{position:relative;display:none;align-items:center;gap:6px;min-height:44px;font:500 14px/1 Poppins,sans-serif;color:var(--ink);white-space:nowrap}
.V .g-all .dt-ico{width:15px;height:15px}
.V .g-all:hover{color:var(--copper)}
.V .is-many .g-all{display:inline-flex}
/* the order of the lots: words, not a box. The real select lies over them, so the arrow sits right after the word */
.V .x-sort{position:relative;display:none;align-items:center;gap:6px;height:44px;font:500 13.5px/1 Poppins,sans-serif;color:var(--ink);white-space:nowrap}
.V .x-sort__l{font-weight:400;color:var(--ink-3)}
.V .x-sort .dt-ico{width:16px;height:16px}
.V .x-sort__s{position:absolute;inset:0;width:100%;height:100%;opacity:0;font:400 14px/1 Poppins,sans-serif;cursor:pointer}
.V .x-sort:hover .x-sort__v{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}
.V .x-sort:has(.x-sort__s:focus-visible){outline:2px solid var(--ink);outline-offset:3px;border-radius:6px}
/* ================= the thin strip of farms: one line, only while you read the lots ================= */
.V .x-mini{position:fixed;left:0;right:0;top:var(--i-head,84px);z-index:30;padding:0 16px;background:rgba(255,255,255,.98);border-bottom:1px solid var(--line);transform:translateY(-10px);opacity:0;visibility:hidden;pointer-events:none}
.V .x-mini.is-shown{transform:none;opacity:1;visibility:visible;pointer-events:auto}
@media (prefers-reduced-motion:no-preference){.V .x-mini{transition:transform .2s ease,opacity .2s ease,visibility 0s linear .2s}.V .x-mini.is-shown{transition:transform .2s ease,opacity .2s ease,visibility 0s}}
.V .x-minin{display:flex;align-items:center;gap:4px;max-width:1200px;height:50px;margin:0 auto}
.V .x-find,.V .x-marr{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:var(--ink)}
.V .x-find{margin-left:-12px}
.V .x-find:hover,.V .x-marr:hover:not([aria-disabled=true]){background:var(--paper)}
.V .x-marr[hidden]{display:none}
.V .x-marr[aria-disabled=true]{opacity:.3;cursor:default}
.V .x-marr--prev .dt-ico{transform:rotate(180deg)}
.V .x-minirow{flex:1 1 auto;display:flex;gap:4px;min-width:0;height:50px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior-x:contain}
.V .x-minirow::-webkit-scrollbar{display:none}
.V .x-chip{position:relative;flex:none;display:inline-flex;align-items:center;gap:9px;height:50px;padding:0 14px 0 10px;font:500 13.5px/1 Poppins,sans-serif;color:var(--ink-3);white-space:nowrap;transition:color .15s}
.V .x-chip .dt-photo{flex:none;width:28px;height:28px;border-radius:50%}
.V .x-chip::before{content:"";position:absolute;left:10px;right:14px;bottom:0;height:2px;border-radius:2px 2px 0 0;background:var(--ink);opacity:0}
.V .x-chip:hover,.V .x-chip.is-on{color:var(--ink)}
.V .x-chip.is-on::before{opacity:1}
.V .x-chip:focus-visible{outline:2px solid var(--ink);outline-offset:-3px;border-radius:10px}
.V .x-minirow.is-l{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 24px);mask-image:linear-gradient(90deg,transparent 0,#000 24px)}
.V .x-minirow.is-r{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 24px),transparent 100%);mask-image:linear-gradient(90deg,#000 calc(100% - 24px),transparent 100%)}
.V .x-minirow.is-l.is-r{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 24px,#000 calc(100% - 24px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 24px,#000 calc(100% - 24px),transparent 100%)}
.V .g-mini__r{flex:none;display:flex;align-items:center;margin-right:-10px}
.V .x-mini .g-btn{height:44px;padding:0 12px;font-size:13.5px}
/* ================= one farm after another ================= */
.V .x-all{padding-top:0}
.V .x-farm{scroll-margin-top:var(--x-stick,140px)}
.V .x-cover{margin:0}
.V .x-cover .dt-eyebrow{color:rgba(255,255,255,.92)}
.V .x-cover .dt-title{color:#fff;margin-top:4px}
.V .x-cover .dt-title:focus,.V .x-bar__t:focus{outline:none}
.V .x-more{display:contents}
.V .x-more>summary{display:none}
.V .x-lots{min-width:0}
.V .x-top{display:flex;justify-content:center;margin-top:26px}
.V .x-top .dt-link{display:inline-flex;align-items:center;gap:6px;min-height:44px}
.V .x-top .dt-ico{width:16px;height:16px}
.V .x-bar,.V .x-fill{display:none}
.V .x-sa,.V .x-sb{display:contents}
/* «Comparar» on a lot: a plain check, no capsule */
.V .h-cbox,.V .h-cbox.is-on,.V .h-cbox:has(.h-cbox__in:checked){height:28px;padding:0 4px 0 2px;border:0;border-radius:6px;background:none;color:var(--ink-2)}
.V .h-cbox:hover,.V .h-cbox:has(.h-cbox__in:checked){color:var(--ink)}
.V .h-cbox__sq{width:18px;height:18px;border-width:1.4px;color:var(--ink-4);background:#fff}
.V .h-cbox:hover .h-cbox__sq{color:var(--ink)}
.V .h-cbox.is-on .h-cbox__sq,.V .h-cbox__in:checked~.h-cbox__sq{border-color:var(--ink);background:var(--ink);color:#fff}
/* a question and its answers need a little air between them */
.V :is(.h-q__l,.h-fl){margin-bottom:10px}
/* what you chose to compare: it shows up only once there is something in it */
.V .g-cmp{position:fixed;left:50%;bottom:calc(var(--g-vb,0px) + 16px);z-index:40;transform:translateX(-50%)}
.V .g-cmp[hidden]{display:none}
.V .g-cmp>button{display:inline-flex;align-items:center;gap:10px;height:48px;padding:0 20px 0 18px;border-radius:999px;background:var(--ink);color:#fff;font:500 14px/1 Poppins,sans-serif;white-space:nowrap;box-shadow:0 10px 28px rgba(22,21,19,.26)}
.V .g-cmp>button:hover{background:#2c2a27}
.V .g-cmp>button:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.V .g-cmp .dt-ico{width:20px;height:20px}
.V .g-cmp .h-badge{background:#fff;color:var(--ink)}
@media (prefers-reduced-motion:no-preference){.V .g-cmp>button{animation:g-up .24s ease both}@keyframes g-up{from{transform:translateY(14px);opacity:0}}}
/* ================= the tools: one list and one panel ================= */
.V .g-ov{position:fixed;inset:0;z-index:100050}
.V .g-ov[hidden],.V .g-panel[hidden],.V .g-menu[hidden]{display:none}
.V .g-dim{position:absolute;inset:0;background:rgba(22,21,19,.42)}
.V .g-ov.is-list .g-dim{background:none}
.V .g-panel{position:absolute;top:0;right:0;bottom:var(--g-vb,0px);width:min(500px,94vw);display:flex;flex-direction:column;background:#fff;border-radius:20px 0 0 20px;overflow:hidden;box-shadow:-18px 0 50px rgba(22,21,19,.18)}
.V .g-panel[data-h-panel=comparar],.V .g-panel[data-h-panel=fincas]{width:min(860px,94vw)}
.V .g-panel__b{flex:1 1 auto;min-height:0;overflow-y:auto;padding:0 32px 32px}
.V .g-panel .h-ph{position:sticky;top:0;z-index:4;margin:0 -32px;padding:20px 32px 16px;background:#fff;border-bottom:1px solid var(--line)}
.V .g-menu{position:absolute;width:340px;padding:8px;border-radius:18px;background:#fff;box-shadow:0 16px 48px rgba(22,21,19,.2),0 0 0 1px var(--line);overflow-y:auto}
.V .g-menu__h{display:none}
.V .g-menu__l{display:grid;gap:2px;margin:0;padding:0;list-style:none}
.V .g-mi{display:grid;grid-template-columns:40px minmax(0,1fr) auto;align-items:center;gap:12px;width:100%;min-height:56px;padding:8px 10px;border-radius:12px;text-align:left;color:var(--ink)}
.V .g-mi:hover,.V .g-mi:focus-visible{background:var(--paper)}
.V .g-mi:focus-visible{outline:2px solid var(--ink);outline-offset:-2px}
.V .g-mi>.dt-ico{justify-self:center;width:22px;height:22px;color:var(--brown)}
.V .g-mi b{display:block;font:500 14px/1.3 Poppins,sans-serif}
.V .g-mi small{display:block;margin-top:2px;font:400 12px/1.4 Poppins,sans-serif;color:var(--ink-3)}
@media (prefers-reduced-motion:no-preference){
  .V .g-dim{animation:g-fade .2s ease both}@keyframes g-fade{from{opacity:0}}
  .V .g-panel{animation:g-side .24s cubic-bezier(.2,.8,.3,1) both}@keyframes g-side{from{transform:translateX(36px);opacity:0}}
  .V .g-menu{animation:g-drop .16s ease both}@keyframes g-drop{from{transform:translateY(-6px);opacity:0}}
}
/* a tool unfolded in the page itself (computers) */
.V .g-panel.is-inline{position:relative;top:auto;right:auto;bottom:auto;width:auto;margin-top:12px;border:1px solid var(--line);border-radius:18px;box-shadow:none;animation:none}
.V .g-panel.is-inline .g-panel__b{overflow:visible;padding:0 28px 28px}
.V .g-panel.is-inline .h-ph{position:static;margin:0;padding:22px 0 16px}
/* ================= computers and tablets ================= */
@media ${wide}{
  .V{--x-cols:3}
  .V .g-row{flex-wrap:nowrap}
  .V .g-under .dt-lotsnote{flex:1 1 240px}
  .V .x-sort{display:inline-flex}
  .V .x-farm{display:block;margin-top:52px}
  .V .x-farm:first-of-type{margin-top:22px}
  .V .x-side{display:contents}
  .V .x-cover{display:none}
  .V .x-bar{position:sticky;top:var(--x-stick,139px);z-index:6;display:flex;align-items:center;gap:8px 16px;min-height:62px;padding:8px 12px 8px 9px}
  .V .x-bar::before,.V .x-bar::after{content:"";position:absolute;z-index:-1;left:0;right:0;pointer-events:none}
  .V .x-bar::before{top:-1px;bottom:-8px;background:#fff}
  .V .x-bar::after{top:0;bottom:0;border-radius:14px;background:var(--paper)}
  .V .x-bar.is-stuck::after{border-radius:0 0 14px 14px;box-shadow:0 10px 18px -10px rgba(22,21,19,.22)}
  .V .x-bar__ph{flex:none;width:44px;height:44px;border-radius:50%}
  .V .x-bar__id{min-width:0}
  .V .x-bar__t{font-size:26px;line-height:1}
  .V .x-bar__where{margin-top:4px;font:400 12.5px/1.3 Poppins,sans-serif;color:var(--ink-3)}
  .V .x-bar__n{margin-left:auto;font:500 12.5px/1.35 Poppins,sans-serif;color:var(--ink-2);text-align:right}
  .V .x-bar__act{flex:none;display:flex;gap:8px}
  .V .x-bar .dt-btn--ghost{background:#fff}
  .V .x-bar__story .dt-ico{width:16px;height:16px}
  .V .x-bar__story[aria-expanded=true] .dt-ico{transform:rotate(180deg)}
  .V .x-more{display:block}
  .V .x-more[open]{margin-top:10px}
  .V .x-morein{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:16px 48px;align-items:start;padding:22px 26px 24px;border-radius:14px;background:var(--paper)}
  .V .x-sa,.V .x-sb{display:grid;gap:10px;align-content:start}
  .V .x-sb .dt-followrow{display:none}
  .V .x-lots .dt-lotshead{display:none}
  .V .x-lots .dt-prods{grid-template-columns:repeat(var(--x-cols),minmax(0,1fr));gap:28px 20px;margin-top:14px}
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
  .V .x-lots .dt-prod,.V .x-lots .h-cbox,.V .x-fill__btn,.V .x-lots .dt-cut .dt-link{scroll-margin-top:calc(var(--x-stick,142px) + 76px);scroll-margin-bottom:72px}
  .V .x-bar__act .dt-btn,.V .x-top .dt-link,.V [data-f-more],.V .g-row :is(input,button),.V .g-under :is(button,select){scroll-margin-bottom:72px}
  .V .x-fill__who{display:none;gap:4px;justify-items:start;margin:0;color:#fff}
  .V .x-fill__name{font-size:26px;line-height:1;color:inherit}
  .V .x-fill__where{font:400 13px/1.35 Poppins,sans-serif;color:rgba(255,255,255,.9)}
  .V .x-farm.is-story .x-fill__say{display:none}
  .V .x-farm.is-story .x-fill__who{display:grid}
}
@media (min-width:1100px){
  .V .x-bar{min-height:54px;padding:6px 10px 6px 7px}
  .V .x-bar__ph{width:42px;height:42px}
  .V .x-bar__id{display:flex;align-items:baseline;flex-wrap:wrap;column-gap:14px}
  .V .x-bar__where{margin-top:0}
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
@media (min-width:768px) and (max-width:1099px){
  .V{--g-gap:12px}
  .V .x-row .dt-tile__name{font-size:24px}
  .V .x-row .dt-tile__ph .dt-on-photo{left:13px;right:10px;bottom:14px}
  .V .x-row .dt-tile__sub{font-size:12px}
}
@media (min-width:768px) and (max-width:979px){
  .V .x-row .dt-tile{width:calc((100% - 3 * var(--g-gap)) / 3.6)}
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
  .V .dt-wrap--wide,.V .x-minin{max-width:1400px}
  .V .x-fill:nth-child(5n+1){display:none}
  .V .x-fill:nth-child(5n+2){grid-column:span 4}
  .V .x-fill:nth-child(5n+3){grid-column:span 3}
  .V .x-fill:nth-child(5n+4){grid-column:span 2}
}
/* ================= phones ================= */
@media (max-width:767px){
  .V .dt-phead .dt-text{font-size:14px;line-height:1.55}
  .V .g-row{flex-wrap:wrap;gap:6px 8px;margin-top:16px}
  .V .g-row .dt-view{margin:0 auto 0 0}
  .V .g-brk{display:block;flex:0 0 100%;height:0}
  .V .g-search{flex:1 1 0;max-width:none}
  .V .g-search .dt-find__q{flex:1 1 auto}
  .V .g-search .dt-find__in{padding-right:36px}
  .V .g-search .dt-find__x{right:0}
  .V .g-search .dt-find__btn{width:52px;padding:0;justify-content:center}
  .V .g-search .dt-find__bl{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .V .g-search .dt-find__n{position:absolute;top:4px;right:6px;min-width:18px;height:18px;padding:0 5px}
  .V .g-row .dt-view>button{flex:none;padding:0}
  .V .g-all{display:inline-flex}
  /* the farms: one and a bit at a time, so it is clear that more wait */
  .V .x-row{gap:12px;margin:6px -16px 0;padding:6px 16px;scroll-padding-left:16px}
  .V .x-row .dt-tile{width:min(62vw,250px)}
  .V .x-row .dt-tile__name{font-size:28px}
  .V .g-under{margin-top:8px;min-height:0}
  .V .g-under__r{margin-left:0}
  .V .x-minin{height:50px;gap:0}
  .V .x-chip{font-size:13px;padding:0 12px 0 8px}
  .V .x-chip::before{left:8px;right:12px}
  .V .x-mini .g-btn{width:44px;padding:0;justify-content:center}
  .V .x-mini .g-btn__t{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .V .x-mini .g-btn .h-badge{position:absolute;top:2px;right:0}
  /* a farm: who grows it, then its lots, then its story */
  .V .x-farm{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;padding:26px 0 24px;border-bottom:1px solid var(--line)}
  .V .x-farm:last-of-type{border-bottom:0}
  .V .x-side{display:contents}
  .V .x-cover{order:1;aspect-ratio:16/9}
  .V .x-cover .dt-on-photo{left:18px;right:18px;bottom:16px}
  .V .x-lots{order:2}
  .V .x-lots .dt-lotshead{align-items:baseline}
  .V .x-more{order:3;display:block}
  .V .x-more>summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:46px;font:500 14px/1.3 Poppins,sans-serif;color:var(--ink);cursor:pointer;list-style:none;border-top:1px solid var(--line)}
  .V .x-more>summary::-webkit-details-marker{display:none}
  .V .x-more>summary .dt-ico{width:18px;height:18px;transition:transform .2s}
  .V .x-more[open]>summary .dt-ico{transform:rotate(180deg)}
  .V .x-morein{display:grid;gap:14px;padding:6px 0 12px}
  .V .x-farm{padding-bottom:6px}
  .V .x-lots .dt-prods{display:flex;gap:12px;margin:10px -16px 0;padding:6px 16px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;scroll-padding:0 16px}
  .V .x-lots .dt-prods::-webkit-scrollbar{display:none}
  .V .x-lots .dt-prods>li{flex:none;width:min(44vw,176px);scroll-snap-align:start}
  .V .h-cbox,.V .h-cbox.is-on,.V .h-cbox:has(.h-cbox__in:checked){height:32px}
  /* the panel and the list come from below, where the thumb is */
  .V .g-ov.is-list .g-dim{background:rgba(22,21,19,.42)}
  .V .g-panel,.V .g-panel[data-h-panel]{top:auto;left:0;right:0;width:auto;max-height:calc(100dvh - var(--g-vb,0px) - 44px);border-radius:20px 20px 0 0;box-shadow:0 -12px 40px rgba(22,21,19,.2)}
  .V .g-panel__b{padding:0 18px 24px}
  .V .g-panel .h-ph{margin:0 -18px;padding:14px 18px 12px}
  .V .g-menu{left:0!important;right:0;top:auto!important;bottom:var(--g-vb,0px);width:auto;max-height:calc(100dvh - var(--g-vb,0px) - 44px)!important;padding:0 10px 14px;border-radius:20px 20px 0 0}
  .V .g-menu__h{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;padding:12px 2px 6px 12px;background:#fff}
  .V .g-menu__h p{font-family:"Yanone Kaffeesatz",sans-serif;font-weight:600;font-size:26px;line-height:1;text-transform:uppercase;color:var(--ink)}
  .V .g-menu__x{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:var(--ink)}
  .V .g-cmp{bottom:calc(var(--g-vb,0px) + 12px)}
}
@media (max-width:767px) and (prefers-reduced-motion:no-preference){
  .V .g-panel,.V .g-menu{animation:g-sheet .26s cubic-bezier(.2,.8,.3,1) both}@keyframes g-sheet{from{transform:translateY(40px);opacity:0}}
}
`;

  /* large photos in two columns on phones: the first across, then pairs. With more than five farms the pairs slide sideways,
     two rows at a time, so every farm is still in reach and the lots stay close */
  const MOSAIC = `
@media (max-width:767px){
  .V .x-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 12px;margin:6px 0 0;padding:6px 0;overflow:visible}
  .V .x-row .dt-tile{width:auto;gap:9px}
  .V .x-row .dt-tile__ph{aspect-ratio:1;border-radius:16px}
  .V .x-row .dt-tile:nth-child(odd):first-child{grid-column:1 / -1}
  .V .x-row .dt-tile:first-child .dt-tile__ph{aspect-ratio:16/10}
  .V .x-row .dt-tile__name{font-size:24px}
  .V .x-row .dt-tile:first-child .dt-tile__name{font-size:32px}
  .V .x-row .dt-tile__ph .dt-on-photo{left:14px;right:12px;bottom:14px}
  .V .x-row .dt-tile__sub{font-size:12px}
  .V .is-many .x-row{grid-template-columns:none;grid-template-rows:auto auto;grid-auto-flow:column;grid-auto-columns:min(43vw,176px);margin:6px -16px 0;padding:6px 16px;overflow-x:auto}
  .V .is-many .x-row .dt-tile:nth-child(odd):first-child{grid-column:auto}
  .V .is-many .x-row .dt-tile:first-child .dt-tile__ph{aspect-ratio:1}
  .V .is-many .x-row .dt-tile:first-child .dt-tile__name{font-size:24px}
}`;

  const core = {
    lotPage: true, defView: 'farm',
    hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
    pageSize() { return I.phone() ? 6 : 10; },
    /* ---------- the order of the farms and of their lots (phones keep the recommended one) ---------- */
    sortKey() { const k = String(DT.kept('sort', 'rec')); return I.phone() || !/^(price|kilos)$/.test(k) ? 'rec' : k; },
    res() {
      const res = I.F.res(); const k = this.sortKey(); if (k === 'rec') return res;
      const val = (l) => (k === 'price' ? DT.fromPrice(l) : -DT.avail(l)); const cmp = (a, b) => (a === b ? 0 : a < b ? -1 : 1);
      return res.map((r, i) => {
        const lots = r.lots.map((l, j) => [l, j]).sort((a, b) => (I.rank(a[0]) - I.rank(b[0])) || (I.rank(a[0]) === 0 ? cmp(val(a[0]), val(b[0])) : 0) || (a[1] - b[1])).map((x) => x[0]);
        const open = lots.filter(DT.isOpen);
        return Object.assign({}, r, { lots, best: open.length ? Math.min(...open.map(val)) : Infinity, at: i });
      }).sort((a, b) => cmp(a.best, b.best) || (a.at - b.at));
    },
    sortCtl() {
      const k = this.sortKey();
      const opts = [['rec', T('Recommended', 'Recomendado')], ['price', T('Price: low to high', 'Precio: menor a mayor')], ['kilos', T('Most kilos available', 'Más kilos disponibles')]];
      return `<div class="x-sort"><label class="x-sort__l" for="x-sort">${esc(T('Sort by:', 'Ordenar por:'))}</label><span class="x-sort__v" data-x-sortv aria-hidden="true">${esc(opts.find((o) => o[0] === k)[1])}</span>${DT.icon('chevd')}<select id="x-sort" class="x-sort__s" data-x-sort>${opts.map(([v, t]) => `<option value="${v}"${v === k ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select><p class="dt-sr" role="status" data-x-said></p></div>`;
    },
    /* ---------- one farm: its bar, its lots, its land ---------- */
    bar(g, view, f) {
      const id = esc(g.id);
      return `<div class="x-bar" data-x-bar>
        <span class="dt-photo x-bar__ph">${I.photo(g, view, { sizes: '48px', sm: true })}</span>
        <div class="x-bar__id"><h3 class="dt-title x-bar__t" id="x-b-${id}" tabindex="-1">${esc(f.name)}</h3><p class="x-bar__where">${esc(f.where)}</p></div>
        <p class="x-bar__n">${esc(I.counts(g))}</p>
        <div class="x-bar__act"><button type="button" class="dt-btn dt-btn--sm dt-btn--ghost x-bar__story" data-x-story="${id}" aria-expanded="false" aria-controls="x-s-${id}" aria-label="${esc(T(`Story of ${f.name}`, `Historia de ${f.name}`))}"><span>${esc(T('Story', 'Historia'))}</span>${DT.icon('chevd')}</button>${DT.followBtn(g.id)}</div>
      </div>`;
    },
    fillCell(g, f) {
      const id = esc(g.id); const lab = g.real ? T('Text to confirm', 'Texto por confirmar') : T('Example story', 'Historia de ejemplo');
      return `<li class="x-fill"><div class="dt-photo x-fill__in">${DT.pic(g.cover || g.photo, '', { sizes: '(max-width:767px) 10px, 560px' })}<span class="x-fill__shade"></span>
      <div class="x-fill__txt"><div class="x-fill__say">${DT.exTag(lab)}<blockquote class="x-fill__q">“${esc(DT.t(g.quote))}”</blockquote></div>
        <p class="x-fill__who"><span class="dt-title x-fill__name">${esc(f.name)}</span><span class="x-fill__where">${esc(f.where)}</span></p>
        <button type="button" class="dt-btn dt-btn--sm dt-btn--light x-fill__btn" data-x-story="${id}" aria-expanded="false" aria-controls="x-s-${id}" aria-labelledby="x-sl-${id} x-b-${id}"><span id="x-sl-${id}" data-x-slabel>${esc(T('Read the story', 'Leer su historia'))}</span></button></div></div></li>`;
    },
    farm(r, view, i) {
      const g = r.g; const f = I.face(g, view); const id = esc(g.id);
      let prods = H.withCmp(I.prods(g, { eager: i < 1, lots: r.lots }));
      if (r.lots.length) prods = prods.replace(/<\/ul>\s*$/, `${this.fillCell(g, f)}</ul>`);
      return `<article class="x-farm" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
      ${this.bar(g, view, f)}
      <div class="x-side">
        <figure class="dt-photo x-cover">${f.img ? DT.pic(f.img, f.alt, { eager: i < 1, sizes: '(max-width:767px) 100vw, 340px' }) : DT.pic(g.cover, DT.t(g.coverAlt), { sizes: '(max-width:767px) 100vw, 340px' })}<span class="dt-shade"></span>
          <figcaption class="dt-on-photo"><p class="dt-eyebrow">${esc(f.where)}</p><h3 class="dt-title dt-title--md" id="x-t-${id}" tabindex="-1">${esc(f.name)}</h3></figcaption>
        </figure>
        <details class="x-more" id="x-s-${id}" data-x-s="${id}"><summary><span>${esc(view === 'grower' ? T(`Meet ${f.name}`, `Conoce a ${f.name}`) : T(`Meet ${g.name}`, `Conoce ${g.name}`))}</span>${DT.icon('chevd')}</summary>
          <div class="x-morein"><div class="x-sa">${I.whoLabel(g, view)}<p class="dt-text">${esc(DT.t(g.story))}</p></div><div class="x-sb">${I.quote(g)}${I.storyNote(g)}${I.follow(g)}</div></div>
        </details>
      </div>
      <div class="x-lots">${I.lotsHead(g, { note: false, title: T('What it has today', 'Lo que tiene hoy') })}${prods}${I.F.cutNote(r)}</div>
    </article>`;
    },
    /* ---------- the pieces above the lots ---------- */
    index(res, view) {
      if (!res.length) return I.F.empty();
      return `<div class="dt-scroller x-row" role="group" aria-label="${esc(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}">${res.map((r, i) => I.tile(r.g, { view, lots: r.lots, eager: i < 5, check: false, sizes: '(max-width:767px) 92vw, 300px' })).join('')}</div>`;
    },
    chips(res, view) {
      const cur = this._cur || I.sel();
      return res.map((r) => `<button type="button" class="x-chip${r.g.id === cur ? ' is-on' : ''}" data-i-farm="${esc(r.g.id)}" data-x-chip${r.g.id === cur ? ' aria-current="true"' : ''}><span class="dt-photo">${I.photo(r.g, view, { sizes: '40px', sm: true })}</span>${esc(I.face(r.g, view).name)}</button>`).join('');
    },
    list(res, view) {
      if (!res.length) return ''; const pg = I.F.page(res, I.F.size(this));
      return `${pg.items.map((r, i) => this.farm(r, view, i)).join('')}
      ${I.F.moreBtn(pg, view)}
      <p class="x-top"><a href="#x-farms" class="dt-link">${DT.icon('up')}${esc(T('Back to the top', 'Volver arriba'))}</a></p>`;
    },
    /* a button that opens a tool: its short name by default, its full one with o.full */
    tool(k, cls = 'g-btn', o = {}) {
      const it = H.item(k); const name = o.full ? it.label : it.short;
      return `<button type="button" class="${cls}" data-h-open="${k}" aria-expanded="false" aria-controls="g-p">${it.ico}<span class="g-btn__t">${esc(name)}</span>${o.hint ? `<small>${esc(it.hint)}</small>` : ''}${o.badge === false ? '' : H.badgeHtml(k)}</button>`;
    },
    menuBtn() { return `<button type="button" class="g-btn g-menub" data-g-menu aria-expanded="false" aria-controls="g-menu">${ico('tools')}<span class="g-btn__t">${esc(T('Tools', 'Herramientas'))}</span>${H.badgeHtml('comparar')}</button>`; },
    allBtn(view) { return `<button type="button" class="g-all" data-h-open="fincas" aria-expanded="false" aria-controls="g-p"><span data-g-alln>${esc(this.allText(view))}</span>${H.icon('chev')}</button>`; },
    allText(view) { return T(`See all ${DT.growers.length}`, view === 'grower' ? `Ver los ${DT.growers.length}` : `Ver las ${DT.growers.length}`); },
    lead: () => T('Tap a farm to go to its coffees, or search for the one you want.', 'Toca una finca para ir a sus cafés, o busca el que quieres.'),
    parts() {
      const view = I.view(this); const box = document.createElement('template'); box.innerHTML = I.F.bar(this);
      const part = (s) => { const e = box.content.querySelector(s); return e ? e.outerHTML : ''; };
      return {
        view_: view, head: I.head(this, this.lead()), search: `<div class="g-search">${part('.dt-find__q')}${part('[data-f-toggle]')}</div>`,
        view: part('.dt-view'), filters: part('#dt-find-p'), sum: part('[data-f-sum]'), tiles: `<div data-x-idx>${this.index(this.res(), view)}</div>`,
        all: this.allBtn(view), note: I.priceNote(), sort: this.sortCtl(), arrows: I.arrows(['farms', 'Fincas']), menu: this.menuBtn(), tool: (k, cls, o) => this.tool(k, cls, o)
      };
    },
    mini() { return this.menuBtn(); },
    foot() { return ''; },
    menu() {
      const li = (k) => { const it = H.item(k); return `<li><button type="button" class="g-mi" data-h-open="${k}" aria-expanded="false" aria-controls="g-p">${it.ico}<span><b>${esc(it.label)}</b><small>${esc(it.hint)}</small></span>${H.badgeHtml(k)}</button></li>`; };
      return `<div class="g-menu" id="g-menu" data-g-menup role="group" aria-label="${esc(T('Tools', 'Herramientas'))}" hidden><div class="g-menu__h"><p>${esc(T('Tools', 'Herramientas'))}</p><button type="button" class="g-menu__x" data-g-menux aria-label="${esc(T('Close the tools', 'Cerrar las herramientas'))}">${H.icon('x')}</button></div><ul class="g-menu__l">${TOOLS.concat('fincas').map(li).join('')}</ul></div>`;
    },
    render() {
      const view = I.view(this); const res = this.res(); const mini = this.mini();
      return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide" data-f>${this.top(DT, this.parts())}</div></section>
    <section class="dt-sec x-all" id="x-all">
      <nav class="x-mini" aria-label="${esc(T('Jump to a farm', 'Ir a una finca'))}" data-x-mini><div class="x-minin">
        <button type="button" class="x-find" data-x-find data-h-up aria-label="${esc(T('Search a farm or a coffee', 'Buscar una finca o un café'))}">${DT.icon('search')}</button>
        <button type="button" class="x-marr x-marr--prev" data-x-sc="-1" aria-label="${esc(T('Previous farms', 'Fincas anteriores'))}" hidden>${DT.icon('arrow')}</button>
        <div class="x-minirow" data-x-chips>${this.chips(res, view)}</div>
        <button type="button" class="x-marr" data-x-sc="1" aria-label="${esc(T('More farms', 'Más fincas'))}" hidden>${DT.icon('arrow')}</button>
        ${mini ? `<div class="g-mini__r">${mini}</div>` : ''}
      </div></nav>
      <div class="dt-wrap--wide" data-x-list>${this.list(res, view)}</div>
    </section>
    ${this.foot(DT)}
    <section class="dt-sec">${DT.howCard()}</section>
    <div class="g-cmp" data-g-cmp hidden><button type="button" data-h-open="comparar" aria-expanded="false" aria-controls="g-p">${H.icon('comparar')}<span>${esc(T('Compare', 'Comparar'))}</span>${H.badgeHtml('comparar')}</button></div>
    <div class="g-ov" data-g-ov hidden><div class="g-dim" data-g-dim></div>${this.menu()}<section class="g-panel" id="g-p" data-g-panel hidden><div class="g-panel__b h-scroll" data-g-body></div></section></div>`;
    },
    fill(root) {
      const view = I.view(this); const res = this.res(); const set = (sel, html) => { const el = root.querySelector(sel); if (el) el.innerHTML = html; };
      set('[data-x-idx]', this.index(res, view)); set('[data-x-chips]', this.chips(res, view)); set('[data-x-list]', this.list(res, view));
      if (this._open === 'fincas') H.refresh('fincas');
      this.after(root); if (this.on && this.on.fill) this.on.fill.call(this, root, res);
    },
    title(b) { return b && (I.phone() ? b.querySelector('.x-cover .dt-title') : b.querySelector('.x-bar__t')); },
    item(root, i, kind) {
      if (kind === 'more') { const b = this.title(root.querySelectorAll('[data-x-block]')[i]); if (b) return b; }
      return root.querySelector('.x-row .dt-tile') || root.querySelector('[data-f-q]');
    },
    /* ---------- where things stick, and which farm is being read ---------- */
    stick(root) {
      const head = I.headH(); const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${head - 1}px`);
      this._stick = head - 1 + (mini ? mini.offsetHeight : 0); root.style.setProperty('--x-stick', `${this._stick}px`);
      const vb = document.querySelector('.vb'); const t = vb && getComputedStyle(vb).display !== 'none' ? vb.getBoundingClientRect().top : window.innerHeight;
      root.style.setProperty('--g-vb', `${Math.max(0, Math.round(window.innerHeight - t))}px`);
    },
    spy(root) {
      const mini = root.querySelector('[data-x-mini]'); const list = root.querySelector('[data-x-list]'); if (!mini || !list) return;
      const blocks = [...root.querySelectorAll('[data-x-block]')]; const phone = I.phone(); const stick = this._stick;
      const on = !!blocks.length && blocks[0].getBoundingClientRect().top <= stick + 6 && list.getBoundingClientRect().bottom > stick + 100;
      if (on !== mini.classList.contains('is-shown')) { mini.classList.toggle('is-shown', on); mini.setAttribute('aria-hidden', String(!on)); }
      if (!blocks.length) return;
      if (!phone) blocks.forEach((b) => { const bar = b.querySelector('[data-x-bar]'); const bt = bar.getBoundingClientRect().top; const st = on && bt <= stick + 1 && b.getBoundingClientRect().top < bt - 1; if (st !== bar.classList.contains('is-stuck')) bar.classList.toggle('is-stuck', st); });
      let cur = blocks[0]; blocks.forEach((b) => { if (b.getBoundingClientRect().top <= stick + 110) cur = b; });
      const id = cur.getAttribute('data-x-block'); if (id === this._cur) return; this._cur = id;
      root.querySelectorAll('[data-x-chip]').forEach((c) => {
        const is = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', is);
        if (is) { c.setAttribute('aria-current', 'true'); const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); if (cb.left < rb.left + 8 || cb.right > rb.right - 8) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - (phone ? 12 : 40), behavior: I.reduced() ? 'auto' : 'smooth' }); } else c.removeAttribute('aria-current');
      });
    },
    stripArrows(root) {
      const row = root.querySelector('[data-x-chips]'); const btns = [...root.querySelectorAll('[data-x-sc]')]; if (!row || btns.length < 2) return;
      const shown = !btns[0].hidden; const gap = parseFloat(getComputedStyle(row.parentElement).columnGap) || 0;
      const room = row.clientWidth + (shown ? btns.reduce((a, b) => a + b.offsetWidth + gap, 0) : 0);
      const over = !I.phone() && row.scrollWidth > room + 4; if (over !== shown) btns.forEach((b) => { b.hidden = !over; });
      const more = row.scrollWidth > row.clientWidth + 4; const l = more && row.scrollLeft >= 8; const r = more && row.scrollLeft + row.clientWidth <= row.scrollWidth - 8;
      row.classList.toggle('is-l', l); row.classList.toggle('is-r', r);
      btns[0].setAttribute('aria-disabled', String(!l)); btns[1].setAttribute('aria-disabled', String(!r));
    },
    watchStrip(root) {
      if (this._ro) this._ro.disconnect(); this._ro = null; const row = root.querySelector('[data-x-chips]'); if (!row || typeof ResizeObserver === 'undefined') return;
      let t = 0; this._ro = new ResizeObserver(() => { if (t) return; t = requestAnimationFrame(() => { t = 0; if (root.isConnected) this.stripArrows(root); }); });
      this._ro.observe(row); row.querySelectorAll('[data-x-chip]').forEach((c) => this._ro.observe(c));
    },
    /* ---------- the stories: folded on phones; on wider screens each one opens with «Historia» and is remembered ---------- */
    stories() { const s = DT.kept('story', []); return Array.isArray(s) ? s.map(String) : []; },
    syncStory(root) {
      root.querySelectorAll('[data-x-block]').forEach((b) => {
        const d = b.querySelector('.x-more'); const on = !!d && d.open; b.classList.toggle('is-story', on);
        b.querySelectorAll('[data-x-story]').forEach((x) => x.setAttribute('aria-expanded', String(on)));
        const s = b.querySelector('[data-x-slabel]'); if (s) s.textContent = on ? T('Close the story', 'Cerrar la historia') : T('Read the story', 'Leer su historia');
      });
    },
    fold(root) {
      const w = !I.phone(); if (w === this._wide) return; this._wide = w; const keep = new Set(this.stories());
      root.querySelectorAll('.x-more').forEach((d) => { d.open = w && keep.has(d.getAttribute('data-x-s')); }); this.syncStory(root);
    },
    story(root, id) {
      const d = root.querySelector(`#x-s-${CSS.escape(id)}`); if (!d) return;
      d.open = !d.open; const keep = new Set(this.stories()); if (d.open) keep.add(id); else keep.delete(id); DT.keep('story', [...keep]);
      this.syncStory(root); if (!d.open) return;
      const b = d.closest('[data-x-block]'); const bar = b && b.querySelector('[data-x-bar]'); const top = d.getBoundingClientRect().top;
      if (b && bar && (top < this._stick + bar.offsetHeight || top > window.innerHeight - 140)) window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + window.scrollY - this._stick), behavior: I.reduced() ? 'auto' : 'smooth' });
    },
    after(root) {
      this._row = I.row(root, '.x-row'); this._row.wire(); this._wide = null; this._ph = I.phone();
      const n = this.res().length; const box = root.querySelector('[data-f]'); if (box) box.classList.toggle('is-many', n > 5);
      this.stick(root); this._cur = null; this.spy(root); this.fold(root); this.stripArrows(root); this.watchStrip(root); this.syncCmp(root);
    },
    /* the pill «Comparar» shows once a lot is chosen */
    syncCmp(root) { const el = root.querySelector('[data-g-cmp]'); if (el) el.hidden = !!this._open || !H.cmp.ids().length; },
    /* ---------- the list of tools ---------- */
    menuPlace(root) {
      const m = root.querySelector('[data-g-menup]'); const b = this._menuBtn; if (!m || !b || I.phone()) return true;
      const r = b.getBoundingClientRect(); if (r.bottom < 0 || r.top > window.innerHeight) return false;
      const vb = parseFloat(root.style.getPropertyValue('--g-vb')) || 0; const w = 340; const below = window.innerHeight - vb - r.bottom - 20;
      m.style.left = `${Math.round(Math.max(12, Math.min(r.left, window.innerWidth - w - 24)))}px`; m.style.top = `${Math.round(r.bottom + 8)}px`; m.style.maxHeight = `${Math.max(180, Math.round(below))}px`;
      return true;
    },
    menuOpen(root, b) {
      const ov = root.querySelector('[data-g-ov]'); const m = root.querySelector('[data-g-menup]'); if (!m) return;
      this._menuBtn = b; this.stick(root); ov.hidden = false; ov.classList.add('is-list'); m.hidden = false; m.scrollTop = 0;
      /* close to the bottom of the screen the list would not fit: bring its button up first */
      if (!I.phone()) { const need = m.scrollHeight + 40; const vb = parseFloat(root.style.getPropertyValue('--g-vb')) || 0; const lack = need - (window.innerHeight - vb - b.getBoundingClientRect().bottom); if (lack > 0) DT.jump(window.scrollY + Math.min(lack, Math.max(0, b.getBoundingClientRect().top - I.headH() - 12))); }
      this.menuPlace(root); root.querySelectorAll('[data-g-menu]').forEach((x) => x.setAttribute('aria-expanded', String(x === b)));
      if (I.phone()) { m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); } else { m.setAttribute('role', 'group'); m.removeAttribute('aria-modal'); }
      this.lock(true); this._menu = true; I.focus(m.querySelector('.g-mi'));
    },
    menuClose(root, focus) {
      if (!this._menu) return; this._menu = false; const ov = root.querySelector('[data-g-ov]'); const m = root.querySelector('[data-g-menup]');
      m.hidden = true; ov.hidden = true; ov.classList.remove('is-list'); root.querySelectorAll('[data-g-menu]').forEach((x) => x.setAttribute('aria-expanded', 'false'));
      this.lock(false); if (focus !== false) I.focus(this._menuBtn);
    },
    lock(on) { if (on && !this._locked) { H.lock(true); this._locked = true; } else if (!on && this._locked) { H.lock(false); this._locked = false; } },
    /* ---------- the panel ---------- */
    open(root, k, el) {
      if (k === 'buscar') { this.up(root); return; }
      const p = root.querySelector('[data-g-panel]'); const body = root.querySelector('[data-g-body]'); const ov = root.querySelector('[data-g-ov]'); if (!p) return;
      const inPanel = el && p.contains(el); let opener = el && el.matches && el.matches('[data-h-open]') ? el : null;
      if (this._menu) { opener = this._menuBtn; this.menuClose(root, false); }
      if (this._open) { if (inPanel) opener = this._opener; this.close(root, { focus: false }); }
      /* a tool from the line under the photos unfolds in its place; any other opener brings the panel over the page */
      const slot = this.inline && !I.phone() && opener && opener.closest('[data-g-line]') ? root.querySelector('[data-g-slot]') : null;
      (slot || ov).appendChild(p); p.classList.toggle('is-inline', !!slot); this._slot = !!slot;
      p.setAttribute('data-h-panel', k); p.setAttribute('aria-labelledby', `h-t-${k}`); p.setAttribute('role', slot ? 'region' : 'dialog'); if (slot) p.removeAttribute('aria-modal'); else p.setAttribute('aria-modal', 'true');
      body.innerHTML = H.body(k, this); this.stick(root); p.hidden = false; body.scrollTop = 0; if (!slot) { ov.hidden = false; this.lock(true); }
      root.querySelectorAll('[data-h-open]').forEach((b) => b.setAttribute('aria-expanded', String(b.getAttribute('data-h-open') === k)));
      this._open = k; this._opener = opener || root.querySelector(`[data-g-menu]`) || root.querySelector(`[data-h-open="${k}"]`);
      this.syncCmp(root); H.focus(p);
      if (slot) { const line = root.querySelector('[data-g-line]').getBoundingClientRect(); const vb = parseFloat(root.style.getPropertyValue('--g-vb')) || 0; if (p.getBoundingClientRect().bottom > window.innerHeight - vb) window.scrollTo({ top: Math.max(0, line.top + window.scrollY - I.headH() - 14), behavior: I.reduced() ? 'auto' : 'smooth' }); }
    },
    close(root, o = {}) {
      if (!this._open) return; const p = root.querySelector('[data-g-panel]'); const ov = root.querySelector('[data-g-ov]');
      p.hidden = true; p.removeAttribute('data-h-panel'); root.querySelector('[data-g-body]').innerHTML = ''; ov.hidden = true; this.lock(false);
      root.querySelectorAll('[data-h-open]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      this._open = null; const op = this._opener; this._opener = null; this.syncCmp(root);
      if (o.focus === false) return;
      /* the opener may be gone (the pill «Comparar» once nothing is chosen, a strip that is no longer shown) */
      const seen = (e) => e && document.contains(e) && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
      I.focus(seen(op) ? op : this.back(root, seen));
    },
    back(root, seen) { return [...root.querySelectorAll('[data-g-menu],[data-f-toggle]')].find(seen); },
    /* back up to the search, ready to type */
    up(root) {
      if (this._open) this.close(root, { focus: false }); this.menuClose(root, false);
      const bar = root.querySelector('.dt-tools'); if (!bar) return;
      window.scrollTo({ top: Math.max(0, bar.getBoundingClientRect().top + window.scrollY - I.headH() - 16), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(root.querySelector('[data-f-q]'));
    },
    mount(root) {
      this._root = root; this._open = null; this._menu = false; this._locked = false; this.after(root);
      const smooth = () => (I.reduced() ? 'auto' : 'smooth');
      const select = (id) => {
        if (this._open) this.close(root, { focus: false }); this.menuClose(root, false);
        const res = this.res(); const i = res.findIndex((r) => r.g.id === id); if (i < 0) return;
        DT.keep('sel', id); if (I.F.upTo(i, I.F.size(this))) this.fill(root);
        const b = root.querySelector(`#x-f-${CSS.escape(id)}`); if (!b) return; this.stick(root);
        window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + window.scrollY - this._stick), behavior: smooth() }); I.focus(this.title(b));
      };
      this._select = select;
      I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => {
        if (this._row) this._row.arrows(); this.fold(root); this.stick(root); this.stripArrows(root);
        if (this._menu && !this.menuPlace(root)) this.menuClose(root, false);
        const ph = I.phone();
        if (ph !== this._ph) {
          this._ph = ph; if (this._menu) this.menuClose(root, false);
          if (this._open && this._slot) { const k = this._open; this.close(root, { focus: false }); this.open(root, k); }
          if (String(DT.kept('sort', 'rec')) !== 'rec') { this.fill(root); return; }
        }
        this.spy(root);
      } });
      this._hoff = H.wire(root, this, {
        open: (k, el) => { if (this._open === k) this.close(root); else this.open(root, k, el); },
        close: (o) => this.close(root, o || {}), jump: (id) => select(id), changed: (k) => { if (k === 'comparar' && !this._open) this.syncCmp(root); }
      });
      this._onClick = (e) => {
        const t = e.target; if (!(t instanceof Element)) return; const on = (s) => { const x = t.closest(s); return x && root.contains(x) ? x : null; };
        let x = on('[data-g-menu]'); if (x) { if (this._menu) this.menuClose(root); else this.menuOpen(root, x); return; }
        if (on('[data-g-menux]')) { this.menuClose(root); return; }
        if (on('[data-g-dim]')) { if (this._menu) this.menuClose(root); else this.close(root); return; }
        x = on('[data-x-story]'); if (x) { e.preventDefault(); this.story(root, x.getAttribute('data-x-story')); return; }
        x = on('[data-x-sc]'); if (x) { if (x.getAttribute('aria-disabled') === 'true') return; const row = root.querySelector('[data-x-chips]'); row.scrollBy({ left: Number(x.getAttribute('data-x-sc')) * Math.max(200, row.clientWidth * 0.7), behavior: smooth() }); return; }
        if (on('[data-h-up]')) { e.preventDefault(); this.up(root); return; }
        if (this.on && this.on.click) this.on.click.call(this, e, root);
      };
      this._onChange = (e) => {
        const s = e.target.closest && e.target.closest('[data-x-sort]'); if (!s) return; DT.keep('sort', s.value); this.fill(root);
        const val = root.querySelector('[data-x-sortv]'); if (val) val.textContent = s.options[s.selectedIndex].text;
        const said = root.querySelector('[data-x-said]'); if (said) said.textContent = T(`Lots sorted: ${s.options[s.selectedIndex].text}`, `Lotes ordenados: ${s.options[s.selectedIndex].text}`);
      };
      this._onRowScroll = (e) => { if (e.target && e.target.matches && e.target.matches('[data-x-chips]')) this.stripArrows(root); };
      this._onKey = (e) => {
        if (!root.isConnected || (!this._open && !this._menu) || document.querySelector('.dt-layer')) return;
        if (e.key === 'Escape') { e.preventDefault(); if (this._menu) this.menuClose(root); else this.close(root); return; }
        if (this._menu) {
          const its = [...root.querySelectorAll('.g-mi')]; const at = its.indexOf(document.activeElement);
          const to = e.key === 'ArrowDown' ? (at + 1) % its.length : e.key === 'ArrowUp' ? (at - 1 + its.length) % its.length : e.key === 'Home' ? 0 : e.key === 'End' ? its.length - 1 : -1;
          if (to >= 0) { e.preventDefault(); its[to].focus(); return; }
          if (e.key === 'Tab') { if (I.phone()) H.trap(root.querySelector('[data-g-menup]'), e); else { e.preventDefault(); this.menuClose(root); } }
          return;
        }
        if (e.key === 'Tab' && !this._slot) H.trap(root.querySelector('[data-g-panel]'), e);
      };
      /* every «Ver lotes» (the hero, the site menu, its photo card) lands under the strip, never behind it */
      this._onHero = (e) => {
        const a = e.target.closest && e.target.closest('a[href="#dt-lots"]'); if (!a || !root.isConnected) return;
        const b = root.querySelector('[data-x-block]'); const card = b && b.querySelector('[data-lotcard]'); if (!card) return;
        e.preventDefault(); e.stopPropagation();
        if (!a.closest('.dt-hero')) ['JMB_close', 'JMT_close'].forEach((f) => { if (typeof window[f] === 'function') try { window[f](); } catch (er) {} });
        if (this._open) this.close(root, { focus: false }); this.stick(root);
        window.scrollTo({ top: Math.max(0, (I.phone() ? card : b).getBoundingClientRect().top + window.scrollY - this._stick - (I.phone() ? 10 : 0)), behavior: smooth() }); I.focus(card);
      };
      root.addEventListener('click', this._onClick); root.addEventListener('change', this._onChange); root.addEventListener('scroll', this._onRowScroll, { capture: true, passive: true });
      document.addEventListener('click', this._onHero, true); document.addEventListener('keydown', this._onKey);
      let tick = 0; this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root); }); };
      window.addEventListener('scroll', this._onScroll, { passive: true });
      if (this.on && this.on.mount) this.on.mount.call(this, root);
      /* back from a lot opened inside a panel: the panel opens again */
      const again = H.resume(); if (again) requestAnimationFrame(() => { if (root.isConnected && !this._open) this.open(root, again); });
    },
    unmount() {
      const r = this._root; if (this.on && this.on.unmount) this.on.unmount.call(this, r);
      if (r) { this.menuClose(r, false); this.close(r, { focus: false }); } this.lock(false);
      I.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); if (this._onHero) document.removeEventListener('click', this._onHero, true); if (this._onKey) document.removeEventListener('keydown', this._onKey);
      this._onScroll = this._onHero = this._onKey = null; if (this._hoff) this._hoff(); this._hoff = null; if (this._ro) this._ro.disconnect(); this._ro = null;
      if (r) { r.removeEventListener('click', this._onClick); r.removeEventListener('change', this._onChange); r.removeEventListener('scroll', this._onRowScroll, { capture: true }); }
      this._root = null;
    }
  };
  DT.grande = (o) => Object.assign({}, core, o, { css: STYLE + (o.mosaic ? MOSAIC : '') + (o.css || '') });
  DT.grande.TOOLS = TOOLS;
})();
