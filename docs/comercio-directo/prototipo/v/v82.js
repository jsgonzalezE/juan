/* v82 · E6 · the coffees as a menu: one line each, with its small bag, what it tastes like and the price at the right, so a
   whole farm is read without moving the page. */
(function () {
  const P = DT.pulida; const L = DT.ligera; const K = DT.finca; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  DT.register(P({
    id: 'v82', n: 'E6',
    name: { es: 'La carta', en: 'The menu' },
    idea: { es: 'Los cafés se leen como la carta de un café: una línea por café, con su bolsa, a qué sabe y el precio a la derecha. Una finca completa cabe en la pantalla.', en: 'The coffees read like a café menu: one line each, with its bag, what it tastes like and the price at the right. A whole farm fits on the screen.' },
    card(l, o) {
      const tag = DT.isLow(l) ? T('Last kilos', 'Últimos kilos') : l.isNew ? T('New', 'Nuevo') : '';
      return `<a class="dt-prod l-card e6" href="${DT.lotHref(l.id)}" data-lotcard="${e(l.id)}"><span class="dt-prod__media">${DT.bag(l, { ...o, sizes: '90px' })}</span>
        <span class="dt-prod__body"><span class="dt-prod__name">${e(DT.lotTitle(l))}</span><span class="dt-prod__notes">${e(o.notes || L.taste(l))}</span>${tag ? `<span class="e6-tag">${e(tag)}</span>` : ''}</span>
        <span class="e6-p"><span class="dt-prod__price">${e(DT.money(DT.fromPrice(l)))}</span><small>${e(DT.t(DT.data.formats.roasted.sizes[0]))}</small><span class="dt-prod__stock">${e(T(`${DT.kgText(DT.avail(l))} left`, `Quedan ${DT.kgText(DT.avail(l))}`))}</span></span></a>`;
    },
    css: `
.V .a-body{align-content:start;gap:12px}
.V .x-farm:not(.d-hit){padding:32px 0}.V .x-cover{min-height:300px}
.V .l-cards,.V .d-hit .l-cards,.V .l-cards--1,.V .l-cards--2,.V .l-cards--3{display:block;margin:0;padding:0;overflow:visible;border-top:1px solid var(--line)}
.V .l-cards>li,.V .l-cards>li:last-child:nth-child(odd){width:auto;border-bottom:1px solid var(--line)}
.V .l-card.e6,.V .l-cards--1 .l-card.e6,.V .l-cards>li:last-child:nth-child(odd) .l-card.e6{display:grid;grid-template-columns:84px minmax(0,1fr) auto;align-items:center;gap:18px;padding:12px 0}
.V .e6 .dt-prod__media,.V .l-cards--1 .e6 .dt-prod__media,.V .l-cards--2 .e6 .dt-prod__media{width:84px;aspect-ratio:1;border-radius:14px}
.V .e6 .dt-prod__body{display:grid;justify-items:start;gap:3px}
.V .e6 .dt-prod__name{font-size:17px}
.V .e6 .dt-prod__notes{font-size:13.5px}
.V .e6-tag{height:21px;margin-top:3px;padding:0 9px;border-radius:999px;background:var(--cream);color:var(--brown);font:500 11.5px/21px Poppins,sans-serif}
.V .e6-p{display:grid;justify-items:end;gap:1px;text-align:right}
.V .e6-p .dt-prod__price{margin:0;font:600 26px/1 "Yanone Kaffeesatz",sans-serif;color:var(--ink)}
.V .e6-p small{font:400 12px/1.35 Poppins,sans-serif;color:var(--ink-3)}
.V .e6-p .dt-prod__stock{margin:3px 0 0;font-size:12px}
.V .l-lines{margin-top:0;border-top:0}
.V .l-line{grid-template-columns:84px minmax(0,1fr) 16px;gap:18px;min-height:52px}
.V .l-line{padding-left:0;padding-right:0}.V .l-line>.dt-ico:first-child{justify-self:center}
@media (hover:hover){.V .e6:hover .dt-prod__name{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}}
@media (max-width:767px){
  .V .x-farm:not(.d-hit){padding:18px 0 22px}.V .x-farm:not(.d-hit)+.x-farm:not(.d-hit){padding-top:22px}
  .V .x-cover{min-height:0;aspect-ratio:16/9}
  .V .a-body{gap:8px}
  .V .l-card.e6,.V .l-cards--1 .l-card.e6,.V .l-cards>li:last-child:nth-child(odd) .l-card.e6{grid-template-columns:68px minmax(0,1fr) auto;gap:12px;padding:10px 0}
  .V .e6 .dt-prod__media,.V .l-cards--1 .e6 .dt-prod__media,.V .l-cards--2 .e6 .dt-prod__media{width:68px;border-radius:12px}
  .V .e6 .dt-prod__name{font-size:15.5px}.V .e6 .dt-prod__notes{font-size:12.5px}
  .V .e6-p .dt-prod__price{font-size:24px}
  .V .l-line{grid-template-columns:68px minmax(0,1fr) 16px;gap:12px}
}`
  }));
})();
