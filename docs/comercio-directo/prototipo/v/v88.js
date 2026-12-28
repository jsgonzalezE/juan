/* D1 «Con cara»: every farm is introduced by its people. Over the big photo goes the round portrait of who grows it, set on a
   corner; then the family (small), the farm (big), the place, what it has today and one line of theirs.
   · in Growers the two photos and the two names change places, so one farm is enough to understand the switch. With a flavour too
   · touching the face or the photo opens the farm's page at «Who works it»
   · no portrait yet: the drawn hat on cream, never a face or an empty frame
   · the lines of the sample farms carry an asterisk, explained once by the page's own sample note */
(function () {
  'use strict';
  const DT = window.DT; if (!DT || !DT.cinco) return;
  const C = DT.cinco.base; const P = DT.pulida; const L = DT.ligera; const I = DT.idea; const F = I.F; const K = DT.finca; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  const noPhoto = () => T('No photo of them yet', 'Aún sin su foto');
  /* the round piece: who grows it, or their farm when they are already in the big photo */
  const DOOR = (g) => C.door(g, 'quien');
  const round = (g, view, o = {}) => {
    const land = view === 'grower' && g.portrait; const at = { sizes: '130px', sm: true, eager: o.eager };
    if (!land && !g.portrait) return `<span class="q-o q-o--hat" role="img" aria-label="${e(noPhoto())}">${K.icon('grower')}${DOOR(g)}</span>`;
    return `<span class="dt-photo q-o">${I.photo(g, land ? 'farm' : 'grower', Object.assign(at, { alt: true }))}${DOOR(g)}</span>`;
  };
  /* the small name over the big one: the family of a farm, the farm of a family. Where the family has no name of its own yet, what the page knows of them */
  const kind = (g) => DT.t(g.who).replace(new RegExp(` (en|in) ${DT.town(g.town).name}$`), '');
  const small = (g, view, short) => `<p class="q-who"><span>${e(view === 'grower' ? g.name : g.real ? DT.t(g.person) : /^Finca /.test(g.name) ? (short ? T('One family', 'Una familia') : T('Run by one family', 'La trabaja una familia')) : kind(g))}</span></p>`;
  const say = (g, cls = '') => `<blockquote class="q-say${cls}"><p>“${e(DT.t(g.quote))}”${g.real ? ` <small>${e(T('to be confirmed', 'por confirmar'))}</small>` : `<span aria-hidden="true">*</span><span class="dt-sr"> (${e(T('placeholder quote', 'frase de muestra'))})</span>`}</p></blockquote>`;

  DT.register(DT.cinco({
    id: 'v88', n: 'D1',
    name: { es: 'Con cara', en: 'With a face' },
    idea: { es: 'La D con la cara de quien cultiva montada en la foto grande de cada finca, y una frase suya.', en: 'D with the face of who grows it set on the big photo of each farm, and a line of theirs.' },
    farm(r, view, i, v) {
      if (F.active()) return v.hit(r, view, i, v); const g = r.g; const id = e(g.id);
      return `<article class="x-farm q-farm${g.portrait ? '' : ' is-hat'}" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
        <div class="q-ph"><figure class="dt-photo x-cover">${v.photo(g, view, i)}</figure>${DOOR(g)}${round(g, view, { eager: i < 2 })}</div>
        <div class="a-body">${v.body(r, view, i, v)}</div>
      </article>`;
    },
    /* the family's big photo asks for the file its round one already brought: the switch is instant and nothing else is downloaded */
    photo(g, view, i) { return view === 'grower' && g.portrait ? P.face(g, view, { alt: true, eager: i < 2, sizes: '(max-width:767px) 66vw, 400px' }) : P.base.photo.call(this, g, view, i); },
    body(r, view, i, v) {
      const g = r.g; const id = e(g.id); const open = r.lots.filter(DT.isOpen).length; const room = open > 0 && r.lots.length < 3;
      return `<header class="l-id q-id">${small(g, view)}<h3 class="dt-title" id="x-t-${id}" tabindex="-1">${e(I.face(g, view).name)}</h3><div><p class="l-where">${e(DT.town(g.town).name)}, Huila · <span>${e(DT.galt(g))}</span></p>${v.has(r)}</div>${L.more(g, view)}</header>
          ${v.lots(r, { eager: i < 2, say: say(g, room ? ' q-say--room' : '') })}`;
    },
    /* the line goes in with the coffees, so on a computer it can take the room a short farm leaves beside them */
    lots(r, o = {}) { const h = P.base.lots.call(this, r, o); return !o.say ? h : /^<div class="l-lots/.test(h) ? h.replace('>', () => `>${o.say}`) : o.say + h; },
    hit(r, view, i, v) {
      const g = r.g; const id = e(g.id);
      return `<article class="x-farm d-hit${view === 'grower' && g.portrait ? ' is-who' : ''}" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
        <header class="d-hit__h"><div class="q-hp"><span class="dt-photo d-hit__ph">${P.face(g, view, { sizes: '(min-width:1100px) 430px, (min-width:1000px) 300px, 130px', eager: i < 4 })}${DOOR(g)}</span>${round(g, view, { eager: i < 4 })}</div><div>${small(g, view, true)}<h3 class="dt-title" id="x-t-${id}" tabindex="-1">${e(I.face(g, view).name)}</h3><p class="l-where">${e(DT.town(g.town).name)}, Huila</p></div>${L.more(g, view)}${say(g)}</header>
        ${v.lots(r, { eager: i < 3 })}</article>`;
    },
    /* the asterisk of the sample lines, explained by the notes the page already has */
    sum() { return C.sum.call(this).replace('<span class="e-ex">', '$&* '); },
    note() { return C.note.call(this).replace(/(l-ex">)[^<]*/, (m, a) => `${a}${e(T('* Sample prices, kilos, photos and quotes', '* Precios, kilos, fotos y frases de ejemplo'))}`); },
    /* the two photos change places: the round one opens from its corner until it fills the big photo, and the one that was there
       comes down into the circle. The small name rises to be the title. Only on the farms in sight, and not with reduced motion */
    turn(root, v, to, from) {
      const ease = 'cubic-bezier(.3,.8,.3,1)'; const near = (b) => { const r = b.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight; };
      root.querySelectorAll('.q-farm').forEach((b) => {
        if (!near(b)) return; const up = b.querySelector('.dt-title'); const lo = b.querySelector('.q-who>span'); if (!up.animate) return;
        up.animate([{ transform: 'translateY(-12px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: ease }); lo.animate([{ transform: 'translateY(12px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: ease });
        const g = DT.grower(b.getAttribute('data-x-block')); if (!g.portrait) return;
        const box = b.querySelector('.x-cover'); const big = box.querySelector('img'); const o = b.querySelector('.q-o');
        /* the photo that was there waits underneath until the new one is ready, so nothing blinks */
        const was = document.createElement('div'); was.className = 'q-was'; was.innerHTML = v.photo(g, from, 0).replace(/ alt="[^"]*"/, ' alt=""'); box.prepend(was); o.style.opacity = 0;
        const end = () => { if (big.complete) was.remove(); else ['load', 'error'].forEach((x) => big.addEventListener(x, () => was.remove(), { once: true })); }; const ready = Promise.race([big.decode ? big.decode().catch(() => 0) : 0, new Promise((ok) => setTimeout(ok, 500))]);
        ready.then(() => {
          if (!b.isConnected) return; const p = box.getBoundingClientRect(); const c = o.getBoundingClientRect(); const x = c.left + c.width / 2 - p.left; const y = c.top + c.height / 2 - p.top; const R = Math.hypot(Math.max(x, p.width - x), Math.max(y, p.height - y)) + 2;
          big.animate([{ clipPath: `circle(${c.width / 2}px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }], { duration: 460, easing: 'cubic-bezier(.45,.05,.25,1)' }).finished.then(end, end); o.style.opacity = '';
          o.animate([{ transform: `translate(${p.width / 2 - x}px,${p.height / 2 - y}px) scale(${Math.min(p.width, p.height) / c.width * 0.9})`, opacity: 0 }, { opacity: 0.9, offset: 0.35 }, { transform: 'none', opacity: 1 }], { duration: 460, easing: ease });
        });
      });
    },
    css: `
/* D1: the people of each farm */
.V .q-ph{position:relative;min-width:0}.V .q-ph>.x-cover{height:100%}
.V .q-was{position:absolute;inset:0}.V .q-was>img{display:block;width:100%;height:100%;object-fit:cover}.V .q-was~img{position:relative}
/* --o: how wide the circle is, a little less when it only carries the hat */
.V .q-farm{--o:116px}.V .q-farm.is-hat{--o:96px}
.V .q-o{position:absolute;z-index:1;top:20px;right:calc(var(--o) * -.3);width:var(--o);height:var(--o);border-radius:50%;box-shadow:0 0 0 5px #fff;background-color:var(--cream)}
.V .q-o--hat{display:grid;place-items:center;color:var(--copper)}.V .q-o--hat .dt-ico{width:52%;height:52%;stroke-width:1.1;overflow:visible}
/* the two photos of people, framed on what matters: the two faces with the hat, and the hand among the coffee */
.V :is(.q-o,.d-c__ph,.d-item>.dt-photo,.d-pick__b>.dt-photo,.x-chip>.dt-photo)>img[src*="family-miraflores"]{object-position:50% 0;transform:scale(1.67);transform-origin:69% 39%}
.V :is(.x-cover,.q-was)>img[src*="family-miraflores"]{object-position:50% 16%}.V .dt-photo>img[src*="sorting-hands"]{object-position:92% 50%}.V :is(.x-cover,.q-was)>img[src*="sorting-hands"]{object-position:76% 50%}
.V .q-farm .a-body{align-content:start;gap:14px}
.V .q-id{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:0 18px}
.V .q-id>.dt-title{grid-column:1/-1}.V .q-id .l-where>span{white-space:nowrap}
.V .q-who{grid-column:1/-1;margin:0 0 7px;font:500 14px/1.35 Poppins,sans-serif;color:var(--brown)}.V .q-who>span{display:inline-block}
.V .q-say{margin:0;font:400 15px/1.5 Poppins,sans-serif;color:var(--ink);text-wrap:pretty}.V .q-say p{margin:0}.V .q-say small{font:400 12.5px/1.4 Poppins,sans-serif;color:var(--ink-3);white-space:nowrap}
.V .q-farm .l-lots>.q-say{margin-bottom:16px}
/* in a search the short heading keeps the portrait, the name and the line; on a computer, also the photo of the farm */
.V .d-hit{--o:64px}.V .d-hit .q-o{position:relative;top:auto;right:auto;box-shadow:none}.V .d-hit .dt-photo.q-o{display:block;overflow:hidden}.V .d-hit .d-hit__h{grid-template-columns:var(--o) minmax(0,1fr) auto}.V .d-hit .q-say{grid-column:1/-1}
/* on a phone there is room for one of the two: the people */
@media (max-width:999px){.V .q-hp>.d-hit__ph{display:none}.V .is-who .q-hp>.d-hit__ph{display:block;width:var(--o);height:var(--o);border-radius:50%}.V .is-who .q-hp>.q-o{display:none}}
@media (min-width:1000px){
  .V .d-hit{--o:88px}.V .d-hit .d-hit__h{grid-template-columns:minmax(0,1fr) auto}.V .q-hp{position:relative;grid-column:1/-1}.V .q-hp>.d-hit__ph{display:block}.V .d-hit .q-hp>.q-o{position:absolute;top:14px;right:-18px;box-shadow:0 0 0 5px #fff}
  .V .q-farm .l-lots>.q-say{grid-column:1/-1;margin:0 0 -2px}
  /* a farm with one or two things to show: its line takes the room beside them, level with the photos of the coffees */
  .V .q-farm .l-lots>.q-say--room{grid-column:3;grid-row:1;display:grid;align-content:center;aspect-ratio:1;margin:0;padding-left:8px;font-size:20px;line-height:1.45}.V .q-say--room~*{grid-row:1}
}
@media (min-width:768px) and (max-width:1099px){.V .q-farm{--o:88px}.V .q-farm.is-hat{--o:76px}.V .q-farm .q-o{top:16px;right:-18px}}
@media (max-width:767px){
  .V .f-sec .e-info .d-sum{gap:2px 8px}.V .d-sum .e-ex{font-size:11.5px;letter-spacing:-.01em;white-space:nowrap}
  .V .x-pick{padding-top:14px}.V .d-row{margin-top:12px}.V .f-sec{margin-top:10px;padding-top:6px}.V .f-sec .e-info{margin-top:8px}.V .x-farm.q-farm:first-child{padding-top:12px}
  .V .q-farm{--o:92px}.V .q-farm.is-hat{--o:64px}.V .d-hit{--o:56px}
  /* the face, on the sky of the photo: it is there before anyone moves the page */
  .V .q-farm .q-o{top:14px;right:auto;left:14px;box-shadow:0 0 0 4px #fff}
  .V .q-farm .a-body{gap:10px}.V .q-farm .q-who{margin:0 0 6px}
  /* her line, short: one row when it fits, never cut */
  .V .q-farm .q-say{font-size:14px;line-height:1.45}.V .q-farm .l-lots>.q-say{margin-bottom:12px}
}
/* the farm's own swap instead of the fade the base gives every big photo */
.V.is-swap .q-farm .x-cover,.V.is-swap .q-farm .x-cover>img,.V.is-swap .q-farm .dt-title{animation:none}
@media (prefers-reduced-motion:no-preference){.V.is-swap .q-o--hat .k-hat{animation:k-hat .7s .06s cubic-bezier(.3,1.2,.4,1) both}}
@media (max-width:359px){.V .d-hit .q-who{white-space:nowrap;margin-bottom:4px}.V .q-id>.dt-title{font-size:27px}.V .q-farm{--o:84px}.V .q-farm.is-hat{--o:72px}}
`
  }));
})();
