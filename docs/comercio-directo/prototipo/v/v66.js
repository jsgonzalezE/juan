/* v66 · Buscador y un botón (form 4.16, on DT.grande). The page of 4.10 with one ordinary search field and, beside it, a
   single button, «Herramientas»: it opens a short list with the store's tools. The same button closes the thin strip of
   farms, so the tools are always one tap away and never take a line of their own. */
DT.register(DT.grande({
  id: 'v66', n: '4.16',
  name: { es: 'Buscador y un botón', en: 'Search and one button' },
  idea: { es: 'Las fincas en fotos grandes, un buscador normal con los filtros adentro y un solo botón, «Herramientas». Al tocarlo sale una lista corta con todas las funciones.', en: 'The farms in large photos, an ordinary search with the filters inside and a single button, «Tools». Tap it for a short list with every tool.' },
  css: `
.V .g-row .g-menub{margin-left:-8px}
@media (max-width:767px){
  .V .g-row .g-menub{width:48px;height:48px;margin:0;padding:0;justify-content:center;border:1px solid var(--line-2)}
  .V .g-row .g-menub .g-btn__t{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .V .g-row .g-menub .h-badge{position:absolute;top:-5px;right:-5px}
}`,
  top(DT, p) {
    return `${p.head}
      <div class="dt-tools g-row">${p.search}${p.menu}<span class="g-brk"></span>${p.view}${p.all}</div>${p.filters}${p.sum}
      ${p.tiles}
      <div class="g-under">${p.note}${p.arrows}<div class="g-under__r">${p.sort}</div></div>`;
  }
}));
