/* Shared pieces of the five forms built on "Retratos de finca": the farm panel with its Farms / Growers view,
   the farm block and the lots shown as shop products. Each form file only decides the layout. */
(function () {
  'use strict';
  const DT = window.DT; if (!DT) return;
  const I = (DT.idea = {});
  const T = (I.T = (en, es) => DT.t({ en, es }));
  const esc = (s) => DT.esc(s);

  /* ---------- farms ---------- */
  I.hasOpen = (g) => (DT.lotsOf(g.id).some(DT.isOpen) ? 1 : 0);
  /* farms with coffee today come first */
  I.order = () => DT.growers.map((g, i) => [g, i]).sort((a, b) => (I.hasOpen(b[0]) - I.hasOpen(a[0])) || (a[1] - b[1])).map((x) => x[0]);
  I.first = () => (DT.growers.find(I.hasOpen) || DT.growers[0]).id;
  I.sel = () => { const s = String(DT.kept('sel', '')); return DT.grower(s) ? s : I.first(); };
  I.next = (g) => { const o = I.order(); return o[(o.indexOf(g) + 1) % o.length]; };

  /* ---------- the view: by farm or by grower ---------- */
  I.view = (v) => (DT.kept('view', (v && v.defView) || 'farm') === 'grower' ? 'grower' : 'farm');
  I.toggle = (v) => {
    const cur = I.view(v);
    const b = (id, en, es) => `<button type="button" data-i-view="${id}" aria-pressed="${cur === id}">${esc(T(en, es))}</button>`;
    return `<div class="dt-view" role="group" aria-label="${esc(T('View by', 'Ver por'))}"><span class="dt-view__l" aria-hidden="true">${esc(T('View by', 'Ver por'))}</span>${b('farm', 'Farms', 'Fincas')}${b('grower', 'Growers', 'Caficultores')}</div>`;
  };
  /* what a tile or a block shows in each view: the land and the farm's name, or the people and their name */
  I.face = (g, view) => (view === 'grower'
    ? { img: g.portrait || '', alt: DT.t(g.photoAlt), name: DT.t(g.person), sub: g.name, where: `${g.name} · ${DT.town(g.town).name}, Huila` }
    : { img: g.cover || g.photo, alt: DT.t(g.coverAlt), name: g.name, sub: `${DT.town(g.town).name}, Huila`, where: `${DT.town(g.town).name}, Huila · ${DT.galt(g)}` });
  /* no portrait yet: the farm's own land out of focus and a drawn figure. Never a stranger's photo */
  I.nopic = (g, o = {}) => `<span class="dt-nopic${o.sm ? ' dt-nopic--sm' : ''}">${DT.pic(g.cover || g.photo, '', { sizes: '120px' })}<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M15 25h34"/><path d="M22 25c0-8 4-13 10-13s10 5 10 13"/><path d="M24 26c0 7 3 12 8 12s8-5 8-12"/><path d="M12 56c2-10 9-15 20-15s18 5 20 15"/></svg><span class="dt-nopic__t">${esc(T('Portrait to come', 'Retrato por subir'))}</span></span>`;
  I.photo = (g, view, o = {}) => { const f = I.face(g, view); return f.img ? DT.pic(f.img, o.alt ? f.alt : '', o) : I.nopic(g, o); };

  /* ---------- wording ---------- */
  I.nOpen = (n) => T(`${n} ${n === 1 ? 'lot' : 'lots'} available`, `${n} ${n === 1 ? 'lote disponible' : 'lotes disponibles'}`);
  I.headline = (view) => (view === 'grower' ? T('Pick who grows it, buy their coffee', 'Elige quién lo cultiva, compra su café') : T('Pick the farm, buy its coffee', 'Elige la finca, compra su café'));
  I.eyebrow = () => `${esc(T(`${DT.growers.length} farms`, `${DT.growers.length} fincas`))}<span class="dt-dot">·</span>${esc(I.nOpen(DT.openLots().length))}<span class="dt-dot">·</span>Huila, Colombia`;
  /* the two lines under a portrait: what the farm has today and from what price */
  I.lines = (g) => {
    const lots = DT.lotsOf(g.id); const open = lots.filter(DT.isOpen); const next = lots.filter(DT.isNext).length;
    const from = open.length ? Math.min(...open.map((l) => DT.fromPrice(l))) : null; const unit = DT.t(DT.data.formats.roasted.sizes[0]);
    return [open.length ? I.nOpen(open.length) : T('Nothing available today', 'Sin lotes disponibles hoy'),
      from != null ? T(`from ${DT.money(from)} · ${unit}`, `desde ${DT.money(from)} · ${unit}`) : next ? T(`${next} in the next harvest`, `${next} en próxima cosecha`) : ''];
  };
  I.isNew = (g) => DT.lotsOf(g.id).some((l) => DT.isOpen(l) && l.isNew);

  /* ---------- the portrait tile ---------- */
  /* o.view, o.on (selected), o.attrs (role, aria-*), o.tag ('a' for a jump link), o.cap === false (no caption) */
  I.tile = (g, o = {}) => {
    const view = o.view || 'farm'; const f = I.face(g, view); const [l1, l2] = I.lines(g); const tag = o.tag || 'button';
    return `<${tag}${tag === 'button' ? ' type="button"' : ''} class="dt-tile${o.on ? ' is-on' : ''}${o.cls ? ` ${o.cls}` : ''}" data-i-farm="${g.id}"${o.attrs ? ` ${o.attrs}` : ''}>
      <span class="dt-photo dt-tile__ph">${I.photo(g, view, { sizes: o.sizes || '(max-width:767px) 160px, 240px', eager: o.eager })}<span class="dt-shade"></span>
        ${I.isNew(g) && f.img ? `<span class="dt-tag dt-tag--ink dt-tile__flag">${esc(T('New lot', 'Lote nuevo'))}</span>` : ''}
        ${o.check === false ? '' : `<span class="dt-tile__check" aria-hidden="true">${DT.icon('check')}</span>`}
        <span class="dt-on-photo"><span class="dt-tile__name">${esc(f.name)}</span><span class="dt-tile__sub">${esc(f.sub)}</span></span>
      </span>
      ${o.cap === false ? '' : `<span class="dt-tile__cap"><b>${esc(l1)}</b>${l2 ? `<span>${esc(l2)}</span>` : ''}</span>`}
    </${tag}>`;
  };
  /* the panel's heading with the view switch beside it */
  I.head = (v, text) => { const view = I.view(v); return `<header class="dt-phead"><div class="dt-phead__t"><p class="dt-eyebrow">${I.eyebrow()}</p><h2 class="dt-title">${esc(I.headline(view))}</h2><p class="dt-text">${esc(text)}</p></div>${I.toggle(v)}</header>`; };
  I.arrows = (what) => `<div class="dt-arrs" hidden><button type="button" class="dt-arr dt-arr--prev" data-i-scroll="-1" aria-label="${esc(T(`Previous ${what[0]}`, `${what[1]} anteriores`))}">${DT.icon('arrow')}</button><button type="button" class="dt-arr" data-i-scroll="1" aria-label="${esc(T(`More ${what[0]}`, `Más ${what[1].toLowerCase()}`))}">${DT.icon('arrow')}</button></div>`;

  /* ---------- the farm block ---------- */
  I.rank = (l) => (DT.isOpen(l) ? 0 : DT.isNext(l) ? 1 : 2);
  I.lots = (g) => DT.lotsOf(g.id).map((l, i) => [l, i]).sort((a, b) => (I.rank(a[0]) - I.rank(b[0])) || (a[1] - b[1])).map((x) => x[0]);
  I.counts = (g) => {
    const lots = DT.lotsOf(g.id); const o = lots.filter(DT.isOpen).length; const nx = lots.filter(DT.isNext).length; const sd = lots.length - o - nx;
    return [o ? I.nOpen(o) : '', nx ? T(`${nx} in the next harvest`, `${nx} en próxima cosecha`) : '', sd ? T(`${sd} sold out`, `${sd} ${sd === 1 ? 'agotado' : 'agotados'}`) : ''].filter(Boolean).join(' · ') || T('Nothing listed today', 'Sin lotes publicados hoy');
  };
  I.facts = (g) => {
    const lots = DT.lotsOf(g.id); const uniq = (a) => [...new Set(a)];
    return [
      [T('Altitude', 'Altura'), DT.galt(g)],
      [T('Size', 'Tamaño'), `${DT.n(g.hectares)} ha${g.farms ? T(` · ${g.farms} farms`, ` · ${g.farms} fincas`) : ''}`],
      [T('Varieties', 'Variedades'), uniq(lots.map((l) => l.variety)).join(', ')],
      [T('Processes', 'Procesos'), uniq(lots.map((l) => DT.t(l.process))).join(', ')]
    ].filter((f) => f[1]);
  };
  I.factsDl = (g, cls) => `<dl class="dt-gfacts${cls ? ` ${cls}` : ''}">${I.facts(g).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
  I.whoLabel = (g, view) => { const w = DT.t(g.who); return view === 'grower' && w === DT.t(g.person) ? '' : `<p class="dt-label">${esc(w)}</p>`; };
  I.quote = (g) => `<blockquote class="dt-quote">“${esc(DT.t(g.quote))}”</blockquote>`;
  /* every story is a sample, or still to be confirmed with the family */
  I.storyNote = (g) => `<p class="dt-small">${DT.exTag(g.real ? T('Text to confirm', 'Texto por confirmar') : T('Example story', 'Historia de ejemplo'))}${esc(g.real ? T('Story and quote to confirm with the family before publishing.', 'Historia y frase por confirmar con la familia antes de publicar.') : T('Sample farm, story and quote.', 'Finca, historia y frase de muestra.'))}</p>`;
  I.follow = (g, cls) => `<div class="dt-followrow">${DT.followBtn(g.id, cls)}<p class="dt-small">${esc(T('We let you know when it opens a lot.', 'Te avisamos cuando abra un lote.'))}</p></div>`;
  I.priceNote = () => `<p class="dt-small dt-lotsnote">${DT.exTag(T('Example prices and photos', 'Precios y fotos de ejemplo'))}${esc(DT.stockNote())}</p>`;
  I.lotsHead = (g, o = {}) => `<div class="dt-lotshead"><h3 class="dt-title dt-title--sm">${esc(o.title || T('What it has today', 'Lo que tiene hoy'))}</h3><p class="dt-small">${esc(I.counts(g))}</p></div>${o.note === false ? '' : I.priceNote()}`;
  /* the lots of a farm as shop products. o.row = list rows, o.cls = grid modifier, o.farm = name the farm on each card */
  I.prods = (g, o = {}) => {
    const lots = I.lots(g);
    if (!lots.length) return `<div class="dt-card dt-noprod"><p class="dt-text">${esc(T(`${g.name} has no coffee listed today.`, `${g.name} no tiene café publicado hoy.`))}</p>${DT.followBtn(g.id)}</div>`;
    return `<ul class="${o.row ? 'dt-prodrows' : 'dt-prods'}${o.cls ? ` ${o.cls}` : ''}"${o.attrs ? ` ${o.attrs}` : ''} aria-label="${esc(T(`Coffees of ${g.name}`, `Cafés de ${g.name}`))}">${lots.map((l, i) => `<li>${DT.prodCard(l, { row: o.row, farm: o.farm, eager: !!o.eager && i < 4 })}</li>`).join('')}${o.extra || ''}</ul>`;
  };
  I.nextRow = (g, view) => {
    const n = I.next(g); if (!n || n === g) return ''; const f = I.face(n, view); const open = DT.lotsOf(n.id).filter(DT.isOpen).length;
    return `<div class="dt-nextrow"><button type="button" class="dt-next" data-i-farm="${n.id}" data-i-jump>
        <span class="dt-photo dt-next__av">${I.photo(n, view, { sizes: '56px', sm: true })}</span>
        <span class="dt-next__t"><span class="dt-eyebrow">${esc(view === 'grower' ? T('Next grower', 'Siguiente caficultor') : T('Next farm', 'Siguiente finca'))}</span><span class="dt-next__name">${esc(f.name)}</span><span class="dt-small">${esc(f.sub)}<span class="dt-dot">·</span>${esc(open ? I.nOpen(open) : T('Nothing available today', 'Sin lotes disponibles hoy'))}</span></span>
        ${DT.icon('arrow')}</button>
      <a href="#x-farms" class="dt-link">${esc(view === 'grower' ? T('See every grower', 'Ver todos los caficultores') : T('See every farm', 'Ver todas las fincas'))}</a></div>`;
  };

  /* ---------- behaviour shared by the forms ---------- */
  I.reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  I.phone = () => matchMedia('(max-width:767px)').matches;
  I.headH = () => { const h = document.querySelector('.elementor-element-678c9fa0'); return h ? Math.round(h.getBoundingClientRect().height) : 88; };
  I.focus = (el) => { if (el) try { el.focus({ preventScroll: true }); } catch (er) {} };
  /* draws the form again in place (same root, same listeners) and keeps the reader where they were */
  I.redraw = (root, v) => { const y = window.scrollY; root.innerHTML = v.render(DT); if (v.after) v.after(root, DT); DT.jump(y); };
  /* a horizontal row with arrows on computers; phones swipe */
  I.row = (root, rowSel) => {
    const row = () => root.querySelector(rowSel);
    const arrows = () => {
      const r = row(); const box = root.querySelector('.dt-arrs'); if (!box) return;
      const over = !!r && !I.phone() && r.scrollWidth > r.clientWidth + 4;
      box.hidden = !over; if (!over) return;
      const [prev, next] = box.querySelectorAll('button');
      prev.disabled = r.scrollLeft < 8; next.disabled = r.scrollLeft + r.clientWidth > r.scrollWidth - 8;
    };
    const reveal = (smooth) => {
      const r = row(); const t = r && r.querySelector('.is-on'); if (!t) return;
      const rb = r.getBoundingClientRect(); const tb = t.getBoundingClientRect();
      if (tb.left < rb.left + 8 || tb.right > rb.right - 8) r.scrollTo({ left: r.scrollLeft + (tb.left - rb.left) - 16, behavior: smooth && !I.reduced() ? 'smooth' : 'auto' });
    };
    const wire = () => { const r = row(); if (r) r.addEventListener('scroll', arrows, { passive: true }); reveal(false); arrows(); };
    const scroll = (dir) => { const r = row(); if (r) r.scrollBy({ left: dir * Math.max(240, r.clientWidth * 0.8), behavior: I.reduced() ? 'auto' : 'smooth' }); };
    return { row, arrows, reveal, wire, scroll };
  };
  /* the view switch, the row arrows and the arrow keys inside a row of tabs. o.select(id, el) is the form's answer to a tile */
  I.wire = (root, v, o = {}) => {
    root.addEventListener('click', (e) => {
      const el = e.target.closest('[data-i-view],[data-i-scroll],[data-i-farm]'); if (!el || el.disabled || !root.contains(el)) return;
      if (el.hasAttribute('data-i-view')) {
        const to = el.getAttribute('data-i-view'); if (to === I.view(v)) return;
        DT.keep('view', to); I.redraw(root, v); I.focus(root.querySelector(`[data-i-view="${to}"]`)); return;
      }
      if (el.hasAttribute('data-i-scroll')) { if (o.row) o.row.scroll(Number(el.getAttribute('data-i-scroll'))); return; }
      if (o.select) { e.preventDefault(); o.select(el.getAttribute('data-i-farm'), el); }
    });
    root.addEventListener('keydown', (e) => {
      const tab = e.target.closest && e.target.closest('[role="tab"]'); if (!tab || !root.contains(tab)) return;
      const tabs = [...tab.parentElement.querySelectorAll('[role="tab"]')]; const i = tabs.indexOf(tab);
      const j = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
      if (j < 0) return;
      e.preventDefault(); e.stopPropagation(); /* keeps the prototype's arrow-key switching between forms out of the tab list */
      tabs.forEach((t, k) => { t.tabIndex = k === j ? 0 : -1; }); tabs[j].focus();
    });
    if (o.onResize) { v._onResize = o.onResize; window.addEventListener('resize', v._onResize, { passive: true }); }
  };
  I.unwire = (v) => { if (v._onResize) window.removeEventListener('resize', v._onResize); v._onResize = null; };
})();
