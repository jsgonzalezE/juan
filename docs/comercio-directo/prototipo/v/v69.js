/* v69 · Fincas primero (form 4.19, on DT.grande). The order the owner asked for: who grows the coffee first, then the lots.
   The photos open the page, larger than in any other form; the search comes after them, as the head of the lots, and the
   tools are its small icons at the right. */
DT.register(DT.grande({
  id: 'v69', n: '4.19',
  name: { es: 'Fincas primero', en: 'Farms first' },
  idea: { es: 'Primero las fincas, con las fotos más grandes de todas. Después, encima de los cafés, una sola línea con el buscador, el orden y las funciones como íconos pequeños.', en: 'Farms first, with the largest photos of all. Then, above the coffees, a single line with the search, the order and the tools as small icons.' },
  css: `
.V .g-headrow{display:flex;align-items:flex-end;justify-content:space-between;gap:24px}
.V .g-headrow .g-tabsr{display:flex;align-items:center;gap:24px;flex:none}
.V .g-row{margin-top:34px;padding-top:22px;border-top:1px solid var(--line)}
.V .g-row .g-search{max-width:440px}
.V .g-icons{display:flex;align-items:center;gap:2px;margin-left:auto}
.V .g-note{margin-top:14px}
.V .g-under{min-height:0;margin-top:0}
.V .is-many .g-under{margin-top:14px}
.V .g-under .dt-arrs{margin-left:auto}
@media (min-width:768px) and (max-width:979px){.V .g-row .x-sort__l{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.V .g-row{gap:12px}}
@media (min-width:768px){
  .V .g-icons{margin-right:-10px}
  .V .g-icons .g-btn{width:44px;height:44px;padding:0;justify-content:center}
  .V .g-icons .g-btn .g-btn__t{position:absolute;top:calc(100% + 6px);left:50%;transform:translateX(-50%);padding:7px 10px;border-radius:8px;background:var(--ink);color:#fff;font-size:12.5px;opacity:0;visibility:hidden;pointer-events:none;z-index:8;transition:opacity .12s}
  .V .g-icons .g-btn:last-child .g-btn__t{left:auto;right:0;transform:none}
  .V .g-icons .g-btn:hover .g-btn__t,.V .g-icons .g-btn:focus-visible .g-btn__t{opacity:1;visibility:visible}
  .V .g-icons .g-btn .h-badge{position:absolute;top:1px;right:0}
}
/* exactly five farms: one large and four around it */
@media (min-width:980px){
  .V .x-row:has(>.dt-tile:nth-child(5):last-child){display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:clamp(184px,15.4vw,250px);overflow:visible}
  .V .x-row:has(>.dt-tile:nth-child(5):last-child) .dt-tile{position:relative;width:auto}
  .V .x-row:has(>.dt-tile:nth-child(5):last-child) .dt-tile:first-child{grid-column:span 2;grid-row:span 2}
  .V .x-row:has(>.dt-tile:nth-child(5):last-child) .dt-tile__ph{flex:1;aspect-ratio:auto}
  .V .x-row:has(>.dt-tile:nth-child(5):last-child) .dt-tile:first-child .dt-tile__name{font-size:52px}
  .V .x-row:has(>.dt-tile:nth-child(5):last-child) .dt-tile:first-child .dt-tile__sub{font-size:15px}
  .V .x-row:has(>.dt-tile:nth-child(5):last-child) .dt-tile:first-child .dt-on-photo{left:26px;bottom:62px}
  .V .x-row:has(>.dt-tile:nth-child(5):last-child) .dt-tile .dt-on-photo{bottom:42px}
  .V .x-row:has(>.dt-tile:nth-child(5):last-child) .dt-tile:not(:first-child) .dt-shade{background:linear-gradient(180deg,rgba(22,21,19,0) 8%,rgba(22,21,19,.52) 46%,rgba(22,21,19,.8) 100%)}
  /* the count goes on the photo */
  .V .x-row:has(>.dt-tile:nth-child(5):last-child) .dt-tile__cap{position:absolute;left:18px;right:16px;bottom:16px;padding:0;display:flex;gap:8px;color:#fff;white-space:nowrap;overflow:hidden}
  .V .x-row:has(>.dt-tile:nth-child(5):last-child) .dt-tile__cap b{font-size:13px;color:#fff}
  .V .x-row:has(>.dt-tile:nth-child(5):last-child) .dt-tile__cap>span{display:none}
  .V .x-row:has(>.dt-tile:nth-child(5):last-child) .dt-tile:first-child .dt-tile__cap{left:26px;bottom:26px}
  .V .x-row:has(>.dt-tile:nth-child(5):last-child) .dt-tile:first-child .dt-tile__cap b{font-size:15px}
  .V .x-row:has(>.dt-tile:nth-child(5):last-child) .dt-tile:first-child .dt-tile__cap>span{display:block;margin:0;font-size:15px;line-height:1.35;color:rgba(255,255,255,.92)}
}
@media (min-width:980px) and (max-width:1099px){.V .x-row:has(>.dt-tile:nth-child(5):last-child) .dt-tile:not(:first-child) .dt-tile__cap{left:13px}}
@media (max-width:767px){
  .V .g-headrow{display:block}
  .V .g-headrow .g-tabsr{justify-content:space-between;margin-top:6px}
  .V .x-row{margin-top:2px}
  .V .x-row .dt-tile{width:min(78vw,320px)}
  .V .x-row .dt-tile__name{font-size:36px}
  .V .x-row .dt-tile__sub{font-size:14px}
  .V .g-row{margin-top:22px;padding-top:18px}
  .V .g-row .g-search{flex:1 1 100%}
  .V .g-icons{flex:1 1 100%;display:flex;justify-content:space-between;gap:0;margin:6px 0 0}
  .V .g-icons .g-btn{flex-direction:column;justify-content:flex-start;gap:6px;min-width:44px;height:auto;min-height:62px;padding:9px 0 4px;border-radius:12px;font-size:11.5px;line-height:1.2;white-space:normal;text-align:center}
  .V .g-icons .g-btn .dt-ico{width:22px;height:22px}
  .V .g-icons .g-btn .h-badge{position:absolute;top:3px;left:calc(50% + 6px)}
  .V .g-icons .g-btn__t{max-width:60px}
}
@media (max-width:374px){
  .V .g-icons{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px}
  .V .g-icons .g-btn__t{max-width:none}
}`,
  top(DT, p) {
    return `<div class="g-headrow">${p.head}<div class="g-tabsr">${p.view}${p.all}</div></div>
      ${p.tiles}
      <div class="g-under">${p.arrows}</div>
      <div class="dt-tools g-row">${p.search}${p.sort}<div class="g-icons" role="group" aria-label="${DT.esc(DT.t({ en: 'Tools', es: 'Herramientas' }))}">${DT.grande.TOOLS.map((k) => p.tool(k)).join('')}</div></div>${p.filters}${p.sum}
      <div class="g-note">${p.note}</div>`;
  }
}));
