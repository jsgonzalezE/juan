/* v89 · D2 «Historias»: the round photos open as stories. One farm fills the screen: its people (or its land), where it is, a line of
   theirs and the coffees it has today, each one tap away. Next by touching the right side, sliding, the arrows or the two buttons; never by a timer.
   Everything else is the D of js/cinco.js. The story is a DT.layer, so the focus, the lock of the page behind and Escape are the same as in the cart. */
(function () {
  'use strict';
  const DT = window.DT; const C = DT.cinco; const L = DT.ligera; const I = DT.idea; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  /* what has to stay in sight of each photo, in parts of it: x, and from top to bottom. «face» = nothing is ever written over it, whatever it takes */
  const SEE = {
    'family-miraflores': { x: 0.58, t: 0.17, b: 0.44, face: true }, 'sorting-hands': { x: 0.57, t: 0.3, b: 0.68 }, 'green-mist': { x: 0.5, t: 0.2, b: 0.56 },
    'huila-dusk': { x: 0.72, t: 0.16, b: 0.56 }, valley: { x: 0.45, t: 0.2, b: 0.62 }, mountains: { x: 0.52, t: 0.28, b: 0.6 }, 'grower-dusk': { x: 0.52, t: 0.32, b: 0.5, face: true }
  };
  const HEAD = 62; const SIZES = '1200px';
  /* the stories already seen, for as long as the tab is open */
  const seen = () => { const x = DT.kept('stories', []); return Array.isArray(x) ? x.map(String) : []; };
  /* the family if there is a photo of them; if not, the farm: never a frame waiting for a face */
  const shot = (g) => (g.portrait ? { img: g.portrait, alt: DT.t(g.photoAlt) } : { img: g.cover || g.photo, alt: DT.t(g.coverAlt) });
  /* two short lines: who they are, and where and how high. The town is said once */
  const where = (g, view) => [view === 'grower' ? g.name : DT.t(g.who).replace(new RegExp(` (en|in) ${DT.town(g.town).name}$`), ''), L.place(g).replace(/ m$/, '\u00a0m')];
  const note = (g) => (g.real ? T('Quote to confirm with the family · sample prices', 'Frase por confirmar con la familia · precios de ejemplo') : T('Sample farm, photo, quote and prices', 'Finca, foto, frase y precios de ejemplo'));
  const circles = (root) => [...root.querySelectorAll('[data-x-idx] [data-i-farm]')];

  DT.register(C({
    id: 'v89', n: 'D2',
    name: { es: 'Historias', en: 'Stories' },
    idea: { es: 'La D donde cada foto redonda se abre a pantalla completa: quién es, dónde está y qué café tiene hoy.', en: 'D where each round photo opens full screen: who they are, where, and which coffee they have today.' },

    /* ---------- the round photos ---------- */
    outOpens: true, /* with a flavour chosen the farms that do not have it fade, and their story opens all the same */
    index(res, view) {
      const h = C.base.index.call(this, res, view); if (!h) return h;
      const label = e(view === 'grower' ? T('Stories of the growers', 'Historias de los caficultores') : T('Stories of the farms', 'Historias de las fincas'));
      return h.replace(/(role="group" aria-label=")[^"]*/, `$1${label}`) + (seen().length ? '' : `<p class="s-hint" data-s-hint>${e(T('Tap a photo to see its story', 'Toca una foto para ver su historia'))}</p>`);
    },
    also(root) { this.rings(root); },
    /* a copper ring until its story is seen, then a grey line; said in words too */
    rings(root) {
      const had = new Set(seen());
      circles(root).forEach((b) => {
        const was = had.has(b.getAttribute('data-i-farm')); b.classList.toggle('is-seen', was); b.setAttribute('aria-haspopup', 'dialog');
        let s = b.querySelector('[data-s-say]'); if (!s) { s = document.createElement('span'); s.className = 'dt-sr'; s.setAttribute('data-s-say', ''); b.appendChild(s); }
        s.textContent = (was ? T(': see their story again', ': ver su historia otra vez') : T(': see their story', ': ver su historia')) + (b.classList.contains('is-out') ? T(', none of its coffees match', ', sin cafés de lo que buscas') : '');
      });
    },
    wire(root) {
      /* before the list hears it: in the bar and in its menu a farm still goes to its place on the page, here it opens */
      root.addEventListener('click', (ev) => {
        const b = ev.target.closest && ev.target.closest('[data-x-idx] [data-i-farm]'); if (!b || !root.contains(b)) return;
        ev.preventDefault(); ev.stopPropagation(); this.shut(root); this.story(root, b);
      }, true);
    },
    unwire() { if (this._story) DT.closeLayer(); },

    /* ---------- a story ---------- */
    story(root, from) {
      const v = this; const view = I.view(v); const out = from.classList.contains('is-out'); const bs = circles(root).filter((b) => out || !b.classList.contains('is-out')); /* in a search the stories are those of what was found; a faded one brings them all */ const ids = bs.map((b) => b.getAttribute('data-i-farm')); let at = ids.indexOf(from.getAttribute('data-i-farm')); if (at < 0) return;
      I.focus(from); /* Safari does not give the focus to a button that is touched, and it has to come back to it */
      const btn = (d, text) => `<button type="button" class="s-ar${d < 0 ? ' s-ar--p' : ''}" data-s-step="${d}" aria-label="${e(text)}" title="${e(text)}">${DT.icon('chev')}</button>`;
      const el = DT.layer(`<div class="s-ph" data-s-ph></div><div class="s-shade" aria-hidden="true"></div>
        <div class="s-lines${ids.length > 24 ? ' s-lines--many' : ''}" aria-hidden="true">${ids.map(() => '<i></i>').join('')}</div>
        <button type="button" class="dt-x s-x" data-dt-close aria-label="${e(T('Close', 'Cerrar'))}">${DT.icon('x')}</button>
        <div class="s-in" data-s-in>
          <div class="s-id"><div><h2 class="dt-title s-t" tabindex="-1" data-dt-autofocus><span data-s-name></span><span class="dt-sr" data-s-pos></span></h2><p class="s-where" data-s-where></p></div>
            <div class="s-nav">${btn(-1, T('Previous story', 'Historia anterior'))}${btn(1, T('Next story', 'Historia siguiente'))}</div></div>
          <blockquote class="s-q" data-s-q></blockquote>
          <div class="s-has" data-s-keep data-s-has></div>
          <div class="s-go" data-s-keep><button type="button" class="dt-btn s-b" data-s-see>${e(T('See their coffees', 'Ver sus cafés'))}</button><a class="dt-btn s-b s-b--2" data-s-farm draggable="false">${e(T('Meet the farm', 'Conocer la finca'))}</a></div>
          <p class="s-note" data-s-keep data-s-note></p>
        </div><p class="dt-sr" role="status" data-s-live></p>`, { label: view === 'grower' ? T('Stories of the growers', 'Historias de los caficultores') : T('Stories of the farms', 'Historias de las fincas'), onClose: () => { document.removeEventListener('keydown', key); window.removeEventListener('resize', fit); v._story = null; } });
      el.dataset.v = v.id; el.classList.add('s-lay'); const card = el.querySelector('.dt-panel'); card.classList.add('s-card'); v._story = el;
      const $ = (s) => el.querySelector(s); const box = $('[data-s-in]'); const ph = $('[data-s-ph]'); const lines = [...el.querySelectorAll('.s-lines>i')]; const [prev, next] = el.querySelectorAll('[data-s-step]');
      const farm = () => DT.grower(ids[at]);

      /* the shade is as tall as the words, and the photo grows and slides just enough for a face to stay above them */
      const fit = () => {
        const vb = document.querySelector('.vb'); el.style.setProperty('--s-low', `${vb ? vb.offsetHeight : 0}px`);
        const list = $('.s-lots'); if (list) list.classList.toggle('is-cut', list.scrollHeight > list.clientHeight + 2);
        const side = getComputedStyle(card).getPropertyValue('--s-side').trim() === '1'; const H = ph.clientHeight; const W = ph.clientWidth; const words = side ? 0 : card.clientHeight - box.offsetTop; card.style.setProperty('--s-words', `${words}px`);
        ph.querySelectorAll('img').forEach((im) => {
          const s = SEE[im.getAttribute('data-s-img')]; if (!s || !im.naturalWidth) return; const ar = im.naturalWidth / im.naturalHeight; const top = H - words - 6;
          const min = Math.max(H, W / ar); const h = Math.min(min * (s.face ? 1.7 : 1.25), Math.max(min, (H - top) / (1 - s.b))); const w = h * ar; const put = (want, low) => Math.min(0, Math.max(low, want));
          Object.assign(im.style, { width: `${w}px`, height: `${h}px`, left: `${put(W / 2 - s.x * w, W - w)}px`, top: `${put(Math.min((HEAD + top) / 2 - ((s.t + s.b) / 2) * h, top - s.b * h), H - h)}px` });
        });
      };
      const picture = (g) => {
        const s = shot(g); const old = [...ph.children]; const t = document.createElement('div'); t.innerHTML = DT.pic(s.img, s.alt, { eager: true, sizes: SIZES }); const im = t.firstElementChild; im.setAttribute('data-s-img', s.img); im.draggable = false;
        const ready = () => { fit(); im.classList.add('is-in'); setTimeout(() => old.forEach((x) => x.remove()), I.reduced() ? 0 : 320); }; ph.appendChild(im);
        old.forEach((x) => x.setAttribute('alt', '')); if (im.complete && im.naturalWidth) ready(); else { im.addEventListener('load', ready); im.addEventListener('error', () => old.forEach((x) => x.remove())); }
        /* the next one is already there when it is asked for */
        const n = DT.grower(ids[at + 1]); if (n) { const x = new Image(); x.sizes = SIZES; x.srcset = im.srcset.split(s.img).join(shot(n).img); }
      };
      const lot = (l) => `<li><a class="s-lot" href="${DT.lotHref(l.id)}" data-s-lot="${e(l.id)}" draggable="false"><span class="s-lot__t"><span class="s-lot__n">${e(DT.lotTitle(l))}${l.isNew ? `<span class="s-new">${e(T('New coffee', 'Café nuevo'))}</span>` : ''}</span><span class="s-lot__s">${C.draws(l)}<span>${e(v.taste(l))}</span></span></span><b>${e(DT.money(DT.fromPrice(l)))}</b></a></li>`;
      const has = (g) => { const open = DT.lotsOf(g.id).filter(DT.isOpen); return open.length ? `<p class="s-has__h"><span>${e(T('Today they have', 'Hoy tiene'))}</span><small>${e(C.roasted())}</small></p><ul class="s-lots" aria-label="${e(T(`Coffees of ${g.name} today, ${C.roasted()}`, `Cafés de ${g.name} hoy, ${C.roasted()}`))}">${open.map(lot).join('')}</ul>` : `<p class="s-has__h"><span>${e(T('No coffee for sale today', 'Hoy no tiene café a la venta'))}</span></p>`; };
      const draw = (say) => {
        const g = farm(); const n = ids.length; const a = document.activeElement;
        const who = I.face(g, view).name; $('[data-s-name]').textContent = who; $('[data-s-pos]').textContent = `. ${T(`Story ${at + 1} of ${n}`, `Historia ${at + 1} de ${n}`)}`; $('[data-s-where]').innerHTML = where(g, view).map((x) => `<span>${e(x)}</span>`).join(' ');
        $('[data-s-q]').textContent = `“${DT.t(g.quote)}”`; $('[data-s-has]').innerHTML = has(g); $('[data-s-farm]').href = DT.farmHref(g.id); $('[data-s-note]').textContent = note(g);
        lines.forEach((x, i) => { x.classList.toggle('is-on', i <= at); x.classList.toggle('is-now', i === at); });
        prev.disabled = at === 0; const end = at === n - 1; const word = end ? T('Done, back to the list', 'Listo, volver a la lista') : T('Next story', 'Historia siguiente'); next.innerHTML = DT.icon(end ? 'check' : 'chev'); next.setAttribute('aria-label', word); next.title = word;
        if (a && (a === prev && prev.disabled)) I.focus(next); else if (!el.contains(document.activeElement) && say) I.focus($('.s-t'));
        if (say) { $('[data-s-live]').textContent = T(`Story ${at + 1} of ${n}: ${who}`, `Historia ${at + 1} de ${n}: ${who}`); if (!I.reduced()) { box.classList.remove('is-new'); void box.offsetWidth; box.classList.add('is-new'); } }
        fit(); picture(g);
        const s = seen(); if (!s.includes(g.id)) DT.keep('stories', s.concat(g.id)); v.rings(root); const h = root.querySelector('[data-s-hint]'); if (h) h.classList.add('is-done');
      };
      const step = (d) => { const to = at + d; if (to < 0) return; if (to >= ids.length) { DT.closeLayer(); return; } at = to; draw(true); };
      const key = (ev) => { if (ev.altKey || ev.ctrlKey || ev.metaKey || (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft')) return; ev.preventDefault(); const d = ev.key === 'ArrowRight' ? 1 : -1; if (ids[at + d]) step(d); };
      document.addEventListener('keydown', key); window.addEventListener('resize', fit); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (v._story === el) fit(); });

      /* sliding: sideways only, so a list that does not fit still goes up and down */
      let down = null; let slid = 0;
      card.addEventListener('pointerdown', (ev) => { down = ev.isPrimary ? { x: ev.clientX, y: ev.clientY } : null; }); card.addEventListener('pointercancel', () => { down = null; });
      card.addEventListener('pointerup', (ev) => { if (!down) return; const x = ev.clientX - down.x; const y = ev.clientY - down.y; down = null; if (Math.abs(x) < 44 || Math.abs(x) < Math.abs(y) * 1.4) return; slid = ev.timeStamp; step(x < 0 ? 1 : -1); });
      card.addEventListener('click', (ev) => {
        if (slid && ev.timeStamp - slid < 400) { slid = 0; ev.preventDefault(); ev.stopPropagation(); return; } slid = 0;
        const s = ev.target.closest('[data-s-step]'); if (s) { step(Number(s.getAttribute('data-s-step'))); return; }
        if (ev.target.closest('[data-s-see]')) { const id = ids[at]; DT.closeLayer(); if (v._select) v._select(id); return; }
        if (ev.target.closest('a,button,[data-s-keep]')) return;
        const r = card.getBoundingClientRect(); step(ev.clientX - r.left < r.width * 0.33 ? -1 : 1);
      });
      /* it grows out of the photo that was touched, and goes back to it */
      const c = from.querySelector('.d-c__ph').getBoundingClientRect(); const r = card.parentElement.getBoundingClientRect(); draw(false);
      card.style.transformOrigin = `${Math.round(c.left + c.width / 2 - r.left - card.offsetLeft)}px ${Math.round(c.top + c.height / 2 - r.top - card.offsetTop)}px`;
    },

    css: `
/* the round photos: a copper ring while the story is new, a grey line once seen */
.V .d-c[data-i-farm] .d-c__ph{--r:3px;box-shadow:0 0 0 var(--r) #fff,0 0 0 calc(var(--r) + 2px) var(--copper)}
.V .d-c[data-i-farm].is-seen .d-c__ph{box-shadow:0 0 0 var(--r) #fff,0 0 0 calc(var(--r) + 1px) rgba(22,21,19,.3)}
.V .s-hint{margin-top:14px;font:400 13px/1.4 Poppins,sans-serif;color:var(--ink-3)}.V .s-hint.is-done{display:none}
@media (hover:hover){.V .d-c[data-i-farm]:hover .d-c__ph{box-shadow:0 0 0 var(--r) #fff,0 0 0 calc(var(--r) + 2px) var(--brown)}}
@media (min-width:768px){.V .d-row.x-row{scroll-padding-left:6px}.V .dt-arrs:not([hidden])+.s-hint{margin:-44px 0 0 112px;line-height:44px}}
@media (max-width:767px){.V .d-c[data-i-farm] .d-c__ph{--r:2px}.V .d-c__ph{width:58px;height:58px}.V .d-c__new{top:46px}.V .s-hint{margin-top:3px;font-size:12.5px}}
@media (max-width:374px){.V .d-c__ph{width:47px;height:47px}.V .d-c__new{top:36px}}
/* ---- the story ---- */
.V.s-lay{background:rgba(22,21,19,.78);padding:20px 20px calc(var(--s-low,0px) + 20px)}
.V .s-card{--s-side:0;display:flex;flex-direction:column;justify-content:flex-end;isolation:isolate;overflow:visible;width:420px;max-width:none;height:min(760px,100%);max-height:none;border-radius:22px;background:var(--ink);color:#fff;transform:scale(.7);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:pinch-zoom;cursor:pointer}
.V.is-in .s-card{transform:none}
.V .s-ph{position:absolute;inset:0;z-index:-2;overflow:hidden;border-radius:inherit}
.V .s-ph>img{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;object-fit:cover;opacity:0}.V .s-ph>img.is-in{opacity:1}
/* dark only under the words and, a little, under the lines at the top */
.V .s-shade{position:absolute;inset:0;z-index:-1;border-radius:inherit;background:linear-gradient(rgba(22,21,19,.5),rgba(22,21,19,0)) 0 0/100% 96px no-repeat,linear-gradient(rgba(22,21,19,0),rgba(22,21,19,.62) 84px,rgba(22,21,19,.84) 170px,rgba(22,21,19,.92)) 0 100%/100% calc(var(--s-words,300px) + 56px) no-repeat}
.V .s-lines{position:absolute;top:12px;left:16px;right:16px;display:flex;gap:4px}
.V .s-lines>i{flex:1 1 0;height:3px;border-radius:3px;background:rgba(255,255,255,.4)}.V .s-lines>i.is-on{background:#fff}
.V .s-lines--many{gap:2px}.V .s-lines--many>i{border-radius:1px}
.V .s-x{top:20px;right:6px;background:none;box-shadow:none;color:#fff}.V .s-x:hover{background:rgba(255,255,255,.14)}.V .s-x .dt-ico{width:26px;height:26px}
.V .s-in{display:flex;flex-direction:column;min-height:0;max-height:calc(100% - 66px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;touch-action:pan-y pinch-zoom;padding:0 20px;cursor:default}.V .s-in::-webkit-scrollbar{display:none}
.V .s-id{flex:none;display:flex;align-items:flex-end;justify-content:space-between;gap:14px;cursor:pointer}
.V .s-t{font-size:42px;color:#fff}.V .s-t:focus{outline:none}
.V .s-where{margin-top:5px;font:400 13.5px/1.45 Poppins,sans-serif;color:rgba(255,255,255,.86)}.V .s-where>span{display:block}
.V .s-q{flex:none;margin-top:10px;font:400 15px/1.5 Poppins,sans-serif;color:#fff;text-wrap:pretty;cursor:pointer}
/* when the window is short only the list of coffees gives way: it goes up and down inside, with one coffee always in sight */
.V .s-has{display:contents}
.V .s-has__h{flex:none;margin-top:14px;display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding-bottom:7px;font:500 13.5px/1.4 Poppins,sans-serif;border-bottom:1px solid rgba(255,255,255,.26)}.V .s-has__h small{font:400 12.5px/1.4 Poppins,sans-serif;color:rgba(255,255,255,.8)}
.V .s-lots{flex:0 1 auto;min-height:54px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;touch-action:pan-y pinch-zoom}.V .s-lots::-webkit-scrollbar{display:none}
.V .s-lots.is-cut{-webkit-mask-image:linear-gradient(#000 calc(100% - 26px),transparent);mask-image:linear-gradient(#000 calc(100% - 26px),transparent)}
.V .s-lots>li+li{border-top:1px solid rgba(255,255,255,.16)}
.V .s-lot{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:54px;padding:7px 0;color:#fff}
.V .s-lot__t{min-width:0}.V .s-lot__n{display:flex;align-items:center;gap:8px;font:500 15px/1.35 Poppins,sans-serif}
.V .s-lot__s{display:flex;align-items:center;gap:8px;margin-top:1px;font:400 12.5px/1.4 Poppins,sans-serif;color:rgba(255,255,255,.86)}.V .s-lot__s>span:last-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.V .s-lot .c-tt{flex:none;gap:4px;margin:0;color:#fff}.V .s-lot .c-tt .dt-ico{width:18px;height:18px;stroke-width:1.5}
.V .s-lot>b{flex:none;font:600 16px/1.2 Poppins,sans-serif;font-variant-numeric:tabular-nums}
.V .s-new{flex:none;height:18px;padding:0 7px;border-radius:999px;background:var(--copper);font:600 10px/18px "Yanone Kaffeesatz",sans-serif;letter-spacing:.05em;text-transform:uppercase}
.V .s-go{flex:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px}
.V .s-b{height:48px;padding:0 8px;background:#fff;border-color:#fff;color:var(--ink)}.V .s-b--2{background:none;border-color:rgba(255,255,255,.6);color:#fff}
.V .s-note{flex:none;display:grid;place-items:center;min-height:44px;font:400 11.5px/1.4 Poppins,sans-serif;text-align:center;text-wrap:balance;color:rgba(255,255,255,.74)}
.V.s-lay :is(a,button):focus-visible{outline:2px solid #fff;outline-offset:2px}.V .s-lot:focus-visible{outline-offset:-2px}
@media (hover:hover){.V .s-lot:hover .s-lot__n{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}.V .s-b--2:hover{border-color:#fff}}
/* the way to the next one: at the foot on a phone, at the sides of the card on a computer */
.V .s-nav{flex:none;display:flex;gap:8px;margin-bottom:-3px}
.V .s-ar{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.55);color:#fff}.V .s-ar .dt-ico{width:20px;height:20px}
.V .s-ar--p .dt-ico{transform:rotate(180deg)}.V .s-ar:disabled{opacity:.36;cursor:default}
@media (hover:hover){.V .s-ar:hover:not(:disabled){background:rgba(255,255,255,.16)}}
@media (min-width:768px){
  .V .s-nav{position:absolute;top:50%;left:-76px;right:-76px;justify-content:space-between;margin:-26px 0 0;pointer-events:none}
  .V .s-ar{width:52px;height:52px;pointer-events:auto;background:rgba(22,21,19,.6)}.V .s-ar .dt-ico{width:24px;height:24px}
}
/* phone: the whole screen, over the bar of the prototype; under the buttons it keeps the height of that bar, so they are never behind it */
@media (max-width:767px){
  .V.s-lay{padding:0;background:var(--ink)}
  .V .s-card{width:100%;height:100%;border-radius:0;box-shadow:none}
  .V .s-in{padding:0 16px env(safe-area-inset-bottom,0px)}
  .V .s-t{font-size:38px}.V .s-where{font-size:13px}
  /* next and previous do not move from story to story: at the two ends of the last line, where the thumb is, with the note between them */
  .V .s-note{min-height:max(var(--s-low,0px),52px);padding:0 58px}
  .V .s-nav{position:absolute;left:16px;right:16px;bottom:env(safe-area-inset-bottom,0px);height:max(var(--s-low,0px),52px);align-items:center;justify-content:space-between;margin:0;pointer-events:none}.V .s-ar{pointer-events:auto}
}
/* narrow: the notes of a coffee take a second line before they are cut */
@media (max-width:400px){.V .s-lot__s{align-items:flex-start}.V .s-lot__s>span:last-child{white-space:normal}}
@media (max-width:374px){.V .s-t{font-size:32px}.V .s-where{font-size:12.5px}.V .s-q{font-size:14px}.V .s-b{font-size:13px}}
/* a short window: smaller steps between things, the same things */
@media (max-height:640px){.V .s-t{font-size:31px}.V .s-q{margin-top:7px;font-size:13.5px;line-height:1.45}.V .s-has__h{margin-top:9px;padding-bottom:4px}.V .s-lot{min-height:46px;padding:4px 0}.V .s-lot__n{font-size:14px}.V .s-go{margin-top:9px}.V .s-b{height:44px}}
/* a phone lying down: the photo at the left, the words at the right, and all the height there is over the bar */
@media (max-height:560px) and (min-width:560px){
  .V.s-lay{padding:0 0 var(--s-low,0px)}
  .V .s-card{--s-side:1;width:min(780px,100%);height:100%;margin:0 auto;border-radius:0;background:var(--ink)}
  .V .s-ph{right:56%}.V .s-shade{right:56%;background:linear-gradient(rgba(22,21,19,.5),rgba(22,21,19,0)) 0 0/100% 90px no-repeat}
  .V .s-lines{right:calc(56% + 16px)}.V .s-x{top:4px}
  .V .s-in{margin-left:44%;max-height:calc(100% - 14px);padding:0 20px}.V .s-id{padding-right:36px}
  .V .s-nav{position:absolute;top:auto;bottom:14px;left:16px;right:auto;justify-content:flex-start;margin:0}.V .s-ar{width:44px;height:44px;background:rgba(22,21,19,.5)}
  .V .s-note{min-height:30px}
}
@media (prefers-reduced-motion:no-preference){
  .V .s-card{transition:transform .26s cubic-bezier(.2,.8,.2,1)}.V .s-ph>img{transition:opacity .3s ease}.V .d-c__ph{transition:box-shadow .3s}
  .V .s-in.is-new :is(.s-t,.s-where,.s-q,.s-has>*){animation:s-up .3s cubic-bezier(.2,.8,.2,1) both}
}
@keyframes s-up{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`
  }));
})();
