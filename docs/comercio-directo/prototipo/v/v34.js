/* v34 · Todas a la vista. The portrait panel is the index; every farm follows on the same page, each one with its lots as products. */
DT.register({
  id: 'v34', n: 4, lotPage: true, defView: 'farm',
  name: { es: 'Todas a la vista', en: 'All in view' },
  idea: { es: 'El panel de retratos es el índice. Debajo están todas las fincas, una tras otra, cada una con sus lotes como productos: se recorre bajando, sin abrir ni cerrar nada.', en: 'The portrait panel is the index. Every farm follows below, one after another, each with its lots as products: you just scroll, nothing to open or close.' },
  hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
  css: `
.V .x-pick{padding-bottom:6px}
.V .x-row{gap:16px;margin:26px -6px 0;padding:6px;scroll-padding:0 6px}
.V .x-row .dt-tile{width:calc((100% - 64px) / 5)}
.V .x-row .dt-tile__ph{aspect-ratio:1}
.V .x-under{display:flex;align-items:center;gap:6px 16px;flex-wrap:wrap;margin-top:14px;min-height:44px}
.V .x-under .dt-ex{margin:0}
.V .x-under .dt-arrs{margin-left:auto}
/* ---------- the strip that follows you down the page ---------- */
.V .x-all{padding-top:0}
.V .x-mini{position:sticky;top:var(--i-head,84px);z-index:6;margin:0 -16px;padding:0 16px;background:rgba(255,255,255,.96);border-bottom:1px solid var(--line);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.V .x-minirow{display:flex;gap:6px;max-width:1200px;margin:0 auto;padding:8px 0;overflow-x:auto;scrollbar-width:none}
.V .x-minirow::-webkit-scrollbar{display:none}
.V .x-chip{flex:none;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:4px 14px 4px 4px;border-radius:999px;border:1px solid transparent;font:500 13px/1.2 Poppins,sans-serif;color:var(--ink-2);white-space:nowrap;transition:background .2s,color .2s,border-color .2s}
.V .x-chip .dt-photo{width:34px;height:34px;border-radius:50%;flex:none}
.V .x-chip:hover{border-color:var(--line-2)}
.V .x-chip.is-on{background:var(--ink);color:#fff}
/* ---------- one farm after another ---------- */
.V .x-farm{display:grid;grid-template-columns:minmax(0,340px) minmax(0,1fr);gap:28px 52px;align-items:start;padding:44px 0;border-bottom:1px solid var(--line);scroll-margin-top:150px}
.V .x-farm:last-child{border-bottom:0}
.V .x-side{display:grid;gap:14px;align-content:start}
.V .x-cover{aspect-ratio:4/3;margin:0}
.V .x-cover .dt-on-photo{left:20px;right:20px;bottom:18px}
.V .x-cover .dt-eyebrow{color:rgba(255,255,255,.92)}
.V .x-cover .dt-title{color:#fff;margin-top:4px}
.V .x-cover .dt-title:focus{outline:none}
.V .x-more{display:contents}
.V .x-more>summary{display:none}
.V .x-morein{display:grid;gap:14px}
.V .x-lots{min-width:0}
.V .x-lots .dt-prods{grid-template-columns:repeat(3,minmax(0,1fr));margin-top:20px}
.V .x-lots .dt-noprod{margin-top:20px}
.V .x-top{margin-top:8px;text-align:center}
@media (max-width:1099px){
  .V .x-farm{grid-template-columns:minmax(0,280px) minmax(0,1fr);gap:24px 32px}
  .V .x-lots .dt-prods{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:1023px){.V .x-row{gap:12px}.V .x-row .dt-tile{width:calc((100% - 48px) / 5)}}
/* phones: cover, then the products in a row you swipe, then the story folded */
@media (max-width:767px){
  .V .x-row{margin:18px -16px 0;padding:6px 16px;scroll-padding-left:16px;gap:12px}
  .V .x-row .dt-tile{width:140px}
  .V .x-row .dt-tile__name{font-size:19px}
  .V .x-under{margin-top:8px}
  .V .x-minirow{padding:6px 0}
  .V .x-chip{min-height:40px;font-size:12.5px;padding-right:12px}
  .V .x-chip .dt-photo{width:30px;height:30px}
  .V .x-farm{grid-template-columns:1fr;gap:16px;padding:30px 0 26px;scroll-margin-top:130px}
  .V .x-side{display:contents}
  .V .x-cover{order:1;aspect-ratio:16/9}
  .V .x-lots{order:2}
  .V .x-more{order:3;display:block;border:1px solid var(--line-2);border-radius:12px}
  .V .x-more>summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px;padding:0 16px;font:500 13.5px/1.3 Poppins,sans-serif;color:var(--ink);cursor:pointer;list-style:none}
  .V .x-more>summary::-webkit-details-marker{display:none}
  .V .x-more>summary .dt-ico{width:18px;height:18px;transition:transform .2s}
  .V .x-more[open]>summary .dt-ico{transform:rotate(180deg)}
  .V .x-morein{padding:4px 16px 18px}
  .V .x-lots .dt-prods{display:flex;gap:12px;margin:14px -16px 0;padding:6px 16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-padding:0 16px}
  .V .x-lots .dt-prods::-webkit-scrollbar{display:none}
  .V .x-lots .dt-prods>li{flex:none;width:160px;scroll-snap-align:start}
}`,
  farm(DT, g, view, i) {
    const I = DT.idea; const T = I.T; const f = I.face(g, view);
    return `<article class="x-farm" id="x-f-${g.id}" data-x-block="${g.id}" aria-labelledby="x-t-${g.id}">
      <div class="x-side">
        <figure class="dt-photo x-cover">${DT.pic(f.img || g.cover, f.img ? f.alt : DT.t(g.coverAlt), { eager: i < 2, sizes: '(max-width:767px) 100vw, 340px' })}<span class="dt-shade"></span>
          <figcaption class="dt-on-photo"><p class="dt-eyebrow">${DT.esc(f.where)}</p><h3 class="dt-title dt-title--md" id="x-t-${g.id}" tabindex="-1">${DT.esc(f.name)}</h3></figcaption>
        </figure>
        <details class="x-more"><summary><span>${DT.esc(view === 'grower' ? T(`Meet ${f.name}`, `Conoce a ${f.name}`) : T(`Meet ${g.name}`, `Conoce ${g.name}`))}</span>${DT.icon('chevd')}</summary>
          <div class="x-morein">${I.whoLabel(g, view)}<p class="dt-text">${DT.esc(DT.t(g.story))}</p>${I.quote(g)}${I.storyNote(g)}${I.follow(g)}</div>
        </details>
      </div>
      <div class="x-lots">
        ${I.lotsHead(g, { note: false, title: T('What it has today', 'Lo que tiene hoy') })}
        ${I.prods(g, { eager: i < 2 })}
      </div>
    </article>`;
  },
  render(DT) {
    const I = DT.idea; const T = I.T; const view = I.view(this); const order = I.order(); const cur = I.sel();
    return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. They are all below; tap a portrait to jump to one.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Están todas aquí abajo; toca un retrato para ir a una.'))}
      <div class="dt-scroller x-row" role="group" aria-label="${DT.esc(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}">${order.map((x, i) => I.tile(x, { view, eager: i < 6, check: false })).join('')}</div>
      <div class="x-under">${I.priceNote()}${I.arrows(['farms', 'Fincas'])}</div>
    </div></section>
    <section class="dt-sec x-all" id="x-all">
      <nav class="x-mini" aria-label="${DT.esc(T('Jump to a farm', 'Ir a una finca'))}"><div class="x-minirow">${order.map((x) => `<button type="button" class="x-chip${x.id === cur ? ' is-on' : ''}" data-i-farm="${x.id}" data-x-chip${x.id === cur ? ' aria-current="true"' : ''}><span class="dt-photo">${I.photo(x, view, { sizes: '40px', sm: true })}</span>${DT.esc(I.face(x, view).name)}</button>`).join('')}</div></nav>
      <div class="dt-wrap--wide">${order.map((x, i) => this.farm(DT, x, view, i)).join('')}
        <p class="x-top"><a href="#x-farms" class="dt-link">${DT.esc(T('Back to the portraits', 'Volver a los retratos'))}</a></p>
      </div>
    </section>
    <section class="dt-sec">${DT.howCard()}</section>`;
  },
  /* which farm is being read: its chip in the strip is marked */
  spy(root, DT) {
    const I = DT.idea; const blocks = [...root.querySelectorAll('[data-x-block]')]; if (!blocks.length) return;
    const line = I.headH() + 170; let cur = blocks[0];
    blocks.forEach((b) => { if (b.getBoundingClientRect().top <= line) cur = b; });
    const id = cur.getAttribute('data-x-block'); if (id === this._cur) return; this._cur = id;
    root.querySelectorAll('[data-x-chip]').forEach((c) => {
      const on = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', on);
      if (on) { c.setAttribute('aria-current', 'true'); const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); if (cb.left < rb.left + 8 || cb.right > rb.right - 8) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - 16, behavior: I.reduced() ? 'auto' : 'smooth' }); } else c.removeAttribute('aria-current');
    });
  },
  after(root, DT) {
    const I = DT.idea; this._row = I.row(root, '.x-row'); this._row.wire(); this._wide = null;
    const mini = root.querySelector('.x-mini'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`);
    this._cur = null; this.spy(root, DT); this.fold(root, DT);
  },
  /* the story is folded on phones and always open on wider screens */
  fold(root, DT) { const wide = !DT.idea.phone(); if (wide === this._wide) return; this._wide = wide; root.querySelectorAll('.x-more').forEach((d) => { d.open = wide; }); },
  mount(root, DT) {
    const I = DT.idea; this.after(root, DT);
    const select = (id) => {
      const b = root.querySelector(`#x-f-${id}`); if (!b) return;
      DT.keep('sel', id);
      const y = b.getBoundingClientRect().top + window.scrollY - I.headH() - (I.phone() ? 62 : 70);
      window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
      I.focus(b.querySelector('.dt-title'));
    };
    I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => { if (this._row) this._row.arrows(); this.fold(root, DT); const mini = root.querySelector('.x-mini'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`); } });
    let tick = 0;
    this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
    window.addEventListener('scroll', this._onScroll, { passive: true });
  },
  unmount() { DT.idea.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); this._onScroll = null; }
});
