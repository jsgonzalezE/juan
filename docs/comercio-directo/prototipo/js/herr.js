/* DT.herr: the store's tools (Buscar, Comparar, Encuentra, Escanea, Diario, Receta, Cómo comprar, Fincas) as panels
   inside the page, shared by the forms 4.11-4.15 (v61-v65). On juanitocoffee.com these tools are separate pages behind a
   login; here every one opens inside this page and nothing ever leaves it. Load order: data, dt.js, idea.js, herr.js.

   ============================== API ==============================
   Strings come back in the current language (DT.lang). Every SVG is aria-hidden. The kit injects its CSS once; every rule
   starts with ".dtv .h-", so the bodies work inside #dt-main and inside a DT.layer (both carry .dtv).

   DT.herr.KEYS              ['buscar','comparar','encuentra','escanea','diario','receta','comprar','fincas'] (this order everywhere)
   DT.herr.items()           [{ k, label, short, hint, close, ico }] in that order. label = full name («Compara tus cafés»),
                             short = bar name («Comparar»), hint = one line on what it does, close = the name of its ✕
                             («Cerrar la comparación»), ico = SVG string (class "dt-ico h-ico").
   DT.herr.item(k)           one of them.
   DT.herr.icon(k, cls)      the function's SVG (24x24, stroke=currentColor, no fill, 1.6 stroke). Same icon everywhere.
                             Also DT.herr.icon('up' | 'x' | 'chev' | 'check' | 'info' | 'farm' ...) for the strip and panel chrome.
   DT.herr.badge(k)          '' or a count for a badge ('2' when two lots are chosen to compare; only 'comparar' has one).
   DT.herr.badgeHtml(k)      <span class="h-badge" data-h-badge="k"> kept up to date by the kit (hidden when empty).
   DT.herr.head(k, o)        the panel heading row: icon, <h2 id="h-t-k" tabindex="-1"> with the full name and, unless
                             o.close === false, a visible ✕ [data-h-close] named item(k).close. o.sub = a short line under the title.
   DT.herr.body(k, v, o)     the panel's inner HTML for every key except 'buscar' (that one is I.F.bar's #dt-find-p; use
                             head('buscar') around it). Returns <div class="h-b h-b--k" data-h-body="k"> that starts with
                             head(k, o): a container can use aria-labelledby="h-t-k". v = the form (for v.res and the view).
                             o.sub and o.close go to head(); the kit keeps them (and o.compact) when it draws the body again.
                             'comparar': the lots head their columns with a small square photo (72-76 px) beside or above
                             the name, so prices and kilos show in a short panel; o.compact === false gives the tall 4:3
                             photos instead (the table is .h-cmp, .h-cmp--compact when compact).
   DT.herr.wire(root, v, hooks)  wires every kit control in root and in any .h-b body anywhere in the page (a body inside a
                             DT.layer works too). Returns off(); call it in unmount. One wire at a time (the mounted form).
        hooks.open(k, el)    the kit calls it for clicks on [data-h-open="k"] (bar buttons, «Ver todas», links between
                             tools such as «Anotar en tu diario»). Leave it out to handle [data-h-open] yourself.
                             If the button is also I.F.bar's filters toggle ([data-f-toggle] + [data-h-open="buscar"]),
                             I.wire's root listener has already flipped its aria-expanded and #dt-find-p.hidden when this
                             runs (the kit listens on document, after it): read aria-expanded for the new state (see v61).
        hooks.close(o)       the kit calls it for [data-h-close] and before a jump. o.via = the [data-h-close] that was
                             clicked (absent for a jump). o.focus === false: do not give the focus back to the bar button
                             (the farm title takes it). Escape is the form's own: the kit does not listen for it.
        hooks.jump(id, el)   the form's select (I.wire's select): land on farm id with its title focused. Called after
                             close({ focus:false }) when a farm is chosen in a panel ([data-h-farm]).
        hooks.changed(k)     after the kit changed something: 'comparar' (choice), 'diario' (notes), 'buscar' (search
                             cleared from «Todas las fincas»), 'encuentra' (an answer; once the three have one, the kit
                             has already brought the suggested lots into view inside the panel's own scroller).
                             The kit already updated boxes, badges and open bodies.
   DT.herr.cmpBox(lot)       the «Comparar» check for a product card: <label class="h-cbox"><input type="checkbox"
                             data-h-cmp="id">… Shown for lots you can buy today, and for lots already chosen (to untick).
                             Target 44 px tall (36 px pill + hit area). Max 3: a 4th is refused and the kit says so
                             (toast + status line).
   DT.herr.withCmp(html)     puts cmpBox on every product card of some HTML (I.prods output): <li class="h-pli">card + box</li>.
                             The box sits under the card, left-aligned, so it never covers the photo or the card's middle.
                             It reads the HTML as DOM (every <li> whose child is a [data-lotcard]), not as a fixed markup.
   DT.herr.cmp               { max: 3, ids(), has(id), set(ids), toggle(id) -> 'on' | 'off' | 'full' }  state: DT.keep('cmp').
   DT.herr.sync()            refreshes every compare box, compare button and badge in the page (the kit calls it itself).
   DT.herr.refresh(k)        draws again every open body of k in the page, keeping the focus on the same control.
   DT.herr.focus(panel)      focuses the heading #h-t-k inside panel (call it when a panel opens).
   DT.herr.resume()          the panel a buyer left to open a lot page from it ('' if none), cleared once read, and only
                             when the page comes straight back from a lot page: a form may open it again in mount, so
                             «back» from the lot returns to the comparison (leaving the lot another way forgets it).
   DT.herr.lock(on)          counted page scroll lock for panels that are not DT.layer (inline overflow:hidden and
                             overscroll-behavior:none on <html>; the scrollbar keeps its room). DT.herr.lock.reset() drops
                             every lock (call it in unmount). Give the panel's own scroller the class h-scroll: the kit makes
                             it overscroll-behavior:contain, so a swipe at its end does not move the page (iOS honours
                             overflow:hidden on <html> since iOS 16; not checked on a real iPhone here).
   DT.herr.trap(box, e)      keeps Tab inside box: call it from a keydown listener while a modal panel is open (it skips
                             hidden, invisible and [inert] controls).
   DT.herr.code(lot)         the lot's example code (Escanea), e.g. MIR-CAS-HON.
   DT.herr.say(msg)          polite status line (screen readers), inside the wired root.

   ============================== conventions every option keeps ==============================
   - The button that opens function k is [data-h-open="k"], with aria-expanded + aria-controls (or aria-haspopup="dialog"
     when the panel is modal). Its visible name is the short name (icon + text); aria-label only where it is icon-only.
   - The open panel is [data-h-panel="k"] and is visible; one at a time. It has a visible close [data-h-close] (head() gives
     one), Escape closes it, focus goes into it when it opens (DT.herr.focus) and back to its button when it closes.
     A modal panel keeps Tab inside (DT.layer does; DT.herr.trap for your own).
   - Choosing a farm in a panel closes it and lands on the farm with its title focused (hooks.jump).
   - The farm strip has [data-i-farm] buttons, a «Ver todas» button [data-h-open="fincas"] and a way back up to the bar
     marked [data-h-up] (the form handles it; on phones it may show only once the strip is fixed).
   - Class names that start with "h-" belong to the kit: a form names its own pieces with its own prefix (v61 uses "y-"),
     or a kit rule lands on them (v61 first named its backdrop .h-dim and caught a kit rule).
   - Phones (≤ 767 px): every [data-h-open], [data-h-close], strip [data-i-farm] and .h-cbox is at least 40 px tall and
     wide (its ::after hit area counts), text is at least 11 px, nothing scrolls sideways, and an open panel fits between
     the fixed bar and the version bar. Check with work/v6x/movil.js <id>.
   - Nothing navigates away: a lot opens with DT's own lot page or sheet ([data-dt-lot] buttons), never <a href> to a page.
   - Kit-owned attributes (do not reuse them for something else): data-h-open, data-h-close, data-h-panel, data-h-body,
     data-h-badge, data-h-cmp, data-h-cmpbtn, data-h-cmprm, data-h-cmpclr, data-h-farm, data-h-go, data-h-q, data-h-v,
     data-h-freset, data-h-code, data-h-pick, data-h-todiary, data-h-diary, data-h-del, data-h-m, data-h-cups, data-h-fq,
     data-h-fall, data-h-o. Farm buttons inside panels are [data-h-farm], never [data-i-farm] (the tests count those as
     navigation).
   - Kit memory (DT.keep, per form like the search: each option is its own prototype): cmp, hfind, hscan, hdiary, hdlot,
     hrecipe, hback.
   - Honest: scanning, the diary and the account are prototypes and say so; suggestions say they use the sample cupping
     notes; the score keeps «ejemplo»; the recipe is a general guide. Prices are the shared example prices.
*/
(function () {
  'use strict';
  const DT = window.DT; if (!DT || DT.herr) return;
  const H = (DT.herr = {});
  const T = (en, es) => DT.t({ en, es });
  const esc = (s) => DT.esc(s);
  const I = () => DT.idea || {};

  /* ---------- icons: one per function, DT.icon's line style ---------- */
  const P = {
    buscar: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="M15.5 15.5l4.5 4.5"/>',
    comparar: '<path d="M12 4v16M5 20h14"/><path d="M6 8h12"/><path d="M6 8l-3 6a3 3 0 006 0zM18 8l-3 6a3 3 0 006 0z"/>',
    encuentra: '<circle cx="12" cy="12" r="8.5"/><path d="M15.6 8.4l-2.2 5-5 2.2 2.2-5z"/>',
    escanea: '<path d="M4 8.5V6a2 2 0 012-2h2.5M15.5 4H18a2 2 0 012 2v2.5M20 15.5V18a2 2 0 01-2 2h-2.5M8.5 20H6a2 2 0 01-2-2v-2.5"/><path d="M8 8.5v7M10.7 8.5v7M13.3 8.5v7M16 8.5v7"/>',
    diario: '<rect x="5.5" y="3.5" width="13" height="17" rx="2"/><path d="M9 3.5v17"/><path d="M12 8.5h3.5M12 12h3.5"/>',
    receta: '<path d="M5 4.5h14l-4.6 7h-4.8z"/><path d="M12 11.5v2"/><path d="M6.5 15h11v1a4 4 0 01-4 4h-3a4 4 0 01-4-4z"/>',
    comprar: '<path d="M12 3.5l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9v-5z"/><path d="M9 12l2 2 4-4"/>',
    fincas: '<path d="M2.5 19.5l6.5-11 4 6.5 2.5-3.5 6 8z"/><circle cx="17.5" cy="6" r="2"/>',
    up: '<path d="M12 19.5v-15M6 10.5l6-6 6 6"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    chev: '<path d="M9 5.5l6.5 6.5L9 18.5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.4"/>',
    cup: '<path d="M4.5 9h12v4.5a5 5 0 01-5 5h-2a5 5 0 01-5-5z"/><path d="M16.5 10.5h1.2a2.3 2.3 0 010 4.6h-1.6"/>',
    minus: '<path d="M5 12h14"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    filter: '<path d="M4 7h16M7 12h10M10 17h4"/>'
  };
  P.farm = P.fincas;
  H.icon = (k, cls = '') => `<svg class="dt-ico h-ico${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[k] || P.info}</svg>`;

  /* ---------- the functions ---------- */
  H.KEYS = ['buscar', 'comparar', 'encuentra', 'escanea', 'diario', 'receta', 'comprar', 'fincas'];
  const NAMES = {
    buscar: [['Search and filter', 'Buscar y filtrar'], ['Search', 'Buscar'], ['A farm or a coffee; filter by town, process or variety', 'Una finca o un café; filtra por municipio, proceso o variedad'], ['Close the search', 'Cerrar la búsqueda']],
    comparar: [['Compare your coffees', 'Compara tus cafés'], ['Compare', 'Comparar'], ['Up to 3 lots side by side: price, kilos, score and notes', 'Hasta 3 lotes lado a lado: precio, kilos, puntaje y notas'], ['Close the comparison', 'Cerrar la comparación']],
    encuentra: [['Find your coffee', 'Encuentra tu café'], ['Find', 'Encuentra'], ['Three questions and up to 3 lots you can buy today', 'Tres preguntas y hasta 3 lotes que puedes comprar hoy'], ['Close the questions', 'Cerrar las preguntas']],
    escanea: [['Scan your bag', 'Escanea tu bolsa'], ['Scan', 'Escanea'], ['The code on your bag shows its lot and its farm', 'El código de tu bolsa te muestra su lote y su finca'], ['Close the bag scan', 'Cerrar el escaneo']],
    diario: [['Your cup diary', 'Tu diario de taza'], ['Diary', 'Diario'], ['Note how each coffee tasted to you', 'Anota cómo te supo cada café'], ['Close the diary', 'Cerrar el diario']],
    receta: [['Work out your recipe', 'Calcula tu receta'], ['Recipe', 'Receta'], ['Grams of coffee and water for your method', 'Gramos de café y de agua para tu método'], ['Close the recipe', 'Cerrar la receta']],
    comprar: [['How buying works', 'Cómo comprar'], ['How to buy', 'Cómo comprar'], ['How each lot is paid, confirmed and shipped', 'Cómo se paga, se confirma y se envía cada lote'], ['Close how buying works', 'Cerrar cómo comprar']],
    fincas: [['All farms', 'Todas las fincas'], ['Farms', 'Fincas'], ['Every farm with what it has today', 'Todas las fincas con lo que tienen hoy'], ['Close the farm list', 'Cerrar la lista de fincas']]
  };
  H.item = (k) => { const n = NAMES[k]; return n ? { k, label: T(...n[0]), short: T(...n[1]), hint: T(...n[2]), close: T(...n[3]), ico: H.icon(k) } : null; };
  H.items = () => { css(); return H.KEYS.map(H.item); };

  /* ---------- state ---------- */
  const lots = () => DT.lots || [];
  const lotOf = (id) => DT.lot(id);
  const farmOf = (l) => DT.grower(l.grower);
  const place = (g) => `${DT.town(g.town).name}, Huila`;
  const uniq = (a) => [...new Set(a)];
  const cmp = (H.cmp = {
    max: 3,
    ids: () => uniq((Array.isArray(DT.kept('cmp', [])) ? DT.kept('cmp', []) : []).map(String)).filter((id) => !!lotOf(id) && !DT.isNext(lotOf(id))).slice(0, 3),
    has: (id) => cmp.ids().includes(String(id)),
    set: (ids) => DT.keep('cmp', uniq(ids.map(String)).slice(0, 3)),
    toggle: (id) => { id = String(id); const ids = cmp.ids(); if (ids.includes(id)) { cmp.set(ids.filter((x) => x !== id)); return 'off'; } if (ids.length >= cmp.max) return 'full'; cmp.set(ids.concat(id)); return 'on'; }
  });
  H.badge = (k) => (k === 'comparar' && cmp.ids().length ? String(cmp.ids().length) : '');
  H.badgeHtml = (k) => { const b = H.badge(k); return `<span class="h-badge" data-h-badge="${k}"${b ? '' : ' hidden'}>${b}</span>`; };
  const fullMsg = () => T('You can compare up to 3 lots. Remove one to add another.', 'Puedes comparar hasta 3 lotes. Quita uno para añadir otro.');

  /* ---------- pieces ---------- */
  H.head = (k, o = {}) => {
    const it = H.item(k);
    return `<div class="h-ph"><span class="h-ph__ico">${it.ico}</span><div class="h-ph__tx"><h2 class="h-ph__t" id="h-t-${k}" tabindex="-1">${esc(it.label)}</h2>${o.sub ? `<p class="h-ph__s">${esc(o.sub)}</p>` : ''}</div>${o.close === false ? '' : `<button type="button" class="h-x" data-h-close aria-label="${esc(it.close)}">${H.icon('x')}</button>`}</div>`;
  };
  const proto = (txt) => `<p class="h-proto">${H.icon('info')}<span>${esc(txt)}</span></p>`;
  const note = (txt) => `<p class="h-note">${H.icon('info')}<span>${esc(txt)}</span></p>`;
  const lotBtn = (l, cls = 'dt-btn dt-btn--sm') => `<button type="button" class="${cls} h-lotb" data-dt-lot="${esc(l.id)}">${esc(T('See the lot', 'Ver el lote'))}<span class="dt-sr">: ${esc(DT.lotTitle(l))}, ${esc(farmOf(l).name)}</span></button>`;
  const farmBtn = (g, cls = 'dt-link h-farmb') => `<button type="button" class="${cls}" data-h-farm="${esc(g.id)}">${esc(T('See its farm', 'Ver su finca'))}<span class="dt-sr">: ${esc(g.name)}</span></button>`;
  const cmpBtn = (l) => { const on = cmp.has(l.id); return `<button type="button" class="dt-btn dt-btn--sm dt-btn--ghost h-cmpb" data-h-cmpbtn="${esc(l.id)}" aria-pressed="${on}">${H.icon('check', 'h-cmpb__ok')}<span data-h-cmpl>${esc(on ? T('In comparison', 'En comparación') : T('Compare', 'Comparar'))}</span><span class="dt-sr">: ${esc(DT.lotTitle(l))}, ${esc(farmOf(l).name)}</span></button>`; };
  const price12 = (l) => (DT.isOpen(l) && DT.fits(l, 'roasted', 's12') ? DT.money(DT.price(l, 'roasted', 's12')) : '');
  const priceKg = (l) => (DT.isOpen(l) && DT.fits(l, 'green', 'k1') ? DT.money(DT.price(l, 'green', 'k1')) : '');
  const offText = (l) => (DT.isNext(l) ? T('Next harvest', 'Próxima cosecha') : DT.isOpen(l) ? T('Not enough left', 'No alcanza') : T('Sold out', 'Agotado'));

  /* ---------- «Comparar» check on product cards ---------- */
  H.cmpBox = (l) => {
    if (!l) return ''; const on = cmp.has(l.id); if (!DT.isOpen(l) && !on) return '';
    const full = !on && cmp.ids().length >= cmp.max;
    return `<label class="h-cbox${on ? ' is-on' : ''}${full ? ' is-full' : ''}"><input type="checkbox" class="h-cbox__in" data-h-cmp="${esc(l.id)}"${on ? ' checked' : ''}><span class="h-cbox__sq" aria-hidden="true">${H.icon('check')}</span><span class="h-cbox__t" aria-hidden="true">${esc(T('Compare', 'Comparar'))}</span><span class="dt-sr">${esc(T(`Compare ${DT.lotTitle(l)}, ${farmOf(l).name}`, `Comparar ${DT.lotTitle(l)}, ${farmOf(l).name}`))}</span></label>`;
  };
  /* read as DOM, not as a fixed markup: any order of attributes or an extra one on the card still gets its box */
  H.withCmp = (html) => {
    css(); const t = document.createElement('template'); t.innerHTML = String(html); let n = 0;
    t.content.querySelectorAll('li > [data-lotcard]').forEach((card) => {
      const li = card.parentElement; if (li.querySelector('[data-h-cmp]')) return;
      const box = H.cmpBox(lotOf(card.getAttribute('data-lotcard'))); if (!box) return;
      li.classList.add('h-pli'); if (card.classList.contains('dt-prod--row')) li.classList.add('h-pli--row');
      card.insertAdjacentHTML('afterend', box); n++;
    });
    return n ? t.innerHTML : String(html);
  };

  /* ---------- Compara tus cafés ---------- */
  const best = (ls, f, hi) => { const open = ls.filter(DT.isOpen); if (open.length < 2) return null; const vals = open.map(f).filter((x) => x != null && !isNaN(x)); if (vals.length < 2 || Math.min(...vals) === Math.max(...vals)) return null; const want = hi ? Math.max(...vals) : Math.min(...vals); return new Set(open.filter((l) => f(l) === want).map((l) => l.id)); };
  const bodyCmp = (v, o = {}) => {
    const ids = cmp.ids(); const ls = ids.map(lotOf); const n = ls.length;
    if (!n) {
      return `<div class="h-empty">${H.icon('comparar', 'h-empty__ico')}<p class="h-empty__t">${esc(T('No lots chosen yet', 'Aún no eliges lotes'))}</p><p class="h-lead">${esc(T('Tick «Compare» on up to 3 lots and you see them here side by side: price, kilos left, score and cup notes.', 'Marca «Comparar» en hasta 3 lotes y aquí los ves lado a lado: precio, kilos que quedan, puntaje y notas de taza.'))}</p>
        <div class="h-acts"><button type="button" class="dt-btn dt-btn--sm" data-h-close>${esc(T('Keep choosing', 'Seguir eligiendo'))}</button><button type="button" class="dt-btn dt-btn--sm dt-btn--ghost" data-h-go="encuentra">${H.icon('encuentra')}${esc(T('Find your coffee', 'Encuentra tu café'))}</button></div></div>`;
    }
    const cheap = best(ls, (l) => (price12(l) ? DT.price(l, 'roasted', 's12') : null), false);
    const most = best(ls, (l) => DT.avail(l), true);
    const top = best(ls, (l) => (l.score == null ? null : l.score), true);
    const flag = (set, l, txt) => (set && set.has(l.id) ? `<span class="h-best">${esc(txt)}</span>` : '');
    const empty = Math.max(0, cmp.max - n);
    const cell = (inner, cls = '') => `<div role="cell" class="h-cc${cls}">${inner}</div>`;
    const blank = () => '<div class="h-cc h-cc--empty" aria-hidden="true"></div>'.repeat(empty);
    const row = (label, f, o = {}) => `<div role="row" class="h-cr"><div role="rowheader" class="h-cl">${esc(label)}${o.tag ? ` ${DT.exTag(o.tag)}` : ''}${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</div>${ls.map((l) => cell(f(l))).join('')}${blank()}</div>`;
    const headCells = ls.map((l) => { const g = farmOf(l); return `<div role="columnheader" class="h-cc h-cc--lot"><span class="h-cimg">${DT.bag(l)}</span><span class="h-cfarm">${esc(g.name)}</span><span class="h-cname">${esc(DT.lotTitle(l))}</span>${DT.isOpen(l) ? '' : `<span class="h-coff">${esc(offText(l))}</span>`}<span class="h-cact">${lotBtn(l, 'dt-btn dt-btn--sm dt-btn--ghost')}<button type="button" class="h-rm" data-h-cmprm="${esc(l.id)}">${esc(T('Remove', 'Quitar'))}<span class="dt-sr">: ${esc(DT.lotTitle(l))}, ${esc(g.name)}</span></button></span></div>`; }).join('');
    const slot = empty ? `<div class="h-cc h-cc--slot" aria-hidden="true"><span>${H.icon('plus')}</span><p>${esc(empty === 1 ? T('Room for 1 more lot', 'Cabe 1 lote más') : T(`Room for ${empty} more lots`, `Caben ${empty} lotes más`))}</p></div>` + '<div class="h-cc h-cc--empty" aria-hidden="true"></div>'.repeat(empty - 1) : '';
    const left = (l) => (DT.isOpen(l) ? `<b>${esc(DT.kgText(DT.avail(l)))}</b> ${l.kgTotal ? esc(T(`of ${DT.kg(l.kgTotal)}`, `de ${DT.kg(l.kgTotal)}`)) : ''}${DT.meter(l)}${flag(most, l, T('Most kilos', 'Más kilos'))}` : esc(offText(l)));
    return `<p class="h-lead">${esc(T(`${n} of 3 lots, side by side. Example prices.`, `${n} de 3 lotes, lado a lado. Precios de ejemplo.`))}</p>
      <div class="h-cmp${o.compact === false ? '' : ' h-cmp--compact'}" role="table" aria-label="${esc(T(`Comparison of ${n} lots`, `Comparación de ${n} lotes`))}" style="--n:${cmp.max};--k:${n}">
        <div role="row" class="h-cr h-cr--head"><div role="columnheader" class="h-cl"><span class="dt-sr">${esc(T('Lot', 'Lote'))}</span></div>${headCells}${slot}</div>
        ${row(T('340 g bag, roasted', 'Bolsa de 340 g, tostado'), (l) => (price12(l) ? `<b class="h-num">${price12(l)}</b>${flag(cheap, l, T('Lowest price', 'Menor precio'))}` : esc(offText(l))))}
        ${row(T('Green, per kg', 'Verde, por kg'), (l) => (priceKg(l) ? `<b class="h-num">${priceKg(l)}</b>` : esc(offText(l))), { sub: T('1 kg bag, unroasted', 'Bolsa de 1 kg, sin tostar') })}
        ${row(T('Kilos left', 'Kilos que quedan'), left)}
        ${row(T('SCA score', 'Puntaje SCA'), (l) => `<b class="h-num">${esc(DT.score(l))}</b>${flag(top, l, T('Highest score', 'Mayor puntaje'))}`, { tag: T('Example', 'Ejemplo') })}
        ${row(T('Variety', 'Variedad'), (l) => esc(l.variety))}
        ${row(T('Process', 'Proceso'), (l) => esc(DT.t(l.process)))}
        ${row(T('Altitude', 'Altura'), (l) => esc(DT.alt(l)))}
        ${row(T('Harvest', 'Cosecha'), (l) => esc(DT.harvest(l)))}
        ${row(T('Cup notes', 'Notas de taza'), (l) => esc(DT.notesText(l)))}
        ${row(T('Farm and town', 'Finca y municipio'), (l) => { const g = farmOf(l); return `${esc(g.name)}<br><span class="h-mut">${esc(place(g))}</span><br>${farmBtn(g)}`; })}
      </div>
      <div class="h-cfoot">${empty ? `<p class="dt-small">${esc(T('Tick «Compare» on any lot to add it.', 'Marca «Comparar» en cualquier lote para sumarlo.'))}</p>` : ''}<div class="h-acts"><button type="button" class="dt-btn dt-btn--sm" data-h-close>${esc(T('Keep choosing', 'Seguir eligiendo'))}</button>${n > 1 ? `<button type="button" class="dt-btn dt-btn--sm dt-btn--ghost" data-h-cmpclr>${esc(T('Remove all', 'Quitar todos'))}</button>` : ''}</div>
      <p class="dt-small">${DT.exTag(T('Example data', 'Datos de ejemplo'))}${esc(T('Prices, kilos and scores are samples; each farm reports its kilos.', 'Precios, kilos y puntajes son de muestra; cada finca reporta sus kilos.'))}</p></div>`;
  };

  /* ---------- Encuentra tu café ---------- */
  const FAM = {
    sweet: ['chocolate', 'cacao', 'cocoa', 'panela', 'caramel', 'brown sugar', 'honey', 'almond', 'sweet', 'nibs'],
    fruit: ['apple', 'strawberry', 'peach', 'plum', 'blackberry', 'mango', 'tangerine', 'orange', 'citrus', 'lime', 'wine', 'jam'],
    flower: ['rose', 'jasmine', 'bergamot', 'hibiscus']
  };
  const Q = () => [
    ['brew', T('How do you make it?', '¿Cómo lo preparas?'), [['filter', T('Filter (V60, Chemex)', 'Filtro (V60, Chemex)')], ['press', T('French press', 'Prensa francesa')], ['espresso', 'Espresso'], ['any', T('Not sure yet', 'Aún no sé')]]],
    ['taste', T('Which flavours do you like?', '¿Qué sabores te gustan?'), [['sweet', T('Chocolate and sweet', 'Chocolate y dulce')], ['fruit', T('Fruit', 'Frutas')], ['flower', T('Flowers', 'Flores')], ['any', T('Surprise me', 'Sorpréndeme')]]],
    ['fmt', T('Roasted or green?', '¿Tostado o verde?'), [['roasted', T('Roasted, ready to brew', 'Tostado, listo para preparar')], ['green', T('Green, I roast it', 'Verde, lo tuesto yo')]]]
  ];
  const findSt = () => { const s = DT.kept('hfind', null) || {}; return { brew: String(s.brew || ''), taste: String(s.taste || ''), fmt: String(s.fmt || '') }; };
  const hits = (l, fam) => l.notes.en.map((x, i) => [x.toLowerCase(), i]).filter(([x]) => FAM[fam].some((w) => x.includes(w))).map((x) => x[1]);
  const suggest = (st) => {
    const fmt = st.fmt === 'green' ? ['green', 'k1'] : ['roasted', 's12'];
    const pool = lots().filter((l) => DT.isOpen(l) && DT.fits(l, fmt[0], fmt[1]));
    const proc = (l) => DT.norm(l.process.en);
    const scored = pool.map((l, i) => {
      let s = 0; const why = new Set();
      if (st.taste && st.taste !== 'any') hits(l, st.taste).forEach((j) => { s += 2; why.add(j); });
      if (st.brew === 'espresso' || st.brew === 'press') { hits(l, 'sweet').forEach((j) => { s += 1; if (st.taste === 'any' || !st.taste) why.add(j); }); if (/natural|honey/.test(proc(l))) s += st.brew === 'espresso' ? 1 : 0.5; }
      if (st.brew === 'filter') { hits(l, 'fruit').concat(hits(l, 'flower')).forEach((j) => { s += 1; if (st.taste === 'any' || !st.taste) why.add(j); }); if (/washed/.test(proc(l))) s += 1; }
      if (st.taste === 'any') s += (l.score || 0) / 100;
      return { l, s, why: [...why].sort(), i };
    }).filter((x) => x.s > 0 || st.taste === 'any' || (!st.taste && (!st.brew || st.brew === 'any'))); /* «Aún no sé» is no preference */
    scored.sort((a, b) => (b.s - a.s) || (DT.avail(b.l) - DT.avail(a.l)) || (a.i - b.i));
    const out = []; const farms = new Set();
    scored.forEach((x) => { if (out.length < 3 && !farms.has(x.l.grower)) { out.push(x); farms.add(x.l.grower); } });
    scored.forEach((x) => { if (out.length < 3 && !out.includes(x)) out.push(x); });
    return out;
  };
  const brewRule = (b) => ({
    filter: T('For filter we give priority to fruit and flower notes and to washed coffees.', 'Para filtro damos prioridad a notas de fruta y flores, y a cafés lavados.'),
    press: T('For a French press we give priority to chocolate and sweet notes.', 'Para prensa francesa damos prioridad a notas de chocolate y dulces.'),
    espresso: T('For espresso we give priority to chocolate and sweet notes and to natural and honey processes.', 'Para espresso damos prioridad a notas de chocolate y dulces, y a procesos natural y honey.')
  }[b] || '');
  const findRes = () => {
    const st = findSt();
    if (!st.brew && !st.taste && !st.fmt) return `<p class="h-wait">${H.icon('encuentra')}<span>${esc(T('Answer and we show you up to 3 lots you can buy today.', 'Responde y te mostramos hasta 3 lotes que puedes comprar hoy.'))}</span></p>`;
    const res = suggest(st);
    if (!res.length) return `<p class="h-wait">${esc(T('No lot on sale today matches all of that. Try another answer.', 'Ningún lote a la venta hoy coincide con todo eso. Prueba otra respuesta.'))}</p>`;
    const green = st.fmt === 'green';
    return `<p class="h-sub">${esc(findN(res.length))}</p><ol class="h-sug">${res.map(({ l, why }) => {
      const g = farmOf(l); const notes = DT.notes(l);
      return `<li class="h-sl"><span class="h-sl__img">${DT.bag(l)}</span><div class="h-sl__b"><p class="h-sl__farm">${esc(g.name)} · ${esc(DT.town(g.town).name)}</p><p class="h-sl__name">${esc(DT.lotTitle(l))}</p><p class="h-sl__notes">${esc(DT.notesText(l))}</p>${why.length ? `<p class="h-sl__why">${H.icon('check')}<span>${esc(T('Matches', 'Coincide con'))}: ${esc(why.map((j) => (notes[j] || '').toLowerCase()).filter(Boolean).join(', '))}</span></p>` : ''}<p class="h-sl__price">${green ? `${esc(T('Green', 'Verde'))}: ${priceKg(l)} <small>${esc(T('per kg', 'por kg'))}</small>` : `${price12(l)} <small>· 340 g</small>`}</p></div>
        <div class="h-sl__act">${lotBtn(l)}${cmpBtn(l)}${farmBtn(g)}</div></li>`;
    }).join('')}</ol><p class="dt-small">${DT.exTag(T('Example prices', 'Precios de ejemplo'))}${esc(brewRule(st.brew) || T('Lots you can buy today, one per farm first.', 'Lotes que puedes comprar hoy, primero uno por finca.'))}</p>`;
  };
  const findN = (n) => (n === 1 ? T('1 lot for you', '1 lote para ti') : T(`${n} lots for you`, `${n} lotes para ti`));
  const bodyFind = () => {
    const st = findSt();
    return `<p class="h-lead">${esc(T('Three quick questions. Tap again to undo an answer.', 'Tres preguntas rápidas. Toca otra vez para quitar una respuesta.'))}</p>
      <div class="h-qs">${Q().map(([k, q, opts], qi) => `<fieldset class="h-q"><legend class="h-q__l"><span class="h-q__n" aria-hidden="true">${qi + 1}</span>${esc(q)}</legend><div class="h-opts">${opts.map(([val, txt]) => `<button type="button" class="dt-chipf h-chip" data-h-q="${k}" data-h-v="${val}" aria-pressed="${st[k] === val}">${esc(txt)}</button>`).join('')}</div></fieldset>`).join('')}</div>
      <div class="h-res" data-h-res>${findRes()}</div>
      ${note(T('Suggestions are made with the sample cupping notes of each lot, and only with lots you can buy today. They are a starting point, not a promise of taste.', 'Las sugerencias salen de las notas de catación de muestra de cada lote, y solo de lotes que puedes comprar hoy. Son un punto de partida, no una promesa de sabor.'))}
      ${st.brew || st.taste || st.fmt ? `<p><button type="button" class="dt-link" data-h-freset>${esc(T('Start again', 'Empezar de nuevo'))}</button></p>` : ''}`;
  };

  /* ---------- Escanea tu bolsa ---------- */
  H.code = (l) => { const [base, k] = String(l.id).split('~'); return base.split('-').map((s) => s.slice(0, 3).toUpperCase()).join('-') + (k ? `-${Number(k) + 1}` : ''); };
  const squash = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const bagLots = () => lots().filter((l) => !DT.isNext(l));
  const findCode = (txt) => { const q = squash(txt); if (!q) return null; return bagLots().find((l) => squash(H.code(l)) === q || squash(l.id) === q) || null; };
  const scanCard = (l) => {
    const g = farmOf(l);
    return `<article class="h-scard" aria-labelledby="h-sc-t"><span class="h-scard__img">${DT.bag(l)}</span><div class="h-scard__b"><p class="dt-label">${esc(T('Code', 'Código'))} ${esc(H.code(l))}</p><h3 class="h-scard__t" id="h-sc-t" tabindex="-1">${esc(DT.lotTitle(l))}</h3><p class="h-scard__f">${esc(g.name)} · ${esc(place(g))}</p>
      <p class="dt-small">${esc(T('Harvest', 'Cosecha'))}: ${esc(DT.harvest(l))} · ${esc(T('Altitude', 'Altura'))}: ${esc(DT.alt(l))}</p><p class="dt-small">${esc(T('Cup notes', 'Notas de taza'))}: ${esc(DT.notesText(l))}</p><p class="dt-small"><b>${esc(DT.statusText(l))}</b></p></div>
      <div class="h-acts">${farmBtn(g, 'dt-btn dt-btn--sm')}${lotBtn(l, 'dt-btn dt-btn--sm dt-btn--ghost')}<button type="button" class="dt-btn dt-btn--sm dt-btn--ghost" data-h-todiary="${esc(l.id)}">${H.icon('diario')}${esc(T('Note it in your diary', 'Anotar en tu diario'))}</button></div></article>`;
  };
  const scanRes = (txt, tried) => { const l = findCode(txt); if (l) return scanCard(l); return tried ? `<p class="h-err" role="status">${esc(T('We did not find that code. Check the letters or pick one from the list.', 'No encontramos ese código. Revisa las letras o elige uno de la lista.'))}</p>` : ''; };
  const bodyScan = () => {
    const last = String(DT.kept('hscan', '') || '');
    const list = bagLots().slice(0, 6);
    return `${proto(T('Prototype: in the store the camera opens and you read the code on your bag.', 'Prototipo: en la tienda se abre la cámara y lees el código de tu bolsa.'))}
      <form class="h-scan" data-h-scanf novalidate><label class="h-fl" for="h-code">${esc(T('Lot code', 'Código del lote'))}</label><div class="h-scan__row"><input id="h-code" class="dt-input h-scan__in" data-h-code value="${esc(last)}" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="${esc(T('E.g. MIR-CAS-HON', 'Ej.: MIR-CAS-HON'))}"><button type="submit" class="dt-btn h-scan__go">${H.icon('buscar')}${esc(T('Look up', 'Buscar'))}</button></div></form>
      <div class="h-codes"><p class="h-sub">${esc(T('Or pick a code from this list', 'O elige un código de esta lista'))}</p><ul class="h-codes__l">${list.map((l) => `<li><button type="button" class="h-code" data-h-pick="${esc(l.id)}"><b>${esc(H.code(l))}</b><span>${esc(farmOf(l).name)}</span></button></li>`).join('')}</ul><p class="dt-small">${esc(T('Example codes: each real bag carries its own.', 'Códigos de ejemplo: cada bolsa real trae el suyo.'))}</p></div>
      <div class="h-scanres" data-h-scanres aria-live="polite">${last ? scanRes(last, false) : ''}</div>`;
  };

  /* ---------- Tu diario de taza ---------- */
  const BREWS = () => [['v60', 'V60'], ['chemex', 'Chemex'], ['press', T('French press', 'Prensa francesa')], ['aero', 'AeroPress'], ['espresso', 'Espresso'], ['other', T('Other', 'Otro')]];
  const diary = () => (Array.isArray(DT.kept('hdiary', [])) ? DT.kept('hdiary', []) : []).filter((e) => e && lotOf(e.lot));
  const cupsTxt = (n) => T(`${n} of 5 cups`, `${n} de 5 tazas`);
  const cupsIco = (n) => `<span class="h-cupsv" aria-hidden="true">${[1, 2, 3, 4, 5].map((i) => `<span class="${i <= n ? 'is-on' : ''}">${H.icon('cup')}</span>`).join('')}</span>`;
  const dayTxt = (t) => { try { return new Date(t).toLocaleDateString(DT.lang === 'es' ? 'es-CO' : 'en-US', { day: 'numeric', month: 'short' }); } catch (e) { return ''; } };
  const diaryList = () => {
    const d = diary().slice().reverse();
    if (!d.length) return `<p class="h-wait">${esc(T('No notes yet. Your first one appears here.', 'Aún no tienes notas. La primera aparece aquí.'))}</p>`;
    const bn = Object.fromEntries(BREWS());
    return `<ul class="h-dl">${d.map((e) => { const l = lotOf(e.lot); const g = farmOf(l); return `<li class="h-de" data-h-de="${esc(e.id)}"><div class="h-de__b"><p class="h-de__t">${esc(DT.lotTitle(l))} <span>· ${esc(g.name)}</span></p><p class="h-de__m">${esc(bn[e.brew] || '')}${e.brew ? ' · ' : ''}${cupsIco(e.cups)}<span class="dt-sr">${esc(cupsTxt(e.cups))}</span> · ${esc(dayTxt(e.t))}</p>${e.note ? `<p class="h-de__n">${esc(e.note)}</p>` : ''}</div><button type="button" class="h-rm" data-h-del="${esc(e.id)}">${esc(T('Delete', 'Borrar'))}<span class="dt-sr">: ${esc(T('the note on', 'la nota de'))} ${esc(DT.lotTitle(l))}</span></button></li>`; }).join('')}</ul>`;
  };
  const bodyDiary = () => {
    const pre = String(DT.kept('hdlot', '') || ''); const byFarm = new Map();
    bagLots().forEach((l) => { const g = farmOf(l); if (!byFarm.has(g.id)) byFarm.set(g.id, [g, []]); byFarm.get(g.id)[1].push(l); });
    const n = diary().length;
    return `${proto(T('Prototype: it is saved in this browser only. In the store it stays in your account.', 'Prototipo: se guarda solo en este navegador. En la tienda queda en tu cuenta.'))}
      <form class="h-dform" data-h-diary novalidate>
        <div class="h-f"><label class="h-fl" for="h-dlot">${esc(T('Which coffee did you taste?', '¿Qué café probaste?'))}</label><select id="h-dlot" class="dt-input" data-h-dlot><option value="">${esc(T('Choose a lot', 'Elige un lote'))}</option>${[...byFarm.values()].map(([g, ls]) => `<optgroup label="${esc(g.name)}">${ls.map((l) => `<option value="${esc(l.id)}"${l.id === pre ? ' selected' : ''}>${esc(DT.lotTitle(l))} · ${esc(H.code(l))}</option>`).join('')}</optgroup>`).join('')}</select></div>
        <fieldset class="h-f"><legend class="h-fl">${esc(T('How did you make it?', '¿Cómo lo preparaste?'))}</legend><div class="h-opts">${BREWS().map(([val, txt]) => `<label class="h-rad"><input type="radio" name="h-brew" value="${val}"><span>${esc(txt)}</span></label>`).join('')}</div></fieldset>
        <fieldset class="h-f"><legend class="h-fl">${esc(T('How many cups do you give it?', '¿Cuántas tazas le das?'))}</legend><div class="h-cups">${[1, 2, 3, 4, 5].map((i) => `<label class="h-cup" data-h-cup="${i}"><input type="radio" name="h-cups" value="${i}">${H.icon('cup')}<span class="dt-sr">${esc(cupsTxt(i))}</span></label>`).join('')}<span class="h-cups__t" data-h-cupst aria-hidden="true"></span></div></fieldset>
        <div class="h-f"><label class="h-fl" for="h-dnote">${esc(T('Short note', 'Nota corta'))} <span class="h-opt">${esc(T('(optional)', '(opcional)'))}</span></label><textarea id="h-dnote" class="dt-input h-ta" rows="2" maxlength="140" data-h-dnote placeholder="${esc(T('E.g. sweet; next time a finer grind', 'Ej.: dulce; la próxima, molienda más fina'))}"></textarea><p class="dt-small h-count" data-h-dcount aria-hidden="true">0/140</p></div>
        <p class="h-err" data-h-derr role="alert" hidden></p>
        <div class="h-acts"><button type="submit" class="dt-btn">${H.icon('diario')}${esc(T('Save in the diary', 'Guardar en el diario'))}</button></div>
      </form>
      <section class="h-dlist" aria-labelledby="h-dl-t"><h3 class="h-sub" id="h-dl-t" tabindex="-1">${esc(T('Your notes', 'Tus notas'))} <span data-h-dn>(${n})</span></h3><div data-h-dlist>${diaryList()}</div></section>`;
  };

  /* ---------- Calcula tu receta: general guide ---------- */
  const METHODS = () => [
    { id: 'v60', name: 'V60', w: 250, r: 16, grind: T('Medium-fine', 'Media-fina'), time: T('2:30 to 3:30 min', '2:30 a 3:30 min') },
    { id: 'chemex', name: 'Chemex', w: 250, r: 16, grind: T('Medium-coarse', 'Media-gruesa'), time: T('4 to 5 min', '4 a 5 min') },
    { id: 'press', name: T('French press', 'Prensa francesa'), w: 250, r: 15, grind: T('Coarse', 'Gruesa'), time: T('4 min steeping', '4 min de reposo') },
    { id: 'aero', name: 'AeroPress', w: 220, r: 15, grind: T('Fine-medium', 'Fina-media'), time: T('1:30 to 2 min', '1:30 a 2 min'), one: true },
    { id: 'espresso', name: 'Espresso', g: 18, out: 36, grind: T('Fine', 'Fina'), time: T('25 to 30 s', '25 a 30 s'), max: 4 }
  ];
  const recSt = () => { const s = DT.kept('hrecipe', null) || {}; const m = METHODS().find((x) => x.id === s.m) || METHODS()[0]; const max = m.max || 8; return { m, cups: Math.max(1, Math.min(max, Math.round(Number(s.cups) || 2))) }; };
  const recOut = () => {
    const { m, cups } = recSt();
    const coffee = m.g ? m.g * cups : Math.round((m.w * cups) / m.r);
    const big = (label, val, unit) => `<div class="h-rv"><span class="h-rv__l">${esc(label)}</span><b class="h-rv__v">${esc(DT.n(val))}<small> ${esc(unit)}</small></b></div>`;
    return `<div class="h-rvs">${big(T('Coffee', 'Café'), coffee, 'g')}${m.g ? big(T('In the cup', 'En la taza'), m.out * cups, 'g') : big(T('Water', 'Agua'), m.w * cups, 'ml')}</div>
      <dl class="h-rfacts"><div><dt>${esc(T('Ratio', 'Proporción'))}</dt><dd>${m.g ? '1:2' : `1:${m.r}`}</dd></div><div><dt>${esc(T('Grind', 'Molienda'))}</dt><dd>${esc(m.grind)}</dd></div><div><dt>${esc(T('Time', 'Tiempo'))}</dt><dd>${esc(m.time)}</dd></div>${m.g ? '' : `<div><dt>${esc(T('Water', 'Agua'))}</dt><dd>${esc(T('Just off the boil, 92-96 °C', 'Recién hervida, 92-96 °C'))}</dd></div>`}</dl>
      ${m.one && cups > 1 ? `<p class="dt-small">${esc(T('An AeroPress makes one cup at a time: repeat it for each cup.', 'La AeroPress hace una taza a la vez: repítela por cada taza.'))}</p>` : ''}`;
  };
  const bodyRecipe = () => {
    const { m, cups } = recSt();
    return `<fieldset class="h-f"><legend class="h-fl">${esc(T('Method', 'Método'))}</legend><div class="h-opts">${METHODS().map((x) => `<button type="button" class="dt-chipf h-chip" data-h-m="${x.id}" aria-pressed="${x.id === m.id}">${esc(x.name)}</button>`).join('')}</div></fieldset>
      <div class="h-f"><span class="h-fl" id="h-rc-l">${esc(m.g ? T('Cups (double shots)', 'Tazas (dobles)') : T('Cups', 'Tazas'))}</span><div class="h-step" role="group" aria-labelledby="h-rc-l"><button type="button" class="h-step__b" data-h-cups="-1" aria-label="${esc(T('One cup less', 'Una taza menos'))}"${cups <= 1 ? ' disabled' : ''}>${H.icon('minus')}</button><output class="h-step__v" data-h-rcups aria-live="polite">${cups}</output><button type="button" class="h-step__b" data-h-cups="1" aria-label="${esc(T('One cup more', 'Una taza más'))}"${cups >= (m.max || 8) ? ' disabled' : ''}>${H.icon('plus')}</button><span class="dt-small">${esc(m.g ? T('of 36 g each', 'de 36 g cada una') : T(`of ${m.w} ml each`, `de ${m.w} ml cada una`))}</span></div></div>
      <div class="h-rres" data-h-rres aria-live="polite">${recOut()}</div>
      ${note(T('General guide: adjust it to your taste. Weigh coffee and water; 1 ml of water weighs 1 g.', 'Guía general: ajústala a tu gusto. Pesa el café y el agua; 1 ml de agua pesa 1 g.'))}`;
  };

  /* ---------- Cómo comprar: the purchase rules, short ---------- */
  const bodyBuy = () => `<ol class="h-steps">${DT.steps().map((s, i) => `<li><span class="h-steps__n" aria-hidden="true">${i + 1}</span><div><b>${esc(s.title)}</b><p class="dt-small">${esc(s.text)}</p></div></li>`).join('')}</ol>
    <ul class="h-rules">${[
      T('Each lot is its own order and is paid separately.', 'Cada lote es un pedido aparte y se paga por separado.'),
      T('When you pay you only authorize: we charge if the farm confirms within 24 h; if not, the hold is cancelled.', 'Al pagar solo autorizas: cobramos si la finca confirma en 24 h; si no, se anula la retención.'),
      T('Roasted and green come out of the same kilos of each lot: a size that no longer fits is blocked.', 'Tostado y verde salen de los mismos kilos de cada lote: un tamaño que ya no cabe se bloquea.'),
      T('Next harvests are not sold or reserved: you can ask us to let you know.', 'Las próximas cosechas no se venden ni se reservan: puedes pedir que te avisemos.'),
      T('35 kg boxes of green are quoted separately.', 'Las cajas de 35 kg de verde se cotizan aparte.')
    ].map((x) => `<li>${H.icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>
    ${DT.roles()}
    <p class="dt-small">${DT.exTag(T('Example prices', 'Precios de ejemplo'))}${esc(T('You see shipping and the total before authorizing.', 'Ves el envío y el total antes de autorizar.'))}</p>`;

  /* ---------- Todas las fincas ---------- */
  const resOf = (v) => { const F = I().F; try { return (v && v.res ? v.res(DT) : F ? F.res() : DT.growers.map((g) => ({ g }))); } catch (e) { return DT.growers.map((g) => ({ g })); } };
  const bodyFarms = (v) => {
    const F = I().F; const view = I().view ? I().view(v) : 'farm'; const res = resOf(v); const total = DT.growers.length;
    const withCoffee = res.filter((r) => DT.lotsOf(r.g.id).some(DT.isOpen)).length;
    const filtered = !!(F && F.active && F.active());
    const items = res.map((r) => {
      const g = r.g; const f = I().face ? I().face(g, view) : { name: g.name, sub: place(g) }; const n = DT.lotsOf(g.id).filter(DT.isOpen).length;
      const hay = DT.norm([g.name, DT.t(g.person || ''), DT.town(g.town).name].join(' '));
      return `<li data-h-hay="${esc(hay)}"><button type="button" class="h-fb" data-h-farm="${esc(g.id)}"><span class="h-fb__ph">${I().photo ? I().photo(g, view, { sizes: '64px', sm: true }) : ''}</span><span class="h-fb__t"><b>${esc(f.name)}</b><span>${esc(view === 'grower' ? `${g.name} · ${DT.town(g.town).name}` : place(g))}</span><span class="h-fb__n${n ? '' : ' is-off'}">${esc(n ? (I().nOpen ? I().nOpen(n) : String(n)) : T('Nothing to buy today', 'Sin café a la venta hoy'))}</span></span>${H.icon('chev', 'h-fb__go')}</button></li>`;
    }).join('');
    return `<p class="h-lead">${esc(filtered ? T(`${res.length} of ${total} farms match your search.`, `${res.length} de ${total} fincas coinciden con tu búsqueda.`) : T(`${total} farms · ${withCoffee} with coffee today. Tap one to go to it.`, `${total} fincas · ${withCoffee} con café hoy. Toca una para ir a ella.`))}${filtered ? ` <button type="button" class="dt-link" data-h-fall>${esc(T('See every farm', 'Ver todas las fincas'))}</button>` : ''}</p>
      ${res.length > 6 ? `<div class="h-fq">${H.icon('buscar')}<label class="dt-sr" for="h-fq">${esc(T('Look for a farm', 'Buscar una finca'))}</label><input type="search" id="h-fq" class="h-fq__in" data-h-fq autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="${esc(T('Farm, grower or town', 'Finca, caficultor o municipio'))}"><p class="h-fq__n" role="status" data-h-fqn></p></div>` : ''}
      <ul class="h-flist">${items}</ul><p class="h-wait" data-h-fnone hidden>${esc(T('No farm with that name. Try another word.', 'Ninguna finca con ese nombre. Prueba otra palabra.'))}</p>`;
  };

  /* ---------- body ---------- */
  const BODY = { comparar: bodyCmp, encuentra: bodyFind, escanea: bodyScan, diario: bodyDiary, receta: bodyRecipe, comprar: bodyBuy, fincas: bodyFarms };
  /* the options a body was drawn with (sub, close, compact) ride on it, so a redraw by the kit keeps them */
  const KEEP = ['sub', 'close', 'compact'];
  const keptO = (o) => { const x = {}; KEEP.forEach((n) => { if (o[n] !== undefined) x[n] = o[n]; }); return Object.keys(x).length ? ` data-h-o="${esc(JSON.stringify(x))}"` : ''; };
  const readO = (el) => { try { return JSON.parse(el.getAttribute('data-h-o') || '{}') || {}; } catch (e) { return {}; } };
  H.body = (k, v, o = {}) => { css(); const f = BODY[k]; if (!f) return ''; return `<div class="h-b h-b--${k}" data-h-body="${k}"${keptO(o)}>${H.head(k, o)}${f(v || (cur && cur.v), o)}</div>`; };

  /* ---------- page helpers ---------- */
  let cur = null;
  H.say = (msg) => { const root = cur && cur.root; if (!root) return; let live = root.querySelector('.h-live'); if (!live) { live = document.createElement('p'); live.className = 'dt-sr h-live'; live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite'); root.appendChild(live); } live.textContent = ''; setTimeout(() => { live.textContent = msg; }, 30); };
  H.focus = (panel) => { if (!panel) return; const h = panel.querySelector('[id^="h-t-"]') || panel; if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) {} };
  /* brings el into view inside its nearest own scroller (a panel body), never by scrolling the page */
  const scroller = (el) => { for (let a = el.parentElement; a && a !== document.body && a !== document.documentElement; a = a.parentElement) { if (/(auto|scroll)/.test(getComputedStyle(a).overflowY) && a.scrollHeight > a.clientHeight + 1) return a; } return null; };
  const reveal = (el) => {
    if (!el || !el.isConnected) return; const sc = scroller(el); if (!sc) return;
    const r = el.getBoundingClientRect(); const s = sc.getBoundingClientRect(); const pad = 14;
    /* all of it when it fits, else its top (the count and the first lot) at the top of the scroller */
    const d = r.height + 2 * pad <= s.height ? r.bottom - s.bottom + pad : r.top - s.top - pad;
    if (d > 1) sc.scrollBy({ top: d, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  /* the page's scrollbar keeps its room while locked (no sideways jump on computers).
     The site's own CSS sets overflow on html with !important, so the lock has to carry it too or the page keeps moving behind */
  let locks = 0, prevOverflow = '', prevGutter = '', prevOver = '';
  const unlock = () => { const de = document.documentElement; de.style.removeProperty('overflow'); if (prevOverflow) de.style.overflow = prevOverflow; de.style.scrollbarGutter = prevGutter; de.style.overscrollBehavior = prevOver; };
  H.lock = (on) => { const de = document.documentElement; if (on) { if (!locks++) { prevOverflow = de.style.overflow; prevGutter = de.style.scrollbarGutter; prevOver = de.style.overscrollBehavior; if (window.innerWidth > de.clientWidth) de.style.scrollbarGutter = 'stable'; de.style.setProperty('overflow', 'hidden', 'important'); de.style.overscrollBehavior = 'none'; } } else if (locks) { if (!--locks) unlock(); } };
  H.lock.reset = () => { if (locks) { locks = 0; unlock(); } };
  const tabbable = (box) => [...box.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])')].filter((el) => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden' && !el.closest('[inert]') && !(el.type === 'radio' && !el.checked && box.querySelector(`input[type=radio][name="${el.name}"]:checked`)));
  H.trap = (box, e) => {
    if (!box || e.key !== 'Tab') return; const f = tabbable(box); if (!f.length) { e.preventDefault(); return; }
    const first = f[0]; const last = f[f.length - 1]; const a = document.activeElement;
    if (!box.contains(a)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); } else if (e.shiftKey && (a === first || a === box.querySelector('[id^="h-t-"],#l-sheet-t'))) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
  };
  /* only straight back from that lot page: the route the page comes from is known before dt.js draws the form
     (a capture listener on window runs before dt.js's own hashchange listener) */
  let fromLot = false;
  window.addEventListener('hashchange', (e) => { fromLot = /\/lote\//.test(String(e.oldURL || '')); }, true);
  H.resume = () => { const k = String(DT.kept('hback', '') || ''); if (k) DT.keep('hback', ''); const ok = fromLot; fromLot = false; return ok && H.KEYS.includes(k) ? k : ''; };

  /* keeps boxes, buttons and badges in step with the choice */
  H.sync = () => {
    const ids = cmp.ids(); const full = ids.length >= cmp.max; const b = H.badge('comparar');
    document.querySelectorAll('input[data-h-cmp]').forEach((inp) => { const on = ids.includes(inp.getAttribute('data-h-cmp')); inp.checked = on; const lab = inp.closest('.h-cbox'); if (lab) { lab.classList.toggle('is-on', on); lab.classList.toggle('is-full', full && !on); } });
    document.querySelectorAll('[data-h-cmpbtn]').forEach((btn) => { const on = ids.includes(btn.getAttribute('data-h-cmpbtn')); btn.setAttribute('aria-pressed', String(on)); const s = btn.querySelector('[data-h-cmpl]'); if (s) s.textContent = on ? T('In comparison', 'En comparación') : T('Compare', 'Comparar'); });
    document.querySelectorAll('[data-h-badge="comparar"]').forEach((el) => { el.textContent = b; el.hidden = !b; });
  };
  /* the control that has the focus, as a selector to find it again after a redraw */
  const KEYATTR = ['data-h-cmprm', 'data-h-cmpbtn', 'data-h-farm', 'data-dt-lot', 'data-h-q', 'data-h-del', 'data-h-m', 'data-h-cups', 'data-h-pick', 'data-h-todiary', 'data-h-go', 'data-h-cmpclr', 'data-h-close', 'data-h-fall', 'data-h-freset'];
  const sel = (el) => { if (!el) return ''; if (el.id) return `#${CSS.escape(el.id)}`; const a = KEYATTR.find((n) => el.hasAttribute(n)); if (!a) return ''; const val = el.getAttribute(a); const v2 = el.getAttribute('data-h-v'); return `[${a}${val ? `="${CSS.escape(val)}"` : ''}]${v2 ? `[data-h-v="${CSS.escape(v2)}"]` : ''}`; };
  H.refresh = (k, o = {}) => {
    document.querySelectorAll(`[data-h-body="${k}"]`).forEach((el) => {
      const a = document.activeElement; const inside = a && el.contains(a); const s = inside ? sel(a) : ''; const y = (el.closest('.h-scroll') || el.parentElement || el).scrollTop;
      const t = document.createElement('div'); t.innerHTML = H.body(k, cur && cur.v, Object.assign(readO(el), o)); const nu = t.firstElementChild; el.replaceWith(nu);
      const sc = nu.closest('.h-scroll') || nu.parentElement; if (sc) sc.scrollTop = y;
      if (inside) { let back = (o.focus && nu.querySelector(o.focus)) || (s && nu.querySelector(s)); if (back && back.disabled) { const m = /^\[([\w-]+)/.exec(s); back = m ? nu.querySelector(`[${m[1]}]:not([disabled])`) : null; } if (back) try { back.focus({ preventScroll: true }); } catch (e) {} else H.focus(nu); }
    });
  };

  /* ---------- wiring ---------- */
  H.wire = (root, v, hooks = {}) => {
    css(); if (cur && cur.off) cur.off();
    const me = { root, v, hooks }; cur = me;
    const inScope = (el) => !!el && (root.contains(el) || !!el.closest('.h-b'));
    const changed = (k) => { H.sync(); if (k === 'comparar') H.refresh('comparar'); if (hooks.changed) try { hooks.changed(k); } catch (e) { console.error(e); } };
    const full = () => { DT.toast(fullMsg()); H.say(fullMsg()); };
    const addSay = (on) => { const n = cmp.ids().length; H.say(on ? T(`Added to the comparison: ${n} of 3.`, `Añadido a la comparación: ${n} de 3.`) : T(`Removed from the comparison: ${n} of 3.`, `Quitado de la comparación: ${n} de 3.`)); };
    const closeK = (o) => { if (hooks.close) hooks.close(o || {}); };
    const goDiary = (lotId, el) => {
      DT.keep('hdlot', lotId);
      if (hooks.open) { hooks.open('diario', el); return; }
      const b = el.closest('.h-b'); if (!b) return; const t = document.createElement('div'); t.innerHTML = H.body('diario', v, readO(b)); const nu = t.firstElementChild; b.replaceWith(nu); H.focus(nu);
    };
    /* a 4th lot is refused before the box changes */
    const onCap = (e) => {
      const t = e.target; if (!(t instanceof Element) || !inScope(t)) return;
      if (t.matches('input[data-h-cmp]') && t.checked && !cmp.has(t.getAttribute('data-h-cmp')) && cmp.ids().length >= cmp.max) { e.preventDefault(); full(); }
    };
    const onClick = (e) => {
      const t = e.target; if (!(t instanceof Element) || !inScope(t)) return;
      const el = t.closest('[data-h-open],[data-h-close],[data-h-farm],[data-h-go],[data-h-cmpbtn],[data-h-cmprm],[data-h-cmpclr],[data-h-q],[data-h-freset],[data-h-pick],[data-h-todiary],[data-h-del],[data-h-m],[data-h-cups],[data-h-fall],[data-dt-lot]');
      if (!el || el.disabled || !inScope(el)) return;
      if (el.hasAttribute('data-dt-lot')) { const b = el.closest('[data-h-body]'); if (b) DT.keep('hback', b.getAttribute('data-h-body')); return; } /* dt.js opens the lot */
      if (el.hasAttribute('data-h-open')) { if (hooks.open) { e.preventDefault(); hooks.open(el.getAttribute('data-h-open'), el); } return; }
      e.preventDefault();
      if (el.hasAttribute('data-h-close')) { closeK({ via: el }); return; }
      if (el.hasAttribute('data-h-farm')) { const id = el.getAttribute('data-h-farm'); closeK({ focus: false }); if (hooks.jump) hooks.jump(id, el); return; }
      if (el.hasAttribute('data-h-go')) { if (hooks.open) hooks.open(el.getAttribute('data-h-go'), el); return; }
      if (el.hasAttribute('data-h-cmpbtn')) { const r = cmp.toggle(el.getAttribute('data-h-cmpbtn')); if (r === 'full') { full(); return; } addSay(r === 'on'); changed('comparar'); return; }
      if (el.hasAttribute('data-h-cmprm')) {
        const id = el.getAttribute('data-h-cmprm'); const ids = cmp.ids(); const i = ids.indexOf(id); cmp.set(ids.filter((x) => x !== id)); const rest = cmp.ids();
        H.sync(); H.refresh('comparar', { focus: rest.length ? `[data-h-cmprm="${CSS.escape(rest[Math.min(i, rest.length - 1)])}"]` : '[data-h-close].dt-btn' });
        addSay(false); if (hooks.changed) hooks.changed('comparar'); return;
      }
      if (el.hasAttribute('data-h-cmpclr')) { cmp.set([]); H.sync(); H.refresh('comparar', { focus: '[data-h-close].dt-btn' }); H.say(T('Comparison emptied.', 'Comparación vacía.')); if (hooks.changed) hooks.changed('comparar'); return; }
      if (el.hasAttribute('data-h-q')) {
        const st = findSt(); const k = el.getAttribute('data-h-q'); const val = el.getAttribute('data-h-v'); st[k] = st[k] === val ? '' : val; DT.keep('hfind', st);
        const b = el.closest('.h-b'); if (!b) return;
        b.querySelectorAll(`[data-h-q="${k}"]`).forEach((x) => x.setAttribute('aria-pressed', String(st[k] === x.getAttribute('data-h-v'))));
        const res = b.querySelector('[data-h-res]'); if (res) res.innerHTML = findRes();
        const any = st.brew || st.taste || st.fmt; const rb = b.querySelector('[data-h-freset]');
        if (!rb && any) b.insertAdjacentHTML('beforeend', `<p><button type="button" class="dt-link" data-h-freset>${esc(T('Start again', 'Empezar de nuevo'))}</button></p>`);
        else if (rb && !any && rb.parentElement) rb.parentElement.remove();
        if (any) H.say(res && res.querySelector('.h-sug') ? findN(res.querySelectorAll('.h-sl').length) : T('No lot matches all of that.', 'Ningún lote coincide con todo eso.'));
        /* once the three questions have an answer, the lots come into view inside the panel (not the page) */
        if (res && st.brew && st.taste && st.fmt) requestAnimationFrame(() => reveal(res));
        if (hooks.changed) try { hooks.changed('encuentra'); } catch (er) { console.error(er); }
        return;
      }
      if (el.hasAttribute('data-h-freset')) { DT.keep('hfind', {}); H.refresh('encuentra', { focus: '[data-h-q]' }); if (hooks.changed) hooks.changed('encuentra'); return; }
      if (el.hasAttribute('data-h-pick')) {
        const l = lotOf(el.getAttribute('data-h-pick')); const b = el.closest('.h-b'); if (!l || !b) return;
        const inp = b.querySelector('[data-h-code]'); if (inp) inp.value = H.code(l); DT.keep('hscan', H.code(l));
        const out = b.querySelector('[data-h-scanres]'); if (out) { out.innerHTML = scanCard(l); const h = out.querySelector('#h-sc-t'); if (h) try { h.focus(); } catch (er) {} }
        return;
      }
      if (el.hasAttribute('data-h-todiary')) { goDiary(el.getAttribute('data-h-todiary'), el); return; }
      if (el.hasAttribute('data-h-del')) {
        const id = el.getAttribute('data-h-del'); const d = diary(); const i = d.slice().reverse().findIndex((x) => x.id === id);
        DT.keep('hdiary', d.filter((x) => x.id !== id)); const b = el.closest('.h-b'); if (!b) return;
        const box = b.querySelector('[data-h-dlist]'); if (box) box.innerHTML = diaryList(); const cnt = b.querySelector('[data-h-dn]'); if (cnt) cnt.textContent = `(${diary().length})`;
        const dels = b.querySelectorAll('[data-h-del]'); const next = dels[Math.min(i, dels.length - 1)];
        try { (next || b.querySelector('#h-dl-t')).focus(); } catch (er) {}
        H.say(T('Note deleted.', 'Nota borrada.')); if (hooks.changed) hooks.changed('diario'); return;
      }
      if (el.hasAttribute('data-h-m') || el.hasAttribute('data-h-cups')) {
        const st = recSt(); const s = { m: st.m.id, cups: st.cups };
        if (el.hasAttribute('data-h-m')) { s.m = el.getAttribute('data-h-m'); } else s.cups = st.cups + Number(el.getAttribute('data-h-cups'));
        DT.keep('hrecipe', s); H.refresh('receta'); return;
      }
      if (el.hasAttribute('data-h-fall')) {
        const F = I().F; if (F) { F.clear(); if (v && v.fill) v.fill(root, DT); if (F.sync) F.sync(root, v); }
        H.refresh('fincas', { focus: '[data-h-farm]' }); if (hooks.changed) hooks.changed('buscar');
      }
    };
    const onChange = (e) => {
      const t = e.target; if (!(t instanceof Element) || !inScope(t)) return;
      if (t.matches('input[data-h-cmp]')) {
        const id = t.getAttribute('data-h-cmp'); const want = t.checked; const has = cmp.has(id);
        if (want && !has) { if (cmp.toggle(id) === 'full') { t.checked = false; full(); return; } } else if (!want && has) cmp.toggle(id); else return;
        addSay(want); changed('comparar'); return;
      }
      if (t.matches('input[name="h-cups"]')) { const n = Number(t.value); const b = t.closest('.h-cups'); if (b) { b.querySelectorAll('[data-h-cup]').forEach((x) => x.classList.toggle('is-on', Number(x.getAttribute('data-h-cup')) <= n)); const s = b.querySelector('[data-h-cupst]'); if (s) s.textContent = cupsTxt(n); } }
    };
    const onInput = (e) => {
      const t = e.target; if (!(t instanceof Element) || !inScope(t)) return;
      if (t.matches('[data-h-fq]')) {
        const b = t.closest('.h-b'); const toks = DT.norm(t.value).split(/\s+/).filter(Boolean); let n = 0;
        b.querySelectorAll('.h-flist > li').forEach((li) => { const ok = toks.every((w) => (li.getAttribute('data-h-hay') || '').includes(w)); li.hidden = !ok; if (ok) n++; });
        const none = b.querySelector('[data-h-fnone]'); if (none) none.hidden = n > 0; const all = b.querySelectorAll('.h-flist > li').length; const st = b.querySelector('[data-h-fqn]'); if (st) st.textContent = toks.length ? T(`${n} of ${all} farms`, `${n} de ${all} fincas`) : '';
        return;
      }
      if (t.matches('[data-h-dnote]')) { const c = t.closest('.h-b').querySelector('[data-h-dcount]'); if (c) c.textContent = `${t.value.length}/140`; }
    };
    const onSubmit = (e) => {
      const f = e.target; if (!(f instanceof Element) || !inScope(f)) return;
      if (f.matches('[data-h-scanf]')) {
        e.preventDefault(); const inp = f.querySelector('[data-h-code]'); const val = inp ? inp.value : ''; DT.keep('hscan', val);
        const out = f.closest('.h-b').querySelector('[data-h-scanres]'); if (!out) return; out.innerHTML = scanRes(val, true);
        const h = out.querySelector('#h-sc-t'); if (h) try { h.focus(); } catch (er) {}
        return;
      }
      if (f.matches('[data-h-diary]')) {
        e.preventDefault(); const lot = f.querySelector('[data-h-dlot]').value; const brew = (f.querySelector('input[name="h-brew"]:checked') || {}).value || ''; const cups = Number((f.querySelector('input[name="h-cups"]:checked') || {}).value || 0); const txt = f.querySelector('[data-h-dnote]').value.trim().slice(0, 140);
        const err = f.querySelector('[data-h-derr]');
        if (!lot || !cups) { err.hidden = false; err.textContent = !lot ? T('Choose the coffee you tasted.', 'Elige el café que probaste.') : T('Give it from 1 to 5 cups.', 'Dale de 1 a 5 tazas.'); try { (!lot ? f.querySelector('[data-h-dlot]') : f.querySelector('input[name="h-cups"]')).focus(); } catch (er) {} return; }
        err.hidden = true; const id = `d${Date.now().toString(36)}`;
        DT.keep('hdiary', diary().concat({ id, lot, brew, cups, note: txt, t: Date.now() })); DT.keep('hdlot', lot);
        f.querySelectorAll('input[type=radio]').forEach((x) => { x.checked = false; }); f.querySelector('[data-h-dnote]').value = '';
        f.querySelectorAll('[data-h-cup]').forEach((x) => x.classList.remove('is-on')); const s = f.querySelector('[data-h-cupst]'); if (s) s.textContent = ''; const c = f.querySelector('[data-h-dcount]'); if (c) c.textContent = '0/140';
        const b = f.closest('.h-b'); const box = b.querySelector('[data-h-dlist]'); if (box) box.innerHTML = diaryList(); const cnt = b.querySelector('[data-h-dn]'); if (cnt) cnt.textContent = `(${diary().length})`;
        H.say(T('Note saved in your diary.', 'Nota guardada en tu diario.')); DT.toast(T('Note saved in this browser.', 'Nota guardada en este navegador.'));
        if (hooks.changed) hooks.changed('diario');
      }
    };
    document.addEventListener('click', onCap, true);
    document.addEventListener('click', onClick);
    document.addEventListener('change', onChange);
    document.addEventListener('input', onInput);
    document.addEventListener('submit', onSubmit);
    const off = () => {
      document.removeEventListener('click', onCap, true); document.removeEventListener('click', onClick); document.removeEventListener('change', onChange);
      document.removeEventListener('input', onInput); document.removeEventListener('submit', onSubmit); if (cur === me) cur = null;
    };
    me.off = off; H.sync();
    return off;
  };

  /* ---------- CSS (once) ---------- */
  let cssDone = false;
  function css() {
    if (cssDone || !document.head) return; cssDone = true;
    const s = document.createElement('style'); s.id = 'dt-herr-css'; s.textContent = CSS_TEXT; document.head.appendChild(s);
  }
  H.css = css;
  const CSS_TEXT = `
.dtv .h-ico{width:22px;height:22px;stroke-width:1.6}
.dtv .h-badge{display:inline-grid;place-items:center;min-width:19px;height:19px;padding:0 5px;border-radius:10px;background:var(--brown);color:#fff;font:600 11px/1 Poppins,sans-serif;font-variant-numeric:tabular-nums}
.dtv .h-scroll{overscroll-behavior:contain}
.dtv .h-b{container-type:inline-size;display:grid;grid-template-columns:minmax(0,1fr);gap:18px;align-content:start;color:var(--ink);font:400 14px/1.55 Poppins,sans-serif}
.dtv .h-ph{display:flex;align-items:center;gap:12px;min-width:0}
.dtv .h-ph__ico{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--paper);color:var(--brown)}
.dtv .h-ph__tx{flex:1;min-width:0}
.dtv .h-ph__t{font-family:"Yanone Kaffeesatz",sans-serif;font-weight:600;font-size:32px;line-height:1;text-transform:uppercase;letter-spacing:.005em;color:var(--ink);outline:none}
.dtv .h-ph__s{margin-top:3px;font-size:12.5px;color:var(--ink-3)}
.dtv .h-x{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--paper);color:var(--ink);transition:background .2s}
.dtv .h-x:hover{background:var(--sand)}
.dtv .h-lead{font-size:13.5px;line-height:1.55;color:var(--ink-2);max-width:68ch}
.dtv .h-sub{font:500 11px/1.4 Oswald,sans-serif;letter-spacing:1.4px;text-transform:uppercase;color:var(--ink-3);outline:none}
.dtv .h-mut{color:var(--ink-3)}
.dtv .h-proto,.dtv .h-note{display:flex;gap:10px;align-items:flex-start;padding:11px 14px;border-radius:12px;font-size:12.5px;line-height:1.5}
.dtv .h-proto{background:var(--cream);color:var(--brown)}
.dtv .h-note{background:var(--paper);color:var(--ink-2)}
.dtv .h-proto .h-ico,.dtv .h-note .h-ico{flex:none;width:18px;height:18px;margin-top:1px}
.dtv .h-acts{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.dtv .h-acts .dt-btn .h-ico,.dtv .h-sl__act .dt-btn .h-ico{width:18px;height:18px}
.dtv .h-wait{display:flex;gap:10px;align-items:center;padding:16px;border:1px dashed var(--line-2);border-radius:12px;color:var(--ink-3);font-size:13px}
.dtv .h-wait .h-ico{flex:none;width:20px;height:20px}
.dtv .h-err{padding:10px 14px;border-radius:10px;background:#fbeae6;color:#8a2d1c;font-size:13px}
.dtv .h-f{display:grid;gap:8px;min-width:0;border:0}
.dtv .h-fl{display:block;font:500 13px/1.4 Poppins,sans-serif;color:var(--ink)}
.dtv .h-opt{font-weight:400;color:var(--ink-3)}
.dtv .h-opts{display:flex;flex-wrap:wrap;gap:8px}
.dtv .h-chip{height:auto;min-height:40px;padding:8px 15px;white-space:normal;text-align:left;line-height:1.25}
.dtv .h-farmb,.dtv .h-rm{position:relative;display:inline-flex;align-items:center;min-height:32px;font:500 12.5px/1.3 Poppins,sans-serif;color:var(--ink);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:rgba(22,21,19,.35);text-align:left}
.dtv .h-farmb::after,.dtv .h-rm::after{content:"";position:absolute;left:-4px;right:-4px;top:50%;height:44px;transform:translateY(-50%)}
/* compare check on product cards */
.dtv .h-pli{display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-width:0}
.dtv .h-pli>.dt-prod{flex:1 1 auto;align-self:stretch}
.dtv .h-cbox{position:relative;flex:none;display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 14px 0 10px;border:1px solid var(--line-2);border-radius:999px;background:#fff;color:var(--ink);font:500 12.5px/1 Poppins,sans-serif;cursor:pointer;-webkit-user-select:none;user-select:none;transition:background .15s,color .15s,border-color .15s}
.dtv .h-cbox::after{content:"";position:absolute;left:-4px;right:-4px;top:50%;height:44px;transform:translateY(-50%)}
.dtv .h-cbox__in{position:absolute;opacity:0;width:1px;height:1px;margin:0;pointer-events:none}
.dtv .h-cbox__sq{display:grid;place-items:center;width:17px;height:17px;border:1.6px solid currentColor;border-radius:5px}
.dtv .h-cbox__sq .h-ico{width:13px;height:13px;stroke-width:2.6;opacity:0}
.dtv .h-cbox.is-on,.dtv .h-cbox:has(.h-cbox__in:checked){background:var(--brown);border-color:var(--brown);color:#fff}
.dtv .h-cbox.is-on .h-cbox__sq .h-ico,.dtv .h-cbox__in:checked~.h-cbox__sq .h-ico{opacity:1}
.dtv .h-cbox.is-full{opacity:.62}
.dtv .h-cbox:has(.h-cbox__in:focus-visible){outline:2px solid #482922;outline-offset:2px}
.dtv .h-cbox:hover{border-color:var(--ink)}
.dtv .h-pli--row .h-cbox{margin-left:10px}
/* compare */
.dtv .h-empty{display:grid;justify-items:start;gap:10px;padding:22px;border:1px dashed var(--line-2);border-radius:16px}
.dtv .h-empty__ico{width:36px;height:36px;color:var(--brown)}
.dtv .h-empty__t{font:600 16px/1.3 Poppins,sans-serif}
.dtv .h-cmp{display:grid;grid-template-columns:repeat(var(--k),minmax(0,1fr));column-gap:12px}
.dtv .h-cr{display:contents}
.dtv .h-cl{grid-column:1/-1;padding:12px 0 6px;border-top:1px solid var(--line);font:500 11px/1.4 Oswald,sans-serif;letter-spacing:1.2px;text-transform:uppercase;color:var(--ink-3)}
.dtv .h-cl small{display:block;font:400 11px/1.4 Poppins,sans-serif;letter-spacing:0;text-transform:none;color:var(--ink-4)}
.dtv .h-cl .dt-ex{margin:0 0 0 4px;vertical-align:0}
.dtv .h-cc{min-width:0;padding:0 0 12px;font-size:12.5px;line-height:1.45;color:var(--ink-2);overflow-wrap:anywhere}
.dtv .h-cc b{color:var(--ink);font-weight:600}
.dtv .h-cc .dt-meter{margin-top:6px}
.dtv .h-cc--empty,.dtv .h-cc--slot{display:none}
.dtv .h-cr--head .h-cl{display:none}
.dtv .h-cc--lot{display:flex;flex-direction:column;gap:4px;padding-bottom:14px}
.dtv .h-cimg{display:block;aspect-ratio:4/3;overflow:hidden;border-radius:10px;border:1px solid var(--line);background:#fff;margin-bottom:4px}
.dtv .h-cimg img{width:100%;height:100%;object-fit:cover}
.dtv .h-cfarm{font:500 11px/1.35 Oswald,sans-serif;letter-spacing:1px;text-transform:uppercase;color:var(--ink-3)}
.dtv .h-cname{font:600 13.5px/1.3 Poppins,sans-serif;color:var(--ink)}
.dtv .h-coff{align-self:start;padding:2px 8px;border-radius:6px;background:var(--paper);color:var(--brown);font:500 11px/1.4 Oswald,sans-serif;letter-spacing:.8px;text-transform:uppercase}
.dtv .h-cact{display:flex;flex-direction:column;align-items:stretch;gap:2px;margin-top:6px}
.dtv .h-cact .dt-btn{width:100%;padding:0 8px}
.dtv .h-cact .h-rm{align-self:center}
.dtv .h-num{font-size:14.5px;font-variant-numeric:tabular-nums}
.dtv .h-best{display:inline-block;margin:4px 0 0;padding:2px 8px;border-radius:999px;background:var(--brown);color:#fff;font:500 11px/1.5 Poppins,sans-serif;white-space:nowrap}
.dtv .h-cc .h-best{display:table}
.dtv .h-cfoot{display:grid;gap:12px}
/* compact (the default): a small square photo, so the prices and kilos show in a short panel */
.dtv .h-cmp--compact .h-cimg{width:72px;max-width:100%;aspect-ratio:1}
@container (min-width:620px){
  .dtv .h-cmp{grid-template-columns:minmax(128px,170px) repeat(var(--n),minmax(0,1fr));column-gap:18px}
  .dtv .h-cl{grid-column:auto;padding:13px 0;border-top:1px solid var(--line)}
  .dtv .h-cc{padding:13px 0;border-top:1px solid var(--line);font-size:13px}
  .dtv .h-cc--empty{display:block}
  .dtv .h-cr--head .h-cl{display:block;border-top:0}
  .dtv .h-cr--head .h-cc{border-top:0;padding-top:0}
  .dtv .h-cc--slot{display:grid;align-content:center;justify-items:center;gap:8px;align-self:start;margin:0 0 14px;padding:26px 12px;border:1.5px dashed var(--line-2);border-radius:12px;color:var(--ink-3);font-size:12.5px;text-align:center}
  .dtv .h-cc--slot span{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--paper);color:var(--brown)}
  .dtv .h-cact{flex-direction:row;flex-wrap:wrap;align-items:center;gap:6px 14px}
  .dtv .h-cact .dt-btn{width:auto;padding:0 14px}
}
@container (min-width:800px){
  .dtv .h-cmp--compact .h-cc--lot{display:grid;grid-template-columns:76px minmax(0,1fr);grid-auto-rows:min-content;column-gap:14px;row-gap:3px;align-content:start}
  .dtv .h-cmp--compact .h-cc--lot>.h-cimg{grid-row:1/span 4;width:auto;margin:0}
  .dtv .h-cmp--compact .h-cc--lot>:not(.h-cimg){grid-column:2;min-width:0}
  .dtv .h-cmp--compact .h-cact{margin-top:4px}
  .dtv .h-cmp--compact .h-cc--slot{grid-auto-flow:column;justify-content:center;gap:10px;padding:14px 12px}
}
/* questions and suggestions */
.dtv .h-qs{display:grid;gap:16px}
.dtv .h-q{display:grid;gap:9px;border:0;min-width:0}
.dtv .h-q__l{display:flex;align-items:center;gap:9px;font:500 13.5px/1.35 Poppins,sans-serif;color:var(--ink)}
.dtv .h-q__n{display:grid;place-items:center;flex:none;width:24px;height:24px;border-radius:50%;background:var(--ink);color:#fff;font:600 11.5px/1 Poppins,sans-serif}
.dtv .h-res{display:grid;gap:12px}
.dtv .h-sug{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}
.dtv .h-sl{display:grid;grid-template-columns:84px minmax(0,1fr);gap:8px 12px;padding:12px;border:1px solid var(--line);border-radius:14px;background:#fff}
.dtv .h-sl__img{display:block;aspect-ratio:4/5;overflow:hidden;border-radius:9px;border:1px solid var(--line)}
.dtv .h-sl__img img{width:100%;height:100%;object-fit:cover}
.dtv .h-sl__b{display:grid;gap:2px;align-content:start;min-width:0}
.dtv .h-sl__farm{font:500 11px/1.35 Oswald,sans-serif;letter-spacing:1px;text-transform:uppercase;color:var(--ink-3)}
.dtv .h-sl__name{font:600 14px/1.3 Poppins,sans-serif}
.dtv .h-sl__notes{font-size:12.5px;line-height:1.45;color:var(--ink-2)}
.dtv .h-sl__why{display:flex;gap:5px;align-items:flex-start;margin-top:3px;font-size:12px;line-height:1.4;color:var(--brown)}
.dtv .h-sl__why .h-ico{flex:none;width:15px;height:15px;stroke-width:2.2;margin-top:1px}
.dtv .h-sl__price{margin-top:3px;font:600 13.5px/1.3 Poppins,sans-serif;font-variant-numeric:tabular-nums}
.dtv .h-sl__price small{font-weight:400;font-size:12px;color:var(--ink-3)}
.dtv .h-sl__act{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center}
.dtv .h-cmpb .h-cmpb__ok{display:none;width:16px;height:16px;stroke-width:2.4}
.dtv .h-cmpb[aria-pressed=true]{background:var(--brown);border-color:var(--brown);color:#fff}
.dtv .h-cmpb[aria-pressed=true] .h-cmpb__ok{display:block}
/* scan */
.dtv .h-scan{display:grid;gap:8px}
.dtv .h-scan__row{display:flex;gap:8px}
.dtv .h-scan__in{flex:1;min-width:0;text-transform:uppercase;letter-spacing:.06em}
.dtv .h-scan__in::placeholder{text-transform:none;letter-spacing:0}
.dtv .h-scan__go{flex:none;padding:0 18px}
.dtv .h-scan__go .h-ico{width:18px;height:18px}
.dtv .h-codes{display:grid;gap:8px}
.dtv .h-codes__l{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.dtv .h-code{display:grid;gap:1px;width:100%;min-height:52px;padding:8px 12px;border:1px solid var(--line-2);border-radius:12px;background:#fff;text-align:left;transition:border-color .2s}
.dtv .h-code:hover{border-color:var(--ink)}
.dtv .h-code b{font:600 13px/1.3 Poppins,sans-serif;letter-spacing:.05em;font-variant-numeric:tabular-nums}
.dtv .h-code span{font-size:11.5px;line-height:1.35;color:var(--ink-3)}
.dtv .h-scard{display:grid;grid-template-columns:92px minmax(0,1fr);gap:10px 14px;padding:14px;border:1px solid var(--line);border-radius:14px;background:#fff}
.dtv .h-scard__img{display:block;aspect-ratio:4/5;overflow:hidden;border-radius:9px;border:1px solid var(--line)}
.dtv .h-scard__img img{width:100%;height:100%;object-fit:cover}
.dtv .h-scard__b{display:grid;gap:3px;align-content:start;min-width:0}
.dtv .h-scard__t{font:600 16px/1.3 Poppins,sans-serif;outline:none}
.dtv .h-scard__f{font-size:13px;color:var(--ink-2)}
.dtv .h-scard .h-acts{grid-column:1/-1}
/* diary */
.dtv .h-dform{display:grid;gap:16px;padding:16px;border:1px solid var(--line);border-radius:14px;background:#fff}
.dtv .h-rad{position:relative;display:inline-flex;cursor:pointer}
.dtv .h-rad input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
.dtv .h-rad span{display:inline-flex;align-items:center;height:40px;padding:0 14px;border:1px solid var(--line-2);border-radius:999px;background:#fff;font:500 13px/1 Poppins,sans-serif;color:var(--ink-2);transition:background .15s,color .15s,border-color .15s}
.dtv .h-rad input:checked+span{background:var(--ink);border-color:var(--ink);color:#fff}
.dtv .h-rad input:focus-visible+span{outline:2px solid rgba(22,21,19,.55);outline-offset:2px}
.dtv .h-cups{display:flex;align-items:center;gap:2px;flex-wrap:wrap}
.dtv .h-cup{position:relative;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;color:var(--ink-4);cursor:pointer;transition:color .15s}
.dtv .h-cup input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
.dtv .h-cup .h-ico{width:28px;height:28px}
.dtv .h-cup.is-on{color:var(--brown)}
.dtv .h-cup.is-on .h-ico{fill:rgba(156,91,59,.22)}
.dtv .h-cup:has(input:focus-visible){outline:2px solid rgba(22,21,19,.55);outline-offset:1px}
.dtv .h-cups__t{margin-left:8px;font-size:12.5px;color:var(--ink-3)}
.dtv .h-ta{min-height:64px}
.dtv .h-count{text-align:right;margin-top:-4px}
.dtv .h-dlist{display:grid;gap:10px}
.dtv .h-dl{display:grid;gap:8px}
.dtv .h-de{display:flex;gap:12px;align-items:flex-start;justify-content:space-between;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:#fff}
.dtv .h-de__b{display:grid;gap:3px;min-width:0}
.dtv .h-de__t{font:600 13.5px/1.35 Poppins,sans-serif}
.dtv .h-de__t span{font-weight:400;color:var(--ink-3)}
.dtv .h-de__m{display:flex;flex-wrap:wrap;align-items:center;gap:4px;font-size:12.5px;color:var(--ink-2)}
.dtv .h-de__n{font-size:13px;color:var(--ink-2)}
.dtv .h-cupsv{display:inline-flex;gap:1px;color:var(--ink-4)}
.dtv .h-cupsv .h-ico{width:15px;height:15px}
.dtv .h-cupsv .is-on{color:var(--brown)}
.dtv .h-de .h-rm{flex:none}
/* recipe */
.dtv .h-step{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.dtv .h-step__b{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1px solid var(--line-2);background:#fff;color:var(--ink)}
.dtv .h-step__b:disabled{opacity:.35;cursor:default}
.dtv .h-step__v{min-width:32px;text-align:center;font:600 22px/1 Poppins,sans-serif;font-variant-numeric:tabular-nums}
.dtv .h-rres{display:grid;gap:12px}
.dtv .h-rvs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.dtv .h-rv{display:grid;gap:2px;padding:14px 16px;border-radius:14px;background:var(--ink);color:#fff}
.dtv .h-rv__l{font:500 11px/1.4 Oswald,sans-serif;letter-spacing:1.4px;text-transform:uppercase;color:rgba(255,255,255,.72)}
.dtv .h-rv__v{font:600 30px/1.1 Poppins,sans-serif;font-variant-numeric:tabular-nums}
.dtv .h-rv__v small{font-size:15px;font-weight:500}
.dtv .h-rfacts{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}
.dtv .h-rfacts>div{padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:#fff}
.dtv .h-rfacts dt{font:500 11px/1.4 Oswald,sans-serif;letter-spacing:1.2px;text-transform:uppercase;color:var(--ink-3)}
.dtv .h-rfacts dd{margin:2px 0 0;font:500 13.5px/1.35 Poppins,sans-serif}
/* how to buy */
.dtv .h-steps{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}
.dtv .h-steps li{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border-radius:12px;background:var(--paper)}
.dtv .h-steps__n{display:grid;place-items:center;flex:none;width:26px;height:26px;border-radius:50%;background:var(--ink);color:#fff;font:600 12px/1 Poppins,sans-serif}
.dtv .h-steps b{font:600 13.5px/1.35 Poppins,sans-serif}
.dtv .h-rules{display:grid;gap:8px}
.dtv .h-rules li{display:flex;gap:9px;align-items:flex-start;font-size:13.5px;line-height:1.5;color:var(--ink-2)}
.dtv .h-rules .h-ico{flex:none;width:18px;height:18px;margin-top:2px;stroke-width:2;color:var(--brown)}
.dtv .h-b .dt-roles{margin:0}
/* all farms */
.dtv .h-fq{position:relative;display:flex;align-items:center;max-width:440px}
.dtv .h-fq>.h-ico{position:absolute;left:14px;width:18px;height:18px;color:var(--ink-3);pointer-events:none}
.dtv .h-fq__in{flex:1 1 auto;width:100%;min-width:0;height:46px;padding:0 14px 0 42px;border:1px solid var(--line-2);border-radius:999px;background:#fff;font:400 14px/1 Poppins,sans-serif;outline:none;-webkit-appearance:none;appearance:none}
.dtv .h-fq__in::-webkit-search-cancel-button,.dtv .h-fq__in::-webkit-search-decoration{-webkit-appearance:none;appearance:none}
.dtv .h-fq__in:focus{border-color:var(--ink)}
.dtv .h-fq__n{flex:none;font-size:12.5px;line-height:1.3;color:var(--ink-3);white-space:nowrap}
.dtv .h-fq__n:not(:empty){margin-left:12px}
.dtv .h-flist{display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(230px,1fr))}
.dtv .h-fb{display:flex;align-items:center;gap:12px;width:100%;min-height:64px;padding:8px 12px 8px 8px;border:1px solid var(--line);border-radius:14px;background:#fff;text-align:left;transition:border-color .2s}
.dtv .h-fb:hover{border-color:var(--ink)}
/* the no-portrait placeholder (.dt-nopic, absolute) stays inside the 48 px circle */
.dtv .h-fb__ph{position:relative;flex:none;width:48px;height:48px;border-radius:50%;overflow:hidden;background:var(--paper)}
.dtv .h-fb__ph img,.dtv .h-fb__ph .dt-nopic{width:100%;height:100%;object-fit:cover}
.dtv .h-fb__ph .dt-nopic{padding:0}
.dtv .h-fb__ph .dt-nopic__t{display:none}
.dtv .h-fb__t{display:grid;gap:1px;flex:1;min-width:0}
.dtv .h-fb__t b{font:600 13.5px/1.3 Poppins,sans-serif;color:var(--ink)}
.dtv .h-fb__t span{font-size:12px;line-height:1.35;color:var(--ink-3)}
.dtv .h-fb__t .h-fb__n{color:var(--brown);font-weight:500}
.dtv .h-fb__t .h-fb__n.is-off{color:var(--ink-4);font-weight:400}
.dtv .h-fb__go{flex:none;width:18px;height:18px;color:var(--ink-3)}
@media (max-width:767px){
  .dtv .h-ph__t{font-size:26px}
  .dtv .h-b{gap:16px}
  .dtv .h-sl{grid-template-columns:72px minmax(0,1fr)}
  .dtv .h-scard{grid-template-columns:76px minmax(0,1fr)}
  .dtv .h-rv__v{font-size:26px}
  .dtv .h-flist{grid-template-columns:minmax(0,1fr)}
  .dtv .h-fq__in{font-size:16px}
}
@media (prefers-reduced-motion:reduce){.dtv .h-cbox,.dtv .h-x,.dtv .h-code,.dtv .h-fb,.dtv .h-rad span,.dtv .h-cup{transition:none}}
`;
})();
