/* v86 · E10 · the photo stays. Computer: one big photo at the left that changes with the farm you are reading, while the
   coffees go by at the right. Phone: the farm's photo holds under the bar and its coffees slide up over it. */
(function () {
  const P = DT.pulida; const B = P.base; const L = DT.ligera; const I = DT.idea; const F = I.F; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  DT.register(P({
    id: 'v86', n: 'E10',
    name: { es: 'La foto se queda', en: 'The photo stays' },
    idea: { es: 'En la computadora una foto grande acompaña a la izquierda y cambia con la finca que vas leyendo. En el celular la foto se queda quieta y los cafés suben sobre ella.', en: 'On a computer one big photo stays at the left and changes with the farm you are reading. On the phone the photo holds still and the coffees slide up over it.' },
    list(res, view) {
      if (!res.length || F.active()) return L.form({}).list.call(this, res, view);
      const pg = F.page(res, this.pageSize);
      const slide = (r, i) => { const g = r.g; const f = I.face(g, view); return `<figure class="dt-photo e10-s${view === 'grower' && g.portrait ? ' is-who' : ''}" data-e10="${e(g.id)}">${P.face(g, view, { sizes: '560px', eager: !i })}<figcaption><span>${e(view === 'grower' ? f.name : `${f.name} · ${f.sub}`)}</span>${view === 'grower' && !g.portrait ? `<small>${e(T('Portrait to come', 'Retrato por subir'))}</small>` : ''}</figcaption></figure>`; };
      return `<div class="e10"><div class="e10-side" aria-hidden="true">${pg.items.map(slide).join('')}</div><div class="e10-l">${pg.items.map((r, i) => this.farm(r, view, i, this)).join('')}${F.moreBtn(pg, view)}</div></div><div class="l-end">${L.note()}</div>`;
    },
    headTop(root) { const m = root.querySelector('[data-x-mini]'); const h = I.headH(); if (m) m.style.setProperty('--i-head', `${h - 1}px`); root.style.setProperty('--e10-t', `${h + (m ? m.offsetHeight : 56) - 1}px`); const vb = document.querySelector('.vb'); root.style.setProperty('--e10-b', `${vb ? vb.offsetHeight : 0}px`); },
    onCur(root, id) { B.onCur.call(this, root, id); root.querySelectorAll('[data-e10]').forEach((s) => s.classList.toggle('is-on', s.getAttribute('data-e10') === id)); },
    css: `
.V .e10-side{display:none}
@media (min-width:1024px){
  .V .e10{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;padding-top:30px}
  .V .e10-side{display:block;position:sticky;top:calc(var(--e10-t,140px) + 18px);align-self:start;height:min(680px,calc(100vh - var(--e10-t,140px) - var(--e10-b,0px) - 38px));border-radius:26px;overflow:hidden;background:var(--paper)}
  .V .e10-s{position:absolute;inset:0;margin:0;border-radius:inherit;opacity:0}
  .V .e10-s.is-on{opacity:1;z-index:1}
  .V .e10-s.is-who>img{object-position:50% 20%}
  .V .e10-s::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(22,21,19,0) 74%,rgba(22,21,19,.62) 100%)}
  .V .e10-s figcaption{position:absolute;z-index:1;left:24px;right:24px;bottom:20px;display:flex;align-items:center;justify-content:space-between;gap:12px;color:#fff}
  .V .e10-s span{font:500 14px/1.4 Poppins,sans-serif}
  .V .e10-s small{flex:none;padding:0 11px;border-radius:999px;background:rgba(22,21,19,.72);font:500 11.5px/26px Poppins,sans-serif}
  .V .e10-l .x-farm{grid-template-columns:minmax(0,1fr);gap:18px;padding:8px 0 40px}.V .e10-l .x-farm+.x-farm{padding-top:36px}
  .V .e10-l .x-cover{display:none}
  .V .e10-l .a-body{align-content:start}
  .V .e10-l .l-cards--3{grid-template-columns:repeat(2,minmax(0,1fr))}
  .V .e10-l .l-cards--2 .dt-prod__media{aspect-ratio:1}
  .V .e10-l .l-cards--3>li:last-child{grid-column:1/-1}
  .V .e10-l .l-cards--3>li:last-child .l-card,.V .e10-l .l-cards--1 .l-card{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:center;gap:20px}
  /* the last farm stays tall enough for its photo to be seen whole */
  .V .e10-l .x-farm:last-of-type{min-height:52vh}
}
@media (min-width:1024px) and (prefers-reduced-motion:no-preference){.V .e10-s{transition:opacity .45s ease}}
@media (max-width:1023px){
  .V .e10 .x-farm{display:block;padding:0;border:0}
  .V .e10{margin-top:14px}
  .V .e10 .x-farm+.x-farm{padding:0;margin-top:6px}
  .V .e10 .x-cover{position:sticky;top:var(--e10-t,140px);min-height:0;aspect-ratio:16/9;margin:0 -16px;border-radius:0}
  .V .e10 .a-body{position:relative;z-index:1;margin:-26px -16px 0;padding:20px 16px 26px;border-radius:26px 26px 0 0;background:#fff}
  .V .e10 .d-wait{bottom:38px}
}
@media (max-width:767px){.V .e10 .x-cover{aspect-ratio:4/3}}
/* the phone lying down: the photo leaves room for the name */
@media (max-width:1023px) and (max-height:500px){.V .e10 .x-cover{aspect-ratio:auto;height:max(150px,calc(100vh - var(--e10-t,140px) - var(--e10-b,0px) - 70px))}}
@media (min-width:768px) and (max-width:1023px){.V .e10 .x-cover{margin:0;border-radius:24px}.V .e10 .a-body{margin:-26px 0 0;padding:24px 0 34px}}`
  }));
})();
