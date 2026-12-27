/* D4 · Limpia: the D with the least on top. Two lines and then the first farm:
     1  the two views and, at the right, a pill that opens the same list of farms the bar has
     2  the five flavours and, closing the line, the way to search and filter
   No round photos and no count above the farms: the count is on the button of the panel and at the end of the list, with the one
   note of sample data. Only the answer to a flavour is said on top, right over what it found, because someone just asked. */
(function () {
  'use strict';
  const DT = window.DT; if (!DT || !DT.cinco) return;
  const B = DT.cinco.base; const P = DT.pulida; const L = DT.ligera; const I = DT.idea; const F = I.F; const K = DT.finca; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  const goText = (view) => (view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'));
  /* a magnifier with the lines of a list: on a phone it is the one way to look for a farm or a coffee by its name */
  const FIND = '<svg class="dt-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h5M3 11h4M3 16h7"/><circle cx="15" cy="10" r="5"/><path d="m18.7 13.7 3 3"/></svg>';
  /* on a phone the pill says «Ir a finca», short, and keeps its whole name for who listens to the page */
  const goShort = (view) => (view === 'grower' ? T('Go to family', 'Ir a familia') : T('Go to farm', 'Ir a finca'));
  const goHtml = (view) => `<div class="n-go" data-n-box><button type="button" class="n-go__b" data-n-go aria-expanded="false" aria-controls="n-menu"><span class="n-go__s" aria-hidden="true" data-n-s>${e(goShort(view))}</span><span class="n-go__l" data-n-t>${e(goText(view))}</span>${DT.icon('chevd')}</button></div>
      <div class="d-menu n-menu" id="n-menu" role="group" aria-label="${e(goText(view))}" data-n-menu hidden></div>`;
  /* the black strip of the prototype sits on the bottom of the window */
  const low = () => { const b = document.querySelector('.vb'); return b ? b.offsetHeight : 0; };
  const move = () => (I.reduced() ? 'auto' : 'smooth');
  DT.register(DT.cinco({
    id: 'v91', n: 'D4',
    name: { es: 'Limpia', en: 'Clean' },
    idea: { es: 'La D con lo mínimo arriba: dos líneas y enseguida la primera finca.', en: 'D with the least on top: two lines and then the first farm.' },
    index: null, barFrom: '[data-n-line]',
    top(v, res, view) { return `<h2 class="dt-sr">${e(I.headline(view))}</h2><div class="d-top n-top">${v.sel(view)}${goHtml(view)}</div>${v.sec(v)}`; },
    sec(v) {
      return `<div class="n-sec${F.active() ? ' is-on' : ''}" data-f-sum><p class="dt-sr" id="e-ov2">${e(v.ask())}</p>
        <div class="n-line" data-n-line><div class="f-ts" role="group" aria-labelledby="e-ov2">${P.tastes('f-t', (ico, text) => `${K.icon(ico)}<span>${e(text)}</span>`, v)}</div>
          ${P.fbtn(`${FIND}<span><span class="n-flt__w">${e(T('Search', 'Buscar'))}</span><span class="n-flt__more"> ${e(T('and filter', 'y filtrar'))}</span></span>`, 'n-flt')}</div>
        <div class="n-ans"><p class="dt-find__count e-cnt" role="status" data-f-count>${e(F.countText(v))}</p>${P.chips(v)}</div></div>`;
    },
    list(res, view) {
      if (!res.length) return F.empty(); const pg = F.page(res, this.pageSize);
      return `${pg.items.map((r, i) => this.farm(r, view, i, this)).join('')}${F.moreBtn(pg, view)}${this.end()}`;
    },
    /* where the list ends: how many there are, or the way back to all of them, and what is sample */
    end() {
      const n = DT.openLots().length; const c = DT.cinco.counts(DT.lots); const g = DT.growers.length;
      const all = `<p class="c-sum"><span>${e((g > 5 ? `${L.farms(g)} · ` : '') + L.coffees(c.now))}</span>${c.next ? `<button type="button" class="c-soon" data-k-tool="crop" aria-haspopup="dialog">${e(DT.cinco.nextText(c.next))}<span class="dt-sr">: ${e(T('see when and ask for an alert', 'ver cuándo y pedir aviso'))}</span></button>` : ''}${c.paused ? `<span>${e(DT.cinco.pausedText(c.paused))}</span>` : ''}${c.sold ? `<span>${e(DT.cinco.soldText(c.sold))}</span>` : ''}</p>`;
      return `<div class="n-end">${F.active() ? `<button type="button" class="n-all" data-f-clear="end">${e(T(`See all ${n} coffees`, `Ver los ${n} cafés`))}</button>` : all}<p class="n-ex">${e(T('Sample prices, kilos and photos', 'Precios, kilos y fotos de ejemplo'))}</p></div>`;
    },
    /* the answer is the answer: what is sold out or still to come has its own thin line in the list */
    countLine(res) { const t = B.countLine.call(this, res); return res.some((r) => r.found.some(DT.isOpen)) ? t.split(' · ')[0] : t; },
    /* the button of the panel says how many there are also before anything is chosen */
    syncBar(root) {
      P.base.syncBar.call(this, root); if (F.active()) return; const n = DT.openLots().length; const b = root.querySelector('[data-k-fdone]'); if (b) b.textContent = T(`See the ${n} coffees`, `Ver los ${n} cafés`);
    },
    /* back from the panel the two lines stay whole over the answer */
    sumOff(root) { return root.querySelector('[data-f-sum]').getBoundingClientRect().top - root.querySelector('.n-top').getBoundingClientRect().top + 10; },
    /* the first farm starts where the second line ends, so the bar comes in a hair before it covers it whole: going to that farm finds the bar there */
    shown(root, head, blocks, list) { const on = P.base.shown.call(this, root, head + 8, blocks, list); if (on) this.shutGo(root, true); return on; },
    also(root) {
      if (B.also) B.also.call(this, root); const text = goText(I.view(this)); const t = root.querySelector('[data-n-t]'); if (t) t.textContent = text; const s = root.querySelector('[data-n-s]'); if (s) s.textContent = goShort(I.view(this));
      const m = root.querySelector('[data-n-menu]'); if (m) m.setAttribute('aria-label', text); const box = root.querySelector('[data-n-box]'); if (box) box.hidden = !L.res().length;
    },
    /* the list under the pill is the one of the bar, copied when it opens: same farms, same names, same order */
    openGo(root) {
      const m = root.querySelector('[data-n-menu]'); const b = root.querySelector('[data-n-go]'); m.innerHTML = root.querySelector('[data-d-menu]').innerHTML; m.querySelectorAll('[aria-current]').forEach((x) => x.removeAttribute('aria-current'));
      m.hidden = false; b.setAttribute('aria-expanded', 'true'); m.style.maxHeight = ''; m.scrollTop = 0;
      /* under a tall cover there is no room for it: the page goes up only what the list needs */
      const r = m.getBoundingClientRect(); const room = window.innerHeight - low() - 12 - r.top; const want = Math.min(m.scrollHeight, 430);
      const up = Math.max(0, Math.min(want - room, b.getBoundingClientRect().top - I.headH() - 12)); if (up) window.scrollBy({ top: up, behavior: move() });
      /* when there are more farms than it can hold, the last row in sight is cut in half: there is more under it */
      let h = Math.max(140, Math.min(430, room + up)); const row = m.querySelector('li').offsetHeight; if (m.scrollHeight > h + 2) h = (Math.floor(h / row - 0.6) + 0.5) * row + 8;
      m.style.maxHeight = `${h}px`; I.focus(m.querySelector('button')); DT.holdBack(this._nBack = () => { this.shutGo(root); I.focus(b); });
    },
    shutGo(root, back) {
      const m = root.querySelector('[data-n-menu]'); if (!m || m.hidden) return; const b = root.querySelector('[data-n-go]'); const into = m.contains(document.activeElement);
      m.hidden = true; b.setAttribute('aria-expanded', 'false'); DT.holdBack(null, this._nBack); if (back && into) I.focus(b);
    },
    wire(root) {
      const menu = () => root.querySelector('[data-n-menu]');
      this._nClick = (ev) => {
        const t = ev.target; const m = menu(); if (!m || !t || !t.closest) return; const b = t.closest('[data-n-go]');
        if (b && root.contains(b)) { if (m.hidden) this.openGo(root); else { this.shutGo(root); I.focus(b); } return; }
        if (!m.hidden && !(t.closest('[data-n-menu]') && !t.closest('[data-i-farm]'))) this.shutGo(root);
      };
      this._nKey = (ev) => { const m = menu(); if (ev.key === 'Escape' && m && !m.hidden) { ev.stopPropagation(); this.shutGo(root); I.focus(root.querySelector('[data-n-go]')); } };
      let w = window.innerWidth; this._nTurn = () => { if (window.innerWidth === w) return; w = window.innerWidth; this.shutGo(root, true); };
      document.addEventListener('click', this._nClick); document.addEventListener('keydown', this._nKey, true); window.addEventListener('resize', this._nTurn);
      root.addEventListener('focusout', (ev) => { const to = ev.relatedTarget; if (to && !to.closest('[data-n-menu],[data-n-go]')) this.shutGo(root); });
      root.addEventListener('click', (ev) => {
        const t = ev.target.closest && ev.target.closest('[data-d-tile],[data-f-clear=end]'); if (!t) return; const top = root.querySelector('.n-top').getBoundingClientRect().top; const to = () => window.scrollTo({ top: Math.max(0, top + window.scrollY - I.headH() - 10), behavior: move() });
        /* from the end of the list, all the farms are read from the first one */
        if (t.hasAttribute('data-f-clear')) { to(); return; }
        /* a tall cover can leave the answer under the fold: the two lines go up and it comes into view */
        const a = root.querySelector('[data-f-count]'); if (F.active() && a && a.getBoundingClientRect().bottom > window.innerHeight - low() - 150) to();
      });
    },
    unwire() { document.removeEventListener('click', this._nClick); document.removeEventListener('keydown', this._nKey, true); window.removeEventListener('resize', this._nTurn); this._nClick = this._nKey = this._nTurn = null; },
    css: `
/* D4: line one, the two views and the way to a farm */
.V .x-pick{padding-top:22px}
.V .n-top{position:relative;z-index:3}
.V .n-go{flex:none;margin:-8px 0 0 auto}.V .n-go[hidden]{display:none}
.V .n-go__b{position:relative;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px 0 18px;border-radius:999px;background:var(--cream);font:500 14px/1 Poppins,sans-serif;color:var(--brown);white-space:nowrap}
.V .n-go__b .dt-ico{flex:none;width:19px;height:19px;stroke-width:1.5}.V .n-go__b .dt-ico:last-child{width:15px;height:15px;stroke-width:1.8}
.V .n-go__s{display:none}
.V .n-menu{top:calc(100% + 8px);left:auto;right:0;width:min(360px,100%);margin:0;border-radius:18px;text-align:left}
/* line two, the flavours and the filters, on the same two margins as the line above */
.V .n-sec{margin-top:12px}
.V .n-line{display:flex;align-items:center;justify-content:space-between;gap:24px}
.V .n-line .f-ts{flex:0 1 auto;min-width:0;gap:4px 34px}
.V .n-line .f-t{flex:none;display:inline-flex;align-items:center;gap:9px;min-height:48px;padding:0 0 3px;font-size:15px}
.V .n-line .f-t::after{left:0;right:0;width:auto;margin-left:0;transform-origin:0 50%}
/* the chosen one is darker, not wider: nothing in the line moves */
.V .n-line .f-t[aria-pressed=true]{font-weight:500;-webkit-text-stroke:.3px currentColor}
.V .n-line .n-flt{margin-left:0;gap:9px;min-height:48px;padding:0 0 3px;font:500 15px/1.2 Poppins,sans-serif}
.V .n-line .n-flt .dt-ico{width:24px;height:24px;stroke-width:1.5;color:var(--ink)}
.V .n-line .n-flt .dt-find__n{position:absolute;top:2px;right:-15px;min-width:18px;height:18px;padding:0 4px;font-size:11.5px;line-height:18px}
.V .n-line :is(.f-t,.n-flt):focus-visible{border-radius:8px;outline-offset:3px}
/* the answer, over what it found; nothing there until something is asked */
.V .n-ans{display:none}.V .n-sec.is-on .n-ans{display:block;padding-top:16px}
.V .n-ans .e-cnt{font-weight:500;font-size:15px;color:var(--ink)}
.V .n-ans .e-chips{margin-top:10px}.V .n-ans .e-chips:not(.is-mix):not(:has(.dt-find__clear,[data-f-rm=q])){display:none}
/* the first farm comes right after */
.V .x-farm:first-child{padding-top:26px}.V .x-farm.d-hit:first-child{padding-top:28px}
/* where the list ends */
.V .n-end{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 24px;padding:22px 0 6px;border-top:1px solid var(--line);font:400 14px/1.5 Poppins,sans-serif;color:var(--ink-2)}
.V .dt-more+.n-end{margin-top:26px}.V .n-end p{margin:0}.V .n-end .n-ex{font-size:12.5px;color:var(--ink-3)}
.V .n-all{min-height:44px;font:500 14px/1.2 Poppins,sans-serif;color:var(--ink);text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px;text-decoration-color:var(--copper)}
@media (hover:hover){.V .n-go__b:hover{background:var(--line)}}
@media (prefers-reduced-motion:no-preference){.V .n-go__b .dt-ico:last-child{transition:transform .2s}.V .n-go__b{transition:background .2s}}
.V .n-go__b[aria-expanded=true] .dt-ico:last-child{transform:rotate(180deg)}
@media (max-width:767px){
  .V .x-pick{padding-top:18px}
  .V .n-top{gap:6px 8px}
  /* lower than the finger needs to the eye, 44 px to the finger */
  .V .n-go{margin-top:-4px}.V .n-go__b{gap:5px;min-height:38px;padding:0 10px 0 13px;font-size:13px}.V .n-go__b::after{content:"";position:absolute;left:0;right:0;top:50%;height:44px;transform:translateY(-50%)}.V .n-go__b .dt-ico{width:18px;height:18px}.V .n-go__b .dt-ico:last-child{width:14px;height:14px}
  .V .n-go__s{display:inline}.V .n-go__l{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
  .V .n-menu{left:-8px;right:-8px;width:auto}
  .V .n-sec{margin-top:10px}
  .V .n-line{align-items:stretch;gap:0;margin:0 -4px}
  .V .n-line .f-ts{flex:5 1 auto;gap:0}
  .V .n-line .f-t{flex:1 1 auto;min-width:44px;display:grid;gap:5px;padding:4px 0 9px;font-size:12px}
  .V .n-line .f-t::after{left:50%;right:auto;width:40px;margin-left:-20px;transform-origin:50% 50%}
  .V .n-line .n-flt{flex:1 1 auto;min-width:48px;display:grid;justify-items:center;align-content:start;gap:5px;padding:4px 0 9px;font-size:12px;letter-spacing:-.01em}
  .V .n-line .n-flt .dt-ico{width:28px;height:28px;stroke-width:1.3}
  .V .n-line .n-flt::before{content:"";position:absolute;left:0;top:8px;height:34px;width:1px;background:var(--line)}
  .V .n-flt__more{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
  .V .n-line .n-flt .dt-find__n{top:-3px;right:auto;left:50%;margin-left:12px;min-width:17px;height:17px;padding:0 4px;font-size:11px;line-height:17px}
  .V .n-line :is(.f-t,.n-flt):focus-visible{outline-offset:-2px}
  .V .n-sec.is-on .n-ans{padding-top:12px}
  .V .x-farm:first-child{padding-top:16px}.V .x-farm.d-hit:first-child{padding-top:26px}
}
/* a phone on its side: the drawings keep together at the left instead of drifting apart */
@media (min-width:480px) and (max-width:767px){.V .n-line{margin:0}.V .n-line .f-ts{flex:0 1 auto;gap:0 16px;margin:0}.V .n-line .f-t{flex:none;min-width:64px}.V .n-line .n-flt{flex:none}.V .n-line .n-flt::before{content:none}}
@media (min-width:768px) and (max-width:899px){.V .n-line .f-ts{gap:4px 20px}}
/* the narrowest phones: letter a little smaller in both lines before anything goes down to a third */
@media (max-width:374px){.V .n-line .f-t,.V .n-line .n-flt{font-size:11.5px;letter-spacing:-.02em}}
@media (min-width:360px) and (max-width:399px){
  .V .n-top{column-gap:6px}.V .n-top .a-words{gap:9px}.V .n-top .a-words>button{gap:4px;font-size:24px}.V .n-top .a-words .k-sw__i{width:21px;height:21px}
  .V .n-go__b{gap:4px;padding:0 8px 0 11px;font-size:12.5px;letter-spacing:-.02em}
}
@media (max-width:359px){
  .V .n-top{column-gap:4px}.V .n-top .a-words{gap:6px}.V .n-top .a-words>button{gap:4px;font-size:22px}.V .n-top .a-words .k-sw__i{width:20px;height:20px}
  .V .n-go__b{gap:3px;padding:0 6px 0 8px;font-size:12px;letter-spacing:-.03em}.V .n-go__b .dt-ico{width:16px;height:16px}.V .n-go__b .dt-ico:last-child{width:13px;height:13px}
  .V .n-line .f-t{min-width:34px}.V .n-line .n-flt{min-width:40px}
  .V .n-menu{padding:6px 4px}.V .n-menu .d-item{grid-template-columns:40px minmax(0,1fr);gap:10px;padding:7px 6px}.V .n-menu .d-item .dt-photo{width:40px;height:40px}.V .n-menu .d-item small{font-size:12px;letter-spacing:-.01em}
}
`
  }));
})();
