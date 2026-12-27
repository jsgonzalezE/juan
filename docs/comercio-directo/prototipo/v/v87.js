/* v87 · D final · the D the owner chose, finished. What it keeps of D: the two views as big words with their drawing, the
   question about flavour with its five drawings, big farm photos, the farm first and then its coffees. What is new:
   · farms and flavours are one block (side by side on a computer), the drawings without grey boxes, and a flavour chosen is
     underlined in copper, the same sign the two views use
   · touching a flavour never moves the farms: the ones that do not have it fade where they are
   · the bar that follows carries icons, as the owner asked
   · on the page of a coffee and of a farm, the way back to the list stays in sight
   It draws on js/pulida.js, so it has everything that was corrected in E and E1 to E10. */
(function () {
  const P = DT.pulida; const L = DT.ligera; const I = DT.idea; const F = I.F; const K = DT.finca; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  const wide = () => window.matchMedia('(min-width:1100px)').matches;
  /* the pages of a coffee and of a farm hang their way back from the header, whatever its height */
  const head = () => document.documentElement.style.setProperty('--f-head', `${I.headH() - 1}px`);
  document.addEventListener('dt:render', (ev) => { if (ev.detail && ev.detail.id === 'v87') head(); }); window.addEventListener('resize', head);
  DT.register(P({
    id: 'v87', n: 'D final', cafe: true, barFrom: '[data-x-idx] .d-row',
    name: { es: 'La D, terminada', en: 'D, finished' },
    idea: { es: 'La D que te gustó: las fincas y los sabores en un solo bloque, íconos en la barra que sigue y el regreso a la lista siempre a la vista.', en: 'The D you liked: farms and flavours in one block, icons in the bar that follows and the way back to the list always in sight.' },
    findWord: () => T('Search and filter', 'Buscar y filtrar'),
    top(v, res, view) {
      return `<h2 class="dt-sr">${e(I.headline(view))}</h2>
      <div class="d-top">${v.sel(view)}
        <button type="button" class="d-cmp" data-k-tool="farm" aria-haspopup="dialog">${DT.icon('scale')}<span>${e(T('Compare', 'Comparar'))}</span></button></div>
      <div class="f-two"><div class="d-idx" data-x-idx>${v.index(res, view)}</div>${v.sec(v)}</div>`;
    },
    sec(v) {
      return `<div class="e-sec f-sec" data-f-sum><div class="f-h"><p class="d-q" id="e-ov2">${e(T('What should it taste like?', '¿A qué quieres que sepa?'))}</p>${P.fbtn(P.fword(v))}</div>
        <div class="f-ts" role="group" aria-labelledby="e-ov2">${P.tastes('f-t', (ico, text) => `${K.icon(ico)}<span>${e(text)}</span>`)}</div>
        ${P.info(v)}${P.chips(v)}</div>`;
    },
    /* the farms are in sight above, so the line says what they are not saying: how many coffees and, only while it is so for every one, that they are sold roasted or green (with many farms, also how many farms) */
    sum() {
      const open = DT.openLots(); const n = open.length; const g = DT.growers.length; const least = Math.min(...DT.data.formats.green.sizes.map((s) => DT.gramsOf('green', s.id))); const both = n > 0 && open.every((l) => l.green && DT.avail(l) >= least); const f = g > 5 ? T(`${g} farms · `, `${g} fincas · `) : ''; return `<span>${e(f + L.coffees(n) + (both ? T(', roasted or green', n === 1 ? ', tostado o verde' : ', tostados o verdes') : ''))}</span><span class="e-ex">${e(T('Sample data', 'Datos de ejemplo'))}</span>`; },
    /* with a handful of farms the row never changes: the ones out of the search fade in their place. With many, only the ones found */
    index(res, view) {
      if (DT.growers.length > 5) return P.base.index.call(this, res, view);
      const hit = new Set(res.map((r) => r.g.id)); const gs = I.order();
      return `<div class="d-row" style="--n:${gs.length}" role="group" aria-label="${e(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}">${gs.map((g) => { const on = hit.has(g.id);
        return `<${on ? `button type="button" data-i-farm="${e(g.id)}"` : 'span aria-hidden="true"'} class="d-c${on ? '' : ' is-out'}"><span class="dt-photo d-c__ph">${P.face(g, view, { sizes: '110px', sm: true, eager: true })}</span>${I.isNew(g) ? `<span class="d-c__new">${e(T('New', 'Nuevo'))}</span>` : ''}<span class="d-c__t">${P.circle(g, view)}</span></${on ? 'button' : 'span'}>`; }).join('')}</div>`;
    },
    /* back from the filters: on a phone the flavours stop right under the bar; on a computer the block goes whole, from the two views down */
    sumOff(root) { if (!wide()) return P.base.sumOff.call(this, root); return root.querySelector('[data-f-sum]').getBoundingClientRect().top - root.querySelector('.d-top').getBoundingClientRect().top + 14; },
    /* two notes, or as far as the first one that answers: a card says why it is there and does not run out of room */
    taste(l) {
      const f = F.f().taste; const en = l.notes.en; const loc = DT.notes(l); const at = f.length ? loc.findIndex((x, i) => f.some((k) => (F.family[k] || []).some((w) => String(en[i] || '').toLowerCase().includes(w)))) : -1;
      return loc.slice(0, Math.max(2, at + 1)).map((x, j) => (j ? P.low(x) : P.cap(x))).join(', ');
    },
    /* a farm's own page: the way back in a bar of its own, so it can stay while the page goes by */
    farmPage(D, g, post) {
      const out = K.page(this, g, post);
      out.body = `<nav class="f-back" aria-label="${e(T('Back', 'Volver'))}"><div class="dt-wrap--wide"><a class="f-back__a" href="#v87-${DT.lang}">${DT.icon('arrow')}<span>${e(T('All the farms', 'Todas las fincas'))}</span></a></div></nav>${out.body}`; return out;
    },
    css: `
.V .d-q{margin:0;font:500 15px/1.3 Poppins,sans-serif;color:var(--ink)}
.V .f-h{display:flex;align-items:center;justify-content:space-between;gap:12px}
/* five equal columns, the same as the farms; with a larger letter each keeps the room its word needs, and only then a second row */
.V .f-ts{display:flex;flex-wrap:wrap;gap:4px}
.V .f-t{position:relative;flex:1 1 0;min-width:min-content;display:grid;justify-items:center;align-content:start;gap:7px;min-height:44px;padding:7px 0 11px;font:500 13px/1.2 Poppins,sans-serif;color:var(--ink-2)}
.V .f-t .dt-ico{width:29px;height:29px;stroke-width:1.4;color:var(--brown)}
.V .f-t::after{content:"";position:absolute;left:50%;bottom:0;width:46px;height:3px;margin-left:-23px;border-radius:3px;background:var(--copper);transform:scaleX(0)}
.V .f-t[aria-pressed=true]{color:var(--ink);font-weight:600}.V .f-t[aria-pressed=true]::after{transform:none}.V .f-t[aria-pressed=true] .dt-ico{color:var(--copper)}
.V .f-t:disabled{opacity:.38;cursor:default}
.V .f-sec .e-info{margin-top:14px}
@media (hover:hover){.V .f-t:hover:not(:disabled) .dt-ico{color:var(--copper)}}
@media (prefers-reduced-motion:no-preference){.V .f-t::after{transition:transform .3s cubic-bezier(.3,.9,.3,1)}.V .f-t .dt-ico{transition:color .2s,transform .2s}.V .f-t:active .dt-ico{transform:scale(.9)}.V .d-c__ph>img{transition:opacity .25s}}
/* the same drawings inside the panel */
.V .l-sheet .l-taste{position:relative;gap:4px;padding:2px 0 10px}
.V .l-sheet .l-taste .l-taste__i,.V .l-sheet .l-taste:hover .l-taste__i,.V .l-sheet .l-taste[aria-pressed=true] .l-taste__i{width:44px;height:36px;border-radius:0;background:none!important;color:var(--brown)}
.V .l-sheet .l-taste .l-taste__i .dt-ico{width:28px;height:28px;stroke-width:1.4}.V .l-sheet .l-taste[aria-pressed=true] .l-taste__i{color:var(--copper)}
.V .l-sheet .l-taste::after{content:"";position:absolute;left:50%;bottom:0;width:46px;height:3px;margin-left:-23px;border-radius:3px;background:var(--copper);transform:scaleX(0)}.V .l-sheet .l-taste[aria-pressed=true]::after{transform:none}
/* a farm that does not have it */
.V .is-out .d-c__ph{background:#fff}.V .is-out .d-c__ph>img{opacity:.3;filter:grayscale(1)}.V .is-out .d-c__t,.V .is-out .d-c__t small{color:var(--ink-3)}.V .is-out:hover .d-c__t{text-decoration:none}.V .is-out .d-c__new{display:none}
/* computer: the farms at the left, the flavours at the right, one block */
@media (min-width:1100px){
  .V .f-two{display:grid;grid-template-columns:minmax(0,624px) minmax(0,1fr);align-items:start;margin-top:26px}
  .V .f-two .d-row{margin-top:0;gap:26px}.V .f-two .d-row.x-row{margin:-6px 0 0 -6px}
  .V .f-sec{margin:0 0 0 40px;padding:0 0 0 40px;border-top:0;border-left:1px solid var(--line)}
  .V .f-h{margin-top:-8px}
}
@media (min-width:768px) and (max-width:1099px){.V .f-ts{gap:4px 40px}.V .f-t{flex:0 0 88px}}
@media (min-width:384px) and (max-width:767px){.V .f-ts{margin:0 -4px}}
@media (max-width:767px){
  .V .d-q{font-size:14px}
  .V .f-sec{margin-top:12px;padding-top:8px}
  .V .f-t{gap:5px;padding:4px 0 9px;font-size:12px;letter-spacing:-.01em}.V .f-t .dt-ico{width:28px;height:28px}
  .V .f-sec .e-info{margin-top:12px}
  .V .f-sec .e-info .d-sum{gap:2px 12px}
}
@media (max-width:374px){.V .f-h{gap:6px}.V .f-t{font-size:11.5px;letter-spacing:-.02em}.V .d-q{letter-spacing:-.01em}}
@media (max-width:339px){.V .d-q{font-size:13px;letter-spacing:-.02em}.V .f-h .e-flt{font-size:12px;gap:5px;letter-spacing:-.01em}.V .f-ts{gap:2px}}
/* the way back, on the page of a coffee and of a farm: a low bar that stays under the header */
.V .pdp__back,.V .f-back{position:sticky;top:var(--f-head,84px);z-index:20;background:#fff;border-image:linear-gradient(#fff calc(100% - 1px),var(--line) 0) fill 0//0 100vw}
.V .pdp__back{display:flex;align-items:center;min-height:48px;margin-top:0;margin-bottom:10px;padding-top:0;padding-bottom:0}
.V .f-back__a{display:inline-flex;align-items:center;gap:8px;min-height:48px;font:500 14px/1.2 Poppins,sans-serif;color:var(--ink)}
.V .f-back__a .dt-ico{width:16px;height:16px;transform:rotate(180deg)}
.V .f-back{padding:0 16px}.V .f-back+.k-pg{padding-top:18px}
.V .k-pg__back{display:none}
.V .pdp-wrap :is(a,button,input,select,summary),.V .k-pg :is(a,button,input,select,summary){scroll-margin-top:calc(var(--f-head,84px) + 60px)}
@media (min-width:768px) and (min-height:821px){.V .pdp__media{top:calc(var(--f-head,84px) + 62px)}}
@media (hover:hover){.V .f-back__a:hover span{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}}`
  }));
})();
