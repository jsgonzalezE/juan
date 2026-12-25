/* v80 · E4 · one card per farm: its photo, its name and its coffees inside the same white card, on a warm page. On a
   computer two farms stand side by side and the page gets shorter. */
(function () {
  const P = DT.pulida; const F = DT.idea.F;
  DT.register(P({
    id: 'v80', n: 'E4',
    name: { es: 'Una tarjeta por finca', en: 'One card per farm' },
    idea: { es: 'Foto, nombre y cafés de cada finca dentro de una misma tarjeta blanca, sobre un fondo cálido. En la computadora van de a dos y la página queda más corta.', en: 'Each farm’s photo, name and coffees inside one white card, on a warm background. On a computer they go two by two and the page gets shorter.' },
    photo(g, view, i) { return P.face(g, view, { alt: true, eager: i < 2, sizes: '(max-width:767px) 100vw, 590px' }); },
    css: `
.V .x-pick{padding-bottom:26px}
.V .x-all{padding:28px max(16px,calc((100% - 1200px) / 2)) 34px;background:var(--paper)}
.V [data-x-list]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;align-items:stretch}
.V [data-x-list]>:not(.x-farm){grid-column:1/-1}
.V .x-farm,.V .x-farm.d-hit{display:flex;flex-direction:column;gap:0;padding:0;border:0;border-radius:26px;background:#fff;overflow:hidden}
.V .x-cover{flex:none;min-height:0;aspect-ratio:16/9;border-radius:0}
.V .a-body{flex:1 1 auto;align-content:start;gap:18px;padding:22px 26px 26px}
.V .l-lots{display:flex;flex-direction:column}.V .l-lots>.l-cards+.l-lines{margin-top:auto}.V .l-lots>.l-cards{padding-bottom:14px}
@media (min-width:768px){.V .x-farm:not(.d-hit) .a-body{grid-template-rows:auto minmax(0,1fr)}}
.V .l-card .dt-prod__media{border-radius:14px}
.V .l-cards{gap:16px}
.V .l-cards--2{grid-template-columns:repeat(2,minmax(0,1fr))}.V .l-cards--3{grid-template-columns:repeat(3,minmax(0,1fr))}
.V .l-cards--3 .l-card .dt-prod__name{font-size:15px}
.V .l-cards--1 .l-card{gap:22px}
/* a search that leaves an odd one: it takes the whole width instead of leaving a hole beside it */
@media (min-width:768px){.V [data-x-list]>.x-farm.d-hit:last-of-type:nth-child(odd){grid-column:1/-1}.V .x-farm.d-hit:last-of-type:nth-child(odd) .l-cards--1{grid-template-columns:minmax(0,560px)}}
/* the odd one out lies down and closes the page */
.V [data-x-list]:not(:has(.d-hit))>.x-farm:nth-child(odd):nth-last-child(2){grid-column:1/-1;display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr)}
.V [data-x-list]:not(:has(.d-hit))>.x-farm:nth-child(odd):nth-last-child(2) .x-cover{aspect-ratio:auto;min-height:380px}
.V [data-x-list]:not(:has(.d-hit))>.x-farm:nth-child(odd):nth-last-child(2) .a-body{grid-template-rows:auto auto;align-content:center;padding:30px 34px}
.V .x-farm.d-hit{padding:20px 24px 24px;gap:16px}
.V .d-hit .l-cards{grid-template-columns:repeat(3,minmax(0,1fr))}.V .d-hit .l-cards--2{grid-template-columns:repeat(2,minmax(0,1fr))}.V .d-hit .l-cards--1{grid-template-columns:minmax(0,1fr)}
.V .x-all .dt-lotsnote .l-ex{background:#fff}
.V .x-all .dt-none{margin-top:0;background:#fff}
.V .l-end{padding-top:2px}
@media (max-width:1099px){.V [data-x-list]{gap:18px}.V .a-body{padding:18px 20px 22px}.V .l-cards--3{grid-template-columns:repeat(2,minmax(0,1fr))}.V .l-cards--3>li:last-child{grid-column:1/-1}.V .l-cards--3>li:last-child .l-card{display:grid;grid-template-columns:minmax(0,43fr) minmax(0,57fr);align-items:center;gap:16px}.V .d-hit .l-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.V .d-hit .l-cards--1{grid-template-columns:minmax(0,1fr)}.V .l-id .dt-title{font-size:29px}}
@media (max-width:767px){
  .V .x-pick{padding-bottom:18px}
  .V .x-all{padding:16px 0 26px}
  .V [data-x-list]{grid-template-columns:minmax(0,1fr);gap:16px;padding-left:12px;padding-right:12px}
  .V .x-farm,.V .x-farm+.x-farm{padding:0;border-radius:24px}
  .V [data-x-list]:not(:has(.d-hit))>.x-farm:nth-child(odd):nth-last-child(2){display:flex}
  .V [data-x-list]:not(:has(.d-hit))>.x-farm:nth-child(odd):nth-last-child(2) .x-cover{min-height:0;aspect-ratio:16/10}
  .V [data-x-list]:not(:has(.d-hit))>.x-farm:nth-child(odd):nth-last-child(2) .a-body{padding:14px 16px 20px}
  .V .x-cover{aspect-ratio:16/10;border-radius:0}
  .V .a-body{padding:14px 16px 20px;gap:14px}
  .V .x-farm.d-hit,.V .x-farm.d-hit+.x-farm.d-hit{padding:14px 16px 18px;gap:12px}
  .V .d-hit__h{gap:10px}.V .d-hit .l-where{font-size:12px}
}`
  }));
})();
