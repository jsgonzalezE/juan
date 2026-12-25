/* v84 · E8 · the farms on their mountain: each circle stands at its own altitude over a ridge, with its metres under the
   name. Altitude is what makes a Huila coffee, and here it is also the way to choose. */
(function () {
  const P = DT.pulida; const L = DT.ligera; const I = DT.idea; const F = I.F; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  /* the middle of the range each farm reports, in metres */
  const mid = (g) => { const n = (String(g.altitude).replace(/(\d)[.,](?=\d{3})/g, '$1').match(/\d{3,4}/g) || []).map(Number); return n.length ? n.reduce((a, b) => a + b, 0) / n.length : 0; };
  const metres = (g) => DT.galt(g).replace(/\s*(m|msnm|m\.?s\.?n\.?m\.?)\s*$/i, '');
  DT.register(P({
    id: 'v84', n: 'E8', barFrom: '[data-x-idx]',
    name: { es: 'La montaña', en: 'The mountain' },
    idea: { es: 'Cada finca está a su altura sobre la montaña, con sus metros debajo del nombre. Se escoge mirando el paisaje de donde viene el café.', en: 'Each farm stands at its own height on the mountain, with its metres under the name. You choose looking at the land the coffee comes from.' },
    index(res, view) {
      const few = DT.growers.length <= 5; if (!res.length && !few) return ''; const still = few || res.length <= 5; const hit = new Set(res.map((r) => r.g.id));
      /* with a handful of farms the mountain stays whole and the ones out of the search fade; with many, only the ones found */
      const gs = few ? I.order() : res.map((r) => r.g); const n = gs.length; const hs = DT.growers.map(mid).filter(Boolean); const lo = Math.min(...hs); const hi = Math.max(...hs);
      const at = (g) => (hi > lo ? (mid(g) - lo) / (hi - lo) : 0.5);
      /* the ridge goes through the centre of every circle; the svg stretches with the row */
      const pts = gs.map((g, i) => [(i + 0.5) * 100, 100 - at(g) * 100]); const W = n * 100; let d = `M0 ${(pts[0][1] + 34).toFixed(1)}`; let px = 0; let py = pts[0][1] + 34;
      pts.concat([[W, pts[n - 1][1] + 30]]).forEach(([x, y]) => { const m = (px + x) / 2; d += ` C${m} ${py.toFixed(1)} ${m} ${y.toFixed(1)} ${x} ${y.toFixed(1)}`; px = x; py = y; });
      const end = !still && n <= 10 ? ' H9999' : ''; /* a short row that slides: the land reaches the edge of the screen */
      return `<div class="${still ? 'd-row' : 'dt-scroller x-row d-row'} e8" style="--n:${still ? n : Math.max(n, 5)}" role="group" aria-label="${e(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}">
        <svg class="e8-m" style="--c:${n}" viewBox="0 0 ${W} 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="e8-f" d="${d}${end} V600 H0 Z"/><path class="e8-r" d="${d}${end}" vector-effect="non-scaling-stroke"/></svg>
        ${gs.map((g, i) => { const on = hit.has(g.id); return `<${on ? `button type="button" data-i-farm="${e(g.id)}"` : 'span aria-hidden="true"'} class="d-c${on ? '' : ' is-out'}" style="--h:${at(g).toFixed(3)}"><span class="e8-s"><span class="dt-photo d-c__ph">${P.face(g, view, { sizes: '110px', sm: true, eager: i < 6 })}</span>${I.isNew(g) ? `<span class="d-c__new">${e(T('New', 'Nuevo'))}</span>` : ''}</span><span class="d-c__t">${P.circle(g, view)}</span><span class="e8-a">${e(metres(g))}</span></${on ? 'button' : 'span'}>`; }).join('')}</div>${still ? '' : I.arrows(['farms', 'Fincas'])}`;
    },
    also(root) { const ov = root.querySelector('[data-e-ov1]'); if (ov) ov.innerHTML = `<span>${e(I.view(this) === 'grower' ? T('By who grows it', 'Por quién lo cultiva') : T('By farm', 'Por finca'))}</span> <span class="e8-u">${e(T('Metres above sea level', 'Metros sobre el nivel del mar'))}</span>`; },
    css: `
.V{--e8-r:74px}
.V .e-ov--1{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:6px 12px}
.V .e8-u{font:400 12.5px/1.2 Poppins,sans-serif;letter-spacing:0;text-transform:none;color:var(--ink-3)}
.V .d-row.e8{position:relative;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:0;margin-top:10px;padding:8px 0 0}
.V .d-row.e8.x-row{margin:10px 0 0}
.V .e8-m{position:absolute;left:0;top:calc(8px + 52px);width:calc(100% / var(--n) * var(--c));height:var(--e8-r);max-width:none;overflow:visible;pointer-events:none}
.V .e8.x-row .e8-m{width:calc(var(--c) * 128px)}
.V .e8-f{fill:var(--paper)}
.V .e8-r{fill:none;stroke:var(--copper);stroke-width:1.5;opacity:.55}
.V .e8 .d-c{z-index:1;width:auto;gap:0;padding-bottom:12px}
.V .e8.x-row .d-c{width:128px}
.V .e8-s{position:relative;display:block;height:calc(104px + var(--e8-r));padding-top:calc((1 - var(--h)) * var(--e8-r))}
.V .e8 .d-c__ph{display:block;box-shadow:0 0 0 4px #fff}
.V .e8 .d-c__new{top:calc((1 - var(--h)) * var(--e8-r) + 88px)}
.V .e8 .d-c__t{margin-top:12px}
.V .e8-a{margin-top:3px;font:400 12.5px/1.3 Poppins,sans-serif;color:var(--ink-3)}
.V .e8 .is-out .d-c__ph{background:#fff}.V .e8 .is-out .d-c__ph>img{opacity:.3;filter:grayscale(1)}.V .e8 .is-out .d-c__t,.V .e8 .is-out .e8-a{color:var(--ink-3)}.V .e8 .is-out:hover .d-c__t{text-decoration:none}.V .e8 .is-out .d-c__new{display:none}
/* the foot of the mountain closes the block: the next row does not need its line */
.V .e8{overflow:hidden;border-radius:0 0 22px 22px}
.V .e8.x-row{overflow-x:auto;overflow-y:hidden}
.V .e8 .d-c:focus-visible{outline-offset:-3px}
.V .d-idx+.e-sec{margin-top:18px;border-top:0;padding-top:6px}
@media (max-width:1099px){.V .e8-m{top:calc(8px + 44px)}.V .e8-s{height:calc(88px + var(--e8-r))}.V .e8 .d-c__new{top:calc((1 - var(--h)) * var(--e8-r) + 74px)}}
@media (max-width:767px){
  .V{--e8-r:52px}
  .V .d-row.e8,.V .d-row.e8:not(.x-row){margin:6px -16px 0;padding:6px 4px 0;gap:0;border-radius:0}
  .V .d-row.e8.x-row{margin:6px -16px 0;padding:6px 0 0;border-radius:0}
  .V .e8-m,.V .e8.x-row .e8-m{left:0;top:calc(6px + 31px)}.V .e8-m{width:100%}
  .V .e8.x-row .d-c{width:84px}.V .e8.x-row .e8-m{width:calc(var(--c) * 84px)}
  .V .e8:not(.x-row){min-height:184px}
  .V .e8-s{height:calc(62px + var(--e8-r))}
  .V .e8 .d-c__ph{box-shadow:0 0 0 3px #fff}
  .V .e8 .d-c__new{top:calc((1 - var(--h)) * var(--e8-r) + 51px)}
  .V .d-row.e8:not(.x-row) .d-c__t{min-height:0;margin:9px -4px 0}
  .V .e8-a{font-size:10.5px;letter-spacing:-.02em}
  .V .e8-u{font-size:11.5px}
  .V .d-idx+.e-sec{margin-top:10px;padding-top:4px}
}
@media (max-width:374px){.V .e8-m{top:calc(6px + 27px)}.V .e8-s{height:calc(54px + var(--e8-r))}.V .e8 .d-c__new{top:calc((1 - var(--h)) * var(--e8-r) + 44px)}.V .e8-a{font-size:9.5px}}
@media (max-width:359px){.V .d-row.e8:not(.x-row) .d-c__t{margin:9px 2px 0;min-height:2.5em}}
@media (max-width:339px){.V .e8 .d-c{font-size:9.5px}.V .e8-a{font-size:9px}}`
  }));
})();
