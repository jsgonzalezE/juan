/* The base of version E and of its sisters E1 to E10: D polished in three rounds with simulated buyers. The flavours and the
   way to search in one low strip, each row with its name, and icons for the two views in the bar that follows.
   DT.pulida(def) gives a form; a version changes only its own piece:
     sel(view)        the two views at the top            sec(v)          the strip between the farms and the list
     index(res, view) the farms at the top                strip(v, res, view), tabs(view)   the bar that follows
     farm(r, view, i, v), body(r, view, i, v), card(l, o)   a farm, its name and coffees, one coffee
     also(root)       after every drawing                 wire(root), unwire()   its own listeners
     css              added after the base */
(function () {
  'use strict';
  const DT = window.DT; if (!DT || !DT.ligera) return;
  const L = DT.ligera; const I = DT.idea; const F = I.F; const K = DT.finca; const e = DT.esc; const T = L.T;
  const TASTE = () => [['choco', 'sweet', T('Chocolate', 'Chocolate')], ['caramel', 'panela', T('Caramel', 'Panela')], ['fruit', 'fruit', T('Fruit', 'Fruta')], ['citrus', 'citrus', T('Citrus', 'Cítrico')], ['flower', 'flower', T('Floral', 'Floral')]];
  /* a version may draw the flavours its own way: v.flavours() gives the same list with other drawings */
  const flavours = (v) => (v && v.flavours ? v.flavours() : TASTE());
  const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1); const low = (x) => x.charAt(0).toLowerCase() + x.slice(1);
  const who = (g) => DT.t(g.person).replace(DT.lang === 'es' ? /^La\s+/ : /^The\s+/, '').replace(/^./, (c) => c.toUpperCase());
  /* no portrait yet: the farm itself, in focus, and a line that says so. Never an empty face */
  const face = (g, view, o = {}) => (view === 'grower' && !g.portrait ? DT.pic(g.cover || g.photo, o.alt ? DT.t(g.coverAlt) : '', o) : I.photo(g, view, o));
  const label = (g, view) => (view === 'grower' ? who(g) : L.short(g));
  /* the shortest name that still tells them apart, for the bar */
  const brief = (g, view) => (view === 'grower' ? DT.t({ en: g.person.en.replace(/^The\s+/i, '').replace(/\s+(family|associates)$/i, ''), es: g.person.es.replace(/^(La\s+)?(familia|asociados)\s+de\s+/i, '') }) : L.short(g));
  const from = (g) => { const p = DT.lotsOf(g.id).filter(DT.isOpen).map(DT.fromPrice); return p.length ? Math.min(...p) : 0; };

  const BASE = L.form({});
  const fbtn = (inner, cls = '') => `<button type="button" class="e-flt${cls ? ' ' + cls : ''}" data-f-toggle aria-expanded="false" aria-controls="dt-find-p" aria-haspopup="dialog">${inner}<span class="dt-find__n" data-f-n hidden></span></button>`;
  /* one name for the button and for its panel: half the buyers looked for a price, half for a name, and each half missed its word */
  const FT = (v) => (v && v.findWord ? v.findWord() : T('Search, price and filters', 'Buscar, precio y filtros'));
  const fword = (v) => `${DT.icon('filter')}<span>${e(FT(v))}</span>`;
  /* in the circles the growers take two short lines (Familia / Villa Betulia) instead of three ragged ones */
  const parts = (g) => { const w = who(g); const m = DT.lang === 'es' ? /^(\S+) de (.+)$/.exec(w) : /^(.+) (\S+)$/.exec(w); return m ? (DT.lang === 'es' ? [m[1], m[2]] : [m[2].replace(/^./, (c) => c.toUpperCase()), m[1]]) : ['', w]; };
  const circle = (g, view) => { if (view !== 'grower') return e(L.short(g)); const [a, b] = parts(g); return `${a ? `<small>${e(a)}</small> ` : ''}${e(b)}`; };
  const tastes = (cls, draw, v) => { const f = F.f(); return flavours(v).map(([val, ico, text]) => `<button type="button" class="${cls}" data-f-k="taste" data-f-v="${val}"${v && v.oneTaste ? ' data-f-one' : ''} data-d-tile aria-pressed="${f.taste.includes(val)}">${draw(ico, text)}</button>`).join(''); };
  const info = (v, cls = '') => `<div class="e-info${cls ? ' ' + cls : ''}"><p class="d-sum" data-d-sum${F.active() ? ' hidden' : ''}></p><p class="dt-find__count e-cnt" role="status" data-f-count>${e(F.countText(v))}</p></div>`;
  const chips = (v) => `<div class="dt-find__chips e-chips" data-f-chips>${F.chipsHtml(v)}</div>`;
  /* the strip between the farms and the list: a small word says these are flavours, the flavours as plain words, the way to search at the right */
  const sec = (v) => `<div class="e-sec" data-f-sum><div class="e-row"><p class="e-ov" id="e-ov2">${e(T('By flavour', 'Por sabor'))}</p>
        <div class="e-pills" role="group" aria-labelledby="e-ov2">${tastes('e-pill', (ico, text) => `<span>${e(text)}</span>`)}</div>${fbtn(fword(v))}</div>
      ${info(v)}${chips(v)}</div>`;

  const P = {
    ownSum: true,
    hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' }, btn: { en: 'See the coffees', es: 'Ver los cafés' } },
    noun: (n) => T(n === 1 ? 'coffee' : 'coffees', n === 1 ? 'café' : 'cafés'),
    word: (k, val) => (k === 'taste' ? (TASTE().find((x) => x[0] === val) || [])[2] : k === 'max' && val[0] === 'g' ? T(`Green kilo up to ${DT.money(+val.slice(1))}`, `Kilo verde hasta ${DT.money(+val.slice(1))}`) : ''),
    /* what a search found: the coffees you can buy today, and apart the ones sold out or still to come */
    foundText(res) { const all = res.reduce((a, r) => a.concat(r.found), []); const now = all.filter(DT.isOpen).length; const soon = all.length - now; return [now || !soon ? L.coffees(now) : '', soon ? T(`${soon} sold out or still to come`, `${soon} ${soon === 1 ? 'agotado' : 'agotados'} o por llegar`) : ''].filter(Boolean).join(' · '); },
    chips(res, view, cur) { return res.map((r) => `<button type="button" class="x-chip${r.g.id === cur ? ' is-on' : ''}" data-i-farm="${e(r.g.id)}" data-x-chip${r.g.id === cur ? ' aria-current="true"' : ''}><span class="dt-photo">${face(r.g, view, { sizes: '40px', sm: true })}</span><span>${e(brief(r.g, view))}</span></button>`).join(''); },
    base: `
.V .d-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 24px}
.V .a-words{display:flex;gap:36px}
.V .a-words>button{position:relative;display:inline-flex;align-items:center;gap:10px;min-height:56px;padding:0 2px 6px 0;font:600 48px/1 "Yanone Kaffeesatz",sans-serif;text-transform:uppercase;color:rgba(22,21,19,.56)}
.V .a-words>button[aria-pressed=true]{color:var(--ink)}
.V .a-words .k-sw__i{width:40px;height:40px;stroke-width:1.5;margin-top:-6px}
.V .a-words>button::after{content:"";position:absolute;left:0;right:0;bottom:0;height:4px;border-radius:4px;background:var(--copper);transform:scaleX(0);transform-origin:0 50%}
.V .a-words>button:first-child::after{transform-origin:100% 50%}
.V .a-words>button[aria-pressed=true]::after{transform:none}
.V .d-cmp{flex:none;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 4px;font:500 14px/1 Poppins,sans-serif;color:var(--ink);white-space:nowrap;border-radius:10px}
.V .d-cmp .dt-ico{width:19px;height:19px;color:var(--copper)}
/* the count of what is listed */
.V .d-sum{display:flex;align-items:center;flex-wrap:wrap;gap:6px 12px;margin-top:26px;font:400 14px/1.4 Poppins,sans-serif;color:var(--ink-2)}
.V .l-find .dt-find__sum{margin-top:22px}.V .l-find .dt-find__sum.is-on{margin-top:22px}
.V .d-sum[hidden]{display:none}
/* the farms: all of them in sight */
.V .d-row{display:grid;grid-template-columns:repeat(var(--n),minmax(0,104px));gap:42px;margin-top:22px}
@media (min-width:768px){.V .d-c__t{margin-left:-16px;margin-right:-16px}.V .x-row .d-c__t{margin-left:0;margin-right:0}}
.V .l-card .dt-prod__body{padding:0}
.V .d-row.x-row{display:flex;margin:22px -6px 0;padding:6px}
.V .d-c{position:relative;flex:none;display:grid;justify-items:center;align-content:start;gap:10px;font:500 13.5px/1.25 Poppins,sans-serif;color:var(--ink);text-align:center}
.V .x-row .d-c{width:112px}
.V .d-c__ph{width:104px;height:104px;border-radius:50%}
.V .d-c__new{position:absolute;top:88px;left:50%;transform:translateX(-50%);height:20px;padding:0 9px;border-radius:999px;background:var(--copper);color:#fff;font:600 10.5px/20px "Yanone Kaffeesatz",sans-serif;letter-spacing:.08em;text-transform:uppercase;box-shadow:0 0 0 2px #fff}
/* the flavours */
@media (hover:hover){.V .a-words>button:hover{color:var(--ink-2)}.V .d-cmp:hover span{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}.V .d-c:hover .d-c__t{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}}
/* a farm */
.V .x-farm{display:grid;grid-template-columns:minmax(0,430px) minmax(0,1fr);gap:26px 48px;align-items:stretch;padding:40px 0;border-bottom:1px solid var(--line)}
.V .x-farm:last-of-type{border-bottom:0}
.V .x-cover{position:relative;margin:0;min-height:430px;border-radius:22px}
.V .x-cover.is-who>img{object-position:50% 16%}
.V .d-wait{position:absolute;left:12px;bottom:12px;height:26px;padding:0 11px;border-radius:999px;background:rgba(22,21,19,.72);color:#fff;font:500 11.5px/26px Poppins,sans-serif}
.V .a-body{display:grid;align-content:center;gap:20px}
/* a farm in a search: its name and only the coffees that answer */
.V .x-farm.d-hit{grid-template-columns:minmax(0,1fr);gap:16px;padding:26px 0}
.V .d-hit__h{display:grid;grid-template-columns:52px minmax(0,1fr) auto;align-items:center;gap:14px}
.V .d-hit__ph{width:52px;height:52px;border-radius:50%}
.V .d-hit .dt-title{font-size:27px}.V .d-hit .dt-title:focus{outline:none}
.V .d-hit .l-cards{grid-template-columns:repeat(4,minmax(0,1fr))}
/* in the panel */
.V .d-max{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.V .d-max .dt-chipf{justify-content:center;padding:0 4px}
.V .l-sheet .l-taste__i{border-radius:16px}
@media (hover:none){.V .l-taste:hover:not(:disabled):not([aria-pressed=true]) .l-taste__i{background:var(--paper)}.V .dt-chipf:hover:not([aria-pressed=true]){border-color:var(--line-2)}}
/* the bar that follows: the two views, where you are, the filters */
.V .d-bar .x-minin{position:relative;gap:14px}
.V .d-tabs{flex:none;display:flex;gap:16px}
.V .d-tabs>button{position:relative;min-height:44px;font:600 22px/1 "Yanone Kaffeesatz",sans-serif;letter-spacing:.01em;text-transform:uppercase;color:rgba(22,21,19,.56)}
.V .d-tabs>button[aria-pressed=true]{color:var(--ink)}
.V .d-tabs>button[aria-pressed=true]::after{content:"";position:absolute;left:0;right:0;bottom:7px;height:3px;border-radius:3px;background:var(--copper)}
.V .d-pick{display:none;min-width:0}
.V .d-bar .x-minirow{flex:1 1 auto}
.V .d-find{margin-left:auto;background:var(--paper);color:var(--ink)}
.V .d-find .dt-ico{width:20px;height:20px}
.V .d-menu{position:absolute;top:100%;left:0;right:0;z-index:2;max-height:min(64vh,430px);overflow:auto;overscroll-behavior:contain;margin-top:1px;padding:6px;border-radius:0 0 18px 18px;background:#fff;box-shadow:0 18px 40px rgba(22,21,19,.2)}
.V .d-menu[hidden]{display:none}
.V .d-item{display:grid;grid-template-columns:44px minmax(0,1fr);align-items:center;gap:12px;width:100%;min-height:60px;padding:7px 10px;border-radius:12px;text-align:left;color:var(--ink)}
.V .d-item .dt-photo{width:44px;height:44px;border-radius:50%}
.V .d-item b{display:block;font:500 14.5px/1.3 Poppins,sans-serif}
.V .d-item small{display:block;font:400 12.5px/1.4 Poppins,sans-serif;color:var(--ink-3)}
.V .d-item[aria-current=true]{background:var(--cream)}
@media (prefers-reduced-motion:no-preference){
  .V .a-words>button{transition:color .25s}.V .a-words>button::after{transition:transform .38s cubic-bezier(.3,.9,.3,1)}
  .V.is-swap .d-c__ph{animation:k-flip .5s cubic-bezier(.2,.7,.2,1) both}
  .V.is-swap .d-c:nth-child(2) .d-c__ph{animation-delay:.05s}.V.is-swap .d-c:nth-child(3) .d-c__ph{animation-delay:.1s}.V.is-swap .d-c:nth-child(4) .d-c__ph{animation-delay:.15s}.V.is-swap .d-c:nth-child(n+5) .d-c__ph{animation-delay:.2s}
  .V .d-menu:not([hidden]){animation:k-rise .18s ease both}
}
@media (max-width:1099px){.V .x-farm{grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:22px 32px}.V .x-cover{min-height:320px}.V .d-hit .l-cards{grid-template-columns:repeat(3,minmax(0,1fr))}.V .d-row{grid-template-columns:repeat(var(--n),minmax(0,88px));gap:40px}.V .d-c__ph{width:88px;height:88px}.V .d-c__new{top:74px}}
@media (max-width:767px){
  .V .d-top{gap:8px}
  .V .a-words{gap:14px}
  .V .a-words>button{min-height:46px;gap:5px;padding-bottom:5px;font-size:27px}
  .V .a-words .k-sw__i{width:25px;height:25px;margin-top:-4px;stroke-width:1.7}
  .V .a-words>button::after{height:3px}
  .V .d-cmp{font-size:13px;gap:6px;padding:0}.V .d-cmp .dt-ico{width:18px;height:18px}
  .V .d-row{grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:4px;margin-top:14px}
  .V .d-row.x-row{gap:4px;margin:14px -16px 0;padding:5px 16px;scroll-padding-left:16px}
  .V .x-row .d-c{width:78px}
  .V .d-c{gap:7px;font-size:11px;letter-spacing:-.02em}
  .V .d-row:not(.x-row) .d-c__t{min-height:2.5em}
  .V .d-c__ph{width:62px;height:62px}
  .V .d-c__new{top:51px;height:17px;padding:0 7px;font-size:9.5px;line-height:17px}
  .V .l-find .dt-find__sum,.V .l-find .dt-find__sum.is-on{margin-top:18px}
  .V .d-sum{margin-top:20px;font-size:13.5px}
  .V .x-farm{grid-template-columns:minmax(0,1fr);gap:14px;padding:18px 0 26px}
  .V .x-farm+.x-farm{padding-top:26px}
  .V .x-cover{min-height:0;aspect-ratio:16/10;border-radius:20px}
  .V .a-body{gap:14px}
  .V .x-farm.d-hit{gap:12px;padding:18px 0 22px}
  .V .d-hit__h{grid-template-columns:44px minmax(0,1fr) auto;gap:4px 12px}
  .V .d-hit__ph{width:44px;height:44px}
  .V .d-hit .dt-title{font-size:23px}
  .V .d-hit .l-go{font-size:12.5px;gap:5px}
  /* coffees: two across and nothing off the edge; the odd one out lies down */
  .V .l-cards,.V .d-hit .l-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px;margin:0;padding:0;overflow:visible}
  .V .l-cards--1{grid-template-columns:minmax(0,1fr)}
  .V .l-cards>li{width:auto}
  .V .l-cards>li:last-child:nth-child(odd){grid-column:1/-1}
  .V .l-cards>li:last-child:nth-child(odd) .l-card{display:grid;grid-template-columns:minmax(0,43fr) minmax(0,57fr);align-items:center;gap:16px}
  .V .d-bar .x-minin{gap:10px}
  .V .d-tabs{gap:12px}
  .V .d-tabs>button{font-size:20px}
  .V .d-bar .x-minirow{display:none}
  .V .d-pick{display:block;flex:1 1 auto}
  .V .d-pick__b{display:inline-flex;align-items:center;gap:7px;max-width:100%;min-height:44px;padding:4px 10px 4px 5px;border-radius:999px;background:var(--cream);font:500 12.5px/1.2 Poppins,sans-serif;color:var(--brown)}
  .V .d-pick__b .dt-photo{flex:none;width:30px;height:30px;border-radius:50%}
  .V .d-pick__b>span:nth-child(2){min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .V .d-pick__b .dt-ico{flex:none;width:15px;height:15px;transition:transform .2s}
  .V .d-pick__b[aria-expanded=true] .dt-ico{transform:rotate(180deg)}
  .V .d-menu{left:-16px;right:-16px;padding:6px 10px 10px}
}
@media (max-width:374px){.V .a-words{gap:12px}.V .a-words>button{font-size:25px}.V .a-words .k-sw__i{width:23px;height:23px}.V .d-c__ph{width:54px;height:54px}.V .d-c__new{top:44px}.V .d-c{font-size:10.5px}.V .d-tabs>button{font-size:19px}.V .d-tabs{gap:10px}}
@media (max-width:359px){.V .d-cmp span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.V .d-cmp{width:44px;justify-content:center}}
@media (max-width:339px){.V .d-pick__b>span:nth-child(2){display:none}.V .l-taste{font-size:11px;letter-spacing:-.02em}}
/* ---- the strip between the farms and the list: each row with its name ---- */
.V .e-ov{margin:0;font:600 12px/1 Poppins,sans-serif;letter-spacing:.09em;text-transform:uppercase;color:var(--ink-3);white-space:nowrap}
.V .e-ov--1[hidden]{display:none}.V .e-ov--1{margin-top:22px}.V .e-ov--1+.d-idx .d-row{margin-top:12px}
.V .d-c__t small{display:block;font:400 .92em/1.25 Poppins,sans-serif;color:var(--ink-3)}
.V .e-sec{margin-top:26px;padding-top:20px;border-top:1px solid var(--line)}
.V .e-row{display:flex;align-items:center;gap:10px 18px}
.V .e-pills{flex:1 1 auto;min-width:0;display:flex;flex-wrap:wrap;gap:8px}
.V .e-pill{display:inline-flex;align-items:center;justify-content:center;height:44px;padding:0 18px;border-radius:999px;background:var(--paper);font:500 13.5px/1 Poppins,sans-serif;color:var(--ink-2);white-space:nowrap;transition:background .2s,color .2s}
.V .e-pill[aria-pressed=true]{background:var(--ink);color:#fff}
.V .e-pill:disabled{opacity:.38;cursor:default}
.V .e-flt{position:relative;flex:none;margin-left:auto;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 2px;font:500 14px/1 Poppins,sans-serif;color:var(--ink);white-space:nowrap;border-radius:10px}
.V .e-flt .dt-ico{width:19px;height:19px;color:var(--copper)}
.V .e-flt .dt-find__n,.V .d-find .dt-find__n{background:var(--copper)}
.V .e-flt .dt-find__n[hidden],.V .d-find .dt-find__n[hidden]{display:none}
.V .e-info{min-width:0;margin-top:12px}
.V .e-info .d-sum{margin:0;gap:2px 14px}
.V .e-ex{font:400 12.5px/1.4 Poppins,sans-serif;color:var(--ink-3)}
.V .e-cnt{margin:0;font:400 14px/1.4 Poppins,sans-serif;color:var(--ink-2)}
/* the count is there from the start, empty, so a screen reader hears its first change */
.V .e-cnt:empty{display:block}.V .e-chips:empty{display:none}
/* with the keyboard, what has the focus never stops behind the header or a bar */
html:has(.V .x-mini){scroll-padding:150px 0 90px}
.V .e-chips{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:12px}
.V .e-chips:not(.is-mix) [data-f-rm=taste]{display:none}
@media (hover:hover){.V .e-flt:hover span:not(.dt-find__n){text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}.V .e-pill:hover:not(:disabled):not([aria-pressed=true]){background:var(--cream)}}
/* ---- the bar: the two views as icons in one capsule, and the number of filters on its button ---- */
.V .e-ico>button{position:relative;display:grid;place-items:center;width:44px;min-height:44px;color:rgba(22,21,19,.5)}
.V .e-ico>button .dt-ico{width:22px;height:22px;stroke-width:1.6}
.V .e-ico--seg{gap:0;border-radius:999px;background:var(--paper)}
.V .e-ico--seg>button{z-index:0}
.V .e-ico--seg>button[aria-pressed=true]{color:#fff}
.V .e-ico--seg>button[aria-pressed=true]::after{left:3px;right:3px;top:3px;bottom:3px;height:auto;border-radius:50%;background:var(--ink);z-index:-1}
.V .d-find.has-n::after{display:none}
/* while the button of the page is in sight under the bar, the bar does not repeat it */
.V .x-mini.is-dup .d-find{visibility:hidden}
.V .d-find .dt-find__n{position:absolute;top:-4px;right:-4px;box-shadow:0 0 0 2px #fff}
@media (max-width:767px){
  .V .e-sec{margin-top:18px;padding-top:12px}
  .V .e-row{flex-wrap:wrap;gap:0 10px}
  .V .e-pills{order:3;flex:1 0 100%;flex-wrap:nowrap;justify-content:space-between;gap:5px;margin-top:2px}
  .V .e-pill{flex:1 1 auto;min-width:44px;padding:0 6px;font-size:13px;letter-spacing:-.01em}
  .V .e-flt{font-size:13px;gap:6px;padding:0}.V .e-flt .dt-ico{width:18px;height:18px}
  .V .e-info{margin-top:14px}
  .V .e-cnt{font-size:13.5px}.V .e-ex{font-size:12px}
  .V .e-ov{font-size:11px}.V .e-ov--1{margin-top:16px}.V .e-ov--1+.d-idx .d-row{margin-top:10px}
}
/* phone: the first and the last photo on the margin of the page, the names a hair tighter so two long ones side by side do not touch */
@media (min-width:768px){.V .d-hit .l-cards--1{grid-template-columns:minmax(0,420px)}}
@media (min-width:384px) and (max-width:767px){.V .d-row:not(.x-row){margin-left:-4px;margin-right:-4px}.V .d-row:not(.x-row) .d-c__t{margin:0 -4px;letter-spacing:-.03em}}
@media (max-width:383px){.V .d-c__t small{display:none}}
/* tablet: the name of the row and the button above, the flavours in one row under them */
@media (min-width:768px) and (max-width:1023px){.V .e-row{flex-wrap:wrap;gap:6px 18px}.V .e-pills{order:3;flex:1 0 100%}}
@media (max-width:374px){.V .e-pill{font-size:12px;padding:0 4px}}
@media (max-width:339px){.V .e-pill{font-size:11.5px;padding:0 2px}.V .e-flt{font-size:12.5px}}`,
    top(v, res, view) {
      return `<h2 class="dt-sr">${e(I.headline(view))}</h2>
      <div class="d-top">${v.sel(view)}
        <button type="button" class="d-cmp" data-k-tool="farm" aria-haspopup="dialog">${DT.icon('scale')}<span>${e(T('Compare', 'Comparar'))}</span></button></div>
      <p class="e-ov e-ov--1" data-e-ov1></p><div class="d-idx" data-x-idx>${v.index(res, view)}</div>
      ${v.sec(v)}`;
    },
    sel(view) { return `<div class="a-words" role="group" aria-label="${e(T('View by', 'Ver por'))}" data-k-sw>${K.views().map(([id, t, ico]) => `<button type="button" data-i-view="${id}" aria-pressed="${id === view}">${K.icon(ico, 'k-sw__i')}<span>${e(t)}</span></button>`).join('')}</div>`; },
    sec,
    sum() { return `<span>${e(L.farms(DT.growers.length))} · ${e(L.coffees(DT.openLots().length))}</span><span class="e-ex">${e(T('Example prices and photos', 'Precios y fotos de ejemplo'))}</span>`; },
    index(res, view) {
      if (!res.length) return ''; const fit = res.length <= 5;
      return `<div class="${fit ? 'd-row' : 'dt-scroller x-row d-row'}" style="--n:${Math.max(res.length, 5)}" role="group" aria-label="${e(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}">${res.map((r, i) => `<button type="button" class="d-c" data-i-farm="${e(r.g.id)}"><span class="dt-photo d-c__ph">${face(r.g, view, { sizes: '110px', sm: true, eager: i < 6 })}</span>${I.isNew(r.g) ? `<span class="d-c__new">${e(T('New', 'Nuevo'))}</span>` : ''}<span class="d-c__t">${circle(r.g, view)}</span></button>`).join('')}</div>${fit ? '' : I.arrows(['farms', 'Fincas'])}`;
    },
    sheet() {
      const f = F.f(); const o = F.opts(); const q = F.q();
      const sr = '<span class="l-n" data-k-n aria-hidden="true"></span><span class="dt-sr" data-k-ns></span>';
      const chip = (k, [val, text], one) => `<button type="button" class="dt-chipf" data-f-k="${k}" data-f-v="${e(val)}"${one ? ' data-f-one' : ''} aria-pressed="${f[k].includes(val)}"><span>${e(text)}</span>${sr}</button>`;
      const grp = (k, label, cls, one, opts) => `<fieldset class="dt-find__g"><legend>${e(label)}</legend><div class="${cls || 'dt-find__opts'}">${(opts || o[k]).map((x) => chip(k, one ? [x[0], DT.money(Number(x[0].replace('g', '')))] : x, one)).join('')}</div></fieldset>`;
      const tool = (k, ico, t, d) => `<li><button type="button" class="l-tool" data-k-tool="${k}">${K.icon(ico)}<span><b>${e(t)}</b><small>${e(d)}</small></span>${DT.icon('arrow')}</button></li>`;
      return `<div class="k-dim" data-k-fclose hidden></div>
      <div class="l-sheet" id="dt-find-p" role="dialog" aria-modal="true" aria-labelledby="l-sheet-t" hidden>
        <div class="l-sheet__h"><h3 class="dt-title dt-title--sm" id="l-sheet-t" tabindex="-1">${e(FT(this))}</h3><button type="button" class="k-x" data-k-fclose aria-label="${e(T('Close', 'Cerrar'))}">${DT.icon('x')}</button></div>
        <div class="l-sheet__b">
          <div class="dt-find__q"><label class="dt-sr" for="dt-find-q">${e(T('Search a farm or a coffee', 'Buscar una finca o un café'))}</label>${DT.icon('search')}
            <input type="search" id="dt-find-q" class="dt-find__in" data-f-q value="${e(q)}" placeholder="${e(T('Farm, town or variety', 'Finca, municipio o variedad'))}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="search">
            <button type="button" class="dt-find__x" data-f-qx aria-label="${e(T('Clear the search', 'Borrar la búsqueda'))}"${q ? '' : ' hidden'}>${DT.icon('x')}</button></div>
          <fieldset class="dt-find__g"><legend>${e(T('What should it taste like?', '¿A qué quieres que sepa?'))}</legend><div class="l-tastes">${flavours(this).map(([val, ico, text]) => `<button type="button" class="l-taste" data-f-k="taste" data-f-v="${val}" aria-pressed="${f.taste.includes(val)}"><span class="l-taste__i">${K.icon(ico)}</span><span>${e(text)}</span>${sr}</button>`).join('')}</div></fieldset>
          ${this.capGroup ? this.capGroup(grp) : grp('max', T('Up to how much for a 12 oz bag?', '¿Hasta cuánto por la bolsa de 340 g?'), 'd-max', true)}
          ${grp('proc', T('Process', 'Proceso'))}${grp('vari', T('Variety', 'Variedad'))}${grp('town', T('Town', 'Municipio'))}
          <ul class="l-tools" aria-label="${e(T('Compare', 'Comparar'))}">
            ${tool('farm', 'cfarm', T('Compare farms', 'Comparar fincas'), T('Price, kilos and altitude', 'Precio, kilos y altura'))}
            ${tool('lot', 'clot', T('Compare coffees', 'Comparar cafés'), T('Side by side', 'Lado a lado'))}
            ${tool('crop', 'crop', T('Coming harvests', 'Próximas cosechas'), T('When there is more', 'Cuándo vuelve a haber'))}</ul>
        </div>
        <div class="l-sheet__f"><button type="button" class="dt-link" data-f-clear="in" data-k-fclear>${e(T('Clear all', 'Borrar todo'))}</button><button type="button" class="dt-btn" data-k-fclose data-k-fdone></button></div>
      </div>`;
    },
    strip(v, res, view) {
      return `<nav class="x-mini d-bar" aria-label="${e(T('Views, farms and filters', 'Vistas, fincas y filtros'))}" data-x-mini><div class="x-minin">
        ${v.tabs(view)}
        <div class="d-pick"><button type="button" class="d-pick__b" data-d-pick aria-expanded="false" aria-controls="d-menu"><span class="dt-photo" data-d-ph></span><span data-d-cur></span>${DT.icon('chevd')}<span class="dt-sr">: ${e(T('go to another farm', 'ir a otra finca'))}</span></button></div>
        <div class="x-minirow" data-x-chips>${v.chips(res, view, v._cur || I.sel())}</div>
        <button type="button" class="x-find d-find" data-x-find aria-label="${e(FT(v))}">${DT.icon('filter')}<span class="dt-find__n" data-e-nb hidden></span></button>
        <div class="d-menu" id="d-menu" role="group" aria-label="${e(T('Go to a farm', 'Ir a una finca'))}" data-d-menu hidden></div>
      </div></nav>`;
    },
    tabs(view) { return `<div class="d-tabs e-ico e-ico--seg" role="group" aria-label="${e(T('View by', 'Ver por'))}" data-d-tabs>${K.views().map(([id, t, ico]) => `<button type="button" data-i-view="${id}" aria-pressed="${id === view}" aria-label="${e(t)}" title="${e(t)}">${K.icon(ico)}</button>`).join('')}</div>`; },
    /* the notes of a card in their own order, two as always; with a flavour chosen, as far as the note that matches it */
    taste(l) {
      const f = F.f().taste; const en = l.notes.en; const loc = DT.notes(l); let n = 2;
      if (f.length) loc.forEach((x, i) => { if (f.some((k) => (F.family[k] || []).some((w) => String(en[i] || '').toLowerCase().includes(w)))) n = Math.max(n, i + 1); });
      return loc.slice(0, n).map((x, j) => (j ? low(x) : cap(x))).join(', ');
    },
    card(l, o) { return L.card(l, o); },
    lots(r, o = {}) {
      const g = r.g; const open = r.lots.filter(DT.isOpen); const off = r.lots.filter((l) => !DT.isOpen(l));
      if (!r.lots.length) return `<div class="l-none"><p class="dt-text">${e(T('No coffee listed today.', 'Hoy no tiene café publicado.'))}</p>${DT.followBtn(g.id, 'dt-btn dt-btn--ghost dt-btn--sm')}</div>`;
      return `<div class="l-lots${open.length ? '' : ' l-lots--off'}" data-i-lots="${e(g.id)}">
        ${open.length ? `<ul class="l-cards l-cards--${Math.min(open.length, 3)}" aria-label="${e(T(`Coffees of ${g.name}`, `Cafés de ${g.name}`))}">${open.map((l) => `<li>${this.card(l, { eager: o.eager, notes: this.taste(l) })}</li>`).join('')}</ul>` : ''}
        ${off.length ? `<ul class="l-lines" aria-label="${e(T('Not for sale today', 'Hoy no están a la venta'))}">${off.map((l) => `<li>${L.line(l)}</li>`).join('')}</ul>` : ''}
        ${r.cut ? `<p class="dt-small dt-cut">${this.cutText(r).map((x, i) => (i ? `<button type="button" class="dt-link" data-f-full="${e(g.id)}">${e(x)}</button>` : e(x))).join(' ')}</p>` : ''}</div>`;
    },
    /* what the farm has besides what the search found, and the word that brings it */
    cutText(r) { return [T(`Showing ${r.lots.length} of this farm's ${r.all.length} coffees.`, `Mostramos ${r.lots.length} de los ${r.all.length} cafés de esta finca.`), T('See them all', 'Ver todos')]; },
    farm(r, view, i, v) {
      const g = r.g; const id = e(g.id);
      if (F.active()) return v.hit(r, view, i, v);
      const wait = view === 'grower' && !g.portrait;
      return `<article class="x-farm" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
        <figure class="dt-photo x-cover${view === 'grower' && g.portrait ? ' is-who' : ''}">${v.photo(g, view, i)}${wait ? v.wait() : ''}</figure>
        <div class="a-body">${v.body(r, view, i, v)}</div>
      </article>`;
    },
    photo(g, view, i) { return face(g, view, { alt: true, eager: i < 2, sizes: '(max-width:767px) 100vw, 430px' }); },
    /* what a big photo says when there is no portrait yet */
    wait() { return `<figcaption class="d-wait">${e(T('Portrait to come', 'Retrato por subir'))}</figcaption>`; },
    /* a farm in a search: its name and only the coffees that answer */
    hit(r, view, i, v) {
      const g = r.g; const f = I.face(g, view); const id = e(g.id); const where = e(view === 'grower' ? f.where : L.place(g));
      return `<article class="x-farm d-hit" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
        <header class="d-hit__h"><span class="dt-photo d-hit__ph">${face(g, view, { sizes: '60px', sm: true, eager: i < 4 })}</span><div><h3 class="dt-title" id="x-t-${id}" tabindex="-1">${e(f.name)}</h3><p class="l-where">${where}</p></div>${L.more(g, view)}</header>
        ${v.lots(r, { eager: i < 3 })}</article>`;
    },
    /* a farm's name line and its coffees */
    body(r, view, i, v) {
      const g = r.g; const f = I.face(g, view); const id = e(g.id);
      return `<header class="l-id"><div><h3 class="dt-title" id="x-t-${id}" tabindex="-1">${e(f.name)}</h3><p class="l-where">${e(view === 'grower' ? f.where : L.place(g))}</p></div>${L.more(g, view)}</header>
          ${v.lots(r, { eager: i < 2 })}`;
    },
    /* the bar has its own row of farms from 768 px: it waits until it can cover the one of the page, so there are never two at once.
       On a phone it names one farm only, and comes in as soon as the two words are behind */
    shown(root, head, blocks, list) {
      const m = root.querySelector('[data-x-mini]'); const row = this.barFrom || !I.phone(); const t = root.querySelector(row ? this.barFrom || '[data-x-idx]' : '.d-top') || root.querySelector('[data-x-idx]');
      const on = !!t && !!blocks.length && t.getBoundingClientRect().bottom < head + (row && m ? m.offsetHeight : 2) && list.getBoundingClientRect().bottom > head + 160;
      /* its list of farms closes with it, and when the screen turns and the button is gone */
      const k = root.querySelector('.d-pick'); if (!on || !k || !k.offsetWidth) this.shut(root);
      /* one filter button in sight at a time: while the one of the page shows under the bar, the bar keeps its own back */
      const b = root.querySelector('.e-flt');
      if (m && b) { const r = b.getBoundingClientRect(); m.classList.toggle('is-dup', on && r.top >= head + m.offsetHeight - 6 && r.bottom <= window.innerHeight); }
      return on;
    },
    shut(root, focus) { const m = root.querySelector('[data-d-menu]'); const b = root.querySelector('[data-d-pick]'); if (!m || m.hidden) return; m.hidden = true; b.setAttribute('aria-expanded', 'false'); if (this.backLayers) DT.holdBack(null, this._dBack); if (focus) I.focus(b); },
    /* switched from the bar, half way down the list: the farm being read comes to the top, so its new name and photo are what you see */
    onView(root, to, el, read) {
      this.shut(root); if (!el || !el.closest || !el.closest('[data-d-tabs]')) return; const head = I.headH();
      const cur = read && root.querySelector(`#x-f-${CSS.escape(read)}`); if (!cur) return;
      window.scrollTo({ top: Math.max(0, cur.getBoundingClientRect().top + window.scrollY - head - this.off()), behavior: I.reduced() ? 'auto' : 'smooth' });
    },
    /* back from the panel: the strip stops under the bar, not behind it */
    sumOff(root) { const m = root.querySelector('[data-x-mini]'); return (m ? m.offsetHeight : 56) + 10; },
    /* a search leaves short farms: there the one being read is the one at the top */
    curLine(head) { return F.active() ? head + this.off() + 30 : Math.max(head + 190, Math.round(window.innerHeight * 0.42)); },
    onCur(root, id) {
      const g = DT.grower(id); const view = I.view(this); if (!g) return;
      const t = root.querySelector('[data-d-cur]'); const ph = root.querySelector('[data-d-ph]'); if (t) t.textContent = brief(g, view); if (ph) ph.innerHTML = face(g, view, { sizes: '40px', sm: true, eager: true });
      root.querySelectorAll('[data-d-menu] [data-i-farm]').forEach((b) => { if (b.getAttribute('data-i-farm') === id) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    },
    extra(root) {
      const view = I.view(this); const res = L.res(); const f = F.f();
      root.querySelectorAll('[data-d-tabs] [data-i-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-i-view') === view)));
      const sum = root.querySelector('[data-d-sum]'); if (sum) { sum.hidden = F.active(); sum.innerHTML = this.sum(); }
      const ov = root.querySelector('[data-e-ov1]'); if (ov) { ov.textContent = view === 'grower' ? T('By who grows it', 'Por quién lo cultiva') : T('By farm', 'Por finca'); const ix = root.querySelector('[data-x-idx]'); ov.hidden = !!ix && !ix.firstElementChild; }
      root.querySelectorAll('[data-d-tile]').forEach((b) => { const val = b.getAttribute('data-f-v'); b.disabled = !f.taste.includes(val) && !F.count('taste', val); });
      const m = root.querySelector('[data-d-menu]'); const pick = root.querySelector('.d-pick');
      if (pick) pick.hidden = !res.length;
      if (m) m.innerHTML = `<ul>${res.map((r) => { const g = r.g; const n = r.found.filter(DT.isOpen).length; const p = from(g);
        return `<li><button type="button" class="d-item" data-i-farm="${e(g.id)}"><span class="dt-photo">${face(g, view, { sizes: '50px', sm: true })}</span><span><b>${e(view === 'grower' ? DT.t(g.person) : g.name)}</b><small>${e(view === 'grower' ? L.short(g) : DT.town(g.town).name)} · ${e(n ? `${L.coffees(n)}${p && !F.active() ? ` · ${T('from', 'desde')} ${DT.money(p)}` : ''}` : T('nothing for sale today', 'hoy sin café a la venta'))}</small></span></button></li>`; }).join('')}</ul>`;
      if (this.also) this.also(root);
    },
    syncBar(root) { BASE.syncBar.call(this, root); const k = F.n() - F.f().taste.length;
      /* one number on both buttons, the one of the page and the one of the bar; a flavour gets its tag only beside other filters, alone its dark pill says it */
      const n = F.n(); root.querySelectorAll('[data-e-nb],[data-f-n]').forEach((b) => { b.hidden = !n; b.textContent = n; }); const ch = root.querySelector('.e-chips'); if (ch) ch.classList.toggle('is-mix', k > 0);
      /* the button of the panel says the number the page says: the coffees for sale today, apart from those sold out or still to come */
      const done = root.querySelector('[data-k-fdone]'); if (!done || !F.active()) return; const all = F.res().reduce((a, r) => a.concat(r.found), []); const now = all.filter(DT.isOpen).length; const soon = all.length - now;
      done.textContent = now ? T(`Show ${now} ${now === 1 ? 'coffee' : 'coffees'}`, `Ver ${now} ${now === 1 ? 'café' : 'cafés'}`) : soon ? T(`Show ${soon} sold out or still to come`, `Ver ${soon} ${soon === 1 ? 'agotado' : 'agotados'} o por llegar`) : T('No results', 'Sin resultados');
    },
    onMount(root) {
      this._dClick = (ev) => {
        const t = ev.target; if (!t || !t.closest) return; const m = root.querySelector('[data-d-menu]'); if (!m) return;
        const b = t.closest('[data-d-pick]');
        if (b && root.contains(b)) { if (m.hidden) { m.hidden = false; b.setAttribute('aria-expanded', 'true'); m.scrollTop = 0; if (this.backLayers) DT.holdBack(this._dBack = () => this.shut(root, true)); I.focus(m.querySelector('[aria-current]') || m.querySelector('button')); } else this.shut(root, true); return; }
        if (!m.hidden && !(t.closest('[data-d-menu]') && !t.closest('[data-i-farm]'))) this.shut(root);
      };
      this._dKey = (ev) => { const m = root.querySelector('[data-d-menu]'); if (ev.key === 'Escape' && m && !m.hidden) { ev.stopPropagation(); this.shut(root, true); } };
      /* the list hangs from the bar: it closes when the screen turns (not when the phone hides its address bar) */
      let w = window.innerWidth; this._dTurn = () => { if (window.innerWidth === w) return; w = window.innerWidth; this.shut(root); };
      document.addEventListener('click', this._dClick); document.addEventListener('keydown', this._dKey, true); window.addEventListener('resize', this._dTurn);
      /* leaving the list of farms with the keyboard closes it */
      root.addEventListener('focusout', (ev) => { const to = ev.relatedTarget; if (to && !to.closest('[data-d-menu],[data-d-pick]')) this.shut(root); });
      if (this.wire) this.wire(root);
    },
    onUnmount() { document.removeEventListener('click', this._dClick); document.removeEventListener('keydown', this._dKey, true); window.removeEventListener('resize', this._dTurn); this._dClick = this._dKey = this._dTurn = null; if (this.unwire) this.unwire(); }
  };
  DT.pulida = (def) => L.form(Object.assign({}, P, def, { css: P.base + (def.css || '') }));
  /* the pieces a version builds with */
  Object.assign(DT.pulida, { base: P, TASTE, who, face, label, brief, from, FT, fbtn, fword, circle, tastes, info, chips, cap, low });
})();
