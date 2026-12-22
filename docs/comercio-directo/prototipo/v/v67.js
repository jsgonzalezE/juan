/* v67 · Buscador que sugiere (form 4.17, on DT.grande). Only one thing above the photos: the search. Touching it opens a
   list right under it with the farms and the tools; typing changes the list to the farms, the coffees and the tools that
   match, while the page below narrows too. Nothing else is on screen until the buyer asks for it. */
DT.register(DT.grande({
  id: 'v67', n: '4.17', mosaic: true,
  name: { es: 'Buscador que sugiere', en: 'Search that suggests' },
  idea: { es: 'Arriba solo está el buscador. Al tocarlo te muestra las fincas y las herramientas; al escribir, los cafés que coinciden. En el celular las fincas van en cuadros grandes, de dos en dos.', en: 'Only the search sits on top. Touch it and it shows the farms and the tools; type and it shows the coffees that match. On the phone the farms are large tiles, two by two.' },
  css: `
.V .g-sugw{position:relative;flex:1 1 auto;min-width:0;max-width:680px}
.V .g-sugw .g-search{max-width:none}
.V .g-sug{position:absolute;left:0;right:0;top:calc(100% + 8px);z-index:35;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:4px 12px;padding:16px 12px 12px;border-radius:20px;background:#fff;box-shadow:0 18px 54px rgba(22,21,19,.18),0 0 0 1px var(--line);overflow-y:auto;overscroll-behavior:contain}
.V .g-sug[hidden]{display:none}
.V .g-sug.is-one{grid-template-columns:minmax(0,1fr)}
.V .g-sug__c{min-width:0}
.V .g-sug__c+.g-sug__c{padding-left:12px;border-left:1px solid var(--line)}
.V .g-sug.is-one .g-sug__c+.g-sug__c{padding:8px 0 0;border:0}
.V .g-sug__t{padding:0 10px 6px;font:500 13px/1.3 Poppins,sans-serif;color:var(--ink-3)}
.V .g-sug__t:not(:first-child){padding-top:12px}
.V .g-sug__l{display:grid;gap:1px;margin:0;padding:0;list-style:none}
.V .g-si{display:grid;grid-template-columns:40px minmax(0,1fr) auto;align-items:center;gap:12px;width:100%;min-height:52px;padding:5px 10px;border-radius:12px;text-align:left;color:var(--ink)}
.V .g-si:hover,.V .g-si:focus-visible{background:var(--paper)}
.V .g-si:focus-visible{outline:2px solid var(--ink);outline-offset:-2px}
.V .g-si .dt-photo{width:40px;height:40px;border-radius:50%}
.V .g-si--lot .dt-photo{border-radius:10px;background:#fff;border:1px solid var(--line)}
.V .g-si .dt-photo img{width:100%;height:100%;object-fit:cover}
.V .g-si>.dt-ico{justify-self:center;width:21px;height:21px;color:var(--brown)}
.V .g-si--tool{grid-template-columns:32px minmax(0,1fr) auto;min-height:44px}
.V .g-si b{display:block;font:500 14px/1.3 Poppins,sans-serif;overflow-wrap:anywhere}
.V .g-si small{display:block;font:400 12px/1.4 Poppins,sans-serif;color:var(--ink-3)}
.V .g-si__p{font:500 13px/1.2 Poppins,sans-serif;white-space:nowrap;font-variant-numeric:tabular-nums}
.V .g-sug__no{padding:4px 10px 10px;font:400 14px/1.55 Poppins,sans-serif;color:var(--ink-2)}
.V .g-sug__go{grid-column:1 / -1;display:flex;align-items:center;justify-content:center;gap:6px;min-height:46px;margin-top:6px;border-radius:12px;background:var(--paper);font:500 13.5px/1.2 Poppins,sans-serif;color:var(--ink)}
.V .g-sug__go:hover{background:var(--sand)}
.V .g-sug__go .dt-ico{width:16px;height:16px;transform:rotate(90deg)}
@media (prefers-reduced-motion:no-preference){.V .g-sug{animation:g-drop .16s ease both}}
.V .x-row .dt-tile__ph{aspect-ratio:1}
@media (max-width:767px){
  .V .x-row .dt-tile__ph{aspect-ratio:1}
  .V .g-sugw{flex:1 1 100%}
  .V .g-sug{grid-template-columns:minmax(0,1fr);padding:14px 6px 8px;border-radius:18px}
  .V .g-sug__c+.g-sug__c{padding:8px 0 0;border-left:0}
  /* before typing, the tools go first, as a small grid of icons */
  .V .g-sug.is-start .g-sug__c--tools{order:-1;padding:0 0 10px;margin-bottom:10px;border-bottom:1px solid var(--line)}
  .V .g-sug.is-start .g-sug__c--tools .g-sug__l{grid-template-columns:repeat(3,minmax(0,1fr))}
  .V .g-sug.is-start .g-si--tool{position:relative;grid-template-columns:minmax(0,1fr);justify-items:center;gap:6px;min-height:64px;padding:9px 4px;text-align:center}
  .V .g-sug.is-start .g-si--tool b{font-size:12.5px}
  .V .g-sug.is-start .g-si--tool .h-badge{position:absolute;top:4px;left:calc(50% + 8px)}
}`,
  lead: () => DT.t({ en: 'Tap a farm to go to its coffees, or search for the one you want.', es: 'Toca una finca para ir a sus cafés, o busca el que quieres.' }),
  top(DT, p) {
    return `${p.head}
      <div class="dt-tools g-row"><div class="g-sugw" data-g-sugw>${p.search}<div class="g-sug" id="g-sug" data-g-sug role="region" aria-label="${DT.esc(DT.t({ en: 'Suggestions', es: 'Sugerencias' }))}" hidden></div></div><span class="g-brk"></span>${p.view}${p.all}</div>${p.filters}${p.sum}
      ${p.tiles}
      <div class="g-under">${p.note}${p.arrows}<div class="g-under__r">${p.sort}</div></div>`;
  },
  mini() { return ''; },
  sug(q) {
    const DT = window.DT; const I = DT.idea; const H = DT.herr; const T = I.T; const esc = DT.esc; const view = I.view(this); const n = DT.norm(q || '').trim();
    const farm = (g, lots) => { const f = I.face(g, view); return `<li><button type="button" class="g-si" data-i-farm="${esc(g.id)}"><span class="dt-photo">${I.photo(g, view, { sizes: '40px', sm: true })}</span><span><b>${esc(f.name)}</b><small>${esc(I.lines(g, lots).filter(Boolean).join(' · '))}</small></span></button></li>`; };
    const lot = (l) => `<li><button type="button" class="g-si g-si--lot" data-dt-lot="${esc(l.id)}"><span class="dt-photo">${DT.bag(l, { sizes: '40px' })}</span><span><b>${esc(DT.lotTitle(l))}</b><small>${esc(DT.grower(l.grower).name)}</small></span><span class="g-si__p">${esc(DT.isOpen(l) ? DT.money(DT.fromPrice(l)) : DT.t(DT.isNext(l) ? { en: 'Soon', es: 'Pronto' } : { en: 'Sold out', es: 'Agotado' }))}</span></button></li>`;
    const tool = (k) => { const it = H.item(k); return `<li><button type="button" class="g-si g-si--tool" data-h-open="${k}" aria-expanded="false" aria-controls="g-p">${it.ico}<b>${esc(it.short)}</b>${H.badgeHtml(k)}</button></li>`; };
    const col = (inner, cls = '') => (inner ? `<div class="g-sug__c${cls}">${inner}</div>` : ''); const sec = (t, items) => (items.length ? `<p class="g-sug__t">${esc(t)}</p><ul class="g-sug__l">${items.join('')}</ul>` : '');
    const farmsT = view === 'grower' ? T('Growers', 'Caficultores') : T('Farms', 'Fincas'); const toolsT = T('Tools', 'Herramientas');
    if (!n) return { cls: 'is-start', html: col(sec(farmsT, I.order().slice(0, 5).map((g) => farm(g)))) + col(sec(toolsT, DT.grande.TOOLS.map(tool)), ' g-sug__c--tools') };
    const res = I.F.res(); const lots = res.reduce((a, r) => a.concat(r.lots), []).sort((a, b) => I.rank(a) - I.rank(b));
    const tools = DT.grande.TOOLS.filter((k) => { const it = H.item(k); return DT.norm(`${it.label} ${it.short} ${it.hint}`).split(/[^a-z0-9ñ]+/).some((w) => w.startsWith(n.split(/\s+/)[0]) && n.length > 2); });
    const a = sec(farmsT, res.slice(0, 3).map((r) => farm(r.g, r.lots))) + sec(T('Coffees', 'Cafés'), lots.slice(0, 4).map(lot)); const b = sec(toolsT, tools.map(tool));
    const none = !a && !b ? `<p class="g-sug__no">${esc(T('Nothing matches that. Try a farm, a variety or a note such as panela.', 'No encontramos nada así. Prueba con una finca, una variedad o una nota como panela.'))}</p>` : '';
    const go = res.length ? `<button type="button" class="g-sug__go" data-g-suggo>${esc(T(`See ${res.length} ${I.noun(view, res.length)} and ${lots.length} ${lots.length === 1 ? 'lot' : 'lots'}`, `Ver ${res.length} ${I.noun(view, res.length)} y ${lots.length} ${lots.length === 1 ? 'lote' : 'lotes'}`))}${DT.herr.icon('chev')}</button>` : '';
    return { cls: a && b ? '' : 'is-one', html: `${none}${col(a)}${col(b)}${go}` };
  },
  draw(root) {
    const el = root.querySelector('[data-g-sug]'); if (!el || el.hidden) return; const s = this.sug(root.querySelector('[data-f-q]').value); el.className = `g-sug ${s.cls}`; el.innerHTML = s.html; this.place(root);
  },
  /* the list ends above the version bar, and above the keyboard on phones */
  place(root) {
    const el = root.querySelector('[data-g-sug]'); if (!el || el.hidden) return; const top = root.querySelector('.g-search').getBoundingClientRect().bottom + 8;
    const vv = window.visualViewport; const seen = vv ? vv.height + vv.offsetTop : window.innerHeight; const vb = parseFloat(root.style.getPropertyValue('--g-vb')) || 0;
    el.style.maxHeight = `${Math.max(200, Math.round(Math.min(seen, window.innerHeight - vb) - top - 12))}px`;
  },
  sugOpen(root) {
    const el = root.querySelector('[data-g-sug]'); if (!el || !el.hidden || this._quiet) return; const I = DT.idea; this.stick(root); el.hidden = false; this.draw(root);
    /* not enough room under the field: bring it up to the header */
    const box = root.querySelector('.g-search').getBoundingClientRect(); const vb = parseFloat(root.style.getPropertyValue('--g-vb')) || 0;
    if (window.innerHeight - vb - box.bottom < Math.min(el.scrollHeight, 420) + 20) window.scrollTo({ top: Math.max(0, box.top + window.scrollY - I.headH() - 14), behavior: I.reduced() ? 'auto' : 'smooth' });
    const tg = root.querySelector('[data-f-toggle]'); if (tg && tg.getAttribute('aria-expanded') === 'true') tg.click();
    this.place(root);
  },
  sugClose(root) { const el = root && root.querySelector('[data-g-sug]'); if (el && !el.hidden) { el.hidden = true; el.innerHTML = ''; } },
  /* after a tool closes: the field on computers (without opening the list again); on phones a button, so no keyboard pops up */
  back(root, seen) { const q = DT.idea.phone() ? root.querySelector('[data-f-toggle]') : root.querySelector('[data-f-q]'); this._quiet = true; setTimeout(() => { this._quiet = false; }, 0); return seen(q) ? q : null; },
  on: {
    fill(root) { this.draw(root); },
    mount(root) {
      const I = DT.idea; const inp = () => root.querySelector('[data-f-q]'); const box = () => root.querySelector('[data-g-sugw]'); const el = () => root.querySelector('[data-g-sug]');
      this._sIn = (e) => { if (e.target.matches('[data-f-q]')) this.sugOpen(root); };
      this._sOut = (e) => { const b = box(); if (b && !b.contains(e.relatedTarget) && e.relatedTarget) this.sugClose(root); };
      this._sDown = (e) => { const b = box(); if (b && !b.contains(e.target)) this.sugClose(root); };
      this._sInput = (e) => { if (e.target.matches('[data-f-q]')) { this.sugOpen(root); if (!e.target.value) setTimeout(() => this.draw(root), 160); } };
      this._sKey = (e) => {
        const p = el(); const b = box(); if (!p || p.hidden || !b.contains(e.target)) return;
        /* from the field it also clears the words, as in every other form; from the list it only goes back to the field */
        if (e.key === 'Escape') { this.sugClose(root); if (e.target !== inp()) { e.preventDefault(); e.stopPropagation(); this._quiet = true; I.focus(inp()); this._quiet = false; } return; }
        if (e.key === 'Enter' && e.target === inp()) { this.sugClose(root); return; }
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        const its = [...p.querySelectorAll('button')].filter((x) => x.getClientRects().length); if (!its.length) return; const at = its.indexOf(e.target); e.preventDefault();
        if (e.key === 'ArrowUp' && at <= 0) { I.focus(inp()); return; } const to = its[Math.min(its.length - 1, Math.max(0, at + (e.key === 'ArrowDown' ? 1 : -1)))]; to.focus();
      };
      this._sClick = (e) => {
        const t = e.target; if (t.matches('[data-f-q]')) { this.sugOpen(root); return; }
        if (t.closest('[data-f-toggle]')) { this.sugClose(root); return; }
        if (!t.closest('[data-g-sug]')) return;
        if (t.closest('[data-g-suggo]')) { this.sugClose(root); const b = root.querySelector('[data-x-idx]'); window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + window.scrollY - I.headH() - 14), behavior: I.reduced() ? 'auto' : 'smooth' }); I.focus(this.item(root, 0)); return; }
        /* the kit listens on the document, after this: the list goes away once the tap has done its work.
           A word that only found a tool leaves the page as it was */
        if (t.closest('[data-h-open],[data-i-farm],[data-dt-lot]')) {
          const tool = !!t.closest('[data-h-open]');
          setTimeout(() => { if (!root.isConnected || !el()) return; this.sugClose(root); if (tool && I.F.active() && !I.F.res().length) { I.F.clear(); inp().value = ''; this.fill(root); I.F.sync(root, this); } }, 0);
        }
      };
      this._sView = () => this.place(root);
      root.addEventListener('focusin', this._sIn); root.addEventListener('focusout', this._sOut); root.addEventListener('input', this._sInput); root.addEventListener('keydown', this._sKey, true); root.addEventListener('click', this._sClick);
      document.addEventListener('pointerdown', this._sDown); if (window.visualViewport) window.visualViewport.addEventListener('resize', this._sView);
    },
    unmount(root) {
      if (root) { root.removeEventListener('focusin', this._sIn); root.removeEventListener('focusout', this._sOut); root.removeEventListener('input', this._sInput); root.removeEventListener('keydown', this._sKey, true); root.removeEventListener('click', this._sClick); }
      document.removeEventListener('pointerdown', this._sDown); if (window.visualViewport) window.visualViewport.removeEventListener('resize', this._sView);
    }
  }
}));
