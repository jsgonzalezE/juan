/* v83 · E7 · the controls where the hand is. Phone and tablet: a bar at the bottom, each icon with its word under it. Computer:
   a column at the left with the views, the farms, the flavours and the search, so the first farm starts at the top. */
(function () {
  const P = DT.pulida; const B = P.base; const L = DT.ligera; const K = DT.finca; const I = DT.idea; const F = I.F; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  const wide = () => matchMedia('(min-width:1024px)').matches;
  DT.register(P({
    id: 'v83', n: 'E7',
    name: { es: 'A la mano', en: 'At hand' },
    idea: { es: 'En el celular la barra va abajo, donde llega el pulgar, y cada ícono lleva su palabra. En la computadora todo queda en una columna a la izquierda y la primera finca empieza arriba.', en: 'On the phone the bar sits at the bottom, where the thumb is, and each icon has its word. On a computer everything is in a column at the left and the first farm starts at the top.' },
    render() {
      const view = I.view(this); const res = L.res(); this._cur = null;
      return `<div class="e7-g"><section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide"><div class="l-find" data-f>${this.top(this, res, view)}${this.sheet(this)}</div></div></section>
      <section class="dt-sec x-all" id="x-all">${this.strip(this, res, view)}<div class="dt-wrap--wide" data-x-list>${this.list(res, view)}</div></section></div>
      <section class="dt-sec">${DT.howCard()}</section>`;
    },
    sec() { return B.sec(this).replace('data-f-toggle', 'data-f-toggle data-x-find'); },
    tabs(view) { return `<div class="e7-tabs" role="group" aria-label="${e(T('View by', 'Ver por'))}" data-d-tabs>${K.views().map(([id, t, ico]) => `<button type="button" data-i-view="${id}" aria-pressed="${id === view}">${K.icon(ico)}<span>${e(t)}</span></button>`).join('')}</div>`; },
    strip(v, res, view) { return B.strip(v, res, view).replace(/(<button type="button" class="x-find d-find"[^>]*>)(<svg.*?<\/svg>)/, `$1$2<span class="e7-l">${e(T('Filters', 'Filtros'))}</span>`); },
    off() { return wide() ? 26 : 14; },
    /* the bar comes in once the page's own filter button is behind: there is always one in sight, never two */
    shown(root, head, blocks, list) {
      const s = root.querySelector('.e-flt'); const on = !wide() && !!s && !!blocks.length && s.getBoundingClientRect().bottom < head + 2 && list.getBoundingClientRect().bottom > head + 160;
      if (!on) this.shut(root); return on;
    },
    headTop(root) { B.headTop ? B.headTop.call(this, root) : 0; const vb = document.querySelector('.vb'); document.documentElement.style.setProperty('--e7-b', `${(vb ? vb.offsetHeight : 0) + 10}px`); root.style.setProperty('--i-head', `${I.headH()}px`); },
    /* on a computer the count is in the column, which does not move: after a search the page goes back to the first farm */
    sumOff(root) { if (!wide()) return 12; const s = root.querySelector('[data-f-sum]').getBoundingClientRect(); const l = root.querySelector('[data-x-list]').getBoundingClientRect(); return s.top - l.top + 20; },
    /* the column does not move, so a flavour can be tapped half way down the list: the page goes to the first farm that has it */
    wire(root) {
      root.addEventListener('click', (ev) => {
        const t = ev.target; if (!wide() || !t.closest || !t.closest('[data-f-k],[data-f-rm],[data-f-clear]') || t.closest('.l-sheet')) return;
        const y = root.querySelector('[data-x-list]').getBoundingClientRect().top - I.headH() - 22; if (y < 0) window.scrollTo({ top: Math.max(0, window.scrollY + y), behavior: I.reduced() ? 'auto' : 'smooth' });
      });
    },
    onCur(root, id) {
      B.onCur.call(this, root, id);
      root.querySelectorAll('.d-idx .d-c').forEach((c) => { const on = c.getAttribute('data-i-farm') === id; if (!on) { c.removeAttribute('aria-current'); return; } c.setAttribute('aria-current', 'true');
        const r = c.parentElement; if (wide() && r.scrollHeight > r.clientHeight + 4) { const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); if (cb.top < rb.top || cb.bottom > rb.bottom) r.scrollTop += cb.top - rb.top - 60; } });
    },
    css: `
/* the bar, for phones and tablets */
.V .x-mini.d-bar{top:auto;bottom:calc(var(--e7-b,74px) + env(safe-area-inset-bottom,0px));left:12px;right:12px;max-width:560px;margin:0 auto;padding:0 8px;border:0;border-radius:26px;background:#fff;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:0 0 0 1px rgba(22,21,19,.07),0 10px 34px rgba(22,21,19,.22);transform:translateY(16px)}
.V .x-mini.d-bar.is-shown{transform:none}
/* what the keyboard reaches stays above the bar, wherever the bar sits */
@media (max-width:1023px){html:has(.V .x-mini.d-bar){scroll-padding-bottom:calc(var(--e7-b,74px) + 84px + env(safe-area-inset-bottom,0px))}}
.V .d-bar .x-minin{gap:6px;padding:6px 0}
.V .e7-tabs{flex:none;display:flex}
.V .e7-tabs>button,.V .d-bar .d-find{display:grid;justify-items:center;align-content:center;gap:3px;width:auto;height:52px;padding:0 6px;border-radius:18px;background:none;font:500 10.5px/1 Poppins,sans-serif;letter-spacing:-.02em;color:rgba(22,21,19,.62)}
.V .e7-tabs>button{min-width:50px}
.V .e7-tabs .dt-ico,.V .d-bar .d-find .dt-ico{width:23px;height:23px;stroke-width:1.6}
.V .e7-tabs>button[aria-pressed=true]{background:var(--ink);color:#fff}
.V .d-bar .d-find{min-width:52px;color:var(--ink)}
.V .d-bar .d-find .dt-find__n{top:0;right:4px}
.V .d-bar .x-minirow{display:none}
.V .d-pick{display:block;flex:1 1 auto;min-width:0;text-align:center}
.V .d-pick__b{display:inline-flex;align-items:center;gap:7px;max-width:100%;min-height:44px;padding:4px 10px 4px 5px;border-radius:999px;background:var(--cream);font:500 12.5px/1.2 Poppins,sans-serif;color:var(--brown)}
.V .d-pick__b .dt-photo{flex:none;width:30px;height:30px;border-radius:50%}
.V .d-pick__b>span:nth-child(2){min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.V .d-pick__b .dt-ico{flex:none;width:15px;height:15px;transform:rotate(180deg)}
.V .d-pick__b[aria-expanded=true] .dt-ico{transform:none}
.V .d-menu{top:auto;bottom:calc(100% + 10px);max-height:min(430px,calc(100dvh - var(--i-head,88px) - var(--e7-b,74px) - env(safe-area-inset-bottom,0px) - 90px));left:-8px;right:-8px;margin:0;padding:8px;border-radius:24px;box-shadow:0 0 0 1px rgba(22,21,19,.07),0 14px 44px rgba(22,21,19,.24)}
@media (max-width:374px){.V .e7-tabs>button{padding:0 4px;min-width:46px;font-size:10px}.V .d-bar .d-find{min-width:46px}.V .d-pick__b .dt-photo{display:none}.V .d-pick__b{padding-left:11px}}
@media (max-width:339px){.V .d-pick__b>span:nth-child(2){display:block}.V .d-pick__b{gap:4px;padding:4px 8px 4px 9px;font-size:11.5px;letter-spacing:-.03em}}
/* the column, for computers */
@media (min-width:1024px){
  .V .x-mini.d-bar{display:none}
  .V .e7-g{display:grid;grid-template-columns:264px minmax(0,1fr);gap:44px;max-width:1200px;margin:0 auto;padding-top:30px}
  .V .e7-g>.x-pick,.V .e7-g>.x-all{padding:0}
  .V .e7-g .dt-wrap--wide{max-width:none;padding-left:0;padding-right:0;width:auto;margin:0}
  .V .e7-g>.x-pick{position:sticky;top:calc(var(--i-head,84px) + 22px);align-self:start;max-height:calc(100vh - var(--i-head,84px) - 30px - var(--e7-b,0px));margin-left:-8px;padding-left:8px!important;overflow:auto;scrollbar-width:none;overscroll-behavior:contain}
  .V .e7-g>.x-pick::-webkit-scrollbar{display:none}
  .V .e7-g>.x-pick:has(.l-sheet:not([hidden])){z-index:2147483000} /* the panel lives in the column: over the photos while it is open */
  .V .d-top{display:block}
  .V .a-words{gap:18px;justify-content:space-between}
  .V .a-words>button{min-height:46px;gap:6px;font-size:27px;padding-bottom:5px}.V .a-words .k-sw__i{width:26px;height:26px;margin-top:-4px}.V .a-words>button::after{height:3px}
  .V .d-cmp{margin:8px 0 0;padding-left:0}
  .V .e-ov--1{margin-top:10px}
  .V .d-row,.V .d-row.x-row,.V .e-ov--1+.d-idx .d-row{display:flex;flex-direction:column;gap:2px;margin:8px 0 0 -8px;padding:0;overflow:visible}
  .V .e-ov--1+.d-idx .d-row.x-row{max-height:min(300px,32vh);overflow:hidden auto;flex-wrap:nowrap;scrollbar-width:thin}
  .V .d-c,.V .x-row .d-c{display:grid;grid-template-columns:42px minmax(0,1fr) auto;justify-items:start;align-items:center;gap:12px;width:100%;min-height:52px;padding:4px 10px 4px 6px;border-radius:14px;text-align:left;font-size:14px}
  .V .d-c__ph{width:42px;height:42px}
  .V .d-c__t,.V .x-row .d-c__t{grid-column:2;grid-row:1;margin:0}.V .d-c__t small{display:inline;font-size:1em;color:inherit}
  .V .d-c__new{position:static;grid-column:3;transform:none;box-shadow:none}
  .V .d-c[aria-current=true]{background:var(--cream);color:var(--brown)}
  .V .dt-arrs{display:none}
  .V .e-sec{margin-top:18px;padding-top:18px}
  .V .e-row{display:block}
  .V .e-pills{margin-top:12px;gap:6px}
  .V .e-pill{height:44px;padding:0 14px;font-size:13px}
  .V .e-flt{justify-content:flex-start;margin:12px 0 0;height:48px;width:100%;justify-content:center;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1.5px var(--line-2);font-size:13.5px}
  .V .e-flt:hover{box-shadow:inset 0 0 0 1.5px var(--ink)}.V .e-flt:hover span:not(.dt-find__n){text-decoration:none}
  .V .e-info{margin-top:14px}.V .e-info .d-sum{font-size:13.5px}
  .V .x-farm{grid-template-columns:minmax(0,1fr);gap:18px;padding:0 0 34px}
  .V .x-farm+.x-farm{padding-top:34px}
  .V .x-cover{min-height:0;aspect-ratio:21/9}.V .x-cover.is-who>img{object-position:50% 22%} /* both faces, whole */
  .V .x-farm.d-hit,.V .x-farm.d-hit+.x-farm.d-hit{padding:0 0 24px}.V .x-farm.d-hit+.x-farm.d-hit{padding-top:24px}
  .V .d-hit .l-cards{grid-template-columns:repeat(3,minmax(0,1fr))}.V .d-hit .l-cards--1{grid-template-columns:minmax(0,420px)}
  .V .l-cards--2 .dt-prod__media,.V .l-cards--1 .dt-prod__media{aspect-ratio:16/10}
  .V .x-all .dt-none{margin-top:0}
}
/* a laptop: the column gets closer so the search button is always in sight, and shows its scrollbar if it still does not fit */
@media (min-width:1024px) and (max-height:860px){
  .V .e7-g>.x-pick{scrollbar-width:thin}
  .V .d-top{display:flex;flex-wrap:nowrap;gap:0}.V .a-words{gap:10px}.V .a-words>button{font-size:23px}
  .V .d-cmp{margin:0;width:44px;justify-content:center;padding:0}.V .d-cmp span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
  .V .e-ov--1+.d-idx .d-row{gap:0;margin-top:4px}
  .V .d-c,.V .x-row .d-c{min-height:44px;grid-template-columns:36px minmax(0,1fr) auto;padding:2px 10px 2px 6px}.V .d-c__ph{width:36px;height:36px}
  .V .e-sec{margin-top:10px;padding-top:12px}.V .e-pills,.V .e-flt{margin-top:8px}.V .e-info{margin-top:10px}
}
@media (min-width:1024px) and (max-width:1240px){.V .e7-g{padding-left:24px;padding-right:24px;gap:34px}}`
  }));
})();
