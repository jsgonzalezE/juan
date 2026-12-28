/* v70 · Solo lo necesario (form 4.20, on DT.grande). The lightest one: the search is a word on a thin line, and each tool
   waits where it is useful. «Encuentra tu café» is a link by the photos, «Comparar» shows up when a lot is ticked, and what
   serves after buying (scan, diary, recipe, how buying works) closes the page. */
DT.register(DT.grande({
  id: 'v70', n: '4.20', mosaic: true,
  name: { es: 'Solo lo necesario', en: 'Only what you need' },
  idea: { es: 'La más liviana: el buscador es una línea fina y cada función aparece donde sirve. «Encuentra tu café» junto a las fotos, «Comparar» cuando marcas un café y lo demás al final.', en: 'The lightest: the search is a thin line and each tool shows up where it helps. «Find your coffee» by the photos, «Compare» when you tick a coffee and the rest at the end.' },
  css: `
.V .g-headrow{display:flex;align-items:flex-end;justify-content:space-between;gap:16px 48px}
.V .g-row{flex:none;gap:28px;margin:0 0 2px}
.V .g-search{width:300px;height:44px;border:0;border-bottom:1px solid var(--ink-4);border-radius:0;background:none}
.V .g-search:hover{border-color:var(--ink)}
.V .g-search:focus-within{border-color:var(--ink);box-shadow:0 1px 0 var(--ink)}
.V .g-search .dt-find__q>.dt-ico{left:0}
.V .g-search .dt-find__in{height:43px;padding:0 38px 0 28px;border-radius:0}
.V .g-search .dt-find__btn{width:40px;height:43px;padding:0;justify-content:center}
.V .g-search .dt-find__btn::before{display:none}
.V .g-search .dt-find__bl{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.V .g-search .dt-find__n{position:absolute;top:2px;right:0;min-width:17px;height:17px;padding:0 4px}
.V .x-row .dt-tile__ph{aspect-ratio:3/4}
.V .g-ask{display:inline-flex;align-items:center;gap:8px;min-height:44px;font:400 14px/1.4 Poppins,sans-serif;color:var(--ink-2);text-align:left}
.V .g-ask b{font-weight:500;color:var(--ink);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;text-decoration-color:rgba(22,21,19,.35)}
.V .g-ask:hover b{text-decoration-color:var(--ink)}
.V .g-ask .dt-ico{width:20px;height:20px;color:var(--brown)}
.V .g-ask:focus-visible{outline:2px solid var(--ink);outline-offset:3px;border-radius:6px}
.V .g-end{padding-top:8px}
.V .g-end__t{font-size:30px}
.V .g-end__l{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 32px;margin:16px 0 0;padding:0;list-style:none;border-top:1px solid var(--line)}
.V .g-e{display:grid;grid-template-columns:26px minmax(0,1fr);gap:4px 12px;width:100%;padding:20px 0;text-align:left;color:var(--ink)}
.V .g-e .dt-ico{grid-row:1 / span 2;width:24px;height:24px;color:var(--brown)}
.V .g-e .g-btn__t{font:500 15px/1.35 Poppins,sans-serif}
.V .g-e small{grid-column:2;font:400 13px/1.5 Poppins,sans-serif;color:var(--ink-3)}
.V .g-e:hover .g-btn__t{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}
.V .g-e:focus-visible{outline:2px solid var(--ink);outline-offset:2px;border-radius:8px}
@media (max-width:1099px){.V .g-end__l{grid-template-columns:repeat(2,minmax(0,1fr))}.V .g-search{width:264px}.V .g-row{gap:20px}}
@media (min-width:768px) and (max-width:1023px){.V .g-headrow{display:block}.V .g-row{margin-top:12px}.V .g-search{flex:1 1 auto;max-width:380px}}
@media (max-width:767px){
  .V .g-headrow{display:block}
  .V .g-row{gap:4px 8px;margin-top:10px}
  .V .g-search{flex:1 1 100%;width:auto;height:48px}
  .V .g-search .dt-find__in{height:47px;padding:0 36px 0 30px}
  .V .g-search .dt-find__btn{width:44px;height:47px;margin-right:-10px}
  .V .x-row .dt-tile__ph,.V .is-many .x-row .dt-tile:first-child .dt-tile__ph{aspect-ratio:4/5}
  .V .x-row .dt-tile:first-child .dt-tile__ph{aspect-ratio:16/10}
  .V .g-end__t{font-size:26px}
  .V .g-end__l{grid-template-columns:minmax(0,1fr);margin-top:12px}
  .V .g-end__l li+li{border-top:1px solid var(--line)}
  .V .g-e{padding:14px 0}
}`,
  top(DT, p) {
    const T = DT.idea.T; const esc = DT.esc;
    return `<div class="g-headrow">${p.head}<div class="dt-tools g-row">${p.search}<span class="g-brk"></span>${p.view}${p.all}</div></div>${p.filters}${p.sum}
      ${p.tiles}
      <div class="g-under"><button type="button" class="g-ask" data-h-open="encuentra" aria-expanded="false" aria-controls="g-p">${DT.herr.icon('encuentra')}<span>${esc(T('Not sure which one?', '¿No sabes cuál elegir?'))} <b>${esc(T('Find your coffee', 'Encuentra tu café'))}</b></span></button>${p.arrows}<div class="g-under__r">${p.sort}</div></div>
      ${p.note}`;
  },
  mini() { return ''; },
  foot(DT) {
    const T = DT.idea.T;
    return `<section class="dt-sec g-end"><div class="dt-wrap--wide"><h2 class="dt-title g-end__t">${DT.esc(T('For your coffee, before and after', 'Para tu café, antes y después'))}</h2><ul class="g-end__l">${['comprar', 'escanea', 'receta', 'diario'].map((k) => `<li>${this.tool(k, 'g-e', { full: true, hint: true, badge: false })}</li>`).join('')}</ul></div></section>`;
  }
}));
