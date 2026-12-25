/* v81 · E5 · every farm is a wide photo that opens where it is: the first one open, the rest as bands with their name,
   how many coffees they have today and from what price. The whole list takes about two phone screens. */
(function () {
  const P = DT.pulida; const L = DT.ligera; const I = DT.idea; const F = I.F; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  const open = () => { const o = DT.kept('abre', null); return Array.isArray(o) ? o.map(String) : [I.order()[0].id]; };
  const line = (r) => { const n = r.lots.filter(DT.isOpen).length; const p = P.from(r.g); return n ? `${L.coffees(n)} · ${T('from', 'desde')} ${DT.money(p)}` : T('Nothing for sale today', 'Hoy sin café a la venta'); };
  DT.register(P({
    id: 'v81', n: 'E5', 
    /* a closed farm is low: there the one being read is the one that reached the top; an open one is read like in the rest */
    curLine(head) { const hi = P.base.curLine.call(this, head); if (F.active()) return hi; let b = null; this._root.querySelectorAll('[data-x-block]').forEach((x) => { if (x.getBoundingClientRect().top <= hi) b = x; }); return b && b.matches('.e5:not(.is-open)') ? head + this.off() + 30 : hi; },
    name: { es: 'Se abre al tocar', en: 'It opens where it is' },
    idea: { es: 'Cada finca es una foto ancha con su nombre, sus cafés de hoy y desde qué precio. La primera está abierta; las demás se abren ahí mismo al tocarlas.', en: 'Each farm is a wide photo with its name, today’s coffees and the price they start at. The first one is open; the rest open where they are when you tap them.' },
    farm(r, view, i, v) {
      if (F.active()) return v.hit(r, view, i, v);
      const g = r.g; const f = I.face(g, view); const id = e(g.id); const on = open().includes(g.id); const wait = view === 'grower' && !g.portrait;
      return `<article class="x-farm e5${on ? ' is-open' : ''}" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
        <h3 class="dt-title e5-h" id="x-t-${id}" tabindex="-1"><button type="button" class="e5-b" data-e5="${id}" aria-expanded="${on}" aria-controls="e5-p-${id}">
          <span class="dt-photo e5-ph${view === 'grower' && g.portrait ? ' is-who' : ''}">${P.face(g, view, { eager: i < 4, sizes: '(max-width:767px) 100vw, 1200px' })}</span>
          <span class="e5-t"><b>${e(f.name)}</b><small>${e(view === 'grower' ? f.where : L.place(g))}</small><small class="e5-n">${e(line(r))}${wait ? ` · ${e(T('portrait to come', 'retrato por subir'))}` : ''}</small></span><span class="e5-x">${DT.icon('chevd')}</span></button></h3>
        <div class="e5-p" id="e5-p-${id}"${on ? '' : ' hidden'}>${v.lots(r, { eager: i < 2 })}<p class="e5-go">${L.more(g, view)}</p></div>
      </article>`;
    },
    sum() { const all = open().length >= DT.growers.length; return `<span>${e(L.farms(DT.growers.length))} · ${e(L.coffees(DT.openLots().length))}</span><span class="e-ex">${e(T('Example prices and photos', 'Precios y fotos de ejemplo'))}</span><button type="button" class="dt-link e5-all" data-e5-all>${e(all ? T('Close them all', 'Cerrar todas') : T('Open them all', 'Abrir todas'))}</button>`; },
    set(root, id, on) {
      const a = root.querySelector(`#x-f-${CSS.escape(id)}.e5`); const now = open(); DT.keep('abre', on ? [...new Set(now.concat(id))] : now.filter((x) => x !== id));
      if (a) { a.classList.toggle('is-open', on); a.querySelector('.e5-b').setAttribute('aria-expanded', String(on)); a.querySelector('.e5-p').hidden = !on; }
      const s = root.querySelector('[data-d-sum]'); if (s && !F.active()) { const had = document.activeElement && document.activeElement.hasAttribute('data-e5-all'); s.innerHTML = this.sum(); if (had) I.focus(s.querySelector('[data-e5-all]')); }
    },
    /* from the circles or the bar: the farm you go to arrives open */
    onSelect(root, id) { if (!F.active() && !open().includes(id)) this.set(root, id, true); },
    wire(root) {
      this._e5 = (ev) => {
        const t = ev.target; if (!t || !t.closest) return; const b = t.closest('[data-e5]'); const all = t.closest('[data-e5-all]');
        if (b) { this.set(root, b.getAttribute('data-e5'), b.getAttribute('aria-expanded') !== 'true'); this.spy(root); return; }
        if (all) { const o = open(); const to = o.length < DT.growers.length; DT.growers.forEach((g) => { if (o.includes(g.id) !== to) this.set(root, g.id, to); }); I.focus(root.querySelector('[data-e5-all]')); this.spy(root); }
      };
      root.addEventListener('click', this._e5);
    },
    css: `
.V .x-farm.e5{display:block;padding:0;border:0;margin-top:14px}
.V .e5-h{margin:0;font-size:inherit}.V .e5-h:focus{outline:none}
.V .e5-b{position:relative;display:flex;align-items:flex-end;gap:16px;width:100%;min-height:168px;padding:20px 22px 18px 28px;border-radius:24px;overflow:hidden;text-align:left;color:#fff;isolation:isolate}
.V .e5-ph{position:absolute;inset:0;z-index:-1;border-radius:inherit}
.V .e5-ph.is-who>img{object-position:50% 30%}
.V .e5-t{position:relative;flex:1 1 auto;min-width:0;display:grid;gap:4px}
/* the shade goes with the words, not with the photo: a name of two lines carries it up, and the rest of the photo stays clear */
.V .e5-t::before{content:"";position:absolute;z-index:-1;left:-28px;right:-90px;top:-64px;bottom:-18px;background:linear-gradient(180deg,rgba(22,21,19,0) 0,rgba(22,21,19,.56) 62px,rgba(22,21,19,.68) 62%,rgba(22,21,19,.84) 100%)}
.V .e5-t b{font:600 38px/1 "Yanone Kaffeesatz",sans-serif;text-transform:uppercase}
.V .e5-t small{font:400 14px/1.4 Poppins,sans-serif;color:rgba(255,255,255,.92);text-transform:none;letter-spacing:0}
.V .e5-t .e5-n{font-weight:500;color:#fff}
.V .e5-x{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.94);color:var(--ink)}
.V .e5-x .dt-ico{width:21px;height:21px}
.V .e5.is-open .e5-x .dt-ico{transform:rotate(180deg)}
.V .e5.is-open .e5-b{min-height:300px}
/* a portrait is upright: on a wide band it stands at the right, whole, and the name goes beside it */
@media (min-width:768px){
  .V .e5-b:has(.is-who){background:var(--ink)}.V .e5.is-open .e5-b:has(.is-who){min-height:320px}
  .V .e5-ph.is-who{left:44%;border-radius:0}.V .e5-ph.is-who>img{object-position:50% 19%}
  .V .e5-ph.is-who::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--ink) 0,rgba(22,21,19,0) 30%)}
  .V .e5-b:has(.is-who) .e5-t{flex:0 1 44%}.V .e5-b:has(.is-who) .e5-t::before{display:none}.V .e5-b:has(.is-who) .e5-x{margin-left:auto}
}
.V .e5-p{padding:22px 0 12px}.V .e5-p[hidden]{display:none}
.V .e5-p .l-cards{grid-template-columns:repeat(3,minmax(0,1fr))}.V .e5-p .l-cards .dt-prod__media{aspect-ratio:4/3}
@media (min-width:768px){
  .V .e5-p .l-cards--1,.V .e5-p .l-cards--2{grid-template-columns:repeat(2,minmax(0,1fr))}
  .V .e5-p .l-cards--1 .l-card,.V .e5-p .l-cards--2 .l-card{display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);align-items:center;gap:20px}
  .V .e5-p .l-cards--1 .dt-prod__media,.V .e5-p .l-cards--2 .dt-prod__media{aspect-ratio:1}
}
.V .e5-go{margin:2px 0 0;text-align:right}
.V .e5-all{min-height:44px;margin:-10px 0 -10px auto}
.V .e-info .d-sum{align-items:center}
@media (hover:hover){.V .e5-b:hover .e5-x{background:var(--cream)}}
@media (prefers-reduced-motion:no-preference){.V .e5-b{transition:min-height .34s cubic-bezier(.3,.9,.3,1)}.V .e5-x .dt-ico{transition:transform .25s}.V .e5-p:not([hidden]){animation:k-rise .3s ease both}}
@media (max-width:767px){
  .V .x-farm.e5,.V .x-farm.e5+.x-farm.e5{padding:0;margin-top:10px}
  .V .e5-b{min-height:126px;gap:10px;padding:14px 12px 13px 16px;border-radius:20px}
  .V .e5.is-open .e5-b{min-height:216px}
  .V .e5-t{gap:2px}.V .e5-t b{font-size:28px}.V .e5-t small{font-size:12.5px}
  .V .e5-p{padding:14px 0 6px}
  .V .e5-p .l-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.V .e5-p .l-cards--1{grid-template-columns:minmax(0,1fr)}.V .e5-p .l-cards .dt-prod__media{aspect-ratio:1}
  .V .e5-p .l-cards--1 .l-card{display:grid;gap:16px}
  .V .e5-go{margin-top:0}
  .V .e-info .d-sum .e-ex{display:none}
  .V .e5-all{font-size:13px}
}`
  }));
})();
