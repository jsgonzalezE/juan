/* v47 · Mapa del Huila. Form 4 («Todas a la vista») refined for computers. From 1280 px a schematic map of the south of
   Huila stays in view on the left: the three towns are soft zones that switch the town filter, every farm is a pin you can
   point at or jump to, and a plain list of names under the map reaches every farm without the map. The farms run on the
   right in short blocks: the farm as the first card of a row, its lots as compact shop cards beside it, the story below.
   From 1100 to 1279 px the map sits on top and the strip of v34 comes back. Phones and tablets keep v34 as it is. */
(function () {
  'use strict';
  const DT = window.DT; if (!DT) return;
  /* the drawing is 1000 × 700 units; zones and pins are placed in the same units and turned into percentages */
  const W = 1000, H = 700;
  const pc = (v, of) => `${(Math.round((v / of) * 10000) / 100)}%`;
  const ZONES = {
    gigante: { cx: 708, cy: 196, rx: 188, ry: 128, r: '47% 53% 56% 44% / 52% 44% 56% 48%' },
    pitalito: { cx: 300, cy: 550, rx: 164, ry: 112, r: '52% 48% 45% 55% / 47% 55% 45% 53%' },
    acevedo: { cx: 654, cy: 566, rx: 162, ry: 110, r: '45% 55% 50% 50% / 55% 48% 52% 45%' }
  };
  /* where up to three pins sit inside a zone (fractions of its radii), clear of the town's label at the bottom of the zone;
     more farms than that become one cluster */
  const SLOTS = { 1: [[0, -0.06]], 2: [[-0.42, -0.03], [0.42, -0.14]], 3: [[-0.62, -0.03], [0, -0.24], [0.62, -0.03]] };
  const CLUSTER = 3;
  /* the photo of a pin or a name: in the Growers view a family without a portrait yet shows its farm's land, not a placeholder */
  const face = (I, g, view, o) => (view === 'grower' && !g.portrait && (g.cover || g.photo) ? DT.pic(g.cover || g.photo, '', o) : I.photo(g, view, o));
  const ridge = (x, y) => `<path d="M${x - 15} ${y + 9}l15-17 15 17"/><path d="M${x + 7} ${y + 9}l11-12 11 12"/>`;
  const SVG = `<svg class="x-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path class="x-land" d="M150 676C92 652 52 600 56 532C60 470 104 424 170 396C250 362 330 340 380 300C430 262 446 200 458 130C468 72 470 30 474 -10L912 -10C942 70 962 160 950 250C938 340 902 400 884 462C864 530 850 600 806 646C764 690 690 692 600 690C470 688 330 698 236 690C196 686 172 684 150 676Z"/>
    <path class="x-river" d="M-10 548C80 494 170 452 270 422C370 392 432 348 462 284C494 216 488 140 510 72C520 36 528 12 536 -10"/>
    <g class="x-ridge">${ridge(890, 262)}${ridge(866, 372)}${ridge(846, 470)}${ridge(352, 318)}${ridge(108, 598)}</g>
  </svg>`;

  DT.register({
    id: 'v47', n: '4.7', lotPage: true, defView: 'farm',
    name: { es: 'Mapa del Huila', en: 'Huila map' },
    idea: { es: 'En el computador, un mapa del sur del Huila queda fijo a la izquierda: cada finca es un punto y cada municipio filtra. A la derecha, las fincas en bloques cortos con sus cafés. En el celular queda igual.', en: 'On a computer, a map of southern Huila stays fixed on the left: each farm is a pin and each town is a filter. On the right, the farms in short blocks with their coffees. On the phone it stays the same.' },
    hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
    /* six farms a page on phones and tablets, as v34; the short blocks of a computer take eight */
    pageSize() { return DT.idea.phone() ? 6 : this.desk() ? 8 : 6; },
    desk() { return matchMedia('(min-width:1100px)').matches; },
    side() { return matchMedia('(min-width:1280px)').matches; },
    css: `
.V .x-pick{padding-bottom:6px}
.V .x-row{gap:16px;margin:24px -6px 0;padding:6px;scroll-padding:0 6px}
.V .x-row .dt-tile{width:calc((100% - 64px) / 5)}
.V .x-row .dt-tile__ph{aspect-ratio:1}
.V .x-under{display:flex;align-items:center;gap:6px 16px;flex-wrap:wrap;margin-top:14px;min-height:44px}
.V .x-under .dt-arrs{margin-left:auto}
/* ---------- the strip of farms: it appears at the top once the portraits are behind ---------- */
.V .x-mini{position:fixed;left:0;right:0;top:var(--i-head,84px);z-index:30;padding:0 16px;background:rgba(255,255,255,.97);border-bottom:1px solid var(--line);box-shadow:0 6px 18px rgba(22,21,19,.06);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transform:translateY(-12px);opacity:0;visibility:hidden;pointer-events:none}
.V .x-mini.is-shown{transform:none;opacity:1;visibility:visible;pointer-events:auto}
@media (prefers-reduced-motion:no-preference){.V .x-mini{transition:transform .22s ease,opacity .22s ease,visibility 0s linear .22s}.V .x-mini.is-shown{transition:transform .22s ease,opacity .22s ease,visibility 0s}}
.V .x-minin{display:flex;align-items:center;gap:8px;max-width:1200px;margin:0 auto;padding:8px 0}
.V .x-find{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:var(--ink);border:1px solid var(--line-2);background:#fff}
.V .x-find:hover{border-color:var(--ink)}
.V .x-minirow{display:flex;gap:6px;min-width:0;overflow-x:auto;scrollbar-width:none}
.V .x-minirow::-webkit-scrollbar{display:none}
.V .x-chip{flex:none;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:4px 14px 4px 4px;border-radius:999px;border:1px solid transparent;font:500 13px/1.2 Poppins,sans-serif;color:var(--ink-2);white-space:nowrap;transition:background .2s,color .2s,border-color .2s}
.V .x-chip .dt-photo{width:34px;height:34px;border-radius:50%;flex:none}
.V .x-chip:hover{border-color:var(--line-2)}
.V .x-chip.is-on{background:var(--ink);color:#fff}
/* ---------- one farm after another ---------- */
.V .x-all{padding-top:0}
.V .x-farm{display:grid;grid-template-columns:minmax(0,340px) minmax(0,1fr);gap:28px 52px;align-items:start;padding:44px 0;border-bottom:1px solid var(--line)}
.V .x-farm:last-of-type{border-bottom:0}
.V .x-side{display:grid;gap:14px;align-content:start}
.V .x-cover{aspect-ratio:4/3;margin:0}
.V .x-cover .dt-on-photo{left:20px;right:20px;bottom:18px}
.V .x-cover .dt-eyebrow{color:rgba(255,255,255,.92)}
.V .x-cover .dt-title{color:#fff;margin-top:4px}
.V .x-cover .dt-title:focus{outline:none}
.V .x-more{display:contents}
.V .x-more>summary{display:none}
.V .x-morein{display:grid;gap:14px}
.V .x-lots{min-width:0}
.V .x-lots .dt-prods{grid-template-columns:repeat(3,minmax(0,1fr));margin-top:20px}
.V .x-lots .dt-noprod{margin-top:20px}
.V .x-top{display:flex;justify-content:center;margin-top:18px}
.V .x-top .dt-link{display:inline-flex;align-items:center;gap:6px;min-height:44px}
.V .x-top .dt-ico{width:16px;height:16px}
@media (max-width:1099px){
  .V .x-farm{grid-template-columns:minmax(0,280px) minmax(0,1fr);gap:24px 32px}
  .V .x-lots .dt-prods{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:1023px){.V .x-row{gap:12px}.V .x-row .dt-tile{width:calc((100% - 48px) / 5)}}
/* phones: cover, then the products in a row you swipe, then the story folded */
@media (max-width:767px){
  .V .x-row{margin:18px -16px 0;padding:6px 16px;scroll-padding-left:16px;gap:12px}
  .V .x-row .dt-tile{width:140px}
  .V .x-row .dt-tile__name{font-size:19px}
  .V .x-under{margin-top:8px}
  .V .x-minin{padding:6px 0;gap:6px}
  .V .x-find{width:40px;height:40px}
  .V .x-chip{min-height:40px;font-size:12.5px;padding-right:12px}
  .V .x-chip .dt-photo{width:30px;height:30px}
  .V .x-farm{grid-template-columns:1fr;gap:16px;padding:30px 0 26px}
  .V .x-side{display:contents}
  .V .x-cover{order:1;aspect-ratio:16/9}
  .V .x-lots{order:2}
  .V .x-more{order:3;display:block;border:1px solid var(--line-2);border-radius:12px}
  .V .x-more>summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px;padding:0 16px;font:500 13.5px/1.3 Poppins,sans-serif;color:var(--ink);cursor:pointer;list-style:none}
  .V .x-more>summary::-webkit-details-marker{display:none}
  .V .x-more>summary .dt-ico{width:18px;height:18px;transition:transform .2s}
  .V .x-more[open]>summary .dt-ico{transform:rotate(180deg)}
  .V .x-morein{padding:4px 16px 18px}
  .V .x-lots .dt-prods{display:flex;gap:12px;margin:14px -16px 0;padding:6px 16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-padding:0 16px}
  .V .x-lots .dt-prods::-webkit-scrollbar{display:none}
  .V .x-lots .dt-prods>li{flex:none;width:160px;scroll-snap-align:start}
}
/* =================== computers: everything below is new and only exists from 1100 px =================== */
.V .x-map,.V .x-listhead{display:none}
@media (min-width:1100px){
  /* the map replaces the portrait row; the filters are always open, so their button goes */
  .V .x-pick .x-row,.V .x-pick .x-under{display:none}
  .V .dt-find__btn{display:none}
  .V .dt-find__panel{gap:14px 40px;padding:16px 20px 18px}
  .V .x-desk{margin:34px auto 0}
  /* ---------- the map card ---------- */
  .V .x-map{position:relative;display:flex;flex-direction:column;min-width:0;background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 16px 0}
  /* the first stop of the map for the keyboard: hidden until focused, it skips the pins and names and goes to the first farm */
  .V .x-skip{position:absolute;left:12px;top:12px;z-index:8;display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;background:var(--ink);color:#fff;font:500 13px/1.2 Poppins,sans-serif;box-shadow:0 6px 18px rgba(22,21,19,.22)}
  .V .x-skip:not(:focus){clip-path:inset(50%);width:1px;height:1px;min-height:0;padding:0;overflow:hidden;white-space:nowrap}
  .V .x-skip:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
  /* nothing found: the message above says so, the empty map and list go */
  .V .x-desk.is-empty{display:none}
  .V .x-maphead{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 2px 12px}
  .V .x-maphead .dt-title{font-size:24px;line-height:1}
  .V .x-maphead .dt-small{margin-top:3px;line-height:1.3}
  .V .x-findb{flex:none;display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 16px 0 13px;border:1px solid var(--line-2);border-radius:999px;background:#fff;font:500 13px/1 Poppins,sans-serif;color:var(--ink);transition:border-color .2s}
  .V .x-findb:hover{border-color:var(--ink)}
  .V .x-findb .dt-ico{width:17px;height:17px}
  .V .x-svgbox{position:relative;flex:none;width:100%;aspect-ratio:10/7;margin:0 auto;border-radius:12px;background:var(--paper)}
  .V .x-svg{position:absolute;inset:0;width:100%;height:100%;border-radius:12px;overflow:hidden}
  .V .x-land{fill:#fff;stroke:var(--hair);stroke-width:1.5;vector-effect:non-scaling-stroke}
  .V .x-river{fill:none;stroke:#b4c6cd;stroke-width:3;stroke-linecap:round;vector-effect:non-scaling-stroke}
  .V .x-ridge{fill:none;stroke:rgba(72,41,34,.24);stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
  .V .x-lbl{position:absolute;z-index:1;white-space:nowrap;pointer-events:none;font:500 11px/1 Oswald,sans-serif;letter-spacing:1.6px;text-transform:uppercase;color:var(--ink-3)}
  .V .x-lbl--n{display:grid;justify-items:center;gap:3px;transform:translate(-50%,-50%);color:var(--ink-2);letter-spacing:0;font-size:12px}
  .V .x-lbl--n::before{content:"";width:0;height:0;border:6px solid transparent;border-top:0;border-bottom:13px solid var(--brown)}
  .V .x-lbl--up{display:inline-flex;align-items:center;gap:5px;transform:translate(-50%,-50%)}
  .V .x-lbl--up::before{content:"";width:0;height:0;border:4px solid transparent;border-top:0;border-bottom:7px solid currentColor}
  .V .x-lbl--river{font:italic 400 12px/1 Poppins,sans-serif;letter-spacing:.2px;text-transform:none;color:#6f8790;transform:translate(-50%,-50%) rotate(-21deg)}
  .V .x-lbl--dept{transform:translate(-50%,-50%);letter-spacing:5px;color:rgba(22,21,19,.34);font-size:12px}
  .V .x-marks{position:absolute;inset:0;z-index:2}
  /* a town: a soft zone that switches its filter */
  .V .x-zone{position:absolute;z-index:1;display:block;background:rgba(255,238,222,.78);border:1.5px dashed rgba(156,91,59,.5);color:var(--brown)}
  .V .x-zone:not([aria-disabled="true"]):hover{border-style:solid;border-color:var(--copper)}
  .V .x-zone.is-on{background:rgba(201,169,110,.3);border:2px solid var(--brown)}
  .V .x-zone.is-dim{background:rgba(245,241,234,.7);border-color:rgba(22,21,19,.22)}
  .V .x-zone.is-dim .x-zone__l{opacity:.7}
  /* nothing of the search in that town: the zone says so and does nothing */
  .V .x-zone[aria-disabled="true"]{cursor:default}
  .V .x-zone:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
  /* the town's label: its name over its count, so two neighbouring towns never run into each other */
  .V .x-zone__l{position:absolute;left:50%;bottom:7%;transform:translateX(-50%);display:grid;justify-items:center;gap:3px;padding:5px 11px 5px;border-radius:10px;background:rgba(255,255,255,.95);box-shadow:0 1px 3px rgba(72,41,34,.14);white-space:nowrap}
  .V .x-zone__l b{display:inline-flex;align-items:center;gap:5px;font:500 11.5px/1 Oswald,sans-serif;letter-spacing:1.3px;text-transform:uppercase;color:var(--brown)}
  .V .x-zone__l .dt-ico{width:12px;height:12px;stroke-width:2.4}
  .V .x-zone__l span{font:400 11.5px/1.1 Poppins,sans-serif;color:var(--ink-3)}
  .V .x-zone.is-on .x-zone__l{background:var(--brown)}
  .V .x-zone.is-on .x-zone__l b{color:var(--cream)}
  .V .x-zone.is-on .x-zone__l span{color:rgba(255,238,222,.84)}
  /* more farms than pins fit: a few of their photos stacked, and how many more there are */
  .V .x-clu{position:absolute;left:50%;top:7%;transform:translateX(-50%);display:flex;align-items:center}
  .V .x-clu__ph{position:relative;flex:none;width:34px;height:34px;margin-left:-12px;border-radius:50%;overflow:hidden;border:2px solid #fff;background:var(--paper);box-shadow:0 1px 5px rgba(22,21,19,.26)}
  .V .x-clu__ph:first-child{margin-left:0}
  .V .x-clu__ph>img{width:100%;height:100%;object-fit:cover}
  .V .x-clu__n{position:relative;flex:none;display:grid;place-items:center;min-width:34px;height:34px;margin-left:-10px;padding:0 7px;border-radius:999px;border:2px solid #fff;background:var(--ink);color:#fff;font:600 12px/1 Poppins,sans-serif;box-shadow:0 1px 5px rgba(22,21,19,.26)}
  /* the town of the farm being read: its border firms up, and its cluster turns brown when its pins are gathered */
  .V .x-zone.is-here:not(.is-on){border-style:solid;border-color:rgba(156,91,59,.62)}
  .V .x-zone.is-here .x-clu__n{background:var(--brown)}
  /* a farm: a pin with its photo; pointing at it or focusing it shows its name and lots */
  .V .x-pin{position:absolute;z-index:2;width:44px;height:52px;margin:-51px 0 0 -22px;border-radius:22px 22px 4px 4px}
  .V .x-pin::before{content:"";position:absolute;left:50%;top:30px;width:14px;height:14px;margin-left:-7px;background:#fff;transform:rotate(45deg);border-radius:0 0 3px 0;box-shadow:3px 3px 5px -2px rgba(22,21,19,.32)}
  .V .x-pin__ph{position:absolute;left:3px;top:1px;width:38px;height:38px;border-radius:50%;overflow:hidden;border:3px solid #fff;background:var(--paper);box-shadow:0 2px 7px rgba(22,21,19,.3)}
  .V .x-pin__ph>img{width:100%;height:100%;object-fit:cover}
  .V .x-pin.is-on{z-index:3}
  .V .x-pin.is-on .x-pin__ph{border-color:var(--ink)}
  .V .x-pin.is-on::before{background:var(--ink)}
  .V .x-pin:hover,.V .x-pin:focus-visible{z-index:6}
  .V .x-pin:focus-visible{outline:none}
  .V .x-pin:focus-visible .x-pin__ph{outline:2px solid var(--ink);outline-offset:2px}
  .V .x-tip{position:absolute;left:50%;bottom:calc(100% + 4px);transform:translateX(-50%);display:grid;gap:2px;padding:7px 11px 8px;border-radius:10px;background:var(--ink);color:#fff;text-align:left;white-space:nowrap;font:400 12px/1.3 Poppins,sans-serif;box-shadow:0 8px 20px rgba(22,21,19,.24);opacity:0;visibility:hidden;pointer-events:none}
  .V .x-tip b{font-weight:600;font-size:13px}
  .V .x-tip span{color:rgba(255,255,255,.8)}
  .V .x-pin--l .x-tip{left:-6px;transform:none}
  .V .x-pin--r .x-tip{left:auto;right:-6px;transform:none}
  /* near the top of the map the name opens beside the pin, so it covers neither the heading nor the town's label */
  .V .x-pin--side .x-tip{bottom:auto;top:1px;left:auto;right:calc(100% + 4px);transform:none}
  .V .x-pin--side.x-pin--l .x-tip{right:auto;left:calc(100% + 4px)}
  .V .x-pin:hover .x-tip,.V .x-pin:focus-visible .x-tip{opacity:1;visibility:visible}
  /* the list alternative: every farm by name, under the map */
  .V .x-names{display:flex;flex-direction:column;min-height:0;margin:14px -16px 0;border-top:1px solid var(--line)}
  .V .x-names__h{padding:13px 18px 5px}
  .V .x-namelist{min-height:0;overflow:auto;padding:0 8px 8px;scrollbar-width:thin;scrollbar-color:rgba(22,21,19,.22) transparent;overscroll-behavior:contain}
  /* a long list fades where it goes on */
  .V .x-namelist.is-up{-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 22px);mask-image:linear-gradient(to bottom,transparent 0,#000 22px)}
  .V .x-namelist.is-dn{-webkit-mask-image:linear-gradient(to top,transparent 0,#000 22px);mask-image:linear-gradient(to top,transparent 0,#000 22px)}
  .V .x-namelist.is-up.is-dn{-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 22px,#000 calc(100% - 22px),transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 22px,#000 calc(100% - 22px),transparent 100%)}
  .V .x-name{position:relative;display:flex;align-items:center;gap:12px;width:100%;min-height:48px;padding:5px 10px;border-radius:10px;text-align:left;transition:background .15s}
  .V .x-name:hover{background:rgba(245,241,234,.55)}
  .V .x-name.is-on{background:var(--paper)}
  .V .x-name.is-on::before{content:"";position:absolute;left:0;top:10px;bottom:10px;width:3px;border-radius:2px;background:var(--ink)}
  .V .x-name:focus-visible{outline-offset:-2px}
  .V .x-name__ph{flex:none;width:34px;height:34px;border-radius:50%}
  .V .x-name__t{display:grid;min-width:0}
  .V .x-name__t b{font:500 13.5px/1.3 Poppins,sans-serif;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .V .x-name__t span{font:400 12px/1.35 Poppins,sans-serif;color:var(--ink-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  /* ---------- the list: a short block per farm ---------- */
  .V .x-listhead{display:block;padding:2px 0 16px;border-bottom:1px solid var(--line)}
  .V .x-listhead .dt-lotsnote{margin:0}
  .V .x-main>[data-x-list]{max-width:none;margin:0}
  /* four columns: the farm's photo, then its lots as shop cards; the story under them. In the page the lots come before the
     story, so the keyboard meets the coffees first, as the eye does */
  .V .x-farm{--x-g:16px;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 var(--x-g);padding:28px 0 30px}
  .V .x-side,.V .x-lots{display:contents}
  .V .x-cover{grid-column:1;grid-row:1 / 4;aspect-ratio:auto;min-height:250px;align-self:stretch;border-radius:14px}
  .V .x-cover .dt-on-photo{left:16px;right:14px;bottom:16px}
  .V .x-cover .dt-eyebrow{letter-spacing:1.4px;line-height:1.45}
  .V .x-cover .dt-title{font-size:27px;line-height:.98;margin-top:5px}
  .V .x-lots>.dt-lotshead{grid-column:2 / -1;grid-row:1;align-self:start}
  .V .x-lots .dt-lotshead .dt-title{font-size:22px}
  .V .x-lots>.dt-prods,.V .x-lots>.dt-noprod{grid-column:2 / -1;grid-row:2;align-self:start}
  .V .x-lots>.dt-cut{grid-column:2 / -1;grid-row:3}
  .V .x-lots .dt-prods{grid-template-columns:repeat(3,minmax(0,1fr));gap:22px var(--x-g);margin-top:14px}
  .V .x-lots .dt-noprod{margin-top:14px}
  .V .x-lots .dt-prod__media{aspect-ratio:1}
  .V .x-story{grid-column:1 / 3;grid-row:4;display:grid;gap:6px;align-content:start;margin-top:22px;min-width:0}
  .V .x-story>.dt-text{font-size:14px;line-height:1.65}
  .V .x-story>.dt-small{margin-top:8px}
  .V .x-voice{grid-column:3 / 5;grid-row:4;display:grid;gap:16px;align-content:start;margin-top:22px;min-width:0}
  .V .x-voice>.dt-quote{font-size:15px}
  .V .x-voice .dt-followrow .dt-small{font-size:12px}
  /* two lots: they take two columns and the farm's own words fill the fourth, beside them */
  .V .x-farm--k2 .x-lots>.dt-prods{grid-column:2 / 4;grid-template-columns:repeat(2,minmax(0,1fr))}
  .V .x-farm--k2 .x-voice{grid-column:4;grid-row:2;margin-top:14px;align-self:start}
  .V .x-farm--k2 .x-story{grid-column:1 / 4}
  /* one lot (or none): the story and the farm's words sit beside it, and the block is one row */
  .V .x-farm--k1 .x-lots>.dt-prods,.V .x-farm--k1 .x-lots>.dt-noprod{grid-column:2;grid-template-columns:minmax(0,1fr)}
  .V .x-farm--k1 .x-tell{grid-column:3 / 5;grid-row:2 / 4;display:grid;gap:18px;align-content:start;margin-top:14px;min-width:0}
  .V .x-farm--k1 .x-lots>.dt-cut{grid-column:2}
  .V .x-farm--k1 .x-story,.V .x-farm--k1 .x-voice{grid-column:auto;grid-row:auto;margin-top:0}
}
/* 1100–1279: the map sits on top, next to its list of names; the strip of v34 keeps the farms at hand further down */
@media (min-width:1100px) and (max-width:1279px){
  .V .x-desk{max-width:1200px}
  /* a short card, so the first farm is not pushed below the screen: the drawing keeps to 460 px, the names take the rest */
  .V .x-map{display:grid;grid-template-columns:minmax(0,460px) minmax(0,1fr);column-gap:28px;padding-bottom:16px;margin-bottom:6px}
  .V .x-maphead{grid-column:1 / -1}
  .V .x-names{grid-column:2;grid-row:2;contain:size;min-height:100%;margin:0;border:0}
  .V .x-names__h{padding:2px 10px 6px}
  .V .x-namelist{flex:1;padding:0 0 4px}
}
/* from 1280: two columns, the map stays in view on the left */
@media (min-width:1280px){
  .V .x-mini{display:none}
  .V .x-desk{display:grid;grid-template-columns:minmax(0,38fr) minmax(0,62fr);column-gap:40px;align-items:start;max-width:1200px}
  .V .x-map{position:sticky;top:var(--x-top,96px);max-height:calc(100vh - var(--x-top,96px) - var(--x-vb,0px) - 16px)}
  /* the drawing grows with the screen, and never gets smaller than 380 px: on a short laptop the names give up height instead */
  .V .x-svgbox{width:min(100%,max(380px,calc((100vh - var(--x-top,96px) - var(--x-vb,0px) - 360px) * 10 / 7)))}
  .V .x-names{flex:1 1 auto}
}
@media (min-width:1440px){
  .V .dt-wrap--wide,.V .x-desk{max-width:1344px}
  .V .x-desk{column-gap:48px}
  .V .x-farm{--x-g:20px}
}
@media (min-width:1600px){.V .dt-wrap--wide,.V .x-desk{max-width:1400px}}
@media (min-width:1100px) and (prefers-reduced-motion:no-preference){
  .V .x-zone{transition:background .2s,border-color .2s}
  .V .x-pin__ph{transition:transform .18s ease,border-color .18s}
  .V .x-pin:hover .x-pin__ph{transform:translateY(-2px)}
  .V .x-tip{transition:opacity .15s ease,visibility 0s linear .15s}
  .V .x-pin:hover .x-tip,.V .x-pin:focus-visible .x-tip{transition:opacity .15s ease,visibility 0s}
}`,
    /* what the page says under its title: on a computer the map is the way in, elsewhere the portraits */
    headText(DT) {
      const T = DT.idea.T;
      return this.desk() ? T('Each farm lists the coffee it has today, with its price and kilos in plain view. They are all below: search, or pick one on the map of Huila to jump to it.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Están todas aquí abajo: busca o elige una en el mapa del Huila para ir a ella.')
        : T('Each farm lists the coffee it has today, with its price and kilos in plain view. They are all below: search, or tap a portrait to jump to one.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Están todas aquí abajo: busca o toca un retrato para ir a una.');
    },
    farm(DT, r, view, i) {
      const I = DT.idea; const T = I.T; const g = r.g; const f = I.face(g, view);
      /* on a computer the place wraps after its dot: each part keeps its last word (Huila, m) and its range together */
      if (this.desk()) return this.deskFarm(DT, r, view, i);
      const where = f.where;
      return `<article class="x-farm" id="x-f-${DT.esc(g.id)}" data-x-block="${DT.esc(g.id)}" aria-labelledby="x-t-${DT.esc(g.id)}">
      <div class="x-side">
        <figure class="dt-photo x-cover">${DT.pic(f.img || g.cover, f.img ? f.alt : DT.t(g.coverAlt), { eager: i < 2, sizes: '(max-width:767px) 100vw, 340px' })}<span class="dt-shade"></span>
          <figcaption class="dt-on-photo"><p class="dt-eyebrow">${DT.esc(where)}</p><h3 class="dt-title dt-title--md" id="x-t-${DT.esc(g.id)}" tabindex="-1">${DT.esc(f.name)}</h3></figcaption>
        </figure>
        <details class="x-more"><summary><span>${DT.esc(view === 'grower' ? T(`Meet ${f.name}`, `Conoce a ${f.name}`) : T(`Meet ${g.name}`, `Conoce ${g.name}`))}</span>${DT.icon('chevd')}</summary>
          <div class="x-morein">${I.whoLabel(g, view)}<p class="dt-text">${DT.esc(DT.t(g.story))}</p>${I.quote(g)}${I.storyNote(g)}${I.follow(g)}</div>
        </details>
      </div>
      <div class="x-lots">
        ${I.lotsHead(g, { note: false, title: T('What it has today', 'Lo que tiene hoy') })}
        ${I.prods(g, { eager: i < 2, lots: r.lots })}
        ${I.F.cutNote(r)}
      </div>
    </article>`;
    },
    /* the same block on a computer: the photo, the lots, then the story and the farm's words, in the order they are seen */
    deskFarm(DT, r, view, i) {
      const I = DT.idea; const T = I.T; const g = r.g; const f = I.face(g, view); const id = DT.esc(g.id);
      /* the place wraps after its dot: each part keeps its last word (Huila, m) and its range together */
      const where = f.where.split(' · ').map((x) => x.replace(/ (?=\S+$)/, '\u00a0').replace(/–/g, '–\u2060')).join('\u00a0· ');
      const k = r.lots.length; const kc = k >= 3 ? 3 : k === 2 ? 2 : 1;
      const story = `<div class="x-story">${I.whoLabel(g, view)}<p class="dt-text">${DT.esc(DT.t(g.story))}</p>${I.storyNote(g)}</div>`;
      const voice = `<div class="x-voice">${I.quote(g)}${I.follow(g)}</div>`;
      return `<article class="x-farm x-farm--k${kc}" id="x-f-${id}" data-x-block="${id}" aria-labelledby="x-t-${id}">
      <div class="x-side">
        <figure class="dt-photo x-cover">${DT.pic(f.img || g.cover, f.img ? f.alt : DT.t(g.coverAlt), { eager: i < 2, sizes: '(max-width:767px) 100vw, 340px' })}<span class="dt-shade"></span>
          <figcaption class="dt-on-photo"><p class="dt-eyebrow">${DT.esc(where)}</p><h3 class="dt-title dt-title--md" id="x-t-${id}" tabindex="-1">${DT.esc(f.name)}</h3></figcaption>
        </figure>
      </div>
      <div class="x-lots">
        ${I.lotsHead(g, { note: false, title: T('What it has today', 'Lo que tiene hoy') })}
        ${I.prods(g, { eager: i < 2, lots: r.lots })}
        ${I.F.cutNote(r)}
      </div>
      ${kc === 1 ? `<div class="x-tell">${story}${voice}</div>` : story + voice}
    </article>`;
    },
    /* the portraits: every result, in one row (phones and tablets) */
    index(DT, res, view) {
      const I = DT.idea; const T = I.T;
      if (!res.length) return I.F.empty();
      return `<div class="dt-scroller x-row" role="group" aria-label="${DT.esc(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}">${res.map((r, i) => I.tile(r.g, { view, lots: r.lots, eager: i < 6, check: false })).join('')}</div>
      <div class="x-under">${I.priceNote()}${I.arrows(['farms', 'Fincas'])}</div>`;
    },
    chips(DT, res, view) {
      const I = DT.idea; const cur = this._cur || I.sel();
      return res.map((r) => `<button type="button" class="x-chip${r.g.id === cur ? ' is-on' : ''}" data-i-farm="${DT.esc(r.g.id)}" data-x-chip${r.g.id === cur ? ' aria-current="true"' : ''}><span class="dt-photo">${I.photo(r.g, view, { sizes: '40px', sm: true })}</span>${DT.esc(I.face(r.g, view).name)}</button>`).join('');
    },
    list(DT, res, view) {
      const I = DT.idea; const T = I.T; if (!res.length) return '';
      const pg = I.F.page(res, I.F.size(this));
      return `${pg.items.map((r, i) => this.farm(DT, r, view, i)).join('')}
      ${I.F.moreBtn(pg, view)}
      <p class="x-top"><a href="#x-farms" class="dt-link">${DT.icon('up')}${DT.esc(T('Back to the top', 'Volver arriba'))}</a></p>`;
    },
    /* ---------- the map ---------- */
    towns(DT) { return Object.keys(DT.towns).filter((id) => DT.growers.some((g) => g.town === id)).sort((a, b) => { const za = this.zone(DT, a); const zb = this.zone(DT, b); return (za.cy - zb.cy) || (za.cx - zb.cx); }); },
    /* a town the drawing does not know yet goes where its real coordinates say, roughly */
    zone(DT, id) {
      if (ZONES[id]) return ZONES[id];
      const m = (DT.town(id) || {}).map || { x: 40, y: 75 };
      return { cx: Math.max(150, Math.min(850, 300 + (m.x - 27) * 19)), cy: Math.max(130, Math.min(590, 540 + (m.y - 83.6) * 15.6)), rx: 118, ry: 86, r: '50%' };
    },
    /* how many farms of each town answer the search, leaving the town filter itself aside */
    near(DT) {
      const F = DT.idea.F; const f0 = F.f; const out = {};
      try { F.f = () => Object.assign(f0(), { town: [] }); F.res().forEach((r) => { out[r.g.town] = (out[r.g.town] || 0) + 1; }); } finally { F.f = f0; }
      return out;
    },
    marks(DT, res, view) {
      const I = DT.idea; const T = I.T; const f = I.F.f(); const near = this.near(DT); const cur = this._cur || I.sel();
      const by = {}; res.forEach((r) => { (by[r.g.town] = by[r.g.town] || []).push(r); });
      return this.towns(DT).map((t) => {
        const z = this.zone(DT, t); const rs = by[t] || []; const on = f.town.includes(t); const n = near[t] || 0; const name = DT.town(t).name;
        const noun = I.noun(view, n); const dim = (f.town.length > 0 && !on) || !n; const clu = rs.length > CLUSTER;
        /* a town with nothing of the search cannot be switched on: it would only empty the page */
        const off = !on && !n;
        const zone = `<button type="button" class="x-zone${on ? ' is-on' : ''}${dim ? ' is-dim' : ''}" data-x-town="${DT.esc(t)}" aria-pressed="${on}"${off ? ' aria-disabled="true"' : ''} aria-label="${DT.esc(T(`Show only ${name} (${n} ${noun})`, `Ver solo ${name} (${n} ${noun})`))}" style="left:${pc(z.cx - z.rx, W)};top:${pc(z.cy - z.ry, H)};width:${pc(2 * z.rx, W)};height:${pc(2 * z.ry, H)};border-radius:${z.r}">
          ${clu ? `<span class="x-clu" aria-hidden="true">${rs.slice(0, 3).map((r) => `<span class="x-clu__ph">${face(I, r.g, view, { sizes: '36px', sm: true })}</span>`).join('')}<span class="x-clu__n">+${rs.length - 3}</span></span>` : ''}<span class="x-zone__l"><b>${on ? DT.icon('check') : ''}${DT.esc(name)}</b><span>${n} ${DT.esc(noun)}</span></span></button>`;
        const pins = clu ? '' : rs.map((r, i) => {
          const s = (SLOTS[rs.length] || SLOTS[1])[i]; const x = z.cx + s[0] * z.rx; const y = z.cy + s[1] * z.ry;
          const fc = I.face(r.g, view); const l1 = I.lines(r.g, r.lots)[0]; const is = r.g.id === cur;
          const cls = `${x < 200 || (y < 300 && x < 500) ? ' x-pin--l' : x > 800 ? ' x-pin--r' : ''}${y < 300 ? ' x-pin--side' : ''}${is ? ' is-on' : ''}`;
          return `<button type="button" class="x-pin${cls}" data-i-farm="${DT.esc(r.g.id)}" data-x-pin style="left:${pc(x, W)};top:${pc(y, H)}" aria-label="${DT.esc(`${fc.name}, ${name}: ${l1}`)}"${is ? ' aria-current="true"' : ''}><span class="x-pin__ph">${face(I, r.g, view, { sizes: '44px', sm: true })}</span><span class="x-tip" aria-hidden="true"><b>${DT.esc(fc.name)}</b><span>${DT.esc(l1)}</span></span></button>`;
        }).join('');
        return zone + pins;
      }).join('');
    },
    namesHead(DT, res, view) {
      const I = DT.idea; const T = I.T; const all = DT.growers.length; const n = res.length;
      return I.F.active() ? T(`${n} of ${all} ${I.noun(view, all)}`, `${n} de ${all} ${I.noun(view, all)}`) : T(`All ${n} ${I.noun(view, n)}`, `${view === 'grower' ? 'Los' : 'Las'} ${n} ${I.noun(view, n)}`);
    },
    names(DT, res, view) {
      const I = DT.idea; const cur = this._cur || I.sel();
      return res.map((r) => {
        const fc = I.face(r.g, view); const l1 = I.lines(r.g, r.lots)[0]; const is = r.g.id === cur;
        const sub = view === 'grower' ? `${r.g.name} · ${l1}` : `${DT.town(r.g.town).name} · ${l1}`;
        return `<li><button type="button" class="x-name${is ? ' is-on' : ''}" data-i-farm="${DT.esc(r.g.id)}" data-x-name${is ? ' aria-current="true"' : ''}><span class="dt-photo x-name__ph">${face(I, r.g, view, { sizes: '40px', sm: true })}</span><span class="x-name__t"><b>${DT.esc(fc.name)}</b><span>${DT.esc(sub)}</span></span></button></li>`;
      }).join('');
    },
    map(DT, res, view) {
      const I = DT.idea; const T = I.T;
      return `<aside class="x-map" aria-label="${DT.esc(T('Map of the farms (schematic, not to scale)', 'Mapa de las fincas (esquema, no a escala)'))}" data-x-map>
        <button type="button" class="x-skip" data-x-skip>${DT.esc(view === 'grower' ? T('Skip the map: go to the first grower', 'Saltar el mapa: ir al primer caficultor') : T('Skip the map: go to the first farm', 'Saltar el mapa: ir a la primera finca'))}</button>
        <div class="x-maphead"><div><p class="dt-title">${DT.esc(T('Southern Huila', 'Sur del Huila'))}</p><p class="dt-small">${DT.esc(T('Schematic, not to scale', 'Esquema, no a escala'))}</p></div>
          <button type="button" class="x-findb" data-x-find aria-label="${DT.esc(T('Search a farm or a coffee', 'Buscar una finca o un café'))}">${DT.icon('search')}<span aria-hidden="true">${DT.esc(T('Search', 'Buscar'))}</span></button></div>
        <div class="x-svgbox">${SVG}
          <span class="x-lbl x-lbl--n" style="left:6.5%;top:12%" aria-hidden="true">N</span>
          <span class="x-lbl x-lbl--up" style="left:57.6%;top:5%" aria-hidden="true">Neiva</span>
          <span class="x-lbl x-lbl--river" style="left:15.6%;top:64.4%" aria-hidden="true">${DT.esc(T('Magdalena River', 'Río Magdalena'))}</span>
          <span class="x-lbl x-lbl--dept" style="left:76.6%;top:54.6%" aria-hidden="true">Huila</span>
          <div class="x-marks" role="group" aria-label="${DT.esc(view === 'grower' ? T('Growers and towns on the map', 'Caficultores y municipios en el mapa') : T('Farms and towns on the map', 'Fincas y municipios en el mapa'))}" data-x-marks>${this.marks(DT, res, view)}</div>
        </div>
        <div class="x-names"><p class="dt-eyebrow x-names__h" data-x-nhead>${DT.esc(this.namesHead(DT, res, view))}</p>
          <ul class="x-namelist" aria-label="${DT.esc(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}" data-x-names>${this.names(DT, res, view)}</ul></div>
      </aside>`;
    },
    render(DT) {
      const I = DT.idea; const T = I.T; const view = I.view(this); const res = I.F.res();
      return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, this.headText(DT))}
      ${I.F.bar(this)}
      <div data-x-idx>${this.index(DT, res, view)}</div>
    </div></section>
    <section class="dt-sec x-all" id="x-all">
      <nav class="x-mini" aria-label="${DT.esc(T('Jump to a farm', 'Ir a una finca'))}" data-x-mini><div class="x-minin">
        <button type="button" class="x-find" data-x-find aria-label="${DT.esc(T('Search a farm or a coffee', 'Buscar una finca o un café'))}">${DT.icon('search')}</button>
        <div class="x-minirow" data-x-chips>${this.chips(DT, res, view)}</div>
      </div></nav>
      <div class="x-desk${res.length ? '' : ' is-empty'}" data-x-desk>
        ${this.map(DT, res, view)}
        <div class="x-main"><div class="x-listhead">${I.priceNote()}</div><div class="dt-wrap--wide" data-x-list>${this.list(DT, res, view)}</div></div>
      </div>
    </section>
    <section class="dt-sec">${DT.howCard()}</section>`;
    },
    fill(root, DT) {
      const I = DT.idea; const view = I.view(this); const res = I.F.res();
      const set = (sel, html) => { const el = root.querySelector(sel); if (el) el.innerHTML = html; };
      const nl = root.querySelector('[data-x-names]'); const keep = nl ? nl.scrollTop : 0;
      set('[data-x-idx]', this.index(DT, res, view)); set('[data-x-chips]', this.chips(DT, res, view)); set('[data-x-list]', this.list(DT, res, view));
      set('[data-x-marks]', this.marks(DT, res, view)); set('[data-x-names]', this.names(DT, res, view));
      const nh = root.querySelector('[data-x-nhead]'); if (nh) nh.textContent = this.namesHead(DT, res, view);
      if (nl) nl.scrollTop = keep;
      const dk = root.querySelector('[data-x-desk]'); if (dk) dk.classList.toggle('is-empty', !res.length);
      const sk = root.querySelector('[data-x-skip]'); if (sk) sk.textContent = view === 'grower' ? DT.idea.T('Skip the map: go to the first grower', 'Saltar el mapa: ir al primer caficultor') : DT.idea.T('Skip the map: go to the first farm', 'Saltar el mapa: ir a la primera finca');
      this.after(root, DT);
    },
    /* the first result to hand the focus to: a portrait on phones and tablets, a name under the map on a computer */
    item(root, i, kind) {
      if (kind === 'more') { const b = root.querySelectorAll('[data-x-block] .dt-title')[i]; if (b) return b; }
      return (this.desk() ? root.querySelector('[data-x-names] [data-i-farm]') : root.querySelector('.x-row .dt-tile')) || root.querySelector('[data-f-q]');
    },
    /* which farm is being read: its chip, its pin and its name are marked; the strip shows only between the portraits and the end of the list */
    spy(root, DT) {
      const I = DT.idea; const mini = root.querySelector('[data-x-mini]'); if (!mini) return;
      const head = I.headH(); const idx = root.querySelector('[data-x-idx]'); const list = root.querySelector('[data-x-list]');
      const blocks = [...root.querySelectorAll('[data-x-block]')];
      /* on from the moment the first farm reaches the place a jump leaves it, so jumping to the first farm keeps the strip */
      const on = !!blocks.length && !!idx && blocks[0].getBoundingClientRect().top <= head + (I.phone() ? 54 : 62) + 4 && list.getBoundingClientRect().bottom > head + 160;
      if (on !== mini.classList.contains('is-shown')) { mini.classList.toggle('is-shown', on); mini.setAttribute('aria-hidden', String(!on)); }
      if (!blocks.length) return;
      /* the farm being read is the last one whose top has passed this line; beside the map the line sits lower, about a third
         of the way down the screen, so a farm that fills the screen is marked even before it reaches the top */
      const line = head + (this.side() ? Math.max(170, Math.round((innerHeight - head) * 0.34)) : 170); let cur = blocks[0];
      blocks.forEach((b) => { if (b.getBoundingClientRect().top <= line) cur = b; });
      const id = cur.getAttribute('data-x-block'); if (id === this._cur) return; this._cur = id;
      const smooth = I.reduced() ? 'auto' : 'smooth';
      root.querySelectorAll('[data-x-chip],[data-x-pin],[data-x-name]').forEach((c) => {
        const is = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', is);
        if (!is) { c.removeAttribute('aria-current'); return; }
        c.setAttribute('aria-current', 'true');
        if (c.hasAttribute('data-x-chip')) { const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); if (cb.left < rb.left + 8 || cb.right > rb.right - 8) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - 16, behavior: smooth }); }
        if (c.hasAttribute('data-x-name')) { const r = c.closest('[data-x-names]'); const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); if (rb.height && (cb.top < rb.top + 4 || cb.bottom > rb.bottom - 4)) r.scrollTo({ top: r.scrollTop + (cb.top - rb.top) - (rb.height - cb.height) / 2, behavior: smooth }); }
      });
      const g = DT.grower(id); root.querySelectorAll('[data-x-town]').forEach((z) => z.classList.toggle('is-here', !!g && z.getAttribute('data-x-town') === g.town));
    },
    /* the measures the sticky map needs: the site header above it and the prototype's bar below it */
    room(root) {
      const I = DT.idea; const vb = document.querySelector('.vb'); const vh = vb && vb.getClientRects().length ? Math.round(vb.getBoundingClientRect().height) : 0;
      root.style.setProperty('--x-top', `${I.headH() + 16}px`); root.style.setProperty('--x-vb', `${vh}px`);
      const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`);
    },
    /* on a computer the filters stay open (their button is gone); elsewhere they open as the buyer left them */
    panel(root, DT) {
      const p = root.querySelector('#dt-find-p'); if (!p) return;
      const open = this.desk() || String(DT.kept('fopen', 0)) === '1'; if (p.hidden === open) p.hidden = !open;
      const t = root.querySelector('.x-pick .dt-phead .dt-text'); const txt = this.headText(DT); if (t && t.textContent !== txt) t.textContent = txt;
    },
    after(root, DT) {
      const I = DT.idea; this._row = I.row(root, '.x-row'); this._row.wire(); this._wide = null;
      this.room(root); this.panel(root, DT);
      this._cur = null; this.spy(root, DT); this.fold(root, DT); this.fade(root);
    },
    /* the list of names fades at the end it can still be scrolled to */
    fade(root) {
      const nl = root.querySelector('[data-x-names]'); if (!nl) return;
      nl.classList.toggle('is-up', nl.scrollTop > 2); nl.classList.toggle('is-dn', nl.scrollTop + nl.clientHeight < nl.scrollHeight - 2);
    },
    /* the story is folded on phones and always open on wider screens */
    fold(root, DT) { const wide = !DT.idea.phone(); if (wide === this._wide) return; this._wide = wide; root.querySelectorAll('.x-more').forEach((d) => { d.open = wide; }); },
    mount(root, DT) {
      const I = DT.idea; this.after(root, DT); this._desk = this.desk();
      const select = (id) => {
        const res = I.F.res(); const i = res.findIndex((r) => r.g.id === id); if (i < 0) return;
        DT.keep('sel', id);
        if (I.F.upTo(i, I.F.size(this))) this.fill(root, DT);
        const b = root.querySelector(`#x-f-${CSS.escape(id)}`); if (!b) return;
        /* the strip covers the top on phones, tablets and up to 1279 px; beside the map nothing does */
        const y = b.getBoundingClientRect().top + window.scrollY - I.headH() - (I.phone() ? 54 : this.side() ? 16 : 62);
        window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
        I.focus(b.querySelector('.dt-title'));
      };
      I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => {
        if (this._row) this._row.arrows(); this.fold(root, DT); this.room(root); this.panel(root, DT); this.fade(root);
        /* crossing 1100 px changes how many farms a page holds */
        const d = this.desk(); if (d !== this._desk) { this._desk = d; this.fill(root, DT); return; }
        this.spy(root, DT);
      } });
      root.addEventListener('click', (e) => {
        /* a filter chip removed beside the map, where the filters stay open and there is no «Filtros» button to go back to:
           the focus goes to the same filter's button, or to the search box, never lost on the page */
        const rm = e.target.closest('[data-f-rm],[data-f-clear]');
        if (rm) {
          if (!root.contains(document.activeElement)) {
            const k = rm.getAttribute('data-f-rm'); const v = rm.getAttribute('data-f-v');
            const opt = k && v !== null ? root.querySelector(`#dt-find-p [data-f-k="${CSS.escape(k)}"][data-f-v="${CSS.escape(v)}"]`) : null;
            I.focus(opt && opt.getClientRects().length ? opt : root.querySelector('[data-f-q]'));
          }
          return;
        }
        /* a town on the map: the same as its filter button */
        const z = e.target.closest('[data-x-town]');
        if (z && root.contains(z)) {
          if (z.getAttribute('aria-disabled') === 'true') return;
          const t = z.getAttribute('data-x-town'); const chip = root.querySelector(`.dt-chipf[data-f-k="town"][data-f-v="${CSS.escape(t)}"]`); if (!chip) return;
          chip.click();
          /* nothing left (switching a town off can leave another one empty): the map goes, so the focus goes to the same
             town's button among the filters, by the message that says nothing matches */
          if (!I.F.res().length) {
            const bar = root.querySelector('.dt-tools'); if (bar) window.scrollTo({ top: Math.max(0, bar.getBoundingClientRect().top + window.scrollY - I.headH() - 16), behavior: I.reduced() ? 'auto' : 'smooth' });
            I.focus(chip); return;
          }
          I.focus(root.querySelector(`[data-x-town="${CSS.escape(t)}"]`));
          /* deep in the list, go back to where the results start */
          const desk = root.querySelector('.x-desk'); if (desk) { const top = desk.getBoundingClientRect().top + window.scrollY - I.headH() - 16; if (window.scrollY > top + 4) window.scrollTo({ top, behavior: I.reduced() ? 'auto' : 'smooth' }); }
          return;
        }
        /* past the map with the keyboard: straight to the first farm, as a jump */
        if (e.target.closest('[data-x-skip]')) { const b = root.querySelector('[data-x-block]'); if (b) select(b.getAttribute('data-x-block')); return; }
        if (!e.target.closest('[data-x-find]')) return;
        const bar = root.querySelector('.dt-tools'); const inp = root.querySelector('[data-f-q]'); if (!bar) return;
        window.scrollTo({ top: Math.max(0, bar.getBoundingClientRect().top + window.scrollY - I.headH() - 16), behavior: I.reduced() ? 'auto' : 'smooth' });
        I.focus(inp);
      });
      root.addEventListener('scroll', (e) => { if (e.target && e.target.matches && e.target.matches('[data-x-names]')) this.fade(root); }, { capture: true, passive: true });
      let tick = 0;
      this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
      window.addEventListener('scroll', this._onScroll, { passive: true });
    },
    unmount() { DT.idea.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); this._onScroll = null; }
  });
})();
