/* v49 · Una finca por pantalla. Form 4 on a computer: each farm fills about one screen, like a slide, with a large photo on
   one side and, on the other, its name, story, Seguir and its lots as compact cards. A rail of dots on the right edge
   jumps between the farms of the page; the portrait row stays as the index. Phones and tablets keep form 4 as it is. */
DT.register({
  id: 'v49', n: '4.9', lotPage: true, defView: 'farm',
  name: { es: 'Una finca por pantalla', en: 'One farm per screen' },
  idea: { es: 'En el computador cada finca ocupa una pantalla: foto grande, su historia y sus lotes en tarjetas compactas. Unos puntos a la derecha llevan de una finca a otra. En el celular queda igual.', en: 'On a computer each farm fills one screen: a large photo, its story and its lots as compact cards. Dots on the right take you from farm to farm. On the phone it stays the same.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  pageSize: 6,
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
/* computer-only pieces: hidden until 1000 px */
.V .x49-hd,.V .x49-pn,.V .x49-rail,.V .x49-facts{display:none}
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
/* =========================== computers: one farm per screen =========================== */
@media (min-width:1000px){
  /* the visible screen: the window minus the site header and the prototype bar */
  .V{--x49-scr:calc(100vh - var(--x49-h,80px) - var(--x49-b,0px))}
  .V .x-pick,.V .x-all,.V .x-end{padding-left:84px;padding-right:84px}
  .V .x-mini{display:none}
  /* a farm is a slide: the photo takes the whole height, the words and the lots share the other side */
  .V .x-farm{grid-template-columns:minmax(0,5fr) minmax(0,6fr);grid-template-rows:auto auto minmax(0,1fr);grid-template-areas:"ph hd" "ph st" "ph lo";gap:0 56px;min-height:min(var(--x49-scr),960px);padding:clamp(20px,calc(var(--x49-scr) * .036),36px) 0}
  .V .x-side{display:contents}
  .V .x-cover{grid-area:ph;align-self:stretch;aspect-ratio:auto;min-height:420px}
  .V .x-cover>img{position:absolute;inset:0}
  .V .x-cover>.dt-shade,.V .x-cover>figcaption{display:none}
  .V .x49-hd{grid-area:hd;display:flex;align-items:flex-start;justify-content:space-between;gap:12px 28px;padding-top:4px}
  .V .x49-hdt{min-width:0}
  .V .x49-no{color:var(--ink);white-space:nowrap}
  .V .x49-name{margin-top:8px;font-size:52px}
  .V .x49-name:focus{outline:none}
  .V .x49-hd .dt-followrow{flex:none;flex-direction:column;align-items:flex-end;gap:5px;padding-top:2px;text-align:right}
  .V .x49-hd .dt-followrow .dt-small{max-width:160px;font-size:12px;line-height:1.3;text-wrap:balance}
  .V .x-more{grid-area:st;display:block;margin-top:18px}
  .V .x-morein>:not(.x49-facts){max-width:640px}
  .V .x-morein{gap:10px}
  .V .x-morein>.dt-followrow{display:none}
  .V .x-lots{grid-area:lo;align-self:end;margin-top:24px;padding-top:18px;border-top:1px solid var(--line)}
  .V .x-lots .dt-prods{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px 16px;margin-top:14px}
  .V .x-lots .dt-prod{gap:9px}
  /* --x49-mh: one bag photo height for every farm of the page, the largest that lets each farm fit its screen (fit()) */
  .V .x-lots .dt-prod__media{aspect-ratio:auto;height:var(--x49-mh,clamp(120px,calc(var(--x49-scr) * .22),230px))}
  .V .x-lots .dt-noprod{margin-top:14px}
  /* two lots fill the row with wider cards, one lot lies down */
  .V .x49-n2 .x-lots .dt-prods{grid-template-columns:repeat(2,minmax(0,1fr))}
  .V .x49-n1 .x-lots .dt-prods{grid-template-columns:minmax(0,1fr)}
  .V .x49-n1 .x-lots .dt-prod{flex-direction:row;align-items:center;gap:22px}
  .V .x49-n1 .x-lots .dt-prod__media{flex:none;width:52%}
  .V .x49-pn{display:block}
  .V .x49-pn .dt-lotsnote{margin-top:14px}
  /* ---------- the rail: one dot per farm of this page, the search and the next page ---------- */
  .V .x49-rail{display:flex;flex-direction:column;align-items:center;position:fixed;z-index:30;right:max(14px,calc((100% - 1200px) / 2 - 80px));top:calc(var(--x49-h,80px) + var(--x49-scr) / 2);padding:4px;background:rgba(255,255,255,.97);border:1px solid var(--line);border-radius:999px;box-shadow:0 8px 24px rgba(22,21,19,.08);transform:translate(10px,-50%);opacity:0;visibility:hidden;pointer-events:none}
  .V .x49-rail.is-shown{transform:translate(0,-50%);opacity:1;visibility:visible;pointer-events:auto}
  .V .x49-dots{display:flex;flex-direction:column;align-items:center}
  .V .x49-rail button{position:relative;display:grid;place-items:center;width:44px;height:40px;border-radius:999px;color:var(--ink)}
  .V .x49-rail .x49-find{height:44px}
  .V .x49-find:hover,.V .x49-step:hover{background:var(--paper)}
  .V .x49-sep{width:18px;height:1px;margin:4px 0;background:var(--line-2)}
  .V .x49-dot::before{content:"";width:9px;height:9px;border-radius:50%;border:1.5px solid rgba(22,21,19,.45);box-sizing:border-box}
  .V .x49-dot:hover::before{border-color:var(--ink)}
  .V .x49-dot.is-on::before{width:12px;height:12px;background:var(--ink);border-color:var(--ink)}
  .V .x49-step .dt-ico{width:16px;height:16px}
  .V .x49-up{transform:rotate(180deg)}
  .V .x49-more{font:600 12px/1 Poppins,sans-serif;font-variant-numeric:tabular-nums}
  .V .x49-tip{position:absolute;right:calc(100% + 10px);top:50%;padding:7px 13px;border-radius:999px;background:var(--ink);color:#fff;white-space:nowrap;text-align:left;box-shadow:0 6px 18px rgba(22,21,19,.18);transform:translate(4px,-50%);opacity:0;visibility:hidden;pointer-events:none;transition:visibility 0s}
  .V .x49-tip b{display:block;font:500 12.5px/1.3 Poppins,sans-serif}
  .V .x49-rail button:hover>.x49-tip,.V .x49-rail button:focus-visible>.x49-tip{transform:translate(0,-50%);opacity:1;visibility:visible}
  .V .x49-rail button:hover:not(:focus-visible)>.x49-tip{transition:visibility 0s linear .35s}
  .V .x49-range{display:block;padding:6px 0 2px;font:600 11px/1.2 Poppins,sans-serif;color:var(--ink-3);font-variant-numeric:tabular-nums;white-space:nowrap}
  .V .x-end .dt-how{max-width:1200px}
}
@media (min-width:1000px) and (prefers-reduced-motion:no-preference){
  .V .x49-rail{transition:transform .25s ease,opacity .25s ease,visibility 0s linear .25s}
  .V .x49-rail.is-shown{transition:transform .25s ease,opacity .25s ease,visibility 0s}
  .V .x49-tip{transition:transform .16s ease,opacity .16s ease,visibility 0s linear .16s}
  .V .x49-rail button:focus-visible>.x49-tip{transition:transform .16s ease,opacity .16s ease,visibility 0s}
  .V .x49-rail button:hover:not(:focus-visible)>.x49-tip{transition:transform .16s ease .35s,opacity .16s ease .35s,visibility 0s linear .35s}
  .V .x49-dot::before{transition:width .2s,height .2s,background .2s,border-color .2s}
}
/* narrow computers and landscape tablets: a narrower photo, Seguir back under the story */
@media (min-width:1000px) and (max-width:1199px){
  .V .x-farm{grid-template-columns:minmax(0,1fr) minmax(0,2fr);column-gap:36px}
  .V .x-morein>.dt-text{font-size:15px}
  .V .x49-hd>.dt-followrow{display:none}
  .V .x-morein>.dt-followrow{display:flex}
  .V .x49-name{font-size:40px}
  .V .x-morein>.dt-quote{font-size:15px}
  .V .x-lots .dt-prods{gap:18px 12px}
}
/* short screens (a laptop at 800 px or less): a little less air so a farm still fits */
@media (min-width:1000px) and (max-height:820px){
  .V .x49-name{font-size:44px;margin-top:6px}
  .V .x-more{margin-top:12px}
  .V .x-morein{gap:8px}
  .V .x-lots{margin-top:16px;padding-top:14px}
  .V .x-lots .dt-prods{margin-top:12px}
  .V .x49-pn .dt-lotsnote{margin-top:10px}
}
/* very short screens (720 px, or a laptop with the browser's bars), and narrow computers at 768 px: tighter still */
@media (min-width:1000px) and (max-height:740px),(min-width:1000px) and (max-width:1199px) and (max-height:820px){
  .V .x-farm{padding:16px 0}
  .V .x49-name{font-size:40px}
  .V .x-more{margin-top:10px}
  .V .x-morein{gap:6px}
  .V .x-lots{margin-top:12px;padding-top:12px}
  .V .x-lots .dt-prods{margin-top:10px}
  .V .x-lots .dt-prod{gap:7px}
  .V .x49-pn .dt-lotsnote{margin-top:8px}
}
/* tall screens with room to spare: the farm's facts under its story */
@media (min-width:1000px) and (min-height:960px){
  .V .x49-facts{display:grid;grid-template-columns:repeat(3,minmax(0,auto));justify-content:start;gap:0 40px;margin-top:8px;padding-top:12px;border-top:1px solid var(--line)}
  .V .x49-facts dt{font:500 11px/1.3 Oswald,sans-serif;letter-spacing:1.2px;text-transform:uppercase;color:var(--ink-3)}
  .V .x49-facts dd{margin:3px 0 0;font:500 14px/1.35 Poppins,sans-serif;color:var(--ink);font-variant-numeric:tabular-nums}
}
/* tall screens: the words and the cards grow with the room */
@media (min-width:1000px) and (min-height:960px){
  .V .x49-name{font-size:58px}
  .V .x-more{margin-top:24px}
  .V .x-morein{gap:12px}
  .V .x-morein>.dt-text{font-size:15.5px}
  .V .x-morein>.dt-quote{font-size:17.5px}
  .V .x-lots .dt-prod__media{height:var(--x49-mh,clamp(120px,calc(var(--x49-scr) * .25),250px))}
}
/* wide screens: a wider page, the rail follows its edge */
@media (min-width:1680px){
  .V .x-pick>.dt-wrap--wide,.V .x-all>.dt-wrap--wide,.V .x-end .dt-how{max-width:1360px}
  .V .x49-rail{right:calc((100% - 1360px) / 2 - 80px)}
}`,
  wide() { return matchMedia('(min-width:1000px)').matches; },
  farm(DT, r, view, i, n) {
    const I = DT.idea; const T = I.T; const g = r.g; const f = I.face(g, view); const id = DT.esc(g.id);
    const two = (x) => String(x).padStart(2, '0'); const nl = Math.min(3, r.lots.length);
    return `<article class="x-farm x49-n${nl}" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
      <div class="x-side">
        <figure class="dt-photo x-cover">${DT.pic(f.img || g.cover, f.img ? f.alt : DT.t(g.coverAlt), { eager: i < 2, sizes: '(max-width:767px) 100vw, (max-width:1099px) 340px, 1000px' })}<span class="dt-shade"></span>
          <figcaption class="dt-on-photo"><p class="dt-eyebrow">${DT.esc(f.where)}</p><h3 class="dt-title dt-title--md" id="x-t-${id}" tabindex="-1">${DT.esc(f.name)}</h3></figcaption>
        </figure>
        <div class="x49-hd">
          <div class="x49-hdt"><p class="dt-eyebrow"><span class="x49-no">${two(i + 1)} / ${two(n)}</span><span class="dt-dot">·</span>${DT.esc(f.where)}</p><h3 class="dt-title x49-name" tabindex="-1">${DT.esc(f.name)}</h3></div>
          ${I.follow(g)}
        </div>
        <details class="x-more"><summary><span>${DT.esc(view === 'grower' ? T(`Meet ${f.name}`, `Conoce a ${f.name}`) : T(`Meet ${g.name}`, `Conoce ${g.name}`))}</span>${DT.icon('chevd')}</summary>
          <div class="x-morein">${I.whoLabel(g, view)}<p class="dt-text">${DT.esc(DT.t(g.story))}</p>${I.quote(g)}${I.storyNote(g)}${I.follow(g)}${this.facts(DT, g)}</div>
        </details>
      </div>
      <div class="x-lots">
        ${I.lotsHead(g, { note: false, title: T('What it has today', 'Lo que tiene hoy') })}
        ${I.prods(g, { eager: i < 2, lots: r.lots })}
        ${I.F.cutNote(r)}
        <div class="x49-pn">${I.priceNote()}</div>
      </div>
    </article>`;
  },
  /* size, altitude and how soon it confirms an order, as the grower sheet tells them: computers with room to spare */
  facts(DT, g) {
    const T = DT.idea.T; const ha = g.hectares ? `${DT.n(g.hectares)} ha` : '';
    const it = [[T('Size', 'Tamaño'), g.farms ? T(`${g.farms} farms · ${ha}`, `${g.farms} fincas · ${ha}`) : ha], [T('Altitude', 'Altitud'), DT.galt(g)], [T('Orders', 'Pedidos'), g.responds ? DT.t(g.responds) : '']].filter((x) => x[1]);
    return it.length ? `<dl class="x49-facts">${it.map(([k, v]) => `<div><dt>${DT.esc(k)}</dt><dd>${DT.esc(v)}</dd></div>`).join('')}</dl>` : '';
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
  /* the rail on computers: the dots of the page the reader is in (pages of `pageSize` farms), a step back and a step on */
  dots(DT, res, view) {
    const I = DT.idea; const T = I.T; if (!res.length) { this._chunk = -1; return ''; }
    const size = this.pageSize; const shown = I.F.page(res, size).items.length;
    let ci = res.findIndex((r) => r.g.id === this._cur); if (ci < 0 || ci >= shown) ci = 0;
    const from = Math.floor(ci / size) * size; const to = Math.min(res.length, from + size); this._chunk = from;
    const span = (a, b) => (a === b ? `${a}` : `${a}–${b}`);
    const noun = (n) => { const w = I.noun(view, n); return w.charAt(0).toUpperCase() + w.slice(1); };
    const tipT = (text) => `<span class="x49-tip x49-tip--t" aria-hidden="true"><b>${DT.esc(text)}</b></span>`;
    const out = [];
    if (res.length > size) out.push(`<span class="x49-range"><span aria-hidden="true">${span(from + 1, to)}</span><span class="dt-sr">${DT.esc(T(`${noun(2)} ${span(from + 1, to)} of ${res.length}`, `${noun(2)} ${span(from + 1, to)} de ${res.length}`))}</span></span>`);
    if (from > 0) {
      const a = Math.max(0, from - size); const lab = T(`${noun(2)} ${span(a + 1, from)} of ${res.length}`, `${noun(2)} ${span(a + 1, from)} de ${res.length}`);
      out.push(`<button type="button" class="x49-step" data-i-farm="${DT.esc(res[a].g.id)}" aria-label="${DT.esc(lab)}">${DT.icon('chevd', 'x49-up')}${tipT(lab)}</button>`);
    }
    res.slice(from, to).forEach((r) => {
      const f = I.face(r.g, view); const l1 = I.lines(r.g, r.lots)[0]; const on = r.g.id === this._cur;
      out.push(`<button type="button" class="x49-dot${on ? ' is-on' : ''}" data-i-farm="${DT.esc(r.g.id)}" data-x49-dot aria-label="${DT.esc(`${f.name} · ${l1}`)}"${on ? ' aria-current="true"' : ''}><span class="x49-tip" aria-hidden="true"><b>${DT.esc(f.name)}</b></span></button>`);
    });
    if (to < res.length) {
      const b = Math.min(res.length, to + size); const lab = T(`Next ${I.noun(view, 2)}: ${span(to + 1, b)} of ${res.length}`, `Siguientes ${I.noun(view, 2)}: ${span(to + 1, b)} de ${res.length}`);
      out.push(`<button type="button" class="x49-step x49-more" data-i-farm="${DT.esc(res[to].g.id)}" aria-label="${DT.esc(lab)}">+${res.length - to}${tipT(lab)}</button>`);
    }
    return out.join('');
  },
  list(DT, res, view) {
    const I = DT.idea; const T = I.T; if (!res.length) return '';
    const pg = I.F.page(res, this.pageSize);
    return `${pg.items.map((r, i) => this.farm(DT, r, view, i, res.length)).join('')}
      ${I.F.moreBtn(pg, view)}
      <p class="x-top"><a href="#x-farms" class="dt-link">${DT.icon('up')}${DT.esc(T('Back to the top', 'Volver arriba'))}</a></p>`;
  },
  render(DT) {
    const I = DT.idea; const T = I.T; const view = I.view(this); const res = I.F.res();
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
      <nav class="x49-rail" aria-label="${DT.esc(view === 'grower' ? T('Growers on this page', 'Caficultores de esta página') : T('Farms on this page', 'Fincas de esta página'))}" data-x49-rail aria-hidden="true">
        <button type="button" class="x49-find" data-x-find aria-label="${DT.esc(T('Search a farm or a coffee', 'Buscar una finca o un café'))}">${DT.icon('search')}<span class="x49-tip x49-tip--t" aria-hidden="true"><b>${DT.esc(T('Search a farm or a coffee', 'Buscar una finca o un café'))}</b></span></button>
        <span class="x49-sep" aria-hidden="true"></span>
        <div class="x49-dots" data-x49-dots>${this.dots(DT, res, view)}</div>
      </nav>
      <div class="dt-wrap--wide" data-x-list>${this.list(DT, res, view)}</div>
    </section>
    <section class="dt-sec x-end">${DT.howCard()}</section>`;
  },
  fill(root, DT) {
    const I = DT.idea; const view = I.view(this); const res = I.F.res();
    const set = (sel, html) => { const el = root.querySelector(sel); if (el) el.innerHTML = html; };
    set('[data-x-idx]', this.index(DT, res, view)); set('[data-x-chips]', this.chips(DT, res, view)); set('[data-x-list]', this.list(DT, res, view));
    if (!res.length) set('[data-x49-dots]', '');
    this._chunk = null;
    this.after(root, DT);
  },
  /* the title a jump hands the focus to: the big one on computers, the one on the photo elsewhere */
  title(b) { return b && (this.wide() ? b.querySelector('.x49-name') : b.querySelector('.x-cover .dt-title')); },
  item(root, i, kind) {
    if (kind === 'more') {
      if (DT.idea.phone()) { const b = root.querySelectorAll('[data-x-block] .dt-title')[i]; if (b) return b; }
      else { const t = this.title(root.querySelectorAll('[data-x-block]')[i]); if (t) return t; }
    }
    return root.querySelector('.x-row .dt-tile') || root.querySelector('[data-f-q]');
  },
  /* which farm is being read: its chip (phones, tablets) or its dot (computers) is marked.
     The strip shows between the portraits and the end of the list; the rail once a farm fills most of the screen */
  spy(root, DT) {
    const I = DT.idea; const mini = root.querySelector('[data-x-mini]'); if (!mini) return;
    const wide = this.wide(); const head = I.headH(); const idx = root.querySelector('[data-x-idx]'); const list = root.querySelector('[data-x-list]');
    const blocks = [...root.querySelectorAll('[data-x-block]')];
    /* on from the moment the first farm reaches the place a jump leaves it, so jumping to the first farm keeps the strip */
    const on = !wide && !!blocks.length && !!idx && blocks[0].getBoundingClientRect().top <= head + (I.phone() ? 54 : 62) + 4 && list.getBoundingClientRect().bottom > head + 160;
    if (on !== mini.classList.contains('is-shown')) { mini.classList.toggle('is-shown', on); mini.setAttribute('aria-hidden', String(!on)); }
    const rail = root.querySelector('[data-x49-rail]'); const mid = head + Math.max(200, (window.innerHeight - head - this.barH()) / 2);
    if (rail) {
      const ron = wide && !!blocks.length && blocks[0].getBoundingClientRect().top <= mid && list.getBoundingClientRect().bottom > mid;
      if (ron !== rail.classList.contains('is-shown')) { if (!ron && rail.contains(document.activeElement)) document.activeElement.blur(); rail.classList.toggle('is-shown', ron); rail.setAttribute('aria-hidden', String(!ron)); }
    }
    if (!blocks.length) return;
    const line = wide ? mid : head + 170; let cur = blocks[0];
    blocks.forEach((b) => { if (b.getBoundingClientRect().top <= line) cur = b; });
    const id = cur.getAttribute('data-x-block'); if (id === this._cur) return; this._cur = id;
    root.querySelectorAll('[data-x-chip]').forEach((c) => {
      const is = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', is);
      if (is) { c.setAttribute('aria-current', 'true'); const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); if (cb.left < rb.left + 8 || cb.right > rb.right - 8) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - 16, behavior: I.reduced() ? 'auto' : 'smooth' }); } else c.removeAttribute('aria-current');
    });
    this.mark(root, DT);
  },
  /* the dots follow the reader: a new page of farms redraws them, otherwise only the current one changes */
  mark(root, DT) {
    const box = root.querySelector('[data-x49-dots]'); if (!box) return;
    const I = DT.idea; const res = I.F.res(); const size = this.pageSize;
    const ci = res.findIndex((r) => r.g.id === this._cur); const from = ci < 0 ? 0 : Math.floor(ci / size) * size;
    if (from !== this._chunk) {
      const had = box.contains(document.activeElement);
      box.innerHTML = this.dots(DT, res, I.view(this));
      if (had) I.focus(box.querySelector('[data-x49-dot].is-on') || box.querySelector('button'));
      return;
    }
    box.querySelectorAll('[data-x49-dot]').forEach((d) => { const is = d.getAttribute('data-i-farm') === this._cur; d.classList.toggle('is-on', is); if (is) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
  },
  /* the prototype's version bar covers the bottom of the window: a screen of farm is what is left between it and the header */
  barH() { const b = document.querySelector('.dt-chrome .vb'); if (!b) return 0; const r = b.getBoundingClientRect(); return r.height && r.top < window.innerHeight ? Math.round(window.innerHeight - r.top) : 0; },
  /* sizes and the window's scroll padding (the header on top, the prototype bar below). No CSS snapping: with farms one
     screen tall, Chromium's proximity snapping pulled every wheel turn back to the same farm. The wheel and the trackpad
     stay free; PageDown, PageUp and the space bar step from farm to farm (step()) */
  frame(root, DT) {
    const I = DT.idea; const s = document.documentElement.style; const head = I.headH();
    const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${head - 1}px`);
    root.style.setProperty('--x49-h', `${head}px`); root.style.setProperty('--x49-b', `${this.barH()}px`);
    if (this.wide()) { s.scrollPaddingTop = `${head}px`; s.scrollPaddingBottom = `${this.barH()}px`; }
    else { s.scrollPaddingTop = ''; s.scrollPaddingBottom = ''; }
    this.fit(root, DT);
  },
  /* every farm fits its screen and the farms look alike. A long name keeps one line with a smaller size (never under 70 %);
     then one bag photo height is chosen for the whole page: the largest (up to 30 % of the screen, 290 px) that lets the
     fullest farm fit, never under 110 px. All writes first, then the reads, so the page lays out only a few times */
  fit(root, DT) {
    const blocks = [...root.querySelectorAll('[data-x-block]')]; const names = blocks.map((b) => b.querySelector('.x49-name')).filter(Boolean);
    if (root.style.getPropertyValue('--x49-mh')) root.style.removeProperty('--x49-mh'); names.forEach((n) => { if (n.style.fontSize) n.style.fontSize = ''; });
    if (!this.wide() || !blocks.length) return;
    names.forEach((n) => { n.style.whiteSpace = 'nowrap'; });
    const need = names.map((n) => [n.scrollWidth, n.clientWidth, parseFloat(getComputedStyle(n).fontSize)]);
    const small = [];
    names.forEach((n, i) => { n.style.whiteSpace = ''; const [w, room, fs] = need[i]; if (w > room + 1 && room > 0) { n.style.fontSize = `${Math.max(Math.round(fs * 0.7), Math.floor(((fs * room) / w) * 0.97))}px`; small.push([n, Math.round(fs * 0.7)]); } });
    /* rounding can still leave a word on a second line: one more step down */
    small.filter(([n]) => n.offsetHeight > parseFloat(getComputedStyle(n).fontSize) * 1.5).forEach(([n, min]) => { n.style.fontSize = `${Math.max(min, parseFloat(n.style.fontSize) - 3)}px`; });
    const lots = blocks.filter((b) => b.querySelector('.x-lots .dt-prod__media')); if (!lots.length) return;
    const cap = Math.min(window.innerHeight - DT.idea.headH() - this.barH(), 960);
    const top = Math.min(290, Math.round(cap * 0.3)); const low = 110;
    const over = () => { lots.forEach((b) => { b.style.minHeight = '0px'; }); const o = Math.max(...lots.map((b) => b.offsetHeight - cap)); lots.forEach((b) => { b.style.minHeight = ''; }); return o; };
    const m0 = lots[0].querySelector('.x-lots .dt-prod__media').offsetHeight;
    let mh = Math.max(low, Math.min(top, Math.floor(m0 - over())));
    root.style.setProperty('--x49-mh', `${mh}px`);
    /* a farm whose lot lies down (one lot) does not grow one for one with its photo: check once and step back if needed */
    const o2 = over(); if (o2 > 0 && mh > low) { mh = Math.max(low, Math.floor(mh - o2)); root.style.setProperty('--x49-mh', `${mh}px`); }
  },
  /* one page key: to the top of the next (or previous) farm when it is within a screen (or overflows it by no more than
     its bottom margin and price line, on short screens); a farm much taller than the screen goes a screen at a time minus
     a little overlap. Before the first farm and after the last one the browser pages as usual. Held keys count from where
     the last step is heading */
  step(root, DT, dir) {
    const I = DT.idea; const head = I.headH(); const vis = window.innerHeight - head - this.barH();
    const now = performance.now(); const y = this._goal != null && now - this._goalT < 900 ? this._goal : window.scrollY;
    const blocks = [...root.querySelectorAll('[data-x-block]')]; if (!blocks.length || vis < 200) return false;
    const tops = blocks.map((b) => Math.round(b.getBoundingClientRect().top + window.scrollY - head));
    const first = tops[0]; const last = tops[tops.length - 1] + blocks[blocks.length - 1].offsetHeight;
    let to = null;
    if (dir > 0) {
      if (y >= last - vis || y < first - vis * 1.5) return false;
      const nx = tops.find((t) => t > y + 2); to = nx != null && nx - y <= vis + 64 ? nx : Math.round(y + vis - 48);
    } else {
      if (y <= first + 2 || y > last + vis) return false;
      const pv = [...tops].reverse().find((t) => t < y - 2); to = pv != null && y - pv <= vis + 64 ? pv : Math.round(y - vis + 48);
    }
    to = Math.max(0, Math.min(to, document.documentElement.scrollHeight - window.innerHeight));
    if (Math.abs(to - window.scrollY) < 2) return true;
    this._goal = to; this._goalT = now;
    window.scrollTo({ top: to, behavior: I.reduced() ? 'auto' : 'smooth' });
    return true;
  },
  after(root, DT) {
    const I = DT.idea; this._row = I.row(root, '.x-row'); this._row.wire(); this._wide = null;
    /* the story opens before the farms are measured, or fit() would size the photos for folded stories */
    this.fold(root, DT); this.frame(root, DT);
    this._cur = null; this.spy(root, DT);
  },
  /* the story is folded on phones and always open on wider screens */
  fold(root, DT) { const wide = !DT.idea.phone(); if (wide === this._wide) return; this._wide = wide; root.querySelectorAll('.x-more').forEach((d) => { d.open = wide; }); },
  mount(root, DT) {
    const I = DT.idea; this._goal = null; this._chunk = null; this.after(root, DT);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (root.isConnected) this.frame(root, DT); });
    const select = (id) => {
      const res = I.F.res(); const i = res.findIndex((r) => r.g.id === id); if (i < 0) return;
      DT.keep('sel', id);
      if (I.F.upTo(i, this.pageSize)) this.fill(root, DT);
      const b = root.querySelector(`#x-f-${CSS.escape(id)}`); if (!b) return;
      const y = b.getBoundingClientRect().top + window.scrollY - I.headH() - (this.wide() ? 0 : I.phone() ? 54 : 62);
      window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(this.title(b));
    };
    I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => { if (this._row) this._row.arrows(); this.fold(root, DT); this.frame(root, DT); this.spy(root, DT); } });
    root.addEventListener('click', (e) => {
      if (!e.target.closest('[data-x-find]')) return;
      const bar = root.querySelector('.dt-tools'); const inp = root.querySelector('[data-f-q]'); if (!bar) return;
      window.scrollTo({ top: Math.max(0, bar.getBoundingClientRect().top + window.scrollY - I.headH() - 16), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(inp);
    });
    let tick = 0;
    this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
    window.addEventListener('scroll', this._onScroll, { passive: true });
    /* PageDown, PageUp and the space bar move one farm at a time on a computer; the wheel, the trackpad and the arrows are left alone */
    this._onKey = (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || !root.isConnected || !this.wide()) return;
      const sp = e.key === ' ' || e.key === 'Spacebar'; if (e.key !== 'PageDown' && e.key !== 'PageUp' && !sp) return;
      const t = e.target && e.target.closest ? e.target : null; const html = document.documentElement;
      if (html.classList.contains('dt-lock') || !root.getClientRects().length) return;
      if (t && t.closest('input,textarea,select,[contenteditable],.dt-layer,.vb-sheet,dialog')) return;
      if (sp && t && t.closest('a,button,summary,label,[role=button],[tabindex]:not([tabindex="-1"])')) return;
      if (this.step(root, DT, e.key === 'PageUp' || (sp && e.shiftKey) ? -1 : 1)) e.preventDefault();
    };
    window.addEventListener('keydown', this._onKey);
    /* the hero's «Ver lotes» on a computer opens the first farm's screen, its first lot in view and focused */
    this._onHero = (e) => {
      const a = e.target && e.target.closest && e.target.closest('.dt-hero a[href="#dt-lots"]'); if (!a || !this.wide() || !root.isConnected) return;
      const b = root.querySelector('[data-x-block]'); const card = b && b.querySelector('[data-lotcard]'); if (!card) return;
      e.preventDefault(); e.stopPropagation();
      window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + window.scrollY - I.headH()), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(card);
    };
    document.addEventListener('click', this._onHero, true);
  },
  unmount() {
    DT.idea.unwire(this);
    if (this._onScroll) window.removeEventListener('scroll', this._onScroll); this._onScroll = null;
    if (this._onKey) window.removeEventListener('keydown', this._onKey); this._onKey = null; this._goal = null;
    if (this._onHero) document.removeEventListener('click', this._onHero, true); this._onHero = null;
    const s = document.documentElement.style; s.scrollPaddingTop = ''; s.scrollPaddingBottom = '';
  }
});
