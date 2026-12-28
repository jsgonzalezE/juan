/* v74 · C · Finca en grande. Edge-to-edge photos with the farm's name on them and its coffee resting on the lower edge.
   The switch is small: only the chosen side says its name, the other one is its icon. */
DT.register(DT.ligera.form({
  id: 'v74', n: 'C', stick: true,
  name: { es: 'Finca en grande', en: 'The farm, large' },
  idea: { es: 'Fotos de lado a lado con el nombre de la finca, y su café apoyado sobre la foto. El selector es pequeño: se abre el lado que escoges.', en: 'Edge-to-edge photos with the farm’s name and its coffee resting on them. The switch is small: the side you pick opens up.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  css: `
.V .c-top{display:flex;align-items:center;justify-content:space-between;gap:12px 24px}
.V .c-sw{display:flex;gap:4px;padding:4px;border-radius:999px;background:var(--paper)}
.V .c-sw>button{display:grid;grid-template-columns:auto 0fr;align-items:center;height:44px;padding:0 11px;border-radius:999px;color:var(--ink-2);font:500 14px/1 Poppins,sans-serif;white-space:nowrap}
.V .c-sw>button>span{overflow:hidden;min-width:0;line-height:1.5;opacity:0}
.V .c-sw>button>span>i{font-style:normal;padding:0 7px 0 8px}
.V .c-sw>button[aria-pressed=true]{grid-template-columns:auto 1fr;background:var(--ink);color:#fff}
.V .c-sw>button[aria-pressed=true]>span{opacity:1}
.V .c-sw>button:not([aria-pressed=true]):hover{background:var(--sand)}
.V .c-sw .k-sw__i{width:24px;height:24px}
@media (prefers-reduced-motion:no-preference){.V .c-sw>button{transition:grid-template-columns .36s cubic-bezier(.3,.9,.3,1),background .25s,color .25s}.V .c-sw>button>span{transition:opacity .25s .06s}}
.V .c-sum{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;margin-top:12px;font:400 14px/1.4 Poppins,sans-serif;color:var(--ink-2)}
.V .c-sum:has(+.dt-find__sum.is-on){display:none}
.V .x-mini.l-stick{position:sticky;margin:12px -16px 0;padding:0 16px}
.V .x-mini.l-stick.is-shown{box-shadow:0 1px 0 var(--line)}
.V .l-stick .x-find{width:0;margin-right:-8px;opacity:0;visibility:hidden}
.V .l-stick.is-shown .x-find{width:44px;margin-right:0;opacity:1;visibility:visible}
@media (prefers-reduced-motion:no-preference){.V .l-stick .x-find{transition:width .25s,margin .25s,opacity .2s}}
.V .x-farm{padding:12px 0 36px}
.V .c-ph{position:relative;margin:0;height:500px;border-radius:26px}
.V .c-ph::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 34%,rgba(12,10,8,.7) 86%);pointer-events:none}
.V .c-on{position:absolute;left:36px;right:36px;bottom:196px;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;gap:14px;color:#fff}
.V .c-on .dt-title{color:#fff;font-size:64px;line-height:.92}
.V .c-on .dt-title:focus{outline:none}
.V .c-on .l-where{margin-top:8px;font-size:14.5px;color:rgba(255,255,255,.94)}
.V .c-go{display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 18px;border-radius:999px;background:rgba(255,255,255,.95);color:var(--ink)}
.V .c-go:hover{background:#fff}
.V .c-ph .dt-nopic{flex-direction:column;justify-content:flex-start;padding-top:48px}.V .c-ph .dt-nopic svg{width:120px;height:auto}
.V .x-farm .l-lots{position:relative;z-index:1;margin:-168px 36px 0}
.V .x-farm .l-lots--off{margin-top:14px}.V .c-ph:has(+.l-lots--off) .c-on,.V .c-ph:has(+.l-none) .c-on{bottom:28px}
.V .l-lots--off .l-lines{margin-top:0;border-top:0}.V .x-farm .l-none{padding:18px 36px 0}
.V .l-cards{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.V .l-cards--2 .dt-prod__media{aspect-ratio:1}
.V .l-cards--1>li{grid-column:span 2}.V .l-cards--1 .l-card{gap:14px}.V .l-cards--1 .dt-prod__media{aspect-ratio:1}
.V .l-card{gap:10px;height:100%;padding:8px 8px 14px;border-radius:20px;background:#fff;box-shadow:0 10px 30px rgba(22,21,19,.14)}
.V .l-card .dt-prod__media{border-radius:14px}
.V .l-card .dt-prod__body{padding:0 6px}
.V .l-lines{max-width:560px}
@media (prefers-reduced-motion:no-preference){.V.is-swap .c-ph>img,.V.is-swap .c-ph>picture,.V.is-swap .c-ph>.dt-nopic{animation:c-in .75s cubic-bezier(.2,.7,.2,1) both}}
@keyframes c-in{from{transform:scale(1.12);opacity:.25}to{transform:none;opacity:1}}
@media (max-width:1099px){.V .l-cards,.V .l-cards--3{grid-template-columns:repeat(3,minmax(0,1fr))}.V .c-ph{height:440px}.V .c-on{left:24px;right:24px}.V .x-farm .l-lots{margin:-168px 24px 0}.V .c-on .dt-title{font-size:52px}.V .c-ph .dt-nopic{padding-top:20px}.V .c-ph .dt-nopic svg{width:76px}}
@media (max-width:767px){
  .V .l-btn__t{position:static;width:auto;height:auto;clip-path:none}
  .V .l-btn{width:auto;height:52px;padding:0 20px 0 16px}
  .V .c-sum{margin-top:10px;font-size:13.5px}
  .V .x-mini.l-stick{margin-top:8px}
  .V .x-farm{padding:0 0 30px}
  .V .c-ph{height:auto;aspect-ratio:1/1.02;margin:0 -16px;border-radius:0}
  .V .c-on{left:16px;right:16px;bottom:88px}
  .V .c-on .dt-title{font-size:42px}
  .V .c-on .l-where{margin-top:6px;font-size:13.5px}
  .V .c-go{width:46px;height:46px;padding:0;justify-content:center}
  .V .c-go .c-go__t{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
  .V .x-farm .l-lots{margin:-68px 0 0}.V .x-farm .l-lots--off{margin-top:8px}.V .x-farm .l-none{padding:14px 0 0}
  .V .c-ph .dt-nopic{padding-top:26px}
  .V .l-cards{padding-bottom:26px;margin-bottom:-22px}
  .V .l-lines{margin-top:18px}
}
@media (max-width:359px){.V .c-ph .dt-nopic{padding-top:12px;gap:6px}.V .c-ph .dt-nopic svg{width:56px}.V .c-on .dt-title{font-size:36px}}`,
  top(v, res, view) {
    const L = DT.ligera; const K = DT.finca; const e = DT.esc;
    return `<h2 class="dt-sr">${e(DT.idea.headline(view))}</h2>
      <div class="c-top"><div class="c-sw" role="group" aria-label="${e(L.T('View by', 'Ver por'))}" data-k-sw>${K.views().map(([id, t, ico]) => `<button type="button" data-i-view="${id}" aria-pressed="${id === view}" title="${e(t)}">${K.icon(ico, 'k-sw__i')}<span><i>${e(t)}</i></span></button>`).join('')}</div>${L.btn('', L.T('Search', 'Buscar'))}</div>
      <p class="c-sum">${e(L.sum())}${L.sample()}</p>`;
  },
  farm(r, view, i) {
    const L = DT.ligera; const I = DT.idea; const g = r.g; const f = I.face(g, view); const id = DT.esc(g.id);
    return `<article class="x-farm" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
      <figure class="dt-photo c-ph">${I.photo(g, view, { alt: true, eager: i < 2, sizes: '(max-width:1199px) 100vw, 1200px' })}
        <figcaption class="c-on"><div><h3 class="dt-title" id="x-t-${id}" tabindex="-1">${DT.esc(f.name)}</h3><p class="l-where">${DT.esc(view === 'grower' ? f.where : L.place(g))}</p></div>
          <a class="l-go c-go" href="${DT.farmHref(g.id)}"><span class="c-go__t">${DT.esc(view === 'grower' ? L.T('Meet them', 'Conócelos') : L.T('See the farm', 'Ver la finca'))}<span class="dt-sr">: ${DT.esc(g.name)}</span></span>${DT.icon('arrow')}</a></figcaption></figure>
      ${L.lots(r, { eager: i < 2 })}
    </article>`;
  }
}));
