/* v73 · B · La foto se voltea. There is no switch at the top: it sits on each photo, and the photo turns over like a card,
   from the land to the people who work it. Each farm is a white card on a warm page. */
DT.register(DT.ligera.form({
  id: 'v73', n: 'B', stick: true,
  name: { es: 'La foto se voltea', en: 'The photo turns over' },
  idea: { es: 'El selector va sobre la foto: tocas y se voltea, de la finca a quien la cultiva. Cada finca es una tarjeta con su café.', en: 'The switch sits on the photo: tap it and it turns over, from the farm to who grows it. Each farm is a card with its coffee.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  css: `
.V .b-top{display:flex;align-items:center;justify-content:space-between;gap:12px 24px}
.V .b-top .dt-title{margin-bottom:8px}
.V .x-pick{padding-bottom:16px}
.V .x-mini.l-stick{position:sticky;margin:0 -16px;padding:0 16px;border-bottom:1px solid var(--line)}
.V .x-all{padding-bottom:26px;background:var(--paper)}
.V .l-stick .x-find{width:0;margin-right:-8px;opacity:0;visibility:hidden}
.V .l-stick.is-shown .x-find{width:44px;margin-right:0;opacity:1;visibility:visible}
@media (prefers-reduced-motion:no-preference){.V .l-stick .x-find{transition:width .25s,margin .25s,opacity .2s}}
.V .x-farm{display:grid;grid-template-columns:minmax(0,460px) minmax(0,1fr);gap:14px 40px;align-items:stretch;margin-top:24px;padding:14px;border-radius:28px;background:#fff}
.V .b-ph{position:relative;margin:0;min-height:440px}
.V .b-flip{height:100%;perspective:1400px}
.V .b-in{position:relative;height:100%;transform-style:preserve-3d}
.V .b-in.is-b{transform:rotateY(180deg)}
.V .b-face{position:absolute;inset:0;display:block;border-radius:18px;-webkit-backface-visibility:hidden;backface-visibility:hidden}
.V .b-face--b{transform:rotateY(180deg)}
.V .b-face--b>img{object-position:50% 16%}
.V .b-face .dt-nopic{padding-bottom:40px}
.V .b-sw{position:absolute;left:12px;bottom:12px;z-index:2;display:flex;gap:2px;padding:4px;border-radius:999px;background:rgba(255,255,255,.95);box-shadow:0 4px 16px rgba(22,21,19,.16)}
.V .b-sw>button{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 14px 0 11px;border-radius:999px;font:500 13px/1 Poppins,sans-serif;color:var(--ink-2)}
.V .b-sw>button::after{content:"";position:absolute;inset:-4px 0}
.V .b-sw>button[aria-pressed=true]{background:var(--ink);color:#fff}
.V .b-sw .k-sw__i{width:21px;height:21px}
@media (prefers-reduced-motion:no-preference){.V .b-sw>button{transition:background .25s,color .25s}}
.V .b-body{display:grid;align-content:center;gap:20px;padding:10px 18px 10px 0}
@media (max-width:1099px){.V .x-farm{grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:14px 26px}.V .b-ph{min-height:330px}.V .b-body{padding:6px 8px 6px 0}}
@media (max-width:767px){
  .V .b-top .dt-title{font-size:32px;margin-bottom:6px}
  .V .x-pick{padding-bottom:8px}
  .V .x-chip .dt-photo{display:none}.V .x-chip{padding:4px 14px}
  .V .x-farm{grid-template-columns:minmax(0,1fr);gap:0;margin-top:16px;padding:8px;border-radius:26px}
  .V .b-ph{min-height:0}.V .b-in{height:auto;aspect-ratio:5/4}
  .V .b-body{gap:14px;padding:16px 10px 10px}
  .V .l-cards{margin:0 -18px;padding:0 18px;scroll-padding:0 18px}
}`,
  top() {
    const L = DT.ligera;
    return `<div class="b-top"><div><h2 class="dt-title">${DT.esc(L.sum())}</h2>${L.sample()}</div>${L.btn()}</div>`;
  },
  farm(r, view, i) {
    const L = DT.ligera; const I = DT.idea; const K = DT.finca; const g = r.g; const f = I.face(g, view); const id = DT.esc(g.id); const o = { alt: true, eager: i < 2, sizes: '(max-width:767px) 100vw, 460px' };
    const face = (v) => `<span class="dt-photo b-face b-face--${v === 'grower' ? 'b' : 'a'}"${v === view ? '' : ' aria-hidden="true"'}>${I.photo(g, v, o)}</span>`;
    const b = (v, ico, t) => `<button type="button" data-i-view="${v}" aria-pressed="${v === view}">${K.icon(ico, 'k-sw__i')}<span>${DT.esc(t)}</span></button>`;
    return `<article class="x-farm" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
      <figure class="b-ph"><div class="b-flip"><div class="b-in${view === 'grower' ? ' is-b' : ''}">${face('farm')}${face('grower')}</div></div>
        <div class="b-sw" role="group" aria-label="${DT.esc(L.T('See', 'Ver'))}">${b('farm', 'farm', L.T('Farm', 'Finca'))}${b('grower', 'grower', L.T('Grower', 'Caficultor'))}</div></figure>
      <div class="b-body"><header class="l-id"><div><h3 class="dt-title" id="x-t-${id}" tabindex="-1">${DT.esc(f.name)}</h3><p class="l-where">${DT.esc(view === 'grower' ? f.where : L.place(g))}</p></div>${L.more(g, view)}</header>
        ${L.lots(r, { eager: i < 2 })}</div>
    </article>`;
  },
  /* every photo in the window turns over, one just after the other */
  turn(root, v, to) {
    const a = to === 'grower' ? [0, 180] : [180, 360]; let n = 0;
    root.querySelectorAll('.b-in').forEach((x) => { const r = x.getBoundingClientRect(); if (r.bottom < 0 || r.top > window.innerHeight || !x.animate) return; x.animate([{ transform: `rotateY(${a[0]}deg)` }, { transform: `rotateY(${a[1]}deg)` }], { duration: 720, delay: 90 * n++, easing: 'cubic-bezier(.45,.05,.2,1)', fill: 'backwards' }); });
    root.querySelectorAll(`.b-sw [data-i-view="${to}"]`).forEach((b) => b.classList.add('is-in'));
  }
}));
