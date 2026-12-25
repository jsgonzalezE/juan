/* v68 · Enlaces bajo las fotos (form 4.18, on DT.grande). The tools are plain links with a small icon, in one line under the
   photos of the farms: no boxes and no bar. On computers the tool unfolds right there, between the photos and the lots; on
   phones it comes from below. */
DT.register(DT.grande({
  id: 'v68', n: '4.18', inline: true,
  name: { es: 'Enlaces bajo las fotos', en: 'Links under the photos' },
  idea: { es: 'Buscador normal arriba y, debajo de las fotos, las funciones como enlaces sencillos con su ícono. En la computadora se abren ahí mismo, entre las fincas y los cafés.', en: 'An ordinary search on top and, under the photos, the tools as plain links with an icon. On the computer they unfold right there, between the farms and the coffees.' },
  css: `
.V .g-line{display:flex;align-items:center;flex-wrap:wrap;gap:0 6px;margin-top:22px;padding:6px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.V .g-line__t{margin-right:10px;font:400 14px/1.3 Poppins,sans-serif;color:var(--ink-3)}
.V .g-line .g-btn{height:44px;padding:0 13px;gap:8px}
.V .g-line .g-btn .dt-ico{color:var(--brown)}
.V .g-line .g-btn[aria-expanded=true]{background:var(--ink);color:#fff}
.V .g-line .g-btn[aria-expanded=true] .dt-ico{color:#fff}
.V .g-line .g-btn[aria-expanded=true] .h-badge{background:#fff;color:var(--ink)}
@media (max-width:767px){
  .V .g-line{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px;margin-top:18px;padding:10px 0}
  .V .g-line__t{grid-column:1 / -1;margin:0 0 4px}
  .V .g-line .g-btn{flex-direction:column;justify-content:center;gap:7px;height:66px;padding:0 4px;border-radius:12px;font-size:12.5px}
  .V .g-line .g-btn .h-badge{position:absolute;top:6px;left:calc(50% + 8px)}
}`,
  top(DT, p) {
    return `${p.head}
      <div class="dt-tools g-row">${p.search}<span class="g-brk"></span>${p.view}${p.all}</div>${p.filters}${p.sum}
      ${p.tiles}
      <div class="g-line" data-g-line role="group" aria-label="${DT.esc(DT.t({ en: 'Tools', es: 'Herramientas' }))}"><p class="g-line__t">${DT.esc(DT.t({ en: 'Help to choose', es: 'Ayudas para elegir' }))}</p>${DT.grande.TOOLS.map((k) => p.tool(k)).join('')}</div>
      <div data-g-slot></div>
      <div class="g-under">${p.note}${p.arrows}<div class="g-under__r">${p.sort}</div></div>`;
  }
}));
