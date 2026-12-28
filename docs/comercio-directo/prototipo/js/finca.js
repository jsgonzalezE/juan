/* Pieces of the refined form 4 (v71): the animated Farms / Growers switch, the filters as a sheet, the tools made for this
   page (compare farms, compare lots, coming harvests), and each farm's own page with its journal.
   Everything is read from js/data.js and DT.*; the journal entries below are samples and say so on the page. */
(function () {
  'use strict';
  const DT = window.DT; if (!DT || !DT.idea) return;
  const I = DT.idea; const F = I.F; const H = DT.herr;
  const K = (DT.finca = {});
  const T = (en, es) => DT.t({ en, es });
  const esc = (s) => DT.esc(s);
  const D = DT.data;

  /* ---------- icons, in the page's thin line ---------- */
  const P = {
    /* a farmhouse with its hill and the sun; a grower with a straw hat. The classes are the parts that move */
    farm: '<g class="k-sun"><circle cx="7.4" cy="4.4" r="1.9"/></g><path class="k-hill" pathLength="1" d="M12.2 11.4l4.6-6.6L22.2 20"/><path class="k-house" pathLength="1" d="M3.2 20v-6.8l5-4.1 5 4.1V20"/><path d="M6.8 20v-3.9h2.8V20"/><path d="M1.8 20h20.4"/>',
    grower: '<g class="k-hat"><path d="M8 9.4c0-3.5 1.2-5.6 4-5.6s4 2.1 4 5.6"/><path d="M4.2 8.8c2.2 1.4 4.8 2.1 7.8 2.1s5.6-.7 7.8-2.1"/></g><path d="M8.6 11.2c.2 2.8 1.5 4.6 3.4 4.6s3.2-1.8 3.4-4.6"/><path d="M4.4 21c.5-3 3.3-4.5 7.6-4.5s7.1 1.5 7.6 4.5"/>',
    cfarm: '<path d="M2.6 19.5v-5.7l3.9-3.3 3.9 3.3v5.7z"/><path d="M13 19.5V9.2l4.2-3.7 4.2 3.7v10.3z"/><path d="M17.2 19.5v-4"/>',
    clot: '<path d="M3.2 10.8h6.6v8.7H3.2z"/><path d="M4.4 10.8V8.6h4.2v2.2"/><path d="M13 7.4h7.8v12.1H13z"/><path d="M14.4 7.4V4.6h5v2.8"/><path d="M15 12.4h3.8"/>',
    crop: '<rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/><path d="M9.6 17.4c3.3 0 4.8-1.6 4.8-4.8-3.3 0-4.8 1.6-4.8 4.8z"/>',
    tag: '<path d="M4 11.8V5a1 1 0 011-1h6.8l8 8a1.4 1.4 0 010 2l-5.8 5.8a1.4 1.4 0 01-2 0z"/><circle cx="8.4" cy="8.4" r="1.2"/>',
    sack: '<path d="M8 7.2C5.4 9.4 4.4 12.4 4.4 15.6c0 3.4 2 4.6 7.6 4.6s7.6-1.2 7.6-4.6c0-3.2-1-6.2-3.6-8.4"/><path d="M7 4.2l2 3h6l2-3c-1.6.7-3.2.7-5 0-1.8.7-3.4.7-5 0z"/>',
    star: '<path d="M12 4l2.4 5 5.4.7-4 3.8 1 5.4L12 16.3 7.2 18.9l1-5.4-4-3.8 5.4-.7z"/>',
    alt: '<path d="M3 19l6.5-11 4 6.5 2.5-3.5L21 19z"/><path d="M7.7 11l1.8 1.4 1.6-1.6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    land: '<path d="M3.5 9l5-3.5 7 3 5-3v10l-5 3-7-3-5 3.5z"/><path d="M8.5 5.5v10M15.5 8.5v10"/>',
    bag: '<path d="M6.5 7.5h11V20h-11z"/><path d="M8 7.5V4.4h8v3.1"/><path d="M9.4 13h5.2"/>',
    drop: '<path d="M12 3.8c3.4 4 5.6 6.9 5.6 10a5.6 5.6 0 01-11.2 0c0-3.1 2.2-6 5.6-10z"/>',
    leaf: '<path d="M5 19c8 0 14-5 14-14-8 0-14 5-14 14z"/><path d="M5 19l7-7"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    cup: '<path d="M4.5 9h12v4.5a5 5 0 01-5 5h-2a5 5 0 01-5-5z"/><path d="M16.5 10.5h1.2a2.3 2.3 0 010 4.6h-1.6"/><path d="M8 3.5c-.8 1 .8 2 0 3M12 3.5c-.8 1 .8 2 0 3"/>',
    sweet: '<rect x="4.5" y="4.5" width="15" height="15" rx="2"/><path d="M12 4.5v15M4.5 12h15"/>',
    panela: '<path d="M5 16.5l1.8-7h10.4l1.8 7z"/><path d="M4 16.5h16v2.6H4z"/><path d="M9.4 9.5l-.6 7M14.6 9.5l.6 7"/>',
    /* a bar with a bitten corner, and the block of panela as it is sold (D1 to D5) */
    bar: '<g transform="rotate(-14 12 12)"><path d="M6 3.6h6.6l-.7 2 2.2.7-.5 2.1 2.3.4 2.1-.2v11.8H6z"/><path d="M6 8.6h7.6M6 12.6h12M6 16.6h12M12 8.6v11.8"/></g>',
    block: '<ellipse cx="10.6" cy="8.2" rx="5.4" ry="2.1"/><path d="M5.2 8.2L3.2 16c0 1.7 3.3 3 7.4 3 1 0 2-.1 2.9-.2"/><path d="M16 8.2l1 4"/><path d="M14.8 14.2l3.6-1.6 3 2.4-.8 4-4.4.8-2.4-2.2z"/><path d="M14.8 14.2l2.6 1.8 4-1M17.4 16l-1.2 3.8"/>',
    citrus: '<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="5.6"/><path d="M12 6.4v11.2M7.2 9.2l9.6 5.6M16.8 9.2l-9.6 5.6"/>',
    fruit: '<path d="M12 8.2c-1.6-1.2-6.8-1.4-6.8 4.6 0 4 2.8 7 4.8 7 .9 0 1.2-.4 2-.4s1.1.4 2 .4c2 0 4.8-3 4.8-7 0-6-5.2-5.8-6.8-4.6z"/><path d="M12 8c0-2.2 1-3.8 3-4.4"/>',
    flower: '<circle cx="12" cy="12" r="2.2"/><path d="M12 9.8c-2.6-1.6-2.6-5.6 0-6 2.6.4 2.6 4.4 0 6zM12 14.2c2.6 1.6 2.6 5.6 0 6-2.6-.4-2.6-4.4 0-6zM9.8 12c-1.6 2.6-5.6 2.6-6 0 .4-2.6 4.4-2.6 6 0zM14.2 12c1.6-2.6 5.6-2.6 6 0-.4 2.6-4.4 2.6-6 0z"/>',
    book: '<path d="M12 6.4C10 5 7.4 4.6 4 4.8v13.4c3.4-.2 6 .2 8 1.6 2-1.4 4.6-1.8 8-1.6V4.8c-3.4-.2-6 .2-8 1.6z"/><path d="M12 6.4v13.4"/>',
    truck: '<path d="M3 6.5h11v9H3z"/><path d="M14 9.5h3.5l3 3v3H14"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
    side: '<rect x="3.6" y="5" width="7" height="14" rx="1.6"/><rect x="13.4" y="5" width="7" height="14" rx="1.6"/>'
  };
  K.icon = (k, cls = '') => (P[k] ? `<svg class="dt-ico${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[k]}</svg>` : DT.icon(k, cls));

  /* ---------- a switch of two: the dark pill slides to the choice and its icon comes alive ---------- */
  K.sw = (attr, cur, opts, label, cls = '') => `<div class="k-sw${cls ? ' ' + cls : ''}" role="group" aria-label="${esc(label)}" data-k-sw style="--at:${Math.max(0, opts.findIndex((o) => o[0] === cur))}"><span class="k-sw__t" aria-hidden="true"></span>${opts.map(([id, text, ico]) => `<button type="button" ${attr}="${id}" aria-pressed="${id === cur}">${K.icon(ico, 'k-sw__i')}<span>${esc(text)}</span></button>`).join('')}</div>`;
  K.swTo = (box, attr, to) => {
    if (!box) return; const bs = [...box.querySelectorAll(`[${attr}]`)];
    bs.forEach((b, i) => { const on = b.getAttribute(attr) === to; b.setAttribute('aria-pressed', String(on)); b.classList.remove('is-in'); if (on) { box.style.setProperty('--at', i); void b.offsetWidth; b.classList.add('is-in'); } });
  };
  K.views = () => [['farm', T('Farms', 'Fincas'), 'farm'], ['grower', T('Growers', 'Caficultores'), 'grower']];

  /* ---------- search, switch and filters ---------- */
  const tasteIco = { choco: 'sweet', caramel: 'panela', fruit: 'fruit', citrus: 'citrus', flower: 'flower' };
  K.bar = (v) => {
    const q = F.q(); const n = F.n(); const o = F.opts(); const f = F.f(); const open = !I.phone() && String(DT.kept('fopen', 0)) === '1';
    const opt = (k, [val, text]) => `<button type="button" class="dt-chipf k-opt" data-f-k="${k}" data-f-v="${esc(val)}" aria-pressed="${f[k].includes(val)}">${k === 'taste' ? K.icon(tasteIco[val]) : ''}<span>${esc(text)}</span><span class="k-opt__n" data-k-n aria-hidden="true"></span><span class="dt-sr" data-k-ns></span></button>`;
    const grp = (k, ico, label) => `<fieldset class="dt-find__g"><legend>${K.icon(ico)}<span>${esc(label)}</span></legend><div class="dt-find__opts">${o[k].map((x) => opt(k, x)).join('')}</div></fieldset>`;
    return `<div class="dt-find k-find" data-f>
      <div class="dt-tools">
        ${K.sw('data-i-view', I.view(v), K.views(), T('View by', 'Ver por'), 'k-sw--big')}
        <div class="dt-find__q"><label class="dt-sr" for="dt-find-q">${esc(T('Search a farm or a coffee', 'Buscar una finca o un café'))}</label>${DT.icon('search')}
          <input type="search" id="dt-find-q" class="dt-find__in" data-f-q value="${esc(q)}" placeholder="${esc(T('Search farm or coffee', 'Buscar finca o café'))}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="search">
          <button type="button" class="dt-find__x" data-f-qx aria-label="${esc(T('Clear the search', 'Borrar la búsqueda'))}"${q ? '' : ' hidden'}>${DT.icon('x')}</button></div>
        <button type="button" class="dt-find__btn" data-f-toggle aria-expanded="${open}" aria-controls="dt-find-p"><span class="dt-find__bt">${DT.icon('filter')}<span class="dt-find__bl">${esc(T('Filters', 'Filtros'))}</span></span><span class="dt-find__n" data-f-n${n ? '' : ' hidden'}>${n}</span></button>
      </div>
      <div class="k-dim" data-k-fclose hidden></div>
      <div class="dt-find__panel k-fp" id="dt-find-p" role="group" aria-labelledby="k-fp-t"${open ? '' : ' hidden'}>
        <div class="k-fp__h"><h3 class="dt-title dt-title--sm" id="k-fp-t" tabindex="-1">${esc(T('Filters', 'Filtros'))}</h3><button type="button" class="k-x" data-k-fclose aria-label="${esc(T('Close the filters', 'Cerrar los filtros'))}">${DT.icon('x')}</button></div>
        <div class="k-fp__b">
          <button type="button" class="k-now" data-f-k="now" data-f-v="1" aria-pressed="${f.now.includes('1')}"><span class="k-now__t"><b>${esc(T('Only coffee available today', 'Solo café disponible hoy'))}</b><small>${esc(T('Hides what is sold out or not harvested yet', 'Oculta lo agotado y lo que aún no se cosecha'))}</small></span><span class="k-now__s" aria-hidden="true"><i></i></span></button>
          ${grp('taste', 'cup', T('Tastes like', 'Sabe a'))}${grp('price', 'tag', T('12 oz bag', 'Bolsa de 340 g'))}${grp('proc', 'drop', T('Process', 'Proceso'))}${grp('town', 'pin', T('Town', 'Municipio'))}${grp('vari', 'leaf', T('Variety', 'Variedad'))}
        </div>
        <div class="k-fp__f"><button type="button" class="dt-link" data-f-clear="in" data-k-fclear>${esc(T('Clear all', 'Borrar todo'))}</button><button type="button" class="dt-btn" data-k-fclose data-k-fdone></button></div>
      </div>
      <div class="dt-find__sum${F.active() ? ' is-on' : ''}" data-f-sum><p class="dt-find__count" role="status" data-f-count>${esc(F.countText(v))}</p><span class="dt-find__chips" data-f-chips>${F.chipsHtml()}</span></div>
    </div>`;
  };
  /* the number on each option: the lots it would leave, with the rest as it is. What would leave nothing cannot be pressed */
  K.syncBar = (root, noun) => {
    const w = noun || ((n) => T(n === 1 ? 'lot' : 'lots', n === 1 ? 'lote' : 'lotes'));
    const p = root.querySelector('#dt-find-p'); if (!p) return;
    p.querySelectorAll('[data-f-k]').forEach((b) => {
      const k = b.getAttribute('data-f-k'); if (k === 'now') return; const n = F.count(k, b.getAttribute('data-f-v')); const on = b.getAttribute('aria-pressed') === 'true';
      b.querySelector('[data-k-n]').textContent = n; b.querySelector('[data-k-ns]').textContent = `, ${n} ${w(n)}`; b.disabled = !n && !on;
    });
    const nl = F.lotsIn(F.res()); const done = p.querySelector('[data-k-fdone]');
    done.textContent = nl ? T(`Show ${nl} ${w(nl)}`, `Ver ${nl} ${w(nl)}`) : T('No results', 'Sin resultados');
    p.querySelector('[data-k-fclear]').disabled = !F.active();
  };
  /* phones: the filters come up as a sheet over the page; wider screens: they unfold under the bar */
  K.filters = (root, v, open, o = {}) => {
    const p = root.querySelector('#dt-find-p'); const tg = root.querySelector('[data-f-toggle]'); const dim = root.querySelector('.k-dim'); if (!p) return;
    const sheet = open && I.phone(); p.hidden = !open; tg.setAttribute('aria-expanded', String(open)); DT.keep('fopen', open && !sheet ? 1 : 0);
    if (dim) dim.hidden = !sheet;
    if (sheet) { p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'true'); } else { p.setAttribute('role', 'group'); p.removeAttribute('aria-modal'); }
    if (sheet && !v._lock) { H.lock(true); v._lock = true; } else if (!sheet && v._lock) { H.lock(false); v._lock = false; }
    v._sheet = sheet;
    if (sheet) { p.querySelector('.k-fp__b').scrollTop = 0; I.focus(p.querySelector('#k-fp-t')); } else if (!open && o.focus !== false) I.focus(tg);
  };

  /* ---------- what can be compared ----------
     dir: 1 = more is what stands out, -1 = less. viz: bar from zero for amounts; a mark on a scale for score and altitude,
     whose differences are small and would not show (or would lie) as bars */
  const openOf = (g) => DT.lotsOf(g.id).filter(DT.isOpen);
  const alts = (g) => (String(g.altitude || '').replace(/,/g, '').match(/\d+/g) || []).map(Number);
  const hours = (g) => { const m = /(\d+)\s*h/.exec((g.responds && g.responds.en) || ''); return m ? +m[1] : null; };
  const ext = (a, f) => (a.length ? f(...a) : null);
  const bag = () => T('12 oz (340 g) roasted bag', 'Bolsa tostada de 340 g (12 oz)');
  const altHint = () => T('Metres above sea level. Higher farms are cooler and the cherry ripens more slowly.', 'Metros sobre el nivel del mar. En lo alto hace más frío y el grano madura más despacio.');
  const scoreHint = (t) => T(`SCA score out of 100${t[0]}. From 80 up it is specialty coffee.`, `Puntaje SCA sobre 100${t[1]}. Desde 80 es café de especialidad.`);
  K.metrics = (kind) => (kind === 'lot' ? [
    { k: 'price', ico: 'tag', label: T('Price', 'Precio'), win: T('Lowest price', 'Menor precio'), dir: -1, viz: 'bar', get: (l) => DT.fromPrice(l), fmt: DT.money, hint: `${bag()}.` },
    { k: 'green', ico: 'sack', label: T('Green per kg', 'Verde por kg'), win: T('Lowest green price', 'Verde más económico'), dir: -1, viz: 'bar', get: (l) => DT.price(l, 'green', 'k1'), fmt: DT.money, hint: T('One kilo of green coffee, to roast yourself.', 'Un kilo de café verde, para tostarlo tú.') },
    { k: 'kilos', ico: 'bag', label: T('Kilos today', 'Kilos hoy'), win: T('Most kilos', 'Más kilos'), dir: 1, viz: 'bar', get: (l) => DT.avail(l) / 1000, fmt: (x) => DT.kgText(x * 1000), hint: T('Green coffee the farm has left of that lot.', 'Café verde que le queda a la finca de ese lote.') },
    { k: 'score', ico: 'star', label: T('Score', 'Puntaje'), win: T('Best score', 'Mejor puntaje'), dir: 1, viz: 'dot', get: (l) => l.score, fmt: (x) => DT.n(x, x % 1 ? 1 : 0), hint: scoreHint(['', '']) },
    { k: 'alt', ico: 'alt', label: T('Altitude', 'Altura'), win: T('Highest', 'Mayor altura'), dir: 1, viz: 'dot', get: (l) => l.altitude, fmt: (x) => `${DT.n(x)} m`, hint: altHint() }
  ] : [
    { k: 'price', ico: 'tag', label: T('Price', 'Precio'), win: T('Lowest price', 'Menor precio'), dir: -1, viz: 'bar', get: (g) => ext(openOf(g).map((l) => DT.fromPrice(l)), Math.min), fmt: DT.money, hint: T(`${bag()}: the farm's lowest price today.`, `${bag()}: el precio más bajo de cada finca hoy.`) },
    { k: 'kilos', ico: 'sack', label: T('Kilos today', 'Kilos hoy'), win: T('Most kilos', 'Más kilos'), dir: 1, viz: 'bar', get: (g) => { const o = openOf(g); return o.length ? o.reduce((a, l) => a + DT.avail(l), 0) / 1000 : null; }, fmt: (x) => DT.kgText(x * 1000), hint: T('Green coffee the farm has today, all its lots together.', 'Café verde que tiene hoy la finca, sumando sus lotes.') },
    { k: 'score', ico: 'star', label: T('Score', 'Puntaje'), win: T('Best score', 'Mejor puntaje'), dir: 1, viz: 'dot', get: (g) => ext(openOf(g).map((l) => l.score).filter((x) => x != null), Math.max), fmt: (x) => DT.n(x, x % 1 ? 1 : 0), hint: scoreHint([', of its best lot today', ', de su mejor lote de hoy']) },
    { k: 'alt', ico: 'alt', label: T('Altitude', 'Altura'), win: T('Highest', 'Mayor altura'), dir: 1, viz: 'range', get: (g) => ext(alts(g), Math.max), low: (g) => ext(alts(g), Math.min), fmt: (x, g) => (g ? DT.galt(g) : `${DT.n(x)} m`), hint: altHint() },
    { k: 'reply', ico: 'clock', label: T('Confirms in', 'Confirma en'), win: T('Confirms sooner', 'Confirma antes'), dir: -1, viz: 'bar', get: hours, fmt: (x) => `${x} h`, hint: T('How long the farm usually takes to confirm an order.', 'Lo que suele tardar la finca en confirmar un pedido.') }
  ]);
  /* the ones that stand out in a measure; none when all are equal or there is nothing to compare with */
  const winners = (m, items) => { const vs = items.map((x) => m.get(x)).filter((x) => x != null); if (vs.length < 2) return []; const b = m.dir > 0 ? Math.max(...vs) : Math.min(...vs); if (vs.every((x) => x === b)) return []; return items.filter((x) => m.get(x) === b); };
  const scale = (m, items) => {
    const hi = items.map((x) => m.get(x)).filter((x) => x != null); const lo = items.map((x) => (m.low ? m.low(x) : m.get(x))).filter((x) => x != null); if (!hi.length) return null;
    if (m.viz === 'bar') return { a: 0, b: Math.max(...hi) };
    if (m.k === 'score') return { a: Math.min(80, Math.floor(Math.min(...lo))), b: Math.max(...hi) > 90 ? 100 : 90 };
    return { a: Math.floor((Math.min(...lo) - 1) / 100) * 100, b: Math.ceil((Math.max(...hi) + 1) / 100) * 100 };
  };
  const pct = (x, s) => Math.max(0, Math.min(100, ((x - s.a) / (s.b - s.a || 1)) * 100)).toFixed(1);
  const viz = (m, x, s) => {
    const val = m.get(x); if (val == null || !s) return '';
    if (m.viz === 'bar') return `<span class="k-bar" aria-hidden="true"><i style="width:${pct(val, s)}%"></i></span>`;
    const lo = m.low ? m.low(x) : val;
    return `<span class="k-scale" aria-hidden="true">${lo < val ? `<i class="k-seg" style="left:${pct(lo, s)}%;right:${(100 - pct(val, s)).toFixed(1)}%"></i>` : ''}<i class="k-pt" style="left:${pct(val, s)}%"></i></span>`;
  };

  /* ---------- the compare panel ---------- */
  const itemsOf = (kind) => (kind === 'lot' ? DT.openLots() : I.order());
  const faceOf = (kind, x) => (kind === 'lot' ? { name: DT.lotTitle(x), sub: DT.growerOf(x).name, pic: DT.bag(x) } : { name: x.name, sub: `${DT.town(x.town).name}, Huila`, pic: I.photo(x, 'farm', { sizes: '96px', sm: true }) });
  const maxSide = () => (I.phone() ? 2 : 3);
  const stOf = () => {
    const s = DT.kept('kcmp', null) || {}; const ids = (k) => { const ok = new Set(itemsOf(k).map((x) => x.id)); return (Array.isArray(s[k]) ? s[k] : []).filter((id) => ok.has(id)).slice(0, 3); };
    return { kind: s.kind === 'lot' ? 'lot' : 'farm', m: { farm: String((s.m && s.m.farm) || 'price'), lot: String((s.m && s.m.lot) || 'price') }, farm: ids('farm'), lot: ids('lot') };
  };
  const list = (xs) => [...new Set(xs)].join(', ');
  const low = (x) => x.charAt(0).toLowerCase() + x.slice(1);
  /* v.cmpOnly(kind) narrows the list to what the buyer filtered (null = everything); v.cmpSub(kind, x) is the second line of a row */
  K.compare = (v, o = {}) => {
    let all = false; const only = (kind) => (!all && v && v.cmpOnly ? v.cmpOnly(kind) : null); const pool = (kind) => { const ids = only(kind); return ids ? itemsOf(kind).filter((x) => ids.has(x.id)) : itemsOf(kind); };
    const subOf = (kind, x, f) => (v && v.cmpSub && v.cmpSub(kind, x)) || f.sub;
    const st = stOf(); if (o.kind) st.kind = o.kind; let side = false; let msg = '';
    if (o.add && !st[st.kind].includes(o.add)) st[st.kind] = [o.add];
    const save = () => DT.keep('kcmp', st); save();
    const el = DT.layer('', { label: T('Compare', 'Comparar'), onClose: () => document.removeEventListener('dt:render', relang) });
    el.dataset.v = v.id; const panel = el.querySelector('.dt-panel'); panel.classList.add('k-panel');
    let lang = DT.lang; const relang = () => { if (DT.lang !== lang) { lang = DT.lang; draw(); } }; document.addEventListener('dt:render', relang);
    const metric = () => { const ms = K.metrics(st.kind); return ms.find((m) => m.k === st.m[st.kind]) || ms[0]; };
    const sorted = (m, xs) => xs.map((x, i) => [x, i, m.get(x)]).sort((a, b) => ((a[2] == null) - (b[2] == null)) || (a[2] == null ? 0 : (b[2] - a[2]) * m.dir) || (a[1] - b[1])).map((x) => x[0]);
    const rows = () => {
      const m = metric(); const xs = sorted(m, pool(st.kind)); const s = scale(m, xs); const win = new Set(winners(m, xs).map((x) => x.id)); const sel = st[st.kind];
      const axis = m.viz !== 'bar' && s ? `<p class="k-axis" aria-hidden="true"><span>${esc(m.fmt(s.a))}</span><span>${esc(m.fmt(s.b))}</span></p>` : '';
      const few = only(st.kind); const total = itemsOf(st.kind).length;
      const cut = few && xs.length < total ? `<p class="dt-small k-only">${esc(st.kind === 'lot' ? T(`Only the ${xs.length} coffees of your search.`, xs.length === 1 ? 'Solo el café de tu búsqueda.' : `Solo los ${xs.length} cafés de tu búsqueda.`) : T(`Only the ${xs.length} farms of your search.`, xs.length === 1 ? 'Solo la finca de tu búsqueda.' : `Solo las ${xs.length} fincas de tu búsqueda.`))} <button type="button" class="dt-link" data-k-all>${esc(st.kind === 'lot' ? T(`Compare all ${total}`, `Comparar los ${total}`) : T(`Compare all ${total}`, `Comparar las ${total}`))}</button></p>` : '';
      return `${cut}<p class="dt-small k-hint">${esc(m.hint)}</p>${axis}<ol class="k-rows">${xs.map((x) => {
        const f = faceOf(st.kind, x); const val = m.get(x); const on = sel.includes(x.id);
        return `<li data-k-row="${esc(x.id)}"><button type="button" class="k-row" data-k-pick="${esc(x.id)}" aria-pressed="${on}">
          <span class="k-ck" aria-hidden="true">${DT.icon('check')}</span><span class="dt-photo k-row__ph">${f.pic}</span>
          <span class="k-row__t"><b>${esc(f.name)}</b><small>${esc(subOf(st.kind, x, f))}</small></span>
          <span class="k-row__v"><b>${val == null ? '—' : esc(m.fmt(val, st.kind === 'farm' ? x : null))}</b>${win.has(x.id) ? `<small class="k-win">${esc(m.win)}</small>` : val == null ? `<small>${esc(T('No coffee today', 'Sin café hoy'))}</small>` : ''}</span>
          ${viz(m, x, s)}</button></li>`;
      }).join('')}</ol>`;
    };
    const chips = () => `<div class="k-ms" role="group" aria-label="${esc(T('What to compare', 'Qué comparar'))}">${K.metrics(st.kind).map((m) => `<button type="button" class="k-m" data-k-m="${m.k}" aria-pressed="${m.k === metric().k}">${K.icon(m.ico)}<span>${esc(m.label)}</span></button>`).join('')}</div>`;
    const foot = () => {
      const n = st[st.kind].length; const lot = st.kind === 'lot';
      return `<p class="dt-small" role="status" data-k-say>${esc(msg || (n < 2 ? (n ? T('Pick one more to see them side by side.', `Elige ${lot ? 'otro' : 'otra'} para ${lot ? 'verlos' : 'verlas'} lado a lado.`) : T(`Tap two ${lot ? 'lots' : 'farms'} to see them side by side.`, `Toca dos ${lot ? 'lotes' : 'fincas'} para ${lot ? 'verlos' : 'verlas'} lado a lado.`)) : T(`${n} picked`, `${n} ${lot ? 'elegidos' : 'elegidas'}`)))}</p>
        <button type="button" class="dt-btn" data-k-side${n < 2 ? ' disabled' : ''}>${K.icon('side')}${esc(T('Side by side', 'Lado a lado'))}</button>`;
    };
    /* side by side: one column each, one line per fact, and what each one stands out for on top */
    const table = () => {
      const kind = st.kind; const xs = st[kind].slice(0, maxSide()).map((id) => (kind === 'lot' ? DT.lot(id) : DT.grower(id))).filter(Boolean);
      const ms = K.metrics(kind); const wins = new Map(xs.map((x) => [x.id, []])); const cell = {};
      ms.forEach((m) => { cell[m.k] = new Set(winners(m, xs).map((x) => x.id)); if (cell[m.k].size === 1) wins.get([...cell[m.k]][0]).push(m); });
      const extra = kind === 'lot' ? [
        ['bag', T('2 lb bag', 'Bolsa de 907 g'), (l) => DT.money(DT.price(l, 'roasted', 's2lb'))], ['cup', T('Tastes like', 'Sabe a'), (l) => DT.notesText(l)],
        ['drop', T('Process', 'Proceso'), (l) => DT.t(l.process)], ['leaf', T('Variety', 'Variedad'), (l) => l.variety], ['crop', T('Harvest', 'Cosecha'), (l) => DT.harvest(l)]
      ] : [
        ['cup', T('Tastes like', 'Sabe a'), (g) => list([].concat(...openOf(g).map((l) => DT.notes(l))).slice(0, 5).map((x, i) => (i ? low(x) : x))) || '—'],
        ['bag', T('Lots today', 'Lotes hoy'), (g) => String(openOf(g).length)], ['drop', T('Process', 'Proceso'), (g) => list(openOf(g).map((l) => DT.t(l.process))) || '—'],
        ['leaf', T('Variety', 'Variedad'), (g) => list(openOf(g).map((l) => l.variety)) || '—'], ['land', T('Size', 'Tamaño'), (g) => `${DT.n(g.hectares)} ha${g.farms ? ` · ${g.farms} ${T('farms', 'fincas')}` : ''}`],
        ['pin', T('Town', 'Municipio'), (g) => DT.town(g.town).name]
      ];
      const line = (ico, label, cells) => `<div class="k-tr" role="row"><span class="k-th" role="rowheader">${K.icon(ico)}${esc(label)}</span>${cells.join('')}</div>`;
      return `<button type="button" class="dt-link k-back" data-k-back>${DT.icon('arrow')}${esc(T('Pick others', 'Elegir otras opciones'))}</button>
        <div class="k-tb" role="table" aria-label="${esc(T('Side by side', 'Lado a lado'))}" style="--c:${xs.length}">
          <div class="k-tr k-tr--h" role="row"><span class="k-th" role="columnheader"><span class="dt-sr">${esc(T('Fact', 'Dato'))}</span></span>${xs.map((x) => { const f = faceOf(kind, x); const w = wins.get(x.id); return `<div class="k-col" role="columnheader"><span class="dt-photo k-col__ph">${f.pic}</span><b>${esc(f.name)}</b><small>${esc(f.sub)}</small>${w.length ? `<span class="k-tags">${w.map((m) => `<span class="k-tagw">${K.icon(m.ico)}${esc(m.win)}</span>`).join('')}</span>` : ''}</div>`; }).join('')}</div>
          ${ms.map((m) => line(m.ico, m.label, xs.map((x) => { const val = m.get(x); const w = cell[m.k].has(x.id); return `<span class="k-td k-td--n${w ? ' is-win' : ''}" role="cell">${val == null ? '—' : esc(m.fmt(val, kind === 'farm' ? x : null))}${w ? `${DT.icon('check')}<span class="dt-sr"> (${esc(m.win)})</span>` : ''}</span>`; }))).join('')}
          ${extra.map(([ico, label, get]) => line(ico, label, xs.map((x) => `<span class="k-td" role="cell">${esc(get(x))}</span>`))).join('')}
          <div class="k-tr k-tr--f" role="row"><span class="k-th" role="rowheader"><span class="dt-sr">${esc(T('Go', 'Ir'))}</span></span>${xs.map((x) => `<span class="k-td" role="cell"><button type="button" class="dt-btn dt-btn--sm" ${kind === 'lot' ? `data-dt-lot="${esc(x.id)}"` : `data-k-go="${esc(x.id)}"`}>${esc(kind === 'lot' ? T('See the lot', 'Ver el lote') : T('See its lots', 'Ver sus lotes'))}<span class="dt-sr">: ${esc(faceOf(kind, x).name)}</span></button></span>`).join('')}</div>
        </div><p class="dt-small k-ex">${DT.exTag()}${esc(T('Sample prices, kilos and scores.', 'Precios, kilos y puntajes de ejemplo.'))}</p>`;
    };
    const body = () => (side ? table() : `${chips()}<div data-k-list>${rows()}</div><p class="dt-small k-ex">${DT.exTag()}${esc(T('Sample prices, kilos and scores.', 'Precios, kilos y puntajes de ejemplo.'))}</p>`);
    const draw = () => {
      panel.innerHTML = `<header class="k-panel__h"><h2 class="dt-title dt-title--sm" id="k-cmp-t">${esc(T('Compare', 'Comparar'))}</h2>
          ${K.sw('data-k-kind', st.kind, [['farm', T('Farms', 'Fincas'), 'farm'], ['lot', v && v.noun ? v.noun(2).replace(/^./, (c) => c.toUpperCase()) : T('Lots', 'Lotes'), 'bag']], T('Compare', 'Comparar'))}
          <button type="button" class="k-x dt-x" data-dt-close aria-label="${esc(T('Close', 'Cerrar'))}">${DT.icon('x')}</button></header>
        <div class="k-panel__b" data-k-body>${body()}</div><footer class="k-panel__f" data-k-foot${side ? ' hidden' : ''}>${foot()}</footer>`;
    };
    const $ = (s) => panel.querySelector(s);
    const tops = () => new Map([...panel.querySelectorAll('[data-k-row]')].map((x) => [x.getAttribute('data-k-row'), x.getBoundingClientRect().top]));
    /* a new measure: the rows travel to their new place */
    const reorder = () => {
      const was = tops(); $('[data-k-list]').innerHTML = rows(); if (I.reduced()) return;
      panel.querySelectorAll('[data-k-row]').forEach((x) => { const d = (was.get(x.getAttribute('data-k-row')) || 0) - x.getBoundingClientRect().top; if (was.size && Math.abs(d) > 1 && x.animate) x.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' }); });
      panel.querySelectorAll('.k-bar>i').forEach((x) => { if (x.animate) x.animate([{ width: '0%' }, { width: x.style.width }], { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)' }); });
    };
    const swap = (cls) => { const b = $('[data-k-body]'); b.innerHTML = body(); b.scrollTop = 0; const ft = $('[data-k-foot]'); ft.hidden = side; ft.innerHTML = foot(); b.classList.remove('k-in', 'k-in--l'); void b.offsetWidth; b.classList.add(cls || 'k-in'); };
    draw();
    panel.addEventListener('click', (e) => {
      const t = e.target.closest('[data-k-kind],[data-k-m],[data-k-pick],[data-k-side],[data-k-back],[data-k-go],[data-k-all]'); if (!t || t.disabled) return;
      if (t.hasAttribute('data-k-all')) { all = true; $('[data-k-list]').innerHTML = rows(); I.focus($('[data-k-pick]')); return; }
      const a = (n) => t.getAttribute(n); msg = '';
      if (a('data-k-kind')) { if (a('data-k-kind') === st.kind) return; st.kind = a('data-k-kind'); side = false; save(); K.swTo($('[data-k-sw]'), 'data-k-kind', st.kind); swap(); return; }
      if (a('data-k-m')) { st.m[st.kind] = a('data-k-m'); save(); panel.querySelectorAll('[data-k-m]').forEach((b) => b.setAttribute('aria-pressed', String(b === t))); reorder(); t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: I.reduced() ? 'auto' : 'smooth' }); return; }
      if (a('data-k-pick')) {
        const id = a('data-k-pick'); let sel = st[st.kind];
        if (sel.includes(id)) sel = sel.filter((x) => x !== id);
        else { sel = sel.concat(id); if (sel.length > maxSide()) { sel = sel.slice(-maxSide()); msg = T(`${maxSide()} at most: the first one was left out.`, `Máximo ${maxSide()}: salió ${st.kind === 'lot' ? 'el primero' : 'la primera'} que elegiste.`); } }
        st[st.kind] = sel; save(); panel.querySelectorAll('[data-k-pick]').forEach((b) => b.setAttribute('aria-pressed', String(sel.includes(b.getAttribute('data-k-pick'))))); $('[data-k-foot]').innerHTML = foot(); return;
      }
      if (t.hasAttribute('data-k-side')) { side = true; swap(); I.focus($('[data-k-back]')); return; }
      if (t.hasAttribute('data-k-back')) { side = false; swap('k-in--l'); I.focus($('[data-k-pick][aria-pressed="true"]') || $('[data-k-pick]')); return; }
      if (a('data-k-go')) { const id = a('data-k-go'); DT.closeLayer(); K.goFarm(v, id); }
    });
    return el;
  };
  /* to a farm's block on the category, from wherever the reader is; a search that hides that farm is cleared first */
  K.goFarm = (v, id) => { if (v._select) { v._select(id); return; } DT.keep('kgo', id); location.hash = `#${v.id}-${DT.lang}`; };

  /* ---------- coming harvests: when each farm picked and when it picks again ---------- */
  const ym = (s) => { const m = /^(\d{4})-(\d{2})/.exec(String(s || '')); return m ? +m[1] * 12 + +m[2] - 1 : null; };
  const month = (n, o) => new Date(Date.UTC(Math.floor(n / 12), n % 12, 15)).toLocaleDateString(DT.lang === 'es' ? 'es-CO' : 'en-US', Object.assign({ timeZone: 'UTC' }, o));
  K.harvests = (v) => {
    const el = DT.layer('', { label: T('Coming harvests', 'Próximas cosechas'), onClose: () => document.removeEventListener('dt:render', relang) });
    el.dataset.v = v.id; const panel = el.querySelector('.dt-panel'); panel.classList.add('k-panel');
    let lang = DT.lang; const relang = () => { if (DT.lang !== lang) { lang = DT.lang; draw(); } }; document.addEventListener('dt:render', relang);
    const draw = () => {
      const all = DT.lots.map((l) => ym(DT.isNext(l) ? l.expected : l.harvested)).filter((x) => x != null); const now = ym(D.asOf); const a = Math.min(...all, now); const b = Math.max(...all, now); const at = (n) => (((n - a + 0.5) / (b - a + 1)) * 100).toFixed(1);
      const nextOf = (g) => DT.lotsOf(g.id).filter((l) => DT.isNext(l) && ym(l.expected) != null).sort((x, y) => ym(x.expected) - ym(y.expected));
      const gs = I.order().map((g, i) => [g, i, nextOf(g)]).sort((x, y) => ((x[2].length ? ym(x[2][0].expected) : 1e9) - (y[2].length ? ym(y[2][0].expected) : 1e9)) || (x[1] - y[1]));
      const ticks = []; for (let n = a; n <= b; n += 3) if (Math.abs(n - now) > 1) ticks.push(n);
      const row = ([g, , nx]) => {
        const by = {}; DT.lotsOf(g.id).forEach((l) => { const n = ym(DT.isNext(l) ? l.expected : l.harvested); if (n == null) return; const k = DT.isNext(l) ? 'next' : DT.isOpen(l) ? 'open' : 'sold'; const rank = { open: 3, next: 2, sold: 1 }; if (!by[n] || rank[k] > rank[by[n]]) by[n] = k; });
        const got = openOf(g).map((l) => ym(l.harvested)).filter((x) => x != null); const from = Math.min(...got); const to = Math.max(...got); const long = { month: 'long' };
        const had = got.length ? T(`Today it sells coffee picked in ${from === to ? month(from, long) : `${month(from, long)} to ${month(to, long)}`}.`, `Hoy vende café recogido ${from === to ? `en ${month(from, long)}` : `entre ${month(from, long)} y ${month(to, long)}`}.`) : T('No coffee available today.', 'Sin café disponible hoy.');
        return `<li class="k-hv"><div class="k-hv__h"><span class="dt-photo k-row__ph">${I.photo(g, 'farm', { sizes: '96px', sm: true })}</span><div><b>${esc(g.name)}</b><small>${esc(had)}</small></div></div>
          <div class="k-track" aria-hidden="true"><i class="k-track__now" style="left:${at(now)}%"></i>${Object.keys(by).map((n) => `<i class="k-hd k-hd--${by[n]}" style="left:${at(+n)}%"></i>`).join('')}</div>
          ${nx.length ? nx.map((l) => `<div class="k-hv__n"><p><b>${esc(DT.lotTitle(l))}</b><small>${esc(T(`Expected in ${month(ym(l.expected), { month: 'long', year: 'numeric' })}`, `Se espera en ${month(ym(l.expected), { month: 'long', year: 'numeric' })}`))}</small></p>${DT.alertBtn(l)}</div>`).join('') : `<div class="k-hv__n"><p><small>${esc(T('It has not listed its next harvest yet.', 'Aún no ha publicado su próxima cosecha.'))}</small></p>${DT.followBtn(g.id)}</div>`}</li>`;
      };
      panel.innerHTML = `<header class="k-panel__h"><h2 class="dt-title dt-title--sm">${esc(T('Coming harvests', 'Próximas cosechas'))}</h2><button type="button" class="k-x dt-x" data-dt-close aria-label="${esc(T('Close', 'Cerrar'))}">${DT.icon('x')}</button></header>
        <div class="k-panel__b"><p class="dt-small k-hint">${esc(T('When each farm picked the coffee it sells today, and when it expects to pick again.', 'Cuándo recogió cada finca el café que vende hoy y cuándo espera volver a cosechar.'))}</p>
          <ul class="k-leg"><li><i class="k-hd k-hd--open"></i>${esc(T('Available today', 'Disponible hoy'))}</li><li><i class="k-hd k-hd--sold"></i>${esc(T('Sold out', 'Agotado'))}</li><li><i class="k-hd k-hd--next"></i>${esc(T('Next harvest', 'Próxima cosecha'))}</li></ul>
          <p class="k-months" aria-hidden="true">${ticks.map((n) => `<span style="left:${at(n)}%">${esc(month(n, { month: 'short' }).replace('.', ''))}</span>`).join('')}<span class="is-now" style="left:${at(now)}%">${esc(T('Today', 'Hoy'))}</span></p>
          <ol class="k-hvs">${gs.map(row).join('')}</ol>
          <p class="dt-small k-ex">${DT.exTag()}${esc(T('Sample dates. The weather can move a harvest by several weeks.', 'Fechas de ejemplo. El clima puede correr una cosecha varias semanas.'))}</p></div>`;
    };
    draw(); return el;
  };
  K.open = (v, tool, o = {}) => (tool === 'crop' ? K.harvests(v) : K.compare(v, { kind: tool, add: o.add }));
  K.kit = () => {
    const b = (k, ico, t, d) => `<button type="button" class="k-tool" data-k-tool="${k}"><span class="k-tool__i">${K.icon(ico)}</span><span class="k-tool__t"><b>${esc(t)}</b><small>${esc(d)}</small></span></button>`;
    return `<div class="k-kit" role="group" aria-label="${esc(T('Compare before you choose', 'Compara antes de elegir'))}"><p class="dt-label" aria-hidden="true">${esc(T('Compare before you choose', 'Compara antes de elegir'))}</p><div class="k-kit__r">
      ${b('farm', 'cfarm', T('Compare farms', 'Comparar fincas'), T('Price, kilos, altitude and how soon they confirm', 'Precio, kilos, altura y quién confirma antes'))}
      ${b('lot', 'clot', T('Compare lots', 'Comparar lotes'), T('Roasted, green, score and taste, side by side', 'Tostado, verde, puntaje y sabor, lado a lado'))}
      ${b('crop', 'crop', T('Coming harvests', 'Próximas cosechas'), T('What is there today and when there is more', 'Lo que hay hoy y cuándo vuelve a haber'))}</div></div>`;
  };

  /* ---------- a farm at a glance ---------- */
  K.facts = (g) => { const h = hours(g); return `<dl class="k-facts"><div>${K.icon('alt')}<dt>${esc(T('Altitude', 'Altura'))}</dt><dd>${esc(DT.galt(g))}</dd></div><div>${K.icon('land')}<dt>${esc(T('Size', 'Tamaño'))}</dt><dd>${esc(`${DT.n(g.hectares)} ha`)}</dd></div><div>${K.icon('clock')}<dt>${esc(T('Confirms in', 'Confirma en'))}</dt><dd>${h == null ? '—' : `${h} h`}</dd></div></dl>`; };
  /* the card that opens the farm's own page: it replaces the folded «Conoce Finca…» */
  K.card = (g, view) => {
    const p = K.posts(g)[0]; const who = DT.t(g.person);
    /* «Familia de…» reads «Conoce a la familia de…»; a group is «los asociados» */
    const meet = view !== 'grower' ? T(`Meet ${g.name}`, `Conoce ${g.name}`) : T(`Meet ${/^the /i.test(who) ? low(who) : `the ${who}`}`, `Conoce a ${/^familia/i.test(who) ? 'la ' : /^asociad/i.test(who) ? 'los ' : ''}${low(who)}`);
    return `<a class="k-card" href="${DT.farmHref(g.id)}"><span class="dt-photo k-card__ph">${DT.pic(p ? p.img : g.cover, '', { sizes: '96px' })}</span><span class="k-card__t"><b>${esc(meet)}</b><small>${p ? `${K.icon('book')}<span>${esc(T('Latest:', 'Lo último:'))} ${esc(DT.t(p.t))}</span>` : esc(T('Its story and its people', 'Su historia y su gente'))}</small></span>${DT.icon('arrow', 'k-card__go')}</a>`;
  };

  /* ---------- the journal: sample entries, short, one photo each ---------- */
  const KIND = { pick: ['leaf', { en: 'Harvest', es: 'Cosecha' }], proc: ['drop', { en: 'Processing', es: 'Beneficio' }], cup: ['cup', { en: 'In the cup', es: 'En taza' }], farm: ['farm', { en: 'On the farm', es: 'En la finca' }], ship: ['truck', { en: 'Shipping', es: 'Despacho' }] };
  const POSTS = {
    miraflores: [
      { id: 'tres-pasadas', d: '2026-12-10', k: 'pick', img: 'harvest-pair', t: { en: 'Three passes over the same tree', es: 'Tres pasadas a la misma mata' },
        lead: { en: 'Green, half-ripe and ripe cherries grow on the same branch. Only the ripe ones are picked, so the picker has to come back.', es: 'En una misma rama hay granos verdes, pintones y maduros. Solo se recoge el maduro, así que toca volver.' },
        body: { en: ['Picking everything at once would be faster, but an unripe cherry leaves a harsh taste that no roast can hide.', 'That is why a lot takes weeks to complete, and why each one has its own date and its own kilos.'], es: ['Recoger todo de una vez sería más rápido, pero un grano verde deja un sabor áspero que ningún tueste tapa.', 'Por eso un lote tarda semanas en completarse, y por eso cada uno tiene su fecha y sus kilos.'] } },
      { id: 'al-costal', d: '2026-11-22', k: 'proc', img: 'green-basket', t: { en: 'From the drying bed to the sack', es: 'Del secadero al costal' },
        lead: { en: 'Coffee does not leave the farm until it is fully dry. This is how you know the day has come to bag it.', es: 'El café no sale de la finca hasta que está bien seco. Así se sabe que llegó el día de empacar.' },
        body: { en: ['It is turned several times a day and covered when it looks like rain.', 'Once it is even, it is bagged and weighed. Those are the kilos you see on this page.'], es: ['Se mueve varias veces al día y se tapa cuando amenaza lluvia.', 'Cuando está parejo, se empaca y se pesa. Esos son los kilos que ves en esta página.'] } },
      { id: 'la-altura', d: '2026-10-30', k: 'farm', img: 'grower-dusk', t: { en: 'What changes with altitude', es: 'Lo que cambia con la altura' },
        lead: { en: 'From the lowest plot to the highest there are about 150 metres. The harvest does not arrive at the same time.', es: 'Del lote más bajo al más alto hay unos 150 metros. La cosecha no llega al mismo tiempo.' },
        body: { en: ['Down below it is warmer and the cherry ripens first. Up high it takes longer.', 'Knowing it helps to organise the picking and to keep each lot separate.'], es: ['Abajo hace más calor y el grano madura primero. Arriba se demora más.', 'Saberlo ayuda a organizar la recogida y a no mezclar los lotes.'] } }
    ],
    'villa-betulia': [
      { id: 'secado-lento', d: '2026-12-05', k: 'proc', img: 'green-basket', t: { en: 'Why we dry it slowly', es: 'Por qué secamos despacio' },
        lead: { en: 'A few more days of shade and patience: that is where the chocolate and the sweetness of this Caturra come from.', es: 'Unos días más de sombra y paciencia: de ahí salen el chocolate y el dulzor de este Caturra.' },
        body: { en: ['With too much sun the bean dries outside and stays damp inside. It looks ready, but it is not.', 'In thin layers and with moving air it dries evenly and keeps its flavour for longer.'], es: ['Con mucho sol el grano se seca por fuera y queda húmedo por dentro. Parece listo, pero no lo está.', 'En capas delgadas y con aire se seca parejo y guarda el sabor por más tiempo.'] } },
      { id: 'bajo-sombra', d: '2026-11-12', k: 'farm', img: 'green-mist', t: { en: 'Caturra under the shade', es: 'Caturra bajo sombra' },
        lead: { en: 'The taller trees are not there to look pretty: they cool the plot and feed the soil.', es: 'Los árboles altos no están de adorno: refrescan el lote y alimentan el suelo.' },
        body: { en: ['With shade the cherry ripens more calmly and the soil keeps its moisture in the dry months.'], es: ['Con sombra el grano madura con más calma y el suelo guarda humedad en los meses secos.'] } }
    ],
    'el-mirador': [
      { id: 'tueste-pink', d: '2026-12-02', k: 'cup', img: 'roaster-hand', t: { en: 'A gentle roast for the Pink Bourbon', es: 'Un tueste suave para el Pink Bourbon' },
        lead: { en: 'Rose, peach and panela: with a dark roast, all of that is lost.', es: 'Rosa, durazno y panela: con un tueste oscuro, todo eso se pierde.' },
        body: { en: ['We ask for a light to medium roast, so that the flowers arrive in the cup.', 'If you buy it green, start with small batches and taste.'], es: ['Pedimos un tueste claro a medio, para que las flores lleguen a la taza.', 'Si lo compras en verde, empieza con tandas pequeñas y ve probando.'] } },
      { id: 'cerca-del-filo', d: '2026-11-05', k: 'pick', img: 'huila-dusk', t: { en: 'Picking close to the ridge', es: 'Recoger cerca del filo' },
        lead: { en: 'Up here the mist arrives early. Picking starts as soon as the leaves are dry.', es: 'Aquí arriba la niebla baja temprano. Se empieza a recoger apenas se seca la hoja.' },
        body: { en: ['The slope is steep and the bucket weighs, so the work goes slowly and in short stretches.'], es: ['La loma es pendiente y el canasto pesa, así que se trabaja despacio y por tramos.'] } }
    ],
    'la-esperanza': [
      { id: 'mitaca', d: '2026-12-09', k: 'pick', img: 'valley', t: { en: 'The fly crop is here', es: 'Llegó la mitaca' },
        lead: { en: 'It is the second harvest of the year, the small one. It gives less coffee, but it arrives when almost no one has any.', es: 'Es la segunda cosecha del año, la pequeña. Da menos café, pero llega cuando casi nadie tiene.' },
        body: { en: ['This time it is a washed Caturra: caramel, orange and almond.', 'It is already on this page with its price and its kilos.'], es: ['Esta vez es un Caturra lavado: caramelo, naranja y almendra.', 'Ya está en esta página con su precio y sus kilos.'] } },
      { id: 'bourbon-redondo', d: '2026-11-18', k: 'cup', img: 'roaster-drum', t: { en: 'A round Bourbon', es: 'Un Bourbon redondo' },
        lead: { en: 'Brown sugar, plum and milk chocolate. The coffee we serve to visitors.', es: 'Azúcar morena, ciruela y chocolate con leche. El café que servimos a las visitas.' },
        body: { en: ['It comes from the old trees the family decided to keep.'], es: ['Sale de las matas viejas que la familia decidió conservar.'] } }
    ],
    'los-naranjos': [
      { id: 'seis-fincas', d: '2026-12-08', k: 'proc', img: 'sorting-hands', t: { en: 'Six farms, one wet mill', es: 'Seis fincas, un solo beneficiadero' },
        lead: { en: 'Each farm brings its cherries and all of them are sorted at the same table.', es: 'Cada finca trae su cereza y toda se escoge en la misma mesa.' },
        body: { en: ['Sorting together keeps the lot even and lets us fill whole boxes for cafés.', 'What each farm brings is weighed and written down separately.'], es: ['Escoger juntos mantiene parejo el lote y permite llenar cajas completas para cafeterías.', 'Lo que trae cada finca se pesa y se anota aparte.'] } },
      { id: 'gesha-60', d: '2026-10-21', k: 'farm', img: 'mountains', t: { en: 'Sixty kilos of Gesha', es: 'Sesenta kilos de Gesha' },
        lead: { en: 'It is the highest and the smallest lot of the group. That is why it runs out first.', es: 'Es el lote más alto y más pequeño del grupo. Por eso se acaba primero.' },
        body: { en: ['It grows at 1,950 metres and is dried in the cherry: jasmine, bergamot and mango.'], es: ['Crece a 1.950 metros y se seca en cereza: jazmín, bergamota y mango.'] } }
    ]
  };
  K.posts = (g) => POSTS[String(g.id).replace(/~.*/, '')] || [];
  const day = (d, o) => new Date(`${d}T12:00:00Z`).toLocaleDateString(DT.lang === 'es' ? 'es-CO' : 'en-US', Object.assign({ timeZone: 'UTC', day: 'numeric', month: 'long' }, o));
  const kindTag = (p) => `<span class="k-kind">${K.icon(KIND[p.k][0])}${esc(DT.t(KIND[p.k][1]))}</span>`;
  /* the latest entry of each farm, at the end of the category */
  K.news = () => {
    const xs = DT.growers.map((g) => [g, K.posts(g)[0]]).filter((x) => x[1]).sort((a, b) => (a[1].d < b[1].d ? 1 : -1)).slice(0, 5);
    return `<section class="dt-sec k-news" aria-labelledby="k-news-t"><div class="dt-wrap--wide"><div class="k-news__h"><div><p class="dt-eyebrow">${esc(T('The farms’ journal', 'La bitácora de las fincas'))}</p><h2 class="dt-title dt-title--md" id="k-news-t">${esc(T('What is happening on the farms', 'En qué andan las fincas'))}</h2></div><p class="dt-small">${DT.exTag(T('Sample entries', 'Entradas de ejemplo'))}</p></div>
      <ul class="dt-scroller k-news__r">${xs.map(([g, p]) => `<li><a class="k-post" href="${DT.farmHref(g.id, p.id)}"><span class="dt-photo k-post__ph">${DT.pic(p.img, '', { sizes: '(max-width:767px) 250px, 280px' })}</span>${kindTag(p)}<b>${esc(DT.t(p.t))}</b><small>${esc(g.name)} · ${esc(day(p.d))}</small></a></li>`).join('')}</ul></div></section>`;
  };

  /* ---------- the farm's own page ---------- */
  K.page = (v, g, post) => {
    const view = I.view(v); const home = `#${v.id}-${DT.lang}`; const town = DT.town(g.town).name; const ps = K.posts(g); const f = I.face(g, 'grower');
    const hero = DT.hero({ img: g.cover || g.photo, alt: g.coverAlt, pretitle: { en: `${town}, Huila · ${DT.galt(g)}`, es: `${town}, Huila · ${DT.galt(g)}` }, btn: v.cafe ? { en: 'See its coffees', es: 'Ver sus cafés' } : null }).replace(/<h1 class="banner-title">[^<]*<\/h1>/, () => `<h1 class="banner-title" id="k-pg-t" tabindex="-1">${esc(g.name)}</h1>`);
    const entry = (p) => `<article class="k-ent" id="k-p-${esc(p.id)}" aria-labelledby="k-p-${esc(p.id)}-t"><span class="dt-photo k-ent__ph">${DT.pic(p.img, '', { sizes: '(max-width:767px) 100vw, 420px' })}</span><div class="k-ent__t"><p class="k-ent__m">${kindTag(p)}<time datetime="${esc(p.d)}">${esc(day(p.d, { year: 'numeric' }))}</time></p><h3 class="dt-title dt-title--sm" id="k-p-${esc(p.id)}-t" tabindex="-1">${esc(DT.t(p.t))}</h3><p class="dt-text">${esc(DT.t(p.lead))}</p>
      <details class="k-ent__d"${p.id === post ? ' open' : ''}><summary><span class="k-ent__a">${esc(T('Keep reading', 'Seguir leyendo'))}</span><span class="k-ent__b">${esc(T('Read less', 'Leer menos'))}</span>${DT.icon('chevd')}</summary><div>${DT.t(p.body).map((x) => `<p class="dt-text">${esc(x)}</p>`).join('')}</div></details></div></article>`;
    const rest = I.order().filter((x) => x.id !== g.id).slice(0, 6);
    const body = `<section class="dt-sec k-pg"><div class="dt-wrap--wide">
        <a class="dt-link k-pg__back" href="${home}">${DT.icon('arrow')}${esc(T('All the farms', 'Todas las fincas'))}</a>
        <div class="k-pg__who"><span class="dt-photo k-pg__ph">${f.img ? DT.pic(f.img, f.alt, { eager: true, sizes: '(max-width:767px) 100vw, 380px' }) : v.noFace ? v.noFace(g) : I.nopic(g)}</span>
          <div class="k-pg__t"><p class="dt-label">${esc(DT.t(g.who))}</p><h2 class="dt-title dt-title--md">${esc(T('Who works it', 'Quién la trabaja'))}</h2><p class="dt-text">${esc(DT.t(g.story))}</p>${I.quote(g)}${I.storyNote(g)}${K.facts(g)}${I.follow(g, 'dt-btn dt-btn--sm')}</div></div>
      </div></section>
      <section class="dt-sec" aria-label="${esc(T('Its coffee today', 'Su café de hoy'))}"><div class="dt-wrap--wide k-pg__lots">${v.pageLots ? v.pageLots(g) : `${I.lotsHead(g, { note: false, title: T('What it has today', 'Lo que tiene hoy') })}${I.prods(g, {})}${I.priceNote()}`}</div></section>
      <section class="dt-sec k-pg__j" aria-labelledby="k-pg-j"><div class="dt-wrap--wide"><p class="dt-eyebrow">${esc(T('Journal', 'Bitácora'))}</p><h2 class="dt-title dt-title--md" id="k-pg-j">${esc(T(`News from ${g.name}`, `Lo que cuenta ${g.name}`))}</h2>
        <p class="dt-small k-pg__ex">${DT.exTag(g.real ? T('Text to confirm', 'Texto por confirmar') : T('Sample entries', 'Entradas de ejemplo'))}${esc(g.real ? T('Sample texts and photos, to be replaced by what the family sends.', 'Textos y fotos de muestra: se cambian por lo que mande la familia.') : T('Sample texts and photos, to be replaced by what the farm sends.', 'Textos y fotos de muestra: se cambian por lo que mande la finca.'))}</p>
        <div class="k-ents">${ps.map(entry).join('')}</div></div></section>
      <section class="dt-sec" aria-labelledby="k-pg-o"><div class="dt-wrap--wide"><h2 class="dt-title dt-title--sm" id="k-pg-o">${esc(T('Other farms', 'Otras fincas'))}</h2><ul class="dt-scroller k-pg__o">${rest.map((x) => `<li><a class="k-oth" href="${DT.farmHref(x.id)}"><span class="dt-photo">${I.photo(x, view, { sizes: '160px' })}</span><b>${esc(x.name)}</b><small>${esc(I.lines(x)[0])}</small></a></li>`).join('')}</ul></div></section>`;
    return { hero, body };
  };
  K.land = (root, post, focus) => {
    const p = post && root.querySelector(`#k-p-${CSS.escape(post)}`);
    if (p) { DT.jump(p.getBoundingClientRect().top + window.scrollY - I.headH() - 16); I.focus(p.querySelector('h3')); return; }
    if (focus) I.focus(document.getElementById('k-pg-t'));
  };

  /* ---------- styles ---------- */
  K.css = `
/* the switch */
.V .k-sw{position:relative;display:grid;grid-template-columns:1fr 1fr;padding:3px;border:1px solid var(--line-2);border-radius:999px;background:var(--paper);isolation:isolate}
.V .k-sw__t{position:absolute;z-index:-1;top:3px;bottom:3px;left:3px;width:calc((100% - 6px) / 2);border-radius:999px;background:var(--ink);transform:translateX(calc(var(--at,0) * 100%))}
.V .k-sw>button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-width:0;height:38px;padding:0 14px;border-radius:999px;font:500 13px/1 Poppins,sans-serif;color:var(--ink-2);white-space:nowrap}
.V .k-sw>button::after{content:"";position:absolute;left:0;right:0;top:50%;height:46px;transform:translateY(-50%)}
.V .k-sw>button[aria-pressed=true]{color:#fff}
.V .k-sw__i{width:20px;height:20px;overflow:visible}
.V .k-sw--big>button{height:42px;padding:0 18px;font-size:13.5px}
.V .k-sw--big .k-sw__i{width:22px;height:22px}
.V .k-house,.V .k-hill{stroke-dasharray:1}
.V .k-hat{transform-box:fill-box;transform-origin:50% 100%}
@media (prefers-reduced-motion:no-preference){
  .V .k-sw__t{transition:transform .4s cubic-bezier(.3,1.12,.4,1)}
  .V .k-sw>button{transition:color .25s}
  .V .is-in .k-house{animation:k-draw .55s .08s ease-out both}
  .V .is-in .k-hill{animation:k-draw .5s .22s ease-out both}
  .V .is-in .k-sun{animation:k-rise .55s .18s cubic-bezier(.2,.9,.3,1.3) both}
  .V .is-in .k-hat{animation:k-hat .7s .06s cubic-bezier(.3,1.2,.4,1) both}
  /* the portraits turn over and the farms fade in when the view changes */
  .V.is-swap .x-row .dt-tile{animation:k-flip .5s cubic-bezier(.2,.7,.2,1) both}
  .V.is-swap .x-row .dt-tile:nth-child(2){animation-delay:.05s}.V.is-swap .x-row .dt-tile:nth-child(3){animation-delay:.1s}.V.is-swap .x-row .dt-tile:nth-child(4){animation-delay:.15s}.V.is-swap .x-row .dt-tile:nth-child(n+5){animation-delay:.2s}
  .V.is-swap .dt-phead .dt-title,.V.is-swap .x-cover{animation:k-fade .5s ease both}
  .V .k-panel__b.k-in{animation:k-inr .3s ease both}.V .k-panel__b.k-in--l{animation:k-inl .3s ease both}
  .V .k-fp:not([hidden]){animation:k-fade .22s ease both}
}
@keyframes k-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes k-rise{from{transform:translateY(9px);opacity:0}to{transform:none;opacity:1}}
@keyframes k-hat{0%{transform:translateY(-7px) rotate(-16deg)}55%{transform:translateY(1px) rotate(5deg)}100%{transform:none}}
@keyframes k-flip{from{transform:perspective(700px) rotateY(62deg);opacity:0}to{transform:perspective(700px) rotateY(0);opacity:1}}
@keyframes k-fade{from{opacity:0}to{opacity:1}}
@keyframes k-inr{from{transform:translateX(18px);opacity:0}to{transform:none;opacity:1}}
@keyframes k-inl{from{transform:translateX(-18px);opacity:0}to{transform:none;opacity:1}}
@keyframes k-up{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
/* small portraits have no room for the «to come» tag over the name */
.V .x-row .dt-nopic__t{display:none}
.V .x-row .dt-nopic{justify-content:flex-start;padding:12px 0 0}
.V .x-row .dt-nopic svg{width:36%;max-width:64px}
/* filters */
.V .k-find .dt-find__q{max-width:none;flex:1 1 220px}
.V .k-x{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;color:var(--ink);background:var(--paper)}
.V .k-dim{position:fixed;inset:0;z-index:2147482990;background:rgba(22,21,19,.5)}
.V .k-fp{display:block;padding:0}
.V .k-fp__h{display:none}
.V .k-fp__b{display:grid;grid-template-columns:repeat(3,minmax(0,auto));justify-content:space-between;gap:20px 32px;padding:20px 22px 6px}
.V .k-fp .dt-find__g legend{display:flex;align-items:center;gap:7px;color:var(--ink-2)}
.V .k-fp .dt-find__g legend .dt-ico{width:16px;height:16px;color:var(--copper)}
.V .k-opt{gap:7px;padding:0 13px}
.V .k-opt .dt-ico{width:17px;height:17px}
.V .k-opt__n{font-size:12px;font-weight:400;color:var(--ink-3);font-variant-numeric:tabular-nums}
.V .k-opt[aria-pressed=true] .k-opt__n{color:rgba(255,255,255,.8)}
.V .k-opt:disabled{opacity:.42;cursor:default;border-color:var(--line)}
.V .k-now{align-self:start;display:flex;align-items:center;justify-content:space-between;gap:18px;min-height:52px;text-align:left}
.V .k-now b{display:block;font:500 14px/1.35 Poppins,sans-serif;color:var(--ink)}
.V .k-now small{display:block;margin-top:2px;font:400 12.5px/1.4 Poppins,sans-serif;color:var(--ink-3)}
.V .k-now__s{flex:none;width:46px;height:28px;padding:3px;border-radius:999px;background:rgba(22,21,19,.34);transition:background .2s}
.V .k-now__s i{display:block;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .24s cubic-bezier(.34,1.3,.5,1)}
.V .k-now[aria-pressed=true] .k-now__s{background:var(--ink)}
.V .k-now[aria-pressed=true] .k-now__s i{transform:translateX(18px)}
.V .k-fp__f{display:flex;align-items:center;justify-content:flex-end;gap:20px;padding:12px 22px 18px}
.V .k-fp__f .dt-btn{height:44px}
.V .k-fp__f .dt-link{flex:none;min-height:44px;white-space:nowrap}
.V .k-fp__f .dt-link:disabled{opacity:.4;cursor:default}
/* the three tools */
.V .k-kit{margin-top:22px}
.V .k-kit__r{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:10px}
.V .k-tool{display:flex;align-items:center;gap:14px;min-width:0;padding:14px 16px;border:1px solid var(--line-2);border-radius:16px;background:#fff;text-align:left;transition:border-color .2s,transform .15s}
.V .k-tool:hover{border-color:var(--ink)}
.V .k-tool:active{transform:scale(.98)}
.V .k-tool__i{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:var(--cream);color:var(--brown)}
.V .k-tool__i .dt-ico{width:24px;height:24px}
.V .k-tool b{display:block;font:500 14px/1.3 Poppins,sans-serif;color:var(--ink)}
.V .k-tool small{display:block;margin-top:2px;font:400 12.5px/1.4 Poppins,sans-serif;color:var(--ink-3)}
/* a farm at a glance, and the card to its page */
.V .k-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.V .k-facts>div{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;column-gap:6px;align-content:start}
.V .k-facts .dt-ico{width:16px;height:16px;color:var(--copper)}
.V .k-facts dt{font:400 12px/1.4 Poppins,sans-serif;color:var(--ink-3);white-space:nowrap}
.V .k-facts dd{grid-column:1/-1;margin-top:2px;font:500 13px/1.35 Poppins,sans-serif;color:var(--ink);font-variant-numeric:tabular-nums}
.V .k-card{display:grid;grid-template-columns:64px minmax(0,1fr) auto;align-items:center;gap:14px;padding:10px 14px 10px 10px;border-radius:16px;background:var(--cream);color:var(--ink);transition:background .2s}
.V .k-card:hover{background:#fbe4cd}
.V .k-card__ph{width:64px;height:64px;border-radius:12px}
.V .k-card__t{min-width:0}
.V .k-card b{display:block;font:500 14.5px/1.3 Poppins,sans-serif;text-wrap:balance}
.V .k-card small{display:flex;align-items:flex-start;gap:6px;margin-top:4px;font:400 12.5px/1.4 Poppins,sans-serif;color:var(--brown)}
.V .k-card small .dt-ico{width:15px;height:15px;margin-top:1px}
.V .k-card__go{width:20px;height:20px}
@media (prefers-reduced-motion:no-preference){.V .k-card__go{transition:transform .2s}.V .k-card:hover .k-card__go{transform:translateX(4px)}}
.V .k-cmpb{position:absolute;top:12px;right:12px;z-index:1;display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 13px 0 10px;border-radius:999px;background:rgba(255,255,255,.94);color:var(--ink);font:500 12.5px/1 Poppins,sans-serif}
.V .k-cmpb::after{content:"";position:absolute;inset:-5px}
.V .k-cmpb:hover{background:#fff}
/* panels */
.V .k-panel{display:flex;flex-direction:column;overflow:hidden;max-width:820px}
.V .k-panel__h{flex:none;display:flex;align-items:center;min-height:68px;gap:12px 20px;padding:16px 68px 14px 24px;border-bottom:1px solid var(--line)}
.V .k-panel__h .k-sw{min-width:240px}
.V .k-panel__h .dt-x{top:12px;right:14px;box-shadow:none;background:var(--paper)}
.V .k-panel__b{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;padding:16px 24px 22px}
.V .k-panel__f{flex:none;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 24px;border-top:1px solid var(--line);background:#fff}
.V .k-panel__f .dt-btn{height:46px;padding:0 18px}
.V .k-panel__f .dt-btn:disabled{opacity:.38;cursor:default}
.V .k-ms{display:flex;gap:8px;margin:0 -24px;padding:2px 24px;overflow-x:auto;scrollbar-width:none}
.V .k-ms::-webkit-scrollbar{display:none}
.V .k-m{flex:none;display:inline-flex;align-items:center;gap:7px;height:44px;padding:0 15px 0 12px;border:1px solid var(--line-2);border-radius:999px;background:#fff;font:500 13px/1 Poppins,sans-serif;color:var(--ink-2);white-space:nowrap;transition:background .2s,color .2s,border-color .2s}
.V .k-m[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#fff}
.V .k-hint{margin-top:14px}
.V .k-axis{display:flex;justify-content:space-between;margin:12px 12px -2px 114px;font:400 12px/1.3 Poppins,sans-serif;color:var(--ink-3);font-variant-numeric:tabular-nums}
.V .k-rows{margin-top:10px;display:grid;gap:6px}
.V .k-row{display:grid;grid-template-columns:26px 52px minmax(0,1fr) auto;align-items:center;gap:0 12px;width:100%;padding:10px 12px;border:1px solid transparent;border-radius:14px;text-align:left;transition:background .2s,border-color .2s}
.V .k-row:hover{background:var(--paper)}
.V .k-row[aria-pressed=true]{background:var(--cream);border-color:rgba(156,91,59,.4)}
.V .k-ck{grid-row:1/3;display:grid;place-items:center;width:24px;height:24px;border:1.5px solid var(--ink-4);border-radius:50%;color:transparent}
.V .k-ck .dt-ico{width:14px;height:14px;stroke-width:2.4}
.V .k-row[aria-pressed=true] .k-ck{background:var(--ink);border-color:var(--ink);color:#fff}
.V .k-row__ph{width:52px;height:52px;border-radius:12px}
.V .k-row .k-row__ph{grid-row:1/3}
.V .k-row__t{min-width:0}
.V .k-row__t b,.V .k-row__v b{display:block;font:500 14px/1.3 Poppins,sans-serif;color:var(--ink)}
.V .k-row__t small,.V .k-row__v small{display:block;font:400 12.5px/1.4 Poppins,sans-serif;color:var(--ink-3)}
.V .k-row__v{text-align:right}
.V .k-row__v b{font-weight:600;font-variant-numeric:tabular-nums}
.V .k-row__v .k-win{color:var(--copper);font-weight:500}
.V .k-bar,.V .k-scale{grid-column:3/5;position:relative;display:block;height:6px;margin-top:8px}
.V .k-bar{border-radius:0 4px 4px 0}
.V .k-bar>i{display:block;height:100%;min-width:3px;border-radius:0 4px 4px 0;background:var(--copper)}
.V .k-scale::before{content:"";position:absolute;left:0;right:0;top:2px;height:2px;border-radius:2px;background:var(--line-2)}
.V .k-seg{position:absolute;top:0;height:6px;border-radius:4px;background:rgba(156,91,59,.42)}
.V .k-pt{position:absolute;top:-3px;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:var(--copper);box-shadow:0 0 0 2px #fff}
.V .k-ex{margin-top:16px}
.V .k-pg__j .dt-eyebrow{margin-bottom:8px}
.V .k-back{display:inline-flex;align-items:center;gap:6px;min-height:44px}
.V .k-back .dt-ico{width:16px;height:16px;transform:rotate(180deg)}
.V .k-tr{display:grid;grid-template-columns:150px repeat(var(--c),minmax(0,1fr));gap:0 12px;align-items:center;padding:4px 0;border-bottom:1px solid var(--line)}
.V .k-tr--h{align-items:start;padding-bottom:14px}.V .k-tr--f{border:0;padding-top:12px}
.V .k-th{display:flex;align-items:center;gap:7px;font:400 13px/1.35 Poppins,sans-serif;color:var(--ink-3)}
.V .k-th .dt-ico{width:16px;height:16px;color:var(--copper)}
.V .k-col{min-width:0}
.V .k-col__ph{display:block;aspect-ratio:4/3;margin-bottom:10px;border-radius:14px}
.V .k-col>b{display:block;font:500 14.5px/1.3 Poppins,sans-serif}
.V .k-col>small{display:block;font:400 12.5px/1.4 Poppins,sans-serif;color:var(--ink-3)}
.V .k-tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
.V .k-tagw{display:inline-flex;align-items:center;gap:5px;min-height:26px;padding:3px 9px 3px 7px;border-radius:999px;background:var(--cream);color:var(--brown);font:500 12px/1.25 Poppins,sans-serif}
.V .k-tagw .dt-ico{width:14px;height:14px}
.V .k-td{display:flex;align-items:center;gap:6px;min-width:0;min-height:40px;padding:6px 10px;border-radius:10px;font:400 13.5px/1.4 Poppins,sans-serif;color:var(--ink);overflow-wrap:anywhere}
.V .k-td--n{font-weight:500;font-variant-numeric:tabular-nums}
.V .k-td.is-win{background:var(--cream);font-weight:600}
.V .k-td .dt-ico{width:15px;height:15px;color:var(--copper);stroke-width:2.2}
.V .k-tr--f .k-td{padding:0}.V .k-tr--f .dt-btn{width:100%}
/* harvests */
.V .k-leg{display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:12px;font:400 12.5px/1.4 Poppins,sans-serif;color:var(--ink-2)}
.V .k-leg li{display:inline-flex;align-items:center;gap:8px}
.V .k-hd{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:var(--copper);box-shadow:0 0 0 2px #fff}
.V .k-leg .k-hd{position:static;margin:0}
.V .k-hd--sold{background:#fff;border:2px solid var(--ink-4)}
.V .k-hd--next{background:var(--cream);border:3px solid var(--copper)}
.V .k-months{position:sticky;top:-16px;z-index:2;height:34px;margin-top:10px;background:#fff;font:400 12px/34px Poppins,sans-serif;color:var(--ink-3)}
.V .k-months span{position:absolute;transform:translateX(-50%)}
.V .k-months .is-now{color:var(--ink);font-weight:600}
.V .k-hv{padding:16px 0;border-bottom:1px solid var(--line)}
.V .k-hv:last-child{border:0}
.V .k-hv b{display:block;font:500 14px/1.3 Poppins,sans-serif}
.V .k-hv small{display:block;margin-top:1px;font:400 12.5px/1.45 Poppins,sans-serif;color:var(--ink-3)}
.V .k-hv__h{display:flex;align-items:center;gap:12px}
.V .k-track{position:relative;height:26px;margin:8px 0 6px}
.V .k-track::before{content:"";position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;border-radius:2px;background:var(--line-2)}
.V .k-track__now{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:var(--ink)}
.V .k-hv__n{display:flex;align-items:center;justify-content:space-between;gap:12px}
.V .k-hv__n .dt-btn{flex:none}
/* journal */
.V .k-kind{display:inline-flex;align-items:center;gap:6px;font:500 11.5px/1.3 Oswald,sans-serif;letter-spacing:1px;text-transform:uppercase;color:var(--copper)}
.V .k-kind .dt-ico{width:15px;height:15px}
.V .k-news__h{display:flex;align-items:flex-end;justify-content:space-between;gap:10px 24px;flex-wrap:wrap}
.V .k-news__h .dt-title{margin-top:6px}
.V .k-news__r{margin:18px 0 0;gap:16px}
.V .k-news__r>li{width:calc((100% - 64px) / 5);min-width:200px}
.V .k-post{display:flex;flex-direction:column;gap:6px;color:var(--ink)}
.V .k-post__ph{display:block;aspect-ratio:4/3;margin-bottom:6px}
.V .k-post b{font:500 14.5px/1.35 Poppins,sans-serif;text-wrap:balance}
.V .k-post small{font:400 12.5px/1.4 Poppins,sans-serif;color:var(--ink-3)}
.V .k-post:hover b,.V .k-oth:hover b{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
/* the farm's page */
.V .k-pg__back{display:inline-flex;align-items:center;gap:6px;min-height:44px}
.V .k-pg__back .dt-ico{width:16px;height:16px;transform:rotate(180deg)}
.V .k-pg__who{display:grid;grid-template-columns:minmax(0,380px) minmax(0,1fr);gap:28px 52px;align-items:center;margin-top:14px}
.V .k-pg__ph{display:block;aspect-ratio:4/5;max-height:460px;width:100%}
.V .k-pg__ph .dt-nopic{padding-bottom:0}
.V .k-pg__t{display:grid;gap:14px;max-width:560px}
.V .k-pg__t .k-facts{padding:14px 0;border:1px solid var(--line);border-width:1px 0}
.V .k-pg__lots .dt-prods{grid-template-columns:repeat(4,minmax(0,1fr));margin:20px 0 18px}
.V .k-pg__ex{margin-top:8px}
.V .k-ents{display:grid;gap:28px;margin-top:22px}
.V .k-ent{display:grid;grid-template-columns:minmax(0,420px) minmax(0,1fr);gap:20px 44px;align-items:center;padding-bottom:28px;border-bottom:1px solid var(--line)}
.V .k-ent:last-child{border:0;padding-bottom:0}
.V .k-ent__ph{display:block;aspect-ratio:3/2}
.V .k-ent__t{display:grid;gap:10px;max-width:560px}
.V .k-ent__m{display:flex;align-items:center;gap:14px;font:400 12.5px/1.4 Poppins,sans-serif;color:var(--ink-3)}
.V .k-ent h3:focus,.jcht-app #k-pg-t:focus{outline:none}
.V .k-ent__d>summary{display:inline-flex;align-items:center;gap:6px;min-height:44px;cursor:pointer;list-style:none;font:500 13.5px/1.3 Poppins,sans-serif;color:var(--ink);border-radius:8px}
.V .k-ent__d>summary::-webkit-details-marker{display:none}
.V .k-ent__d>summary .dt-ico{width:17px;height:17px;transition:transform .2s}
.V .k-ent__d[open]>summary .dt-ico{transform:rotate(180deg)}
.V .k-ent__b,.V .k-ent__d[open] .k-ent__a{display:none}.V .k-ent__d[open] .k-ent__b{display:inline}
.V .k-ent__d>div{display:grid;gap:10px}
.V .k-pg__o{margin-top:16px;gap:16px}
.V .k-pg__o>li{width:200px}
.V .k-oth{display:block;color:var(--ink)}
.V .k-oth .dt-photo{display:block;aspect-ratio:4/3;margin-bottom:8px}
.V .k-oth b{display:block;font:500 14px/1.35 Poppins,sans-serif}
.V .k-oth small{display:block;font:400 12.5px/1.4 Poppins,sans-serif;color:var(--ink-3)}
@media (max-width:1099px){.V .k-fp__b{grid-template-columns:repeat(2,minmax(0,1fr))}.V .k-pg__lots .dt-prods{grid-template-columns:repeat(3,minmax(0,1fr))}.V .k-tool{flex-direction:column;align-items:flex-start;gap:10px}}
@media (max-width:767px){
  .V .k-find .dt-tools{gap:10px}
  .V .k-find .k-sw{flex:1 1 100%}
  .V .k-find .dt-find__q{flex:1 1 0;min-width:0}
  .V .k-sw--big>button{height:46px}
  /* the filters as a sheet */
  .V .k-fp{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;display:flex;flex-flow:column nowrap;gap:0;max-height:88dvh;margin:0;border-radius:18px 18px 0 0;background:#fff;box-shadow:0 -16px 40px rgba(22,21,19,.22)}
  .V .k-fp__h{flex:none;display:flex;align-items:center;justify-content:space-between;padding:12px 12px 10px 20px;border-bottom:1px solid var(--line)}
  .V .k-fp__h .dt-title:focus{outline:none}
  .V .k-fp__b{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;grid-template-columns:minmax(0,1fr);gap:20px;padding:16px 20px 20px}
  .V .k-opt{height:42px}
  .V .k-fp__f{flex:none;justify-content:space-between;padding:12px 20px calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--line)}
  .V .k-fp__f .dt-btn{height:48px;flex:0 1 220px}
  /* tools: three in a row, icon over name */
  .V .k-kit{margin-top:18px}
  .V .k-kit__r{gap:8px}
  .V .k-tool{align-items:center;gap:8px;padding:12px 6px;text-align:center}
  .V .k-tool__i{width:42px;height:42px}
  .V .k-tool b{font-size:13px;text-wrap:balance}
  .V .k-tool small{display:none}
  .V .k-card{margin-top:2px}
  .V .k-panel{height:92dvh;border-radius:18px 18px 0 0}
  .V .k-panel__h{min-height:66px;padding:10px 62px 10px 20px;gap:14px}
  .V .k-panel__h .k-sw{flex:1;min-width:0}
  .V .k-panel__h .k-sw>button{padding:0 6px;gap:6px}
  .V .k-panel__h .dt-x{top:9px;right:12px}
  .V .k-panel__b{padding:14px 16px 20px}
  .V .k-panel__f{padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px))}
  .V .k-ms{margin:0 -16px;padding:2px 16px}
  .V .k-axis{margin:12px 8px -2px 98px}
  .V .k-row{grid-template-columns:24px 44px minmax(0,1fr) auto;gap:0 10px;padding:10px 8px}
  .V .k-row__ph{width:44px;height:44px}
  .V .k-row__t b,.V .k-row__v b{font-size:13.5px}
  /* the fact's name over its values, so two columns fit with room */
  .V .k-tr{grid-template-columns:repeat(var(--c),minmax(0,1fr));gap:2px 10px;padding:10px 0 8px}
  .V .k-th{grid-column:1/-1;font-size:12.5px}
  .V .k-tr--h>.k-th,.V .k-tr--f>.k-th{display:none}
  .V .k-tr--h{padding-top:0}
  .V .k-td{min-height:36px}
  .V .k-news__r{margin:16px -16px 0;padding:0 16px 4px;scroll-padding:0 16px;gap:12px}
  .V .k-news__r>li{width:236px}
  .V .k-pg__who{grid-template-columns:minmax(0,1fr);gap:18px;margin-top:6px}
  .V .k-pg__ph{aspect-ratio:4/3;max-height:none}
  .V .k-pg__ph>img{object-position:50% 24%}
  .V .k-pg__lots .dt-prods{display:flex;gap:12px;margin:14px -16px 12px;padding:6px 16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-padding:0 16px}
  .V .k-pg__lots .dt-prods::-webkit-scrollbar{display:none}
  .V .k-pg__lots .dt-prods>li{flex:none;width:160px;scroll-snap-align:start}
  .V .k-ent{grid-template-columns:minmax(0,1fr);gap:14px}
  .V .k-pg__o{margin:14px -16px 0;padding:0 16px 4px;scroll-padding:0 16px;gap:12px}
  .V .k-pg__o>li{width:160px}
}
@media (max-width:767px) and (prefers-reduced-motion:no-preference){.V .k-fp:not([hidden]){animation:k-up .3s cubic-bezier(.2,.8,.2,1) both}}
@media (max-width:359px){.V .k-panel__h .k-sw__i{display:none}.V .k-tool b{font-size:12px}}
`;
})();
