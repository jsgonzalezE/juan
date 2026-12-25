/* v77 · E1 · one switch, the same at the top and in the bar that follows: a capsule with both words; when it shrinks, the
   word stays on the view you are in and the other one keeps its icon. */
(function () {
  const P = DT.pulida; const K = DT.finca; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  const btns = (view) => K.views().map(([id, t, ico]) => `<button type="button" data-i-view="${id}" aria-pressed="${id === view}" aria-label="${e(t)}">${K.icon(ico, 'k-sw__i')}<span class="e1-w"><span>${e(t)}</span></span></button>`).join('');
  DT.register(P({
    id: 'v77', n: 'E1',
    name: { es: 'Un solo selector', en: 'One switch' },
    idea: { es: 'El mismo selector arriba y en la barra: una cápsula con las dos palabras que, al bajar, se encoge y deja la palabra solo en la vista donde estás.', en: 'The same switch at the top and in the bar: a capsule with both words that shrinks as you scroll and keeps the word only on the view you are in.' },
    sel(view) { return `<div class="e1-sel" role="group" aria-label="${e(T('View by', 'Ver por'))}" data-k-sw><span class="e1-th" aria-hidden="true"></span>${btns(view)}</div>`; },
    tabs(view) { return `<div class="e1-sel e1-sel--bar" role="group" aria-label="${e(T('View by', 'Ver por'))}" data-d-tabs>${btns(view)}</div>`; },
    /* the dark pill under the chosen word: it is measured, because the two words are not the same length */
    thumb(root) { const s = root.querySelector('.l-find .e1-sel'); const b = s && s.querySelector('[aria-pressed=true]'); if (!b) return; s.style.setProperty('--l', `${b.offsetLeft}px`); s.style.setProperty('--w', `${b.offsetWidth}px`); s.classList.add('is-set'); },
    also(root) { this.thumb(root); },
    wire(root) { const s = root.querySelector('.l-find .e1-sel'); if (!s || !window.ResizeObserver) return; this._ro = new ResizeObserver(() => { if (root.isConnected) this.thumb(root); }); this._ro.observe(s); s.querySelectorAll('button').forEach((b) => this._ro.observe(b)); },
    unwire() { if (this._ro) this._ro.disconnect(); this._ro = null; },
    css: `
.V .e1-sel{position:relative;flex:none;display:flex;padding:4px;border-radius:999px;background:var(--paper)}
.V .e1-sel>button{position:relative;z-index:1;display:inline-flex;align-items:center;justify-content:center;gap:9px;height:52px;padding:0 24px 0 18px;border-radius:999px;font:600 27px/1 "Yanone Kaffeesatz",sans-serif;text-transform:uppercase;color:var(--ink-2)}
.V .e1-sel .k-sw__i{width:27px;height:27px;stroke-width:1.5;margin-top:-2px}
.V .e1-sel>button[aria-pressed=true]{color:#fff}
.V .e1-sel:not(.is-set)>button[aria-pressed=true]{background:var(--ink)}
.V .e1-th{position:absolute;top:4px;bottom:4px;left:0;width:var(--w,0);transform:translateX(var(--l,0));border-radius:999px;background:var(--ink)}
.V .e1-w{display:grid;grid-template-columns:1fr}.V .e1-w>span{min-width:0;overflow:hidden;white-space:nowrap;padding-top:.1em}
/* in the bar the word opens only where you are */
.V .e1-sel--bar{padding:3px}
.V .e1-sel--bar>button{height:44px;min-width:44px;gap:0;padding:0 11px;font-size:20px;color:rgba(22,21,19,.56)}
.V .e1-sel--bar .k-sw__i{width:22px;height:22px;stroke-width:1.6}
.V .e1-sel--bar .e1-w{grid-template-columns:0fr}
.V .e1-sel--bar>button[aria-pressed=true]{padding-right:16px}
.V .e1-sel--bar>button[aria-pressed=true] .e1-w{grid-template-columns:1fr;margin-left:7px}
@media (hover:hover){.V .e1-sel>button:not([aria-pressed=true]):hover{color:var(--ink)}}
@media (prefers-reduced-motion:no-preference){
  .V .e1-th{transition:transform .36s cubic-bezier(.3,.9,.3,1),width .36s cubic-bezier(.3,.9,.3,1)}.V .e1-sel>button{transition:color .2s,background .2s,padding .3s}
  .V .e1-sel--bar .e1-w{transition:grid-template-columns .3s cubic-bezier(.3,.9,.3,1),margin .3s}
}
@media (max-width:767px){
  .V .e1-sel>button{height:44px;gap:6px;padding:0 14px 0 11px;font-size:21px}
  .V .e1-sel .k-sw__i{width:21px;height:21px;stroke-width:1.7}
  .V .e1-sel--bar{padding:2px}
  .V .e1-sel--bar>button{height:44px;min-width:44px;padding:0 10px;font-size:17px}
  .V .e1-sel--bar>button[aria-pressed=true]{padding-right:12px}.V .e1-sel--bar>button[aria-pressed=true] .e1-w{margin-left:5px}
  .V .d-pick__b{gap:5px;padding:4px 9px 4px 12px}.V .d-pick__b .dt-photo{display:none}
  .V .d-bar .x-minin{gap:8px}
}
@media (max-width:383px){.V .e1-sel>button{font-size:19px;gap:5px;padding:0 10px 0 8px}.V .e1-sel--bar>button{gap:0;padding:0 8px;font-size:15px}.V .e1-sel--bar>button[aria-pressed=true]{padding-right:9px}.V .e1-sel--bar>button[aria-pressed=true] .e1-w{margin-left:4px}.V .d-bar .x-minin{gap:6px}.V .d-pick__b{gap:3px;padding:4px 7px 4px 10px;font-size:12px;letter-spacing:-.02em}}
@media (max-width:339px){.V .d-pick__b>span:nth-child(2){display:block}.V .d-pick__b{padding-left:11px}.V .e1-sel--bar>button[aria-pressed=true] .e1-w{grid-template-columns:0fr;margin:0}.V .e1-sel--bar>button[aria-pressed=true]{padding-right:11px}}
/* the one in the bar draws its own dark pill */
.V .e1-sel--bar>button[aria-pressed=true]{background:var(--ink);color:#fff}`
  }));
})();
