/* v72 · A · El título es el selector. The heading itself is the switch: two big words, FINCAS and CAFICULTORES, each with its
   icon. Under it, the farms as round portraits, and then the first farm. White page, bright photos with nothing written on them. */
DT.register(DT.ligera.form({
  id: 'v72', n: 'A', ownSum: true,
  name: { es: 'El título es el selector', en: 'The heading is the switch' },
  idea: { es: 'Dos palabras grandes, Fincas y Caficultores, hacen de título y de selector. Debajo, las fincas en círculos y de una vez su café.', en: 'Two big words, Farms and Growers, are both the heading and the switch. Under them the farms as circles, and straight away their coffee.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  css: `
.V .a-top{display:flex;align-items:center;justify-content:space-between;gap:12px 24px}
.V .a-words{display:flex;gap:36px}
.V .a-words>button{position:relative;display:inline-flex;align-items:center;gap:10px;min-height:56px;padding:0 2px 6px 0;font:600 48px/1 "Yanone Kaffeesatz",sans-serif;text-transform:uppercase;color:rgba(22,21,19,.5)}
.V .a-words>button:hover{color:var(--ink-2)}
.V .a-words>button[aria-pressed=true]{color:var(--ink)}
.V .a-words .k-sw__i{width:40px;height:40px;stroke-width:1.5;margin-top:-6px}
.V .a-words>button::after{content:"";position:absolute;left:0;right:0;bottom:0;height:4px;border-radius:4px;background:var(--copper);transform:scaleX(0);transform-origin:0 50%}
.V .a-words>button:first-child::after{transform-origin:100% 50%}
.V .a-words>button[aria-pressed=true]::after{transform:none}
@media (prefers-reduced-motion:no-preference){.V .a-words>button{transition:color .25s}.V .a-words>button::after{transition:transform .38s cubic-bezier(.3,.9,.3,1)}}
.V .a-sum{display:flex;align-items:center;flex-wrap:wrap;gap:6px 12px;margin-top:12px;font:400 14px/1.4 Poppins,sans-serif;color:var(--ink-2)}
.V .l-find .dt-find__sum.is-on{margin-top:14px}.V .a-sum:has(+.dt-find__sum.is-on){display:none}
.V .a-idx{position:relative}
.V .x-row{gap:22px;margin:22px -6px 0;padding:6px}
.V .a-c{flex:none;display:grid;justify-items:center;align-content:start;gap:10px;width:112px;font:500 13.5px/1.25 Poppins,sans-serif;color:var(--ink);text-align:center}
.V .a-c__ph{width:104px;height:104px;border-radius:50%}
.V .a-c.is-new .a-c__ph{box-shadow:0 0 0 3px #fff,0 0 0 5px var(--copper)}
.V .a-c:hover>span:last-child{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
.V .a-c .dt-nopic{justify-content:center;padding:0}.V .a-c .dt-nopic svg{width:56%}
.V .a-idx .dt-arrs{margin-top:10px;justify-content:flex-end}
.V .x-farm{display:grid;grid-template-columns:minmax(0,430px) minmax(0,1fr);gap:26px 48px;align-items:stretch;padding:40px 0;border-bottom:1px solid var(--line)}
.V .x-farm:last-of-type{border-bottom:0}
.V .x-cover{margin:0;min-height:430px;border-radius:22px}
.V .x-cover.is-who>img{object-position:50% 16%}
.V .a-body{display:grid;align-content:center;gap:20px}
@media (max-width:1099px){.V .x-farm{grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:22px 32px}.V .x-cover{min-height:320px}}
@media (max-width:767px){
  .V .a-top{gap:8px}
  .V .a-words{gap:16px}
  .V .a-words>button{min-height:46px;gap:5px;padding-bottom:5px;font-size:29px}
  .V .a-words .k-sw__i{width:27px;height:27px;margin-top:-4px;stroke-width:1.7}
  .V .a-words>button::after{height:3px}
  .V .a-sum{margin-top:10px;font-size:13.5px}
  .V .x-row{gap:4px;margin:14px -16px 0;padding:5px 16px;scroll-padding-left:16px}
  .V .a-c{width:82px;gap:7px;font-size:12px;letter-spacing:-.01em}
  .V .a-c__ph{width:70px;height:70px}
  .V .x-farm{grid-template-columns:minmax(0,1fr);gap:14px;padding:20px 0 26px}
  .V .x-farm+.x-farm{padding-top:26px}
  .V .x-cover{min-height:0;aspect-ratio:16/10;border-radius:20px}
  .V .a-body{gap:14px}
}
@media (max-width:374px){.V .a-words{gap:12px}.V .a-words>button{font-size:25px}.V .a-words .k-sw__i{width:23px;height:23px}}
@media (prefers-reduced-motion:no-preference){
  .V.is-swap .a-c__ph{animation:k-flip .5s cubic-bezier(.2,.7,.2,1) both}
  .V.is-swap .a-c:nth-child(2) .a-c__ph{animation-delay:.05s}.V.is-swap .a-c:nth-child(3) .a-c__ph{animation-delay:.1s}.V.is-swap .a-c:nth-child(4) .a-c__ph{animation-delay:.15s}.V.is-swap .a-c:nth-child(n+5) .a-c__ph{animation-delay:.2s}
}`,
  top(v, res, view) {
    const L = DT.ligera; const K = DT.finca; const e = DT.esc;
    return `<h2 class="dt-sr">${e(DT.idea.headline(view))}</h2>
      <div class="a-top"><div class="a-words" role="group" aria-label="${e(L.T('View by', 'Ver por'))}" data-k-sw>${K.views().map(([id, t, ico]) => `<button type="button" data-i-view="${id}" aria-pressed="${id === view}">${K.icon(ico, 'k-sw__i')}<span>${e(t)}</span></button>`).join('')}</div>${L.btn()}</div>
      <p class="a-sum">${e(L.sum())}${L.sample()}</p>${L.found(v)}
      <div class="a-idx" data-x-idx>${v.index(res, view)}</div>`;
  },
  index(res, view) {
    const L = DT.ligera; const I = DT.idea; if (!res.length) return '';
    return `<div class="dt-scroller x-row" role="group" aria-label="${DT.esc(view === 'grower' ? L.T('Go to a grower', 'Ir a un caficultor') : L.T('Go to a farm', 'Ir a una finca'))}">${res.map((r, i) => `<button type="button" class="a-c${I.isNew(r.g) ? ' is-new' : ''}" data-i-farm="${DT.esc(r.g.id)}"><span class="dt-photo a-c__ph">${I.photo(r.g, view, { sizes: '110px', sm: true, eager: i < 6 })}</span><span>${DT.esc(L.short(r.g))}${I.isNew(r.g) ? `<span class="dt-sr"> (${DT.esc(L.T('new coffee', 'café nuevo'))})</span>` : ''}</span></button>`).join('')}</div>${I.arrows(['farms', 'Fincas'])}`;
  },
  farm(r, view, i) {
    const L = DT.ligera; const I = DT.idea; const g = r.g; const f = I.face(g, view); const id = DT.esc(g.id);
    return `<article class="x-farm" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
      <figure class="dt-photo x-cover${view === 'grower' ? ' is-who' : ''}">${I.photo(g, view, { alt: true, eager: i < 2, sizes: '(max-width:767px) 100vw, 430px' })}</figure>
      <div class="a-body"><header class="l-id"><div><h3 class="dt-title" id="x-t-${id}" tabindex="-1">${DT.esc(f.name)}</h3><p class="l-where">${DT.esc(view === 'grower' ? f.where : L.place(g))}</p></div>${L.more(g, view)}</header>
        ${L.lots(r, { eager: i < 2 })}</div>
    </article>`;
  }
}));
