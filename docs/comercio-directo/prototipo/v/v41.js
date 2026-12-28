/* v41 · Índice al costado. Form 4 refined for a computer: a column on the left that stays in view holds the search, the
   filters (open while the screen is tall enough, behind their button on a short laptop) and the list of every farm, with
   the farm being read marked; the farms run on the right, each one a short block (who they are on one line, their lots as
   compact product cards below). Tablets keep v34's portraits and strip over the same short blocks; phones keep v34 as it is. */
DT.register({
  id: 'v41', n: '4.1', lotPage: true, defView: 'farm',
  name: { es: 'Índice al costado', en: 'Index at the side' },
  idea: { es: 'En la computadora, una columna fija a la izquierda tiene el buscador, los filtros y todas las fincas, con la que lees marcada; a la derecha siguen las fincas con sus cafés en tarjetas compactas. En el celular queda igual.', en: 'On a computer, a fixed column on the left holds the search, the filters and every farm, with the one you are reading marked; on the right the farms follow with their coffees in compact cards. On the phone it stays the same.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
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
}
/* =====================================================================
   v41 from 768 px: each farm is a short block, who they are on one line and their lots below as compact product cards.
   From 1100 px a column on the left stays in view with the search, the filters always open and every farm.
   These rules only reach the markup drawn by farmD and renderD, so phones keep v34 exactly.
   ===================================================================== */
@media (min-width:768px){
.V{--x-ph:168px;--x-act:212px;--x-cols:3}
.V .x-farm.x-dfarm{display:block;padding:26px 0 28px;border-bottom:0;border-top:1px solid var(--line)}
.V .x-id{display:grid;grid-template-columns:var(--x-ph) minmax(0,1fr);gap:0 24px;align-items:start}
.V .x-ph{aspect-ratio:4/3;margin:0;border-radius:14px}
.V .x-ph--p>img{object-position:50% 25%}
.V .x-idt{min-width:0}
.V .x-idt .dt-title{margin:4px 0 0}
.V .x-idt .dt-title:focus{outline:none}
.V .x-idt .dt-label{margin-top:10px}
.V .x-idt .x-story{margin-top:4px;font-size:14px;line-height:1.6}
.V .x-idt .dt-quote{margin-top:10px;font-size:15px;line-height:1.5}
.V .x-ida{grid-column:2;display:flex;flex-wrap:wrap;align-items:center;gap:10px 20px;margin-top:14px}
.V .x-ida .dt-followrow{gap:6px 12px}
.V .x-dfarm .x-lots{display:grid;grid-template-columns:repeat(var(--x-cols),minmax(0,1fr));column-gap:20px;align-items:start;margin-top:22px}
.V .x-dfarm .x-lots>*{grid-column:1/-1}
.V .x-dfarm .dt-lotshead{justify-content:flex-start;align-items:baseline;gap:2px 14px}
.V .x-dfarm .dt-lotshead .dt-title{font:500 11px/1.4 Oswald,sans-serif;letter-spacing:1.4px;color:var(--ink)}
.V .x-dfarm .dt-lotshead .dt-small{font-size:12.5px}
.V .x-dfarm .x-lots>.dt-prods{display:grid;grid-template-columns:subgrid;row-gap:26px;margin-top:10px}
.V .x-dfarm .x-k1>.dt-prods{grid-column:1/span 1}
.V .x-dfarm .x-k2>.dt-prods{grid-column:1/span 2}
.V .x-dfarm .x-k3>.dt-prods{grid-column:1/span 3}
.V .x-dfarm .x-lots>.dt-noprod{margin-top:10px}
.V .x-dfarm .x-lots>.dt-cut{margin-top:12px}
.V .x-dfarm .dt-prod{gap:9px}
.V .x-dfarm .dt-prod__media{aspect-ratio:3/2}
/* fewer lots than places in the row: the next place, one card wide, invites to follow the farm, or (when a search
   leaves some lots out) says how many more the farm has and shows them all */
.V .x-dfarm .x-k1>.x-slot{grid-column:2/span 1}
.V .x-dfarm .x-k2>.x-slot{grid-column:3/span 1}
.V .x-dfarm .x-k3>.x-slot{grid-column:4/span 1}
.V .x-slot{align-self:stretch;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;margin-top:10px;padding:24px 18px;border:1px dashed rgba(72,41,34,.28);border-radius:10px;text-align:center}
.V .x-slot .dt-title{color:var(--brown)}
.V .x-slot .dt-followrow{flex-direction:column;gap:8px}
.V .x-slot .dt-followrow .dt-small{max-width:220px;text-wrap:balance}
.V .x-slot .dt-cut{display:flex;flex-direction:column;align-items:center;gap:12px;max-width:230px;margin:0;text-wrap:balance}
.V .x-slot .dt-cut .dt-link{display:inline-flex;align-items:center;height:38px;padding:0 16px;border:1px solid var(--line-2);border-radius:10px;font:500 12.5px/1 Poppins,sans-serif;text-decoration:none;transition:border-color .2s}
.V .x-slot .dt-cut .dt-link:hover{border-color:var(--ink)}
.V .x-ida .dt-small{text-wrap:pretty}
}
/* a tablet keeps the strip of v34 above the farms: the line goes under each block, so a jump does not stack two lines */
@media (min-width:768px) and (max-width:1099px){
  .V .x-farm.x-dfarm{border-top:0;border-bottom:1px solid var(--line)}
  .V .x-farm.x-dfarm:last-of-type{border-bottom:0}
}
@media (min-width:1024px){.V{--x-ph:196px}}
/* wide enough for a third column: the follow button and the example note sit at the right of the story */
@media (min-width:1280px){
  .V .x-id{grid-template-columns:var(--x-ph) minmax(0,1fr) minmax(0,var(--x-act));gap:0 28px}
  .V .x-ida{grid-column:auto;align-self:stretch;flex-direction:column;flex-wrap:nowrap;align-items:stretch;justify-content:space-between;gap:12px;margin:0;padding-top:2px}
  .V .x-ida .dt-followrow{gap:6px}
  .V .x-ida .dt-followrow .dt-small{flex:1 1 100%}
  .V .x-ida>.dt-small{margin-top:auto}
  /* the column is narrow: the example mark sits on its own line above its note */
  .V .x-ida>.dt-small .dt-ex{display:flex;width:fit-content;margin:0 0 6px}
}
/* ---------- a computer: the page in two columns ---------- */
@media (min-width:1100px){
.V{--x-pad:32px;--x-side:268px;--x-gap:32px;--x-ph:184px;--x-max:1400px}
.V .x-d{padding:34px var(--x-pad) 12px}
.V .x-dw{display:grid;grid-template-columns:var(--x-side) minmax(0,1fr);column-gap:var(--x-gap);align-items:start;max-width:var(--x-max);margin:0 auto}
.V .x-dm{min-width:0}
.V .x-dm>.dt-phead{max-width:700px}
.V .x-dm>.dt-phead .dt-title{margin:6px 0 8px}
.V .x-note .dt-lotsnote{margin-top:12px}
.V .x-dm [data-x-list]>.x-dfarm:first-child{margin-top:24px}
.V .x-dm .dt-more{margin-top:20px}
.V .x-dm .x-top{margin-top:14px}
.V .x-dm .dt-none{margin-top:20px}
.V .x-dhow{padding:20px var(--x-pad) 22px}
.V .x-dhow>.dt-how{max-width:var(--x-max)}
/* the column on the left: it stays in view under the site header and never runs past the screen; only its list scrolls.
   With the filters opened on a short screen (x-all) the list would keep too little room: then the whole column scrolls
   instead, so there is only ever one scroller in it */
.V .x-aside{position:sticky;top:var(--x-top,104px);display:flex;flex-direction:column;max-height:calc(100vh - var(--x-top,104px) - var(--x-bot,16px));margin:-4px;padding:4px}
.V .x-aside.x-all{overflow-y:auto;scrollbar-width:thin}
.V .x-aside .dt-find{flex:none;margin:0}
.V .x-aside .dt-tools{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}
.V .x-aside .dt-find__q{max-width:none}
.V .x-aside .dt-find__btn{display:none}
.V .x-aside .dt-tools .dt-view{display:flex;margin:0}
.V .x-aside .dt-tools .dt-view>button{flex:1;padding:0 10px}
.V .x-aside .dt-find__panel{display:grid;gap:12px;margin-top:14px;padding:14px 0 0;border-top:1px solid var(--line);border-radius:0;background:none}
.V .x-aside .dt-find__g legend{margin-bottom:7px}
/* smaller chips than the kit, so the list keeps its room; each one still answers a 44 px tall tap, and the rows never overlap */
.V .x-aside .dt-find__opts{gap:8px 6px}
.V .x-aside .dt-chipf{height:36px;padding:0 13px;font-size:12.5px}
.V .x-aside .dt-find__sum.is-on{margin-top:14px}
/* the list heading already says how many answer: the count stays for screen readers only */
.V .x-aside .dt-find__count{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.V .x-ix{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;margin-top:14px;padding-top:12px;border-top:1px solid var(--line)}
.V .x-ixh{flex:none;margin-bottom:6px;font:500 11px/1.4 Oswald,sans-serif;letter-spacing:1.4px;text-transform:uppercase;color:var(--ink-3)}
.V .x-ixl{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;margin:0 -4px;padding:2px 4px 4px;scrollbar-width:thin}
.V .x-all .x-ix,.V .x-all .x-ixl{flex:none}
.V .x-all .x-ixl{overflow:visible}
/* a short screen: the filters fold behind their button, a round one beside the search, so the list keeps five farms or more */
.V .x-aside.x-fold .dt-tools{grid-template-columns:minmax(0,1fr) auto}
.V .x-aside.x-fold .dt-tools .dt-view{grid-column:1/-1}
.V .x-aside.x-fold .dt-find__in{padding:0 36px 0 40px}
.V .x-aside.x-fold .dt-find__btn{display:inline-flex;position:relative;justify-content:center;align-self:center;width:44px;height:44px;padding:0}
.V .x-aside.x-fold .dt-find__bl{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.V .x-aside.x-fold .dt-find__n{position:absolute;top:-4px;right:-4px;box-shadow:0 0 0 2px #fff}
.V .x-aside.x-fold .dt-find__btn:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
/* a soft edge says the list goes on */
.V .x-ixl.is-more{-webkit-mask-image:linear-gradient(180deg,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(180deg,#000 calc(100% - 36px),transparent)}
.V .x-ixl.is-less{-webkit-mask-image:linear-gradient(0deg,#000 calc(100% - 28px),transparent);mask-image:linear-gradient(0deg,#000 calc(100% - 28px),transparent)}
.V .x-ixl.is-more.is-less{-webkit-mask-image:linear-gradient(180deg,transparent,#000 28px,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(180deg,transparent,#000 28px,#000 calc(100% - 36px),transparent)}
.V .x-ixi{display:grid;grid-template-columns:40px minmax(0,1fr);align-items:center;gap:12px;width:100%;min-height:52px;padding:6px 10px 6px 6px;border-radius:12px;text-align:left;color:var(--ink);transition:background .2s}
.V .x-ixi:hover{background:rgba(245,241,234,.7)}
.V .x-ixi:focus-visible{outline:2px solid var(--ink);outline-offset:-2px}
.V .x-ixi.is-on{background:var(--paper)}
.V .x-ixp{width:40px;height:40px;border-radius:50%;transition:box-shadow .2s}
.V .x-ixi.is-on .x-ixp{box-shadow:0 0 0 2px var(--paper),0 0 0 4px var(--ink)}
.V .x-ixt{display:grid;min-width:0}
.V .x-ixt b{font:500 13.5px/1.3 Poppins,sans-serif;color:var(--ink);overflow-wrap:anywhere}
.V .x-ixt span{font:400 12px/1.4 Poppins,sans-serif;color:var(--ink-3);font-variant-numeric:tabular-nums}
.V .x-ixt .x-ixm{color:var(--ink-2)}
.V .x-ixn{padding:10px 8px;font:400 12.5px/1.5 Poppins,sans-serif;color:var(--ink-3)}
}
@media (min-width:1280px){.V{--x-pad:40px;--x-side:280px;--x-gap:36px;--x-ph:196px;--x-act:212px}}
@media (min-width:1440px){.V{--x-pad:48px;--x-side:300px;--x-gap:44px;--x-ph:212px;--x-act:224px}}
@media (min-width:1600px){.V{--x-ph:249px;--x-cols:4}}
/* a short laptop screen: everything in the column on the left is a little tighter, so the list keeps room for more farms.
   The chips are 32 px tall and their rows 40 px apart, so each one answers a 40 px tap and no two taps overlap */
@media (min-width:1100px) and (max-height:860px){
  .V .x-aside .dt-tools{gap:6px}
  .V .x-aside .dt-find__panel{gap:8px;margin-top:10px;padding-top:10px}
  .V .x-aside .dt-find__g legend{margin-bottom:5px}
  .V .x-aside .dt-chipf{height:32px}
  .V .x-aside .dt-chipf::after{height:40px}
  .V .x-aside .dt-find__sum.is-on{margin-top:10px}
  .V .x-ix{margin-top:10px;padding-top:8px}
  .V .x-ixi{grid-template-columns:36px minmax(0,1fr);min-height:48px;padding:5px 10px 5px 6px}
  .V .x-ixp{width:36px;height:36px}
}
@media (min-width:768px) and (prefers-reduced-motion:reduce){.V .x-ixi,.V .x-ixp,.V .x-slot .dt-cut .dt-link{transition:none}}`,
  /* ---------- phones and tablets: v34 as it is ---------- */
  farm(DT, r, view, i) {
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
  /* ---------- from 768 px: who they are on one line (photo, name, story, quote, follow), their lots below ---------- */
  farmD(DT, r, view, i) {
    const I = DT.idea; const T = I.T; const g = r.g; const f = I.face(g, view); const id = DT.esc(g.id);
    /* fewer lots than the row has places: the next place says what else the farm has, so no row is left half done.
       Every lot in view: an invitation to follow the farm for its next lot. Some left out by a search: how many more it has,
       and the way to see them all (the kit's note, so it is never said twice) */
    const n = r.lots.length; const N = this._cols; const gap = n > 0 && n < N; const slot = gap && !r.cut; const cut = gap && r.cut;
    const more = r.all.length - n;
    return `<article class="x-farm x-dfarm" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
      <div class="x-id">
        <figure class="dt-photo x-ph${view === 'grower' && f.img ? ' x-ph--p' : ''}">${DT.pic(f.img || g.cover, f.img ? f.alt : DT.t(g.coverAlt), { eager: i < 2, sizes: '260px' })}</figure>
        <div class="x-idt">
          <p class="dt-eyebrow">${DT.esc(f.where)}</p>
          <h3 class="dt-title dt-title--md" id="x-t-${id}" tabindex="-1">${DT.esc(f.name)}</h3>
          ${I.whoLabel(g, view)}<p class="dt-text x-story">${DT.esc(DT.t(g.story))}</p>${I.quote(g)}
        </div>
        <div class="x-ida">${slot ? '' : I.follow(g)}${I.storyNote(g)}</div>
      </div>
      <div class="x-lots x-k${Math.min(Math.max(n, 1), N)}">
        ${I.lotsHead(g, { note: false, title: T('What it has today', 'Lo que tiene hoy') })}
        ${I.prods(g, { eager: i < 2, lots: r.lots })}
        ${slot ? `<div class="x-slot"><p class="dt-title dt-title--xs">${DT.esc(T('Want their next lot?', '¿Quieres su próximo lote?'))}</p>${I.follow(g)}</div>` : ''}
        ${cut ? `<div class="x-slot x-slot--cut"><p class="dt-title dt-title--xs">${DT.esc(T(`${more} more ${more === 1 ? 'lot' : 'lots'}`, `Tiene ${more} ${more === 1 ? 'lote' : 'lotes'} más`))}</p>${I.F.cutNote(r)}</div>` : I.F.cutNote(r)}
      </div>
    </article>`;
  },
  /* the portraits: every result, in one row. On a computer only the price note (or the empty answer) is left here */
  index(DT, res, view) {
    const I = DT.idea; const T = I.T;
    if (!res.length) return I.F.empty();
    if (this._desk) return `<div class="x-note">${I.priceNote()}</div>`;
    return `<div class="dt-scroller x-row" role="group" aria-label="${DT.esc(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}">${res.map((r, i) => I.tile(r.g, { view, lots: r.lots, eager: i < 6, check: false })).join('')}</div>
      <div class="x-under">${I.priceNote()}${I.arrows(['farms', 'Fincas'])}</div>`;
  },
  chips(DT, res, view) {
    const I = DT.idea; const cur = this._cur || I.sel();
    return res.map((r) => `<button type="button" class="x-chip${r.g.id === cur ? ' is-on' : ''}" data-i-farm="${DT.esc(r.g.id)}" data-x-chip${r.g.id === cur ? ' aria-current="true"' : ''}><span class="dt-photo">${I.photo(r.g, view, { sizes: '40px', sm: true })}</span>${DT.esc(I.face(r.g, view).name)}</button>`).join('');
  },
  /* what a farm has, in one short line: "2 lotes · desde US$20", counting the lots open today among those the search shows */
  meta(DT, r) {
    const I = DT.idea; const T = I.T; const open = r.lots.filter(DT.isOpen); const nx = r.lots.filter(DT.isNext).length;
    if (open.length) { const n = open.length; const from = DT.money(Math.min(...open.map((l) => DT.fromPrice(l)))); return T(`${n} ${n === 1 ? 'lot' : 'lots'} · from ${from}`, `${n} ${n === 1 ? 'lote' : 'lotes'} · desde ${from}`); }
    if (nx) return T(`${nx} in the next harvest`, `${nx} en próxima cosecha`);
    /* what the search shows is sold out: the farm may still have other lots today */
    if (r.lots.length && r.cut) return I.F.n() ? T('Sold out in this filter', 'Agotado en este filtro') : T('Sold out in this search', 'Agotado en esta búsqueda');
    return r.lots.length ? T('All sold out', 'Todo agotado') : T('Nothing available today', 'Sin lotes hoy');
  },
  /* how many lots are open today among those the search shows: the same count the rows below add up to */
  nOpen(res) { return res.reduce((a, r) => a + r.lots.filter(DT.isOpen).length, 0); },
  /* the list in the column on the left: every farm that answers the search, not only the ones drawn below */
  ix(DT, res, view) {
    const I = DT.idea; const T = I.T; const cur = this._cur || I.sel(); const all = DT.growers.length;
    const lots = I.nOpen(this.nOpen(res));
    const head = I.F.active() ? T(`${res.length} of ${all} ${view === 'grower' ? 'growers' : 'farms'} · ${lots}`, `${res.length} de ${all} ${view === 'grower' ? 'caficultores' : 'fincas'} · ${lots}`) : `${all} ${I.noun(view, all)}`;
    if (!res.length) return `<p class="x-ixh"><span>${DT.esc(head)}</span></p><p class="x-ixn">${DT.esc(T('No farm matches yet.', 'Ninguna finca coincide.'))}</p>`;
    return `<p class="x-ixh"><span>${DT.esc(head)}</span></p><ul class="x-ixl" data-x-ixl>${res.map((r) => {
      const f = I.face(r.g, view); const on = r.g.id === cur;
      return `<li><button type="button" class="x-ixi${on ? ' is-on' : ''}" data-i-farm="${DT.esc(r.g.id)}" data-x-ixi${on ? ' aria-current="true"' : ''}><span class="dt-photo x-ixp">${I.photo(r.g, view, { sizes: '48px', sm: true })}</span><span class="x-ixt"><b>${DT.esc(f.name)}</b>${view === 'grower' ? `<span>${DT.esc(f.sub)}</span><span class="x-ixm">${DT.esc(this.meta(DT, r))}</span>` : `<span class="x-ixm">${DT.esc(`${DT.town(r.g.town).name} · ${this.meta(DT, r)}`)}</span>`}</span></button></li>`;
    }).join('')}</ul>`;
  },
  list(DT, res, view) {
    const I = DT.idea; const T = I.T; if (!res.length) return '';
    const pg = I.F.page(res, I.F.size(this)); const one = this._cols ? this.farmD : this.farm;
    return `${pg.items.map((r, i) => one.call(this, DT, r, view, i)).join('')}
      ${I.F.moreBtn(pg, view)}
      <p class="x-top"><a href="#x-farms" class="dt-link">${DT.icon('up')}${DT.esc(T('Back to the top', 'Volver arriba'))}</a></p>`;
  },
  /* six farms at a time on phones and tablets; on a computer the blocks are short, so eight */
  pageSize() { return DT.idea.phone() || !this._desk ? 6 : 8; },
  /* the layout for this width: p phone (v34 as it is), t tablet (v34 page, short farm blocks), d3 and d4 a computer with 3 or 4 cards a row */
  mode() { const m = (q) => matchMedia(`(min-width:${q}px)`).matches; return !m(768) ? 'p' : !m(1100) ? 't' : m(1600) ? 'd4' : 'd3'; },
  render(DT) {
    const I = DT.idea; const T = I.T; const view = I.view(this); const res = I.F.res();
    this._mode = this.mode(); this._desk = this._mode[0] === 'd'; this._cols = this._mode === 'p' ? 0 : this._mode === 'd4' ? 4 : 3;
    if (this._desk) return this.renderD(DT, res, view);
    return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. They are all below: search, or tap a portrait to jump to one.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Están todas aquí abajo: busca o toca un retrato para ir a una.'))}
      ${I.F.bar(this)}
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
  /* a computer: the search, the filters and every farm in a column that stays in view; the farms run on the right */
  renderD(DT, res, view) {
    const I = DT.idea; const T = I.T;
    return `
    <section class="dt-sec x-d" id="x-farms"><div class="x-dw">
      <div class="x-aside" data-x-aside>
        ${I.F.bar(this)}
        <nav class="x-ix" aria-label="${DT.esc(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}" data-x-ix>${this.ix(DT, res, view)}</nav>
      </div>
      <div class="x-dm">
        ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. They are all here, one after another: search, filter or pick one from the list on the left.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Están todas aquí, una tras otra: busca, filtra o elige una en la lista de la izquierda.'))}
        <div data-x-idx>${this.index(DT, res, view)}</div>
        <div data-x-list>${this.list(DT, res, view)}</div>
      </div>
    </div></section>
    <section class="dt-sec x-dhow">${DT.howCard()}</section>`;
  },
  fill(root, DT) {
    const I = DT.idea; const view = I.view(this); const res = I.F.res();
    const set = (sel, html) => { const el = root.querySelector(sel); if (el) el.innerHTML = html; };
    set('[data-x-idx]', this.index(DT, res, view));
    if (this._desk) { const l = root.querySelector('[data-x-ixl]'); const top = l ? l.scrollTop : 0; set('[data-x-ix]', this.ix(DT, res, view)); const l2 = root.querySelector('[data-x-ixl]'); if (l2) l2.scrollTop = top; }
    else set('[data-x-chips]', this.chips(DT, res, view));
    set('[data-x-list]', this.list(DT, res, view));
    this.after(root, DT);
  },
  item(root, i, kind) {
    if (kind === 'more') { const b = root.querySelectorAll('[data-x-block] .dt-title')[i]; if (b) return b; }
    return root.querySelector('.x-row .dt-tile') || root.querySelector('[data-f-q]');
  },
  /* which farm is being read: its chip is marked; the strip shows only between the portraits and the end of the list */
  spy(root, DT) {
    this.mark(root, DT);
    if (this._desk) return this.spyD(root, DT);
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
    root.querySelectorAll('[data-x-chip]').forEach((c) => {
      const is = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', is);
      if (is) { c.setAttribute('aria-current', 'true'); const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); if (cb.left < rb.left + 8 || cb.right > rb.right - 8) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - 16, behavior: I.reduced() ? 'auto' : 'smooth' }); } else c.removeAttribute('aria-current');
    });
  },
  /* on a computer the list on the left marks the farm being read and keeps it in view. The farm being read is the one
     that reaches 40 % of the screen: most of what is in view belongs to it */
  spyD(root, DT) {
    const I = DT.idea; const blocks = [...root.querySelectorAll('[data-x-block]')]; if (!blocks.length) return;
    const line = Math.max(I.headH() + 150, Math.round(window.innerHeight * 0.4)); let cur = blocks[0];
    blocks.forEach((b) => { if (b.getBoundingClientRect().top <= line) cur = b; });
    const id = cur.getAttribute('data-x-block'); if (id === this._cur) return; this._cur = id;
    root.querySelectorAll('[data-x-ixi]').forEach((c) => {
      const is = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', is);
      if (!is) { c.removeAttribute('aria-current'); return; }
      c.setAttribute('aria-current', 'true');
      /* only the list follows; when the whole column scrolls (filters open on a short screen) it stays where the reader left it */
      const l = root.querySelector('[data-x-ixl]'); if (!l || l.scrollHeight <= l.clientHeight + 2 || getComputedStyle(l).overflowY === 'visible') return;
      const cb = c.getBoundingClientRect(); const lb = l.getBoundingClientRect();
      if (cb.top < lb.top + 4 || cb.bottom > lb.bottom - 4) l.scrollTo({ top: l.scrollTop + (cb.top - lb.top) - (lb.height - cb.height) / 2, behavior: I.reduced() ? 'auto' : 'smooth' });
    });
  },
  /* the list marks whether more farms hide below or above, for its soft edges */
  edges(root) {
    const l = root.querySelector('[data-x-ixl]'); if (!l) return;
    l.classList.toggle('is-more', l.scrollTop + l.clientHeight < l.scrollHeight - 4); l.classList.toggle('is-less', l.scrollTop > 4);
  },
  /* where the column on the left may sit: under the site header and above the prototype bar, if any. Then how it uses
     that height: the filters stay open while the list keeps room for five farms with all of them open; on a shorter
     screen they fold behind their button (x-fold). If the filters are opened there and the list would keep less than
     three farms, the whole column scrolls instead of the list (x-all), so there is never a scroller inside a scroller */
  place(root, DT) {
    const I = DT.idea; const H = window.innerHeight; const short = H <= 860;
    const top = I.headH() + (short ? 18 : 24);
    const vb = document.querySelector('.vb'); const h = vb && getComputedStyle(vb).display !== 'none' ? Math.round(vb.getBoundingClientRect().height) : 0;
    const bot = h + (short ? 12 : 20);
    root.style.setProperty('--x-top', `${top}px`); root.style.setProperty('--x-bot', `${bot}px`);
    const a = root.querySelector('[data-x-aside]'); const nav = root.querySelector('[data-x-ix]'); if (!a || !nav) return;
    const p = root.querySelector('#dt-find-p'); const sum = root.querySelector('[data-f-sum]');
    const at = (el) => el.getBoundingClientRect().top - a.getBoundingClientRect().top;
    const room = H - top - bot - 4;
    /* measured with every filter open and before the list of what is switched on, so choosing a filter never folds them */
    a.classList.remove('x-fold', 'x-all'); if (p) p.hidden = false;
    const sumH = sum && sum.classList.contains('is-on') ? sum.getBoundingClientRect().height + parseFloat(getComputedStyle(sum).marginTop) : 0;
    const head = nav.querySelector('.x-ixh'); const headX = head ? Math.max(0, head.getBoundingClientRect().height - 16) : 0;
    const l = root.querySelector('[data-x-ixl]');
    const listTop = (l ? at(l) : at(nav) + 40) - sumH - headX;
    const fold = room - listTop < (short ? 48 : 52) * 5 + 6;
    a.classList.toggle('x-fold', fold);
    if (p) p.hidden = fold && String(DT.kept('fopen', 0)) !== '1';
    if (!l) return;
    const row = l.firstElementChild ? l.firstElementChild.getBoundingClientRect().height : 50;
    a.classList.toggle('x-all', room - at(l) < Math.min(l.scrollHeight, row * 3 + 6));
  },
  after(root, DT) {
    const I = DT.idea; this._cur = null;
    if (this._desk) {
      /* the filters stay open on a computer (their toggle is hidden), unless the screen is too short: see place() */
      const tg = root.querySelector('[data-f-toggle]'); if (tg) tg.title = I.T('Filters', 'Filtros');
      this.place(root, DT); this.spy(root, DT);
      const l = root.querySelector('[data-x-ixl]'); if (l) l.addEventListener('scroll', () => this.edges(root), { passive: true });
      this.edges(root); return;
    }
    this._row = I.row(root, '.x-row'); this._row.wire(); this._wide = null;
    const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`);
    this.spy(root, DT); this.fold(root, DT);
  },
  /* drawn again for a new width, the reader stays at the same place in the farm they were reading, not at the same
     height of a page whose blocks have changed size. Above or below the farms, the page keeps its height as before */
  redraw(root, DT) {
    /* the place was taken on the last scroll, in the old layout: by the time the window has a new width it is gone */
    const I = DT.idea; const at = this._at; I.redraw(root, this); if (!at) return;
    let b = root.querySelector(`#x-f-${CSS.escape(at.id)}`);
    if (!b) { const i = I.F.res().findIndex((r) => r.g.id === at.id); if (i >= 0 && I.F.upTo(i, I.F.size(this))) { this.fill(root, DT); b = root.querySelector(`#x-f-${CSS.escape(at.id)}`); } }
    if (!b) return; const r = b.getBoundingClientRect();
    DT.jump(r.top + window.scrollY + at.frac * r.height - (I.headH() + 8)); this._cur = null; this.spy(root, DT);
  },
  /* where the reader is: the farm under the top of the screen, and how far into it */
  mark(root, DT) {
    const line = DT.idea.headH() + 8; this._at = null;
    root.querySelectorAll('[data-x-block]').forEach((b) => { const r = b.getBoundingClientRect(); if (r.top <= line && r.bottom > line) this._at = { id: b.getAttribute('data-x-block'), frac: (line - r.top) / r.height }; });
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
      /* on a tablet the line above the block hides under the strip */
      const y = b.getBoundingClientRect().top + window.scrollY - I.headH() - (this._desk ? 16 : I.phone() ? 54 : 60);
      window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(b.querySelector('.dt-title'));
    };
    const resize = () => {
      /* crossing 768, 1100 or 1600 px draws the form again in the layout of the new width */
      if (this.mode() !== this._mode) { this.redraw(root, DT); return; }
      if (this._desk) { this.place(root, DT); this.spy(root, DT); this.edges(root); return; }
      if (this._row) this._row.arrows(); this.fold(root, DT); const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`); this.spy(root, DT);
    };
    I.wire(root, this, { select, row: { scroll: (d) => this._row && this._row.scroll(d) }, onResize: resize });
    root.addEventListener('click', (e) => {
      /* the filter toggle is hidden on a tall computer screen: removing a filter leaves the focus in the search instead */
      if (this._desk && e.target.closest('[data-f-rm],[data-f-clear]') && !root.contains(document.activeElement)) I.focus(root.querySelector('[data-f-q]'));
      /* on a short screen the filters open and fold: the column measures its room again (the kit has already shown or hidden them) */
      if (this._desk && e.target.closest('[data-f-toggle]')) { this.place(root, DT); this.edges(root); }
      if (!e.target.closest('[data-x-find]')) return;
      const bar = root.querySelector('.dt-tools'); const inp = root.querySelector('[data-f-q]'); if (!bar) return;
      window.scrollTo({ top: Math.max(0, bar.getBoundingClientRect().top + window.scrollY - I.headH() - 16), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(inp);
    });
    /* the column measures its room again once the site's fonts have settled */
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (root.isConnected && this._desk) { this.place(root, DT); this.edges(root); } });
    let tick = 0;
    this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
    window.addEventListener('scroll', this._onScroll, { passive: true });
  },
  unmount() { DT.idea.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); this._onScroll = null; }
});
