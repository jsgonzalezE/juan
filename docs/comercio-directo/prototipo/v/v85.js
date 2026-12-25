/* v85 · E9 · the farms big, and first: a wall of photos to choose from, each with its name, today's coffees and the price
   they start at. The list below no longer repeats the photo: it goes straight to the coffees. */
(function () {
  const P = DT.pulida; const L = DT.ligera; const I = DT.idea; const F = I.F; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  DT.register(P({
    id: 'v85', n: 'E9', barFrom: '[data-x-idx]',
    name: { es: 'Fincas en grande', en: 'Farms, big' },
    idea: { es: 'Arriba, las fincas en fotos grandes con su nombre, sus cafés y desde qué precio. Abajo la lista ya no repite la foto y va directo a los cafés.', en: 'At the top, the farms as big photos with their name, their coffees and the price they start at. The list below no longer repeats the photo and goes straight to the coffees.' },
    index(res, view) {
      const few = DT.growers.length <= 5; if (!res.length && !few) return ''; const hit = new Map(res.map((r) => [r.g.id, r])); const gs = few ? I.order() : res.map((r) => r.g);
      return `<div class="${few ? '' : 'dt-scroller x-row '}e9 e9--${few ? gs.length : 'n'}" role="group" aria-label="${e(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}">${gs.map((g, i) => {
        const r = hit.get(g.id); const n = r ? r.found.filter(DT.isOpen).length : 0; const p = P.from(g); const f = I.face(g, view);
        return `<${r ? `button type="button" data-i-farm="${e(g.id)}"` : 'span aria-hidden="true"'} class="e9-p${r ? '' : ' is-out'}"><span class="dt-photo e9-ph${view === 'grower' && g.portrait ? ' is-who' : ''}">${P.face(g, view, { sizes: i ? '(max-width:767px) 50vw, 240px' : '(max-width:767px) 100vw, 240px', eager: i < 5 })}</span>
          <span class="e9-t"><b>${e(view === 'grower' ? f.name : L.short(g))}</b>${r ? `<small>${n ? `<span>${e(T(`${n} ${n === 1 ? 'coffee' : 'coffees'}`, `${n} ${n === 1 ? 'café' : 'cafés'}`))}</span>${F.active() ? '' : `<i> · </i><span>${e(`${T('from', 'desde')} ${DT.money(p)}`)}</span>`}` : e(F.active() ? T('sold out or still to come', 'agotado o por llegar') : T('none today', 'hoy no hay'))}</small>` : ''}</span>${I.isNew(g) ? `<span class="e9-new">${e(T('New', 'Nuevo'))}</span>` : ''}</${r ? 'button' : 'span'}>`; }).join('')}</div>${few ? '' : I.arrows(['farms', 'Fincas'])}`;
    },
    farm(r, view, i, v) {
      if (F.active()) return v.hit(r, view, i, v);
      const id = e(r.g.id); return `<article class="x-farm e9-f" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">${v.body(r, view, i, v)}</article>`;
    },
    css: `
.V .e9{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-top:12px}
.V .e9.x-row{display:flex;margin:6px -6px -6px;padding:6px}.V .e9.x-row .e9-p{flex:none;width:216px}
.V .e9-p{position:relative;display:flex;align-items:flex-end;min-height:300px;padding:44px 16px 16px;border-radius:22px;overflow:hidden;isolation:isolate;text-align:left;color:#fff}
.V .e9-ph{position:absolute;inset:0;z-index:-1;border-radius:inherit}
.V .e9-ph.is-who>img{object-position:50% 24%}
.V .e9-t{position:relative;flex:1 1 auto;display:grid;gap:4px;min-width:0}
/* the shade goes with the words: a long name carries it up, and the rest of the photo stays clear */
.V .e9-t::before{content:"";position:absolute;z-index:-1;left:-16px;right:-16px;top:-60px;bottom:-16px;background:linear-gradient(180deg,rgba(22,21,19,0) 0,rgba(22,21,19,.6) 60px,rgba(22,21,19,.7) 62%,rgba(22,21,19,.84) 100%)}
.V .e9-t b{font:600 30px/.98 "Yanone Kaffeesatz",sans-serif;text-transform:uppercase}
.V .e9-t small{font:400 13px/1.35 Poppins,sans-serif;color:rgba(255,255,255,.95)}
.V .e9-t small i{font-style:normal}
.V .e9-new{position:absolute;top:12px;left:12px;height:24px;padding:0 11px;border-radius:999px;background:var(--copper);color:#fff;font:600 13px/24px "Yanone Kaffeesatz",sans-serif;letter-spacing:.07em;text-transform:uppercase}
/* out of the search: the photo goes pale and the name stays easy to read */
.V .e9 .is-out{color:var(--ink-2)}.V .e9 .is-out .e9-ph{background:#fff}.V .e9 .is-out .e9-ph>img{opacity:.3;filter:grayscale(1)}.V .e9 .is-out .e9-t::before,.V .e9 .is-out .e9-new{display:none}
/* the list: the name at the left, the coffees at the right */
.V .x-farm.e9-f{grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:20px 40px;padding:34px 0;align-items:start}
.V .e9-f .l-id{display:block}.V .e9-f .l-go{margin-top:8px}
.V .e9-f .l-cards{grid-template-columns:repeat(3,minmax(0,1fr))}
.V .e9-f .l-cards--1,.V .e9-f .l-cards--2{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 28px}
.V .e9-f .l-cards--1 .l-card,.V .e9-f .l-cards--2 .l-card{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:18px}
.V .e9-f .l-cards .dt-prod__media{aspect-ratio:1}
@media (hover:hover){.V button.e9-p:hover b{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}}
@media (prefers-reduced-motion:no-preference){.V .e9-ph>img{transition:transform .5s cubic-bezier(.2,.7,.2,1)}.V button.e9-p:hover .e9-ph>img{transform:scale(1.04)}}
@media (max-width:1099px){.V .e9-p{min-height:230px;padding:40px 13px 13px}.V .e9-t b{font-size:25px}.V .e9-t small{font-size:12.5px}.V .x-farm.e9-f{grid-template-columns:minmax(0,1fr)}.V .e9-f .l-id{display:flex}.V .e9-f .l-go{margin:0}}
@media (min-width:768px) and (max-width:1099px),(max-width:374px){.V .e9-t small>span{display:block}.V .e9-t small i{display:none}}
@media (max-width:767px){
  .V .e9--5{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}
  .V .e9--5 .e9-p:first-child{grid-column:1/-1;min-height:172px}
  .V .e9-p{min-height:122px;padding:36px 12px 11px;border-radius:18px}
  .V .e9-t{gap:2px}.V .e9-t b{font-size:23px}.V .e9--5 .e9-p:first-child b{font-size:32px}
  .V .e9-new{top:9px;left:9px;height:21px;padding:0 9px;font-size:11.5px;line-height:21px}
  .V .e9.x-row{gap:8px;margin:4px -16px -6px;padding:6px 16px;scroll-padding-left:16px}.V .e9.x-row .e9-p{width:164px;min-height:180px}
  .V .x-farm.e9-f,.V .x-farm.e9-f+.x-farm.e9-f{gap:12px;padding:20px 0 24px}
  .V .e9-f .l-cards,.V .e9-f .l-cards--2{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px}.V .e9-f .l-cards--2 .l-card{grid-template-columns:minmax(0,1fr);align-content:start;gap:12px}.V .e9-f .l-cards--1{grid-template-columns:minmax(0,1fr)}.V .e9-f .l-cards--1 .l-card{gap:16px;grid-template-columns:minmax(0,43fr) minmax(0,57fr)}
}`
  }));
})();
