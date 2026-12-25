/* v78 · E2 · the page asks and answers: "What should it taste like?" with its five drawings, and under them the answer to
   what you chose, in words: how many coffees, on how many farms, and the cheapest one. */
(function () {
  const P = DT.pulida; const L = DT.ligera; const K = DT.finca; const F = DT.idea.F; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  DT.register(P({
    id: 'v78', n: 'E2', barFrom: '[data-x-idx]',
    name: { es: 'La pregunta', en: 'The question' },
    idea: { es: 'Vuelve «¿A qué quieres que sepa?» con sus dibujos, y la página contesta: cuántos cafés hay, en cuántas fincas y desde qué precio.', en: '“What should it taste like?” is back with its drawings, and the page answers: how many coffees, on how many farms and the price they start at.' },
    sec() {
      return `<div class="e-sec e2" data-f-sum><h3 class="e2-q" id="e-ov2">${e(T('What should it taste like?', '¿A qué quieres que sepa?'))}</h3>
        <div class="e2-ts" role="group" aria-labelledby="e-ov2">${P.tastes('e2-t', (ico, text) => `${K.icon(ico)}<span>${e(text)}</span>`)}</div>
        <div class="e2-foot"><p class="e2-ans" data-e2-ans></p><p class="dt-sr" role="status" data-f-count>${e(F.countText(this))}</p>${P.fbtn(P.fword())}</div>
        ${P.chips(this)}</div>`;
    },
    /* what a screen reader hears says the price too */
    foundText(res) { const now = res.flatMap((r) => r.found).filter(DT.isOpen); return P.base.foundText(res) + (now.length ? ` · ${T('from', 'desde')} ${DT.money(Math.min(...now.map(DT.fromPrice)))}` : ''); },
    /* what to try when nothing answers: what the search still allows */
    next() { const f = F.f(); return P.TASTE().some(([k]) => !f.taste.includes(k) && F.count('taste', k)) ? T('Try another flavour', 'Prueba con otro sabor') : F.q().trim() ? T('Try another word', 'Prueba con otra palabra') : T('Remove a filter', 'Quita un filtro'); },
    /* the answer: today's coffees in the first line, the cheapest in the second */
    answer() {
      const res = F.res(); const all = res.reduce((a, r) => a.concat(r.found), []); const now = all.filter(DT.isOpen); const soon = all.length - now.length;
      if (!all.length) return [T('Nothing like that today', 'Hoy no hay nada así'), this.next()];
      if (!now.length) return [T('Nothing for sale today', 'Hoy no hay a la venta'), T(`${soon} sold out or still to come`, `${soon} ${soon === 1 ? 'agotado' : 'agotados'} o por llegar`)];
      const farms = res.filter((r) => r.found.some(DT.isOpen)).length; const min = Math.min(...now.map(DT.fromPrice));
      return [T(`${now.length} ${now.length === 1 ? 'coffee' : 'coffees'} on ${farms} ${farms === 1 ? 'farm' : 'farms'}`, `${now.length} ${now.length === 1 ? 'café' : 'cafés'} en ${farms} ${farms === 1 ? 'finca' : 'fincas'}`),
        F.active() ? T(`from ${DT.money(min)}`, `desde ${DT.money(min)}`) : T('Example prices and photos', 'Precios y fotos de ejemplo')];
    },
    also(root) { const a = root.querySelector('[data-e2-ans]'); if (!a) return; const [x, y] = this.answer(); a.innerHTML = `<b>${e(x)}</b><span>${e(y)}</span>`; if (F.active()) a.setAttribute('aria-hidden', 'true'); else a.removeAttribute('aria-hidden'); },
    css: `
.V .e2{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:14px 32px}
.V .e2-q{grid-column:1/-1;margin:0;font:600 34px/1.05 "Yanone Kaffeesatz",sans-serif;color:var(--ink)}
.V .e2-ts{display:flex;gap:10px;min-width:0}
.V .e2-t{flex:0 1 128px;display:grid;justify-items:center;align-content:center;gap:7px;height:78px;border-radius:18px;background:var(--paper);font:500 13px/1.1 Poppins,sans-serif;color:var(--ink-2)}
.V .e2-t .dt-ico{width:27px;height:27px;color:var(--brown);stroke-width:1.4}
.V .e2-t[aria-pressed=true]{background:var(--ink);color:#fff}.V .e2-t[aria-pressed=true] .dt-ico{color:#fff}
.V .e2-t:disabled{opacity:.36;cursor:default}
.V .e2-foot{display:flex;align-items:center;justify-content:space-between;gap:28px}
.V .e2-ans{margin:0;font:400 13px/1.45 Poppins,sans-serif;color:var(--ink-3);white-space:nowrap}
.V .e2-ans b{display:block;font:500 17px/1.35 Poppins,sans-serif;color:var(--ink)}
.V .e2 .e-chips{grid-column:1/-1;margin:0}
@media (hover:hover){.V .e2-t:hover:not(:disabled):not([aria-pressed=true]){background:var(--cream)}}
@media (prefers-reduced-motion:no-preference){.V .e2-t{transition:background .2s,color .2s}.V .e2-t:active{transform:scale(.97)}}
@media (max-width:1099px){.V .e2{grid-template-columns:minmax(0,1fr)}.V .e2-t{flex:1 1 0}.V .e2-ans b{font-size:15px}}
@media (max-width:767px){
  .V .e2{gap:10px;padding-top:16px}
  .V .e2-q{font-size:27px}
  .V .e2-ts{gap:6px}
  .V .e2-t{flex:1 1 auto;min-width:56px;height:68px;gap:6px;border-radius:16px;font-size:12px;letter-spacing:-.01em;padding:0 7px}.V .e2-t .dt-ico{width:24px;height:24px}
  .V .e2-foot{flex-wrap:wrap;gap:0 10px;min-height:44px}.V .e2-ans{flex:1 1 8em;white-space:normal}
  .V .e2-ans{font-size:12px}.V .e2-ans b{font-size:13.5px}
}
@media (max-width:374px){.V .e2-t{min-width:50px;padding:0 5px;font-size:11px;letter-spacing:-.03em}.V .e2-ans b{font-size:12.5px}.V .e2-ans{font-size:11px}.V .e2-foot{gap:6px}.V .e2-foot .e-flt{gap:5px;font-size:11.5px;letter-spacing:-.02em}}
@media (max-width:339px){.V .e2-ts{gap:4px}.V .e2-t{min-width:46px;padding:0 3px;font-size:10.5px}.V .e2-foot{flex-wrap:wrap;gap:0 10px}}`
  }));
})();
