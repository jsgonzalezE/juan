/* Shared pieces of the forms built on "Retratos de finca": the farm panel with its Farms / Growers view, the search and
   filters, the farm block and the lots shown as shop products. Each form file only decides the layout. */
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
  I.noun = (view, n) => (view === 'grower' ? T(n === 1 ? 'grower' : 'growers', n === 1 ? 'caficultor' : 'caficultores') : T(n === 1 ? 'farm' : 'farms', n === 1 ? 'finca' : 'fincas'));
  I.headline = (view) => (view === 'grower' ? T('Pick who grows it, buy their coffee', 'Elige quién lo cultiva, compra su café') : T('Pick the farm, buy its coffee', 'Elige la finca, compra su café'));
  I.eyebrow = () => `${esc(T(`${DT.growers.length} farms`, `${DT.growers.length} fincas`))}<span class="dt-dot">·</span>${esc(I.nOpen(DT.openLots().length))}<span class="dt-dot">·</span>Huila, Colombia`;
  /* the two lines under a portrait: what the farm has today and from what price. `lots` narrows them to a search */
  I.lines = (g, lots) => {
    lots = lots || DT.lotsOf(g.id); const open = lots.filter(DT.isOpen); const next = lots.filter(DT.isNext).length;
    const from = open.length ? Math.min(...open.map((l) => DT.fromPrice(l))) : null; const unit = DT.t(DT.data.formats.roasted.sizes[0]);
    return [open.length ? I.nOpen(open.length) : T('Nothing available today', 'Sin lotes disponibles hoy'),
      from != null ? T(`from ${DT.money(from)} · ${unit}`, `desde ${DT.money(from)} · ${unit}`) : next ? T(`${next} in the next harvest`, `${next} en próxima cosecha`) : ''];
  };
  I.isNew = (g) => DT.lotsOf(g.id).some((l) => DT.isOpen(l) && l.isNew);

  /* ---------- the portrait tile ---------- */
  /* o.view, o.on (selected), o.attrs (role, aria-*), o.lots (the lots its two lines count), o.check === false (no tick) */
  I.tile = (g, o = {}) => {
    const view = o.view || 'farm'; const f = I.face(g, view); const [l1, l2] = I.lines(g, o.lots);
    return `<button type="button" class="dt-tile${o.on ? ' is-on' : ''}${o.cls ? ` ${o.cls}` : ''}" data-i-farm="${esc(g.id)}"${o.attrs ? ` ${o.attrs}` : ''}>
      <span class="dt-photo dt-tile__ph">${I.photo(g, view, { sizes: o.sizes || '(max-width:767px) 160px, 240px', eager: o.eager })}<span class="dt-shade"></span>
        ${I.isNew(g) && f.img ? `<span class="dt-tag dt-tag--ink dt-tile__flag">${esc(T('New lot', 'Lote nuevo'))}</span>` : ''}
        ${o.check === false ? '' : `<span class="dt-tile__check" aria-hidden="true">${DT.icon('check')}</span>`}
        <span class="dt-on-photo"><span class="dt-tile__name">${esc(f.name)}</span><span class="dt-tile__sub">${esc(f.sub)}</span></span>
      </span>
      <span class="dt-tile__cap"><b>${esc(l1)}</b>${l2 ? `<span>${esc(l2)}</span>` : ''}</span>
    </button>`;
  };
  /* the panel's heading; the search, the filters and the view switch follow it in I.F.bar */
  I.head = (v, text) => `<header class="dt-phead"><p class="dt-eyebrow">${I.eyebrow()}</p><h2 class="dt-title">${esc(I.headline(I.view(v)))}</h2><p class="dt-text">${esc(text)}</p></header>`;
  I.arrows = (what) => `<div class="dt-arrs" hidden><button type="button" class="dt-arr dt-arr--prev" data-i-scroll="-1" aria-label="${esc(T(`Previous ${what[0]}`, `${what[1]} anteriores`))}">${DT.icon('arrow')}</button><button type="button" class="dt-arr" data-i-scroll="1" aria-label="${esc(T(`More ${what[0]}`, `Más ${what[1].toLowerCase()}`))}">${DT.icon('arrow')}</button></div>`;

  /* ---------- the farm block ---------- */
  I.rank = (l) => (DT.isOpen(l) ? 0 : DT.isNext(l) ? 1 : 2);
  I.lots = (g) => DT.lotsOf(g.id).map((l, i) => [l, i]).sort((a, b) => (I.rank(a[0]) - I.rank(b[0])) || (a[1] - b[1])).map((x) => x[0]);
  I.counts = (g, lots) => {
    lots = lots || DT.lotsOf(g.id); const o = lots.filter(DT.isOpen).length; const nx = lots.filter(DT.isNext).length; const sd = lots.length - o - nx;
    return [o ? I.nOpen(o) : '', nx ? T(`${nx} in the next harvest`, `${nx} en próxima cosecha`) : '', sd ? T(`${sd} sold out`, `${sd} ${sd === 1 ? 'agotado' : 'agotados'}`) : ''].filter(Boolean).join(' · ') || T('Nothing listed today', 'Sin lotes publicados hoy');
  };
  I.whoLabel = (g, view) => { const w = DT.t(g.who); return view === 'grower' && w === DT.t(g.person) ? '' : `<p class="dt-label">${esc(w)}</p>`; };
  I.quote = (g) => `<blockquote class="dt-quote">“${esc(DT.t(g.quote))}”</blockquote>`;
  /* every story is a sample, or still to be confirmed with the family */
  I.storyNote = (g) => `<p class="dt-small">${DT.exTag(g.real ? T('Text to confirm', 'Texto por confirmar') : T('Example story', 'Historia de ejemplo'))}${esc(g.real ? T('Story and quote to confirm with the family before publishing.', 'Historia y frase por confirmar con la familia antes de publicar.') : T('Sample farm, story and quote.', 'Finca, historia y frase de muestra.'))}</p>`;
  I.follow = (g, cls) => `<div class="dt-followrow">${DT.followBtn(g.id, cls)}<p class="dt-small">${esc(T('We let you know when it opens a lot.', 'Te avisamos cuando abra un lote.'))}</p></div>`;
  I.priceNote = () => `<p class="dt-small dt-lotsnote">${DT.exTag(T('Example prices and photos', 'Precios y fotos de ejemplo'))}${esc(DT.stockNote())}</p>`;
  I.lotsHead = (g, o = {}) => `<div class="dt-lotshead"><h3 class="dt-title dt-title--sm">${esc(o.title || T('What it has today', 'Lo que tiene hoy'))}</h3><p class="dt-small">${esc(I.counts(g, o.lots))}</p></div>${o.note === false ? '' : I.priceNote()}`;
  /* the lots of a farm as shop products. o.lots = only these (a search), o.cls = grid modifier */
  I.prods = (g, o = {}) => {
    const lots = o.lots || I.lots(g);
    if (!lots.length) return `<div class="dt-card dt-noprod"><p class="dt-text">${esc(T(`${g.name} has no coffee listed today.`, `${g.name} no tiene café publicado hoy.`))}</p>${DT.followBtn(g.id)}</div>`;
    return `<ul class="dt-prods${o.cls ? ` ${o.cls}` : ''}" data-i-lots="${esc(g.id)}" aria-label="${esc(T(`Coffees of ${g.name}`, `Cafés de ${g.name}`))}">${lots.map((l, i) => `<li>${DT.prodCard(l, { eager: !!o.eager && i < 4 })}</li>`).join('')}</ul>`;
  };

  /* ---------- finding a farm or a coffee: one search box, three filters and "see more" ----------
     Audit G10: with many farms the page must still be easy to walk. The state lives in the form's own memory (DT.keep),
     so it survives a language switch and the trip to a coffee's page and back. */
  const F = (I.F = {});
  const both = (x) => (x ? [].concat(x.en || [], x.es || []) : []);
  /* how people write some varieties and processes */
  const ALIAS = { gesha: 'geisha', bourbon: 'borbon', pink: 'rosado' };
  const hay = new Map();
  const words = (key, parts) => { if (!hay.has(key)) { const w = DT.norm(parts().filter(Boolean).join(' ')); hay.set(key, `${w} ${w.split(/\s+/).map((x) => ALIAS[x] || '').join(' ')}`); } return hay.get(key); };
  const hayG = (g) => words(`g:${g.id}`, () => [g.name, ...both(g.person), ...both(g.who), DT.town(g.town).name, DT.town(g.town).dept]);
  const hayL = (l) => words(`l:${l.id}`, () => [l.name, l.variety, ...both(l.process), ...both(l.notes), ...both(l.harvest)]);
  const list = (x) => (Array.isArray(x) ? x.map(String) : []);
  F.q = () => String(DT.kept('q', '') || '');
  F.f = () => { const f = DT.kept('flt', null) || {}; return { town: list(f.town), proc: list(f.proc), vari: list(f.vari), taste: list(f.taste), price: list(f.price), max: list(f.max), now: list(f.now) }; };
  F.KEYS = ['now', 'town', 'taste', 'proc', 'price', 'max', 'vari'];
  F.n = () => { const f = F.f(); return F.KEYS.reduce((a, k) => a + f[k].length, 0); };
  F.active = () => !!F.q().trim() || F.n() > 0;
  F.more = () => Math.max(0, Math.floor(Number(DT.kept('more', 0)) || 0));
  /* a new search starts from its first page and hides again the lots a filter leaves out */
  F.reset = () => { DT.keep('full', []); DT.keep('more', 0); };
  F.clear = () => { DT.keep('q', ''); DT.keep('flt', {}); F.reset(); };
  const PROC = ['washed', 'honey', 'natural'];
  F.CEIL = [18, 20, 22, 25];
  F.opts = () => ({
    town: Object.keys(DT.towns).filter((id) => DT.growers.some((g) => g.town === id)).map((id) => [id, DT.town(id).name]),
    proc: [...new Map(DT.lots.map((l) => [DT.norm(l.process.en), DT.t(l.process)])).entries()].sort((a, b) => ((PROC.indexOf(a[0]) + 1) || 9) - ((PROC.indexOf(b[0]) + 1) || 9)),
    vari: [...new Set(DT.lots.map((l) => l.variety))].sort((a, b) => a.localeCompare(b)).map((x) => [x, x]),
    /* the next three are offered only by the forms that draw them (v71) */
    taste: [['choco', T('Chocolate', 'Chocolate')], ['caramel', T('Caramel and panela', 'Caramelo y panela')], ['fruit', T('Ripe fruit', 'Fruta madura')], ['citrus', T('Citrus', 'Cítrico')], ['flower', T('Floral', 'Floral')]],
    price: [['a', T(`Up to ${DT.money(20)}`, `Hasta ${DT.money(20)}`)], ['b', T(`${DT.money(21)} to ${DT.money(25)}`, `${DT.money(21)} a ${DT.money(25)}`)], ['c', T(`Over ${DT.money(25)}`, `Más de ${DT.money(25)}`)]],
    /* a ceiling instead of bands: one choice at a time (v75) */
    max: F.CEIL.filter((c) => DT.openLots().some((l) => DT.fromPrice(l) <= c)).map((c) => [String(c), T(`Up to ${DT.money(c)}`, `Hasta ${DT.money(c)}`)]),
    now: [['1', T('Available today', 'Disponible hoy')]]
  });
  /* tasting notes by family, read in English so both languages filter the same lots */
  const FAMILY = {
    choco: ['chocolate', 'cacao', 'cocoa'],
    caramel: ['panela', 'caramel', 'sugar', 'honey'],
    fruit: ['apple', 'peach', 'plum', 'mango', 'berry', 'cherry', 'wine', 'grape', 'pineapple'],
    citrus: ['citrus', 'orange', 'tangerine', 'lime', 'lemon', 'bergamot', 'grapefruit'],
    flower: ['rose', 'jasmine', 'hibiscus', 'flower']
  };
  F.family = FAMILY;
  F.tastes = (l) => { const n = l.notes.en.join(' ').toLowerCase(); return Object.keys(FAMILY).filter((k) => FAMILY[k].some((w) => n.includes(w))); };
  F.band = (l) => { if (!DT.isOpen(l)) return ''; const p = DT.fromPrice(l); return p <= 20 ? 'a' : p <= 25 ? 'b' : 'c'; };
  /* a ceiling is about the roasted bag («20») or, in a version that shows the green, about its kilo («g26») */
  const under = (l, m) => DT.isOpen(l) && (m[0] === 'g' ? !!l.green && DT.data.formats.green.sizes.some((s) => DT.gramsOf('green', s.id) <= DT.avail(l)) && DT.price(l, 'green', 'k1') <= Number(m.slice(1)) : DT.fromPrice(l) <= Number(m));
  const okLot = (l, f) => (!f.proc.length || f.proc.includes(DT.norm(l.process.en))) && (!f.vari.length || f.vari.includes(l.variety))
    && (!f.taste.length || F.tastes(l).some((x) => f.taste.includes(x))) && (!f.price.length || f.price.includes(F.band(l))) && (!f.max.length || f.max.some((m) => under(l, m))) && (!f.now.length || DT.isOpen(l));
  const lotKeys = ['proc', 'vari', 'taste', 'price', 'max', 'now'];
  /* the farms that answer the search, each with the lots that answer it.
     r.lots = what to show, r.found = the lots that answer, r.all = every lot of the farm, r.hit = how many answer, r.cut = some are left out */
  F.res = (over) => {
    const toks = DT.norm(F.q()).split(/\s+/).filter(Boolean); const f = over || F.f(); const full = new Set(list(DT.kept('full', [])));
    const byLot = lotKeys.some((k) => f[k].length > 0); const narrow = toks.length > 0 || byLot;
    const out = [];
    I.order().forEach((g) => {
      if (f.town.length && !f.town.includes(g.town)) return;
      const hg = hayG(g); const all = I.lots(g); const inFarm = toks.every((t) => hg.includes(t));
      const hit = all.filter((l) => okLot(l, f) && (inFarm || toks.every((t) => hg.includes(t) || hayL(l).includes(t))));
      if (narrow && !hit.length && !(inFarm && !all.length && !byLot)) return;
      const cut = hit.length < all.length; const whole = cut && full.has(g.id);
      out.push({ g, all, hit: hit.length, found: hit, lots: whole ? all : hit, cut: cut && !whole });
    });
    return out;
  };
  F.lotsIn = (res) => res.reduce((a, r) => a + r.hit, 0);
  /* how many lots an option would show, with the rest of the search as it is */
  F.count = (k, val) => F.lotsIn(F.res(Object.assign(F.f(), { [k]: [val] })));
  /* "see more": `size` farms at a time */
  F.page = (res, size) => { const n = size * (1 + F.more()); return { items: res.slice(0, n), rest: Math.max(0, res.length - n), size, total: res.length }; };
  F.size = (v) => (typeof v.pageSize === 'function' ? v.pageSize() : v.pageSize || 10);
  F.upTo = (i, size) => { const need = Math.max(0, Math.ceil((i + 1) / size) - 1); if (need <= F.more()) return false; DT.keep('more', need); return true; };
  F.moreBtn = (pg, view) => (pg.rest ? `<div class="dt-more"><button type="button" class="dt-btn dt-btn--ghost" data-f-more>${esc(T(`Show ${Math.min(pg.size, pg.rest)} more ${I.noun(view, Math.min(pg.size, pg.rest))}`, `Ver ${Math.min(pg.size, pg.rest)} ${I.noun(view, Math.min(pg.size, pg.rest))} más`))}</button><p class="dt-small">${esc(T(`Showing ${pg.items.length} of ${pg.total}`, `Mostrando ${pg.items.length} de ${pg.total}`))}</p></div>` : '');
  F.cutNote = (r) => (r.cut ? `<p class="dt-small dt-cut">${esc(T(`Showing ${r.lots.length} of this farm's ${r.all.length} lots.`, `Mostramos ${r.lots.length} de los ${r.all.length} lotes de esta finca.`))} <button type="button" class="dt-link" data-f-full="${esc(r.g.id)}">${esc(T('See them all', 'Ver todos'))}</button></p>` : '');
  F.empty = () => `<div class="dt-card dt-card--paper dt-none"><p class="dt-title dt-title--sm" role="heading" aria-level="3">${esc(T('Nothing matches that', 'No encontramos nada así'))}</p><p class="dt-text">${esc(T('Try another word or remove a filter. You can search by farm, grower, town, variety, process or tasting note.', 'Prueba con otra palabra o quita un filtro. Puedes buscar por finca, caficultor, municipio, variedad, proceso o nota de taza.'))}</p><button type="button" class="dt-btn dt-btn--sm" data-f-clear="res">${esc(T('See every farm', 'Ver todas las fincas'))}</button></div>`;
  /* what the search found and what is switched on, each with its own way out */
  const count = (v) => { if (!F.active()) return ''; const res = F.res(); if (res.length && v && v.countLine) return v.countLine(res); const nl = res.reduce((a, r) => a + r.hit, 0); return res.length ? `${res.length} ${I.noun(I.view(v), res.length)} · ${v && v.foundText ? v.foundText(res) : `${nl} ${v && v.noun ? v.noun(nl) : T(nl === 1 ? 'lot' : 'lots', nl === 1 ? 'lote' : 'lotes')}`}` : T('No results', 'Sin resultados'); };
  const chips = (v) => {
    if (!F.active()) return '';
    const f = F.f(); const o = F.opts(); const q = F.q().trim(); const out = [];
    const chip = (k, val, text) => `<button type="button" class="dt-chipx" data-f-rm="${k}" data-f-v="${esc(val)}" aria-label="${esc(T(`Remove ${text}`, `Quitar ${text}`))}"><span>${esc(text)}</span>${DT.icon('x')}</button>`;
    if (q) out.push(chip('q', '', `“${q}”`));
    F.KEYS.forEach((k) => f[k].forEach((val) => out.push(chip(k, val, (v && v.word && v.word(k, val)) || (o[k].find((x) => x[0] === val) || [0, val])[1]))));
    return out.join('') + (out.length > 1 ? `<button type="button" class="dt-link dt-find__clear" data-f-clear="bar">${esc(T('Clear all', 'Borrar todo'))}</button>` : '');
  };
  F.bar = (v) => {
    const q = F.q(); const n = F.n(); const o = F.opts(); const f = F.f(); const open = String(DT.kept('fopen', 0)) === '1';
    const grp = (k, label, items) => `<fieldset class="dt-find__g"><legend>${esc(label)}</legend><div class="dt-find__opts">${items.map(([val, text]) => `<button type="button" class="dt-chipf" data-f-k="${k}" data-f-v="${esc(val)}" aria-pressed="${f[k].includes(val)}">${esc(text)}</button>`).join('')}</div></fieldset>`;
    return `<div class="dt-find" data-f>
      <div class="dt-tools">
        <div class="dt-find__q"><label class="dt-sr" for="dt-find-q">${esc(T('Search a farm or a coffee', 'Buscar una finca o un café'))}</label>${DT.icon('search')}
          <input type="search" id="dt-find-q" class="dt-find__in" data-f-q value="${esc(q)}" placeholder="${esc(T('Search farm or coffee', 'Buscar finca o café'))}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="search">
          <button type="button" class="dt-find__x" data-f-qx aria-label="${esc(T('Clear the search', 'Borrar la búsqueda'))}"${q ? '' : ' hidden'}>${DT.icon('x')}</button></div>
        <button type="button" class="dt-find__btn" data-f-toggle aria-expanded="${open}" aria-controls="dt-find-p"><span class="dt-find__bt">${DT.icon('filter')}<span class="dt-find__bl">${esc(T('Filters', 'Filtros'))}</span></span><span class="dt-find__n" data-f-n${n ? '' : ' hidden'}>${n}</span></button>
        ${I.toggle(v)}
      </div>
      <div class="dt-find__panel" id="dt-find-p" role="group" aria-label="${esc(T('Filters', 'Filtros'))}"${open ? '' : ' hidden'}>${grp('town', T('Town', 'Municipio'), o.town)}${grp('proc', T('Process', 'Proceso'), o.proc)}${grp('vari', T('Variety', 'Variedad'), o.vari)}</div>
      <div class="dt-find__sum${F.active() ? ' is-on' : ''}" data-f-sum><p class="dt-find__count" role="status" data-f-count>${esc(count(v))}</p><span class="dt-find__chips" data-f-chips>${chips()}</span></div>
    </div>`;
  };
  /* the bar stays in place while the results change under it, so typing never loses its place */
  F.sync = (root, v) => {
    const box = root.querySelector('[data-f]'); if (!box) return; const f = F.f(); const n = F.n();
    box.querySelectorAll('[data-f-k]').forEach((b) => b.setAttribute('aria-pressed', String(f[b.getAttribute('data-f-k')].includes(b.getAttribute('data-f-v')))));
    const badge = box.querySelector('[data-f-n]'); if (badge) { badge.hidden = !n; badge.textContent = n; }
    const inp = box.querySelector('[data-f-q]'); if (inp && document.activeElement !== inp && inp.value !== F.q()) inp.value = F.q();
    const x = box.querySelector('[data-f-qx]'); if (x) x.hidden = !(inp && inp.value);
    const sum = box.querySelector('[data-f-sum]'); if (sum) sum.classList.toggle('is-on', F.active());
    const c = box.querySelector('[data-f-count]'); const txt = count(v); if (c && c.textContent !== txt) c.textContent = txt;
    const ch = box.querySelector('[data-f-chips]'); if (ch) ch.innerHTML = chips(v);
    if (v.syncBar) v.syncBar(root, DT);
  };
  F.countText = count; F.chipsHtml = chips;
  /* v.fill(root, DT) draws the results again; v.item(root, i) is the i-th result, to hand it the focus */
  F.wire = (root, v) => {
    if (!v.fill) return;
    let timer = 0;
    const apply = () => { if (!root.isConnected) return; v.fill(root, DT); F.sync(root, v); };
    const input = () => root.querySelector('[data-f-q]');
    const flush = () => { clearTimeout(timer); timer = 0; const inp = input(); if (inp && inp.value !== F.q()) { DT.keep('q', inp.value); F.reset(); apply(); } };
    root.addEventListener('input', (e) => {
      const inp = e.target; if (!inp || !inp.matches || !inp.matches('[data-f-q]')) return;
      const x = root.querySelector('[data-f-qx]'); if (x) x.hidden = !inp.value;
      clearTimeout(timer); timer = setTimeout(flush, 140);
    });
    root.addEventListener('keydown', (e) => {
      const inp = e.target; if (!inp || !inp.matches || !inp.matches('[data-f-q]')) return;
      if (e.key === 'Enter') {
        /* the phone's "search" key: put the keyboard away and leave the results in view */
        e.preventDefault(); flush(); inp.blur();
        if (I.phone()) { const b = root.querySelector('.dt-tools'); if (b) window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + window.scrollY - I.headH() - 12), behavior: I.reduced() ? 'auto' : 'smooth' }); }
      } else if (e.key === 'Escape' && inp.value) { e.stopPropagation(); inp.value = ''; flush(); }
    });
    root.addEventListener('click', (e) => {
      const el = e.target.closest('[data-f-toggle],[data-f-k],[data-f-qx],[data-f-rm],[data-f-clear],[data-f-more],[data-f-full]'); if (!el || !root.contains(el)) return;
      e.preventDefault(); clearTimeout(timer); timer = 0;
      const tg = root.querySelector('[data-f-toggle]');
      if (el.hasAttribute('data-f-toggle')) {
        const open = el.getAttribute('aria-expanded') !== 'true'; DT.keep('fopen', open ? 1 : 0); el.setAttribute('aria-expanded', String(open));
        const p = root.querySelector('#dt-find-p'); if (p) p.hidden = !open; if (v.onFilters) v.onFilters(root, DT, open); return;
      }
      if (el.hasAttribute('data-f-k') || el.hasAttribute('data-f-rm')) {
        const k = el.getAttribute('data-f-k') || el.getAttribute('data-f-rm'); const val = el.getAttribute('data-f-v');
        if (k === 'q') { const inp = input(); if (inp) inp.value = ''; DT.keep('q', ''); }
        else { const f = F.f(); if (!f[k]) return; const one = el.hasAttribute('data-f-one'); /* where only one is chosen, tapping one of several keeps that one */
          f[k] = f[k].includes(val) && !(one && f[k].length > 1) ? f[k].filter((x) => x !== val) : one ? [val] : f[k].concat(val); DT.keep('flt', f); }
        F.reset(); apply(); if (el.hasAttribute('data-f-rm')) I.focus(tg); return;
      }
      if (el.hasAttribute('data-f-qx')) { const inp = input(); if (inp) inp.value = ''; DT.keep('q', ''); F.reset(); apply(); I.focus(inp); return; }
      if (el.hasAttribute('data-f-clear')) {
        const from = el.getAttribute('data-f-clear'); const inp = input(); if (inp) inp.value = '';
        F.clear(); apply(); I.focus(from === 'in' ? el : from === 'res' && v.item ? v.item(root, 0, 'clear') : tg); return;
      }
      if (el.hasAttribute('data-f-more')) { const n = F.page(F.res(), F.size(v)).items.length; DT.keep('more', F.more() + 1); apply(); if (v.item) I.focus(v.item(root, n, 'more')); return; }
      if (el.hasAttribute('data-f-full')) {
        const id = el.getAttribute('data-f-full'); DT.keep('full', [...new Set(list(DT.kept('full', [])).concat(id))]); apply();
        const ul = [...root.querySelectorAll('[data-i-lots]')].find((u) => u.getAttribute('data-i-lots') === id); I.focus(ul && ul.querySelector('[data-lotcard]'));
      }
    });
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
  /* the view switch, the row arrows and the portraits. o.select(id, el) is the form's answer to a portrait */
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
    F.wire(root, v);
    if (o.onResize) { v._onResize = o.onResize; window.addEventListener('resize', v._onResize, { passive: true }); }
  };
  I.unwire = (v) => { if (v._onResize) window.removeEventListener('resize', v._onResize); v._onResize = null; };
})();
