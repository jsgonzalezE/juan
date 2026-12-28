// node pulida.js [widths=390] [forms=v76] : what is special about form E, D polished in three rounds with simulated buyers.
// v87 (D, finished) stands on the same base and goes through the same checks with its own words (SAY); so do v88, v89 and v92 (D1, D2, D5),
// where comparing lives in the bar, the answer is said in words and no portrait is ever announced (five).
// The strip between the farms and the list (each row with its name, the flavours as words, one button to search, set a
// price and filter), the bar that follows with icons for the two views, and what those buyers found: one number on the
// panel and on the page, the page stopping under the bar after a filter, the family with its farm in the list to jump.
const { chromium } = require('playwright');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const F4 = require('./forma4');
const WIDTHS = (process.argv[2] || '390').split(',').map(Number); const FORMS = (process.argv[3] || 'v76').split(',');
const E = { flt: 'Buscar, precio y filtros', ov1: 'por finca', ov2: 'por sabor', who: 'por quién lo cultiva', sum: '5 fincas · 9 cafés hoy', pills: 1, strip: [160, 150], off: 0, en: { flt: 'Search, price and filters', ovs: 'By farm|By flavour' } };
const D = { flt: 'Buscar y filtrar', ov1: '', ov2: '¿A qué quieres que sepa?', who: '', sum: '9 cafés hoy, tostados o verdes', pills: 0, strip: [172, 150], off: 1, en: { flt: 'Search and filter', ovs: '|What should it taste like?' } };
const FIVE = Object.assign({}, D, { sum: '9 cafés hoy', five: true }); const SAY = { v76: E, v87: D, v88: FIVE, v89: FIVE, v92: Object.assign({ short: true }, FIVE) }; /* D5 shares that line with «Tostado | Verde»: it says only the answer, and on a computer the note of sample data is at the end of the list */
(async () => {
  const b = await chromium.launch(); let fails = 0, checks = 0; const out = []; const notes = [];
  for (const w of WIDTHS) for (const id of FORMS) {
    const tag = `${id}@${w}`; const say = SAY[id] || E; const phone = w < 768; let step = 'open';
    const ok = (c, m) => { checks++; if (!c) { fails++; out.push(`FAIL ${tag} [${step}] ${m}`); } };
    const mk = async (reduce) => {
      const ctx = await b.newContext({ viewport: { width: w, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, reducedMotion: reduce ? 'reduce' : 'no-preference' });
      const p = await ctx.newPage(); p.setDefaultTimeout(12000); const errs = [];
      p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message)); return { ctx, p, errs };
    };
    const { ctx, p, errs } = await mk(false); const wait = (t) => p.waitForTimeout(t); const ev = (f, a) => p.evaluate(f, a);
    const over = () => ev(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    const go = async (h) => { await p.goto(`${BASE}#${id}-${h}`, { waitUntil: 'load' }); };
    /* visible controls at least 44 px to the finger, counting the extra area drawn with ::after or ::before */
    const small = (root) => ev((root) => [...document.querySelectorAll(`${root} button, ${root} a, ${root} summary, ${root} input`)].filter((el) => {
      const r = el.getBoundingClientRect(); const s = getComputedStyle(el); if (!r.width || s.visibility === 'hidden' || el.closest('.dt-how,.dt-pp,[hidden]') || el.matches('.dt-link,.dt-chipx')) return false;
      let h = r.height; ['::after', '::before'].forEach((x) => { const a = getComputedStyle(el, x); if (a.content !== 'none' && a.position === 'absolute') h = Math.max(h, parseFloat(a.height) || 0); }); return h < 43.5;
    }).map((el) => `${el.className || el.tagName} ${Math.round(el.getBoundingClientRect().height)}`), root);
    /* everything that matches is whole inside the window, left to right */
    const whole = (sel) => ev((sel) => [...document.querySelectorAll(sel)].filter((e) => e.getClientRects().length).every((e) => { const r = e.getBoundingClientRect(); return r.left >= -0.5 && r.right <= innerWidth + 0.5; }), sel);
    const view = () => ev(() => DT.kept('view', 'farm'));
    const toTop = async () => { await ev(() => scrollTo({ top: 0, behavior: 'instant' })); await wait(200); };
    try {
      await go('es'); await F4.ready(p); await wait(700);
      ok((await over()) <= 0, `horizontal overflow ${await over()}`);

      step = 'names in sight';
      const top = await ev(() => {
        const q = (s) => document.querySelector(s); const txt = (e) => (e ? e.innerText.replace(/\s+/g, ' ').trim() : ''); const shown = (e) => !!e && e.getClientRects().length > 0;
        const words = [...document.querySelectorAll('.a-words [data-i-view]')];
        return { words: words.map(txt), wordsIn: words.every((x) => { const r = x.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }), icons: words.every((x) => x.querySelector('svg')),
          cmp: txt(q('.d-cmp')), cmpName: q('.d-cmp') ? q('.d-cmp').textContent.trim() : '', cmpShown: shown(q('.d-cmp')), flt: txt(q('.e-flt')), fltShown: shown(q('.e-flt')), ask: txt(q('#e-ov2')), ov1: txt(q('[data-e-ov1]')),
          tiles: [...document.querySelectorAll('[data-d-tile]')].filter(shown).map(txt), lens: [...document.querySelectorAll('#x-farms button')].filter((x) => shown(x) && !x.textContent.trim()).length,
          sum: txt(q('[data-d-sum]')), ex: /ejemplo/i.test(txt(q('[data-d-sum]'))) };
      });
      ok(top.words.join('|') === 'FINCAS|CAFICULTORES' && top.wordsIn && top.icons, `the two views are not both there as words: ${JSON.stringify(top.words)} whole ${top.wordsIn}`);
      if (!say.five) ok(top.cmpShown && /Comparar/.test(top.cmpName) && (w < 340 || /Comparar/.test(top.cmp)), `«Comparar» is not in sight by its name: «${top.cmp}»`);
      ok(top.fltShown && top.flt === say.flt, `«${say.flt}» is not in sight by its name: «${top.flt}»`);
      ok(top.ov1.toLowerCase() === say.ov1 && top.ask.toLowerCase() === say.ov2.toLowerCase() && top.tiles.join('|') === 'Chocolate|Panela|Fruta|Cítrico|Floral', `the two rows do not carry their names: «${top.ov1}», «${top.ask}», ${JSON.stringify(top.tiles)}`);
      /* the strip is low: on a phone it leaves the first farm in the first screen and a half */
      const strip = await ev(() => { const r = document.querySelector('.e-sec').getBoundingClientRect(); const b = document.querySelector('.e-flt').getBoundingClientRect(); const pl = [...document.querySelectorAll('.e-pill')].map((x) => x.getBoundingClientRect()); return { h: Math.round(r.height), rows: new Set(pl.map((x) => Math.round(x.top))).size, btnIn: b.left >= 0 && b.right <= innerWidth + 0.5, pillsIn: pl.every((x) => x.left >= 0 && x.right <= innerWidth + 0.5) }; });
      ok(strip.h <= say.strip[w < 1024 ? 0 : 1] + (say.off && w >= 1024 && w < 1100 ? 22 : 0) && strip.rows === say.pills && strip.btnIn && strip.pillsIn, `the strip grew or broke: ${JSON.stringify(strip)}`);
      ok(top.lens === 0, `${top.lens} button(s) without a word at the top`);
      ok(top.sum.startsWith(say.sum) && (top.ex || (say.short && w >= 1000)), `the count line: «${top.sum}»`);
      let s = await small('#x-farms'); ok(!s.length, `small targets at the top: ${s}`); s = await small('#x-all'); ok(!s.length, `small targets in the list: ${s.slice(0, 5)}`);

      step = 'farms in sight';
      const row = await ev(() => { const c = [...document.querySelectorAll('.d-c')]; const r = c.map((x) => x.getBoundingClientRect()); const t = c.map((x) => x.querySelector('.d-c__t').getBoundingClientRect());
        return { n: c.length, whole: r.every((x) => x.left >= 0 && x.right <= innerWidth), scroll: !!document.querySelector('.d-row.x-row'), clash: t.some((a, i) => t.some((z, j) => j > i && a.left < z.right - 0.5 && z.left < a.right - 0.5 && a.top < z.bottom && z.top < a.bottom)),
          neu: [...document.querySelectorAll('.d-c__new')].map((x) => x.closest('.d-c').getAttribute('data-i-farm') + ':' + x.textContent), ring: c.some((x) => x.classList.contains('is-new')) }; });
      ok(row.n === 5 && row.whole && !row.scroll && !row.clash, `the five farms are not all in sight: ${JSON.stringify(row)}`);
      ok(row.neu.join() === `la-esperanza:${say.five ? 'Café nuevo' : 'Nuevo'}` && (say.rings || !row.ring), `the new coffee is not marked with a word: ${JSON.stringify(row.neu)}`);
      const j0 = await ev(() => { document.querySelector('.d-c[data-i-farm="el-mirador"]').click(); }); await wait(700);
      if (id === 'v89') { await p.click('.dt-layer [data-s-see]'); await wait(700); } /* D2: the photo opens the story of the farm, and the way to its coffees is there */
      ok((await F4.top(p, 'el-mirador')) < 420 && (await F4.top(p, 'el-mirador')) >= 0, `a farm circle does not take you to the farm: top ${await F4.top(p, 'el-mirador')}`);
      await toTop();

      step = 'coffees whole';
      const cards = await ev(() => ({ n: document.querySelectorAll('.l-card').length, open: DT.openLots().length, lines: document.querySelectorAll('.l-line').length, off: DT.lots.length - DT.openLots().length,
        side: [...document.querySelectorAll('.l-cards')].filter((u) => u.scrollWidth > u.clientWidth + 1).length, priced: [...document.querySelectorAll('.l-card')].every((a) => /US\$\d/.test(a.innerText) && /quedan\s+[\d.,]+\skg/i.test(a.innerText)) }));
      ok(cards.n === cards.open && cards.lines === cards.off && cards.priced, `cards and lines do not add up: ${JSON.stringify(cards)}`);
      ok(cards.side === 0 && await whole('.l-card'), `a coffee is cut off at the edge (${cards.side} sliding row(s))`);
      if (phone) ok(await ev(() => { const li = [...document.querySelectorAll('[data-x-block="los-naranjos"] .l-cards>li')]; const r = li.map((x) => x.getBoundingClientRect()); return li.length === 3 && r[2].width > r[0].width * 1.8 && r[2].top > r[0].bottom - 1; }), 'the third coffee of Los Naranjos does not get its own row');

      step = 'flavour';
      await ev(() => document.querySelector('[data-d-tile][data-f-v="citrus"]').scrollIntoView({ block: 'center', behavior: 'instant' })); await wait(200);
      const y0 = await ev(() => Math.round(document.querySelector('[data-d-tile][data-f-v="citrus"]').getBoundingClientRect().top)); const ring0 = await ev(() => Math.round(document.querySelector('.d-c__ph').getBoundingClientRect().width));
      await p.click('[data-d-tile][data-f-v="citrus"]'); await wait(700);
      const fl = await ev(() => {
        const F = DT.idea.F; const fam = F.family.citrus; const q = (s) => document.querySelector(s); const hit = (l) => l.notes.en.some((n) => fam.some((x) => n.toLowerCase().includes(x)));
        const c = [...document.querySelectorAll('.l-card')].map((a) => { const l = DT.lot(a.getAttribute('data-lotcard')); const i = l.notes.en.findIndex((n) => fam.some((x) => n.toLowerCase().includes(x))); const shown = a.querySelector('.dt-prod__notes').textContent.toLowerCase();
          return { id: l.id, hit: hit(l), first: i >= 0 && shown.includes(DT.notes(l)[i].toLowerCase()), keeps: shown.startsWith(DT.notes(l).slice(0, 2).join(', ').toLowerCase()) }; });
        const cnt = q('[data-f-count]').getBoundingClientRect(); const first = q('.l-card') && q('.l-card').getBoundingClientRect();
        return { on: q('[data-d-tile][data-f-v="citrus"]').getAttribute('aria-pressed'), count: q('[data-f-count]').textContent.trim(), want: DT.openLots().filter(hit).length, soon: DT.lots.filter((l) => !DT.isOpen(l) && hit(l)).length, lines: [...document.querySelectorAll('.l-line')].filter((x) => x.getClientRects().length).length, cards: c, chip: [...document.querySelectorAll('.dt-find__sum .dt-chipx, .e-chips [data-f-rm]')].map((x) => x.textContent.trim()).join('|'),
          compact: [...document.querySelectorAll('[data-x-block]')].every((x) => x.classList.contains('d-hit') && !x.querySelector('.x-cover')), gap: first ? Math.round(first.top - cnt.bottom) : null, sumHidden: q('[data-d-sum]').hidden, clear: [...document.querySelectorAll('.e-chips [data-f-clear]')].some((x) => x.getClientRects().length > 0), kept: c.every((x) => x.keeps), clip: [...document.querySelectorAll('.l-card .dt-prod__notes')].filter((x) => x.scrollHeight > x.clientHeight + 1).length, tag: [...document.querySelectorAll('.e-chips [data-f-rm]')].filter((x) => x.getClientRects().length).length, ringW: Math.round(q('.d-c__ph').getBoundingClientRect().width),
          dis: [...document.querySelectorAll('[data-d-tile]')].every((t) => t.disabled === (t.getAttribute('aria-pressed') !== 'true' && !F.count('taste', t.getAttribute('data-f-v')))), badge: !q('[data-f-n]').hidden && q('[data-f-n]').textContent.trim() };
      });
      ok(fl.on === 'true' && fl.badge === '1' && fl.sumHidden, `after «Cítrico»: pressed ${fl.on}, badge ${fl.badge}`);
      /* the count tells apart what is for sale today from what is still to come, and both add up to what is listed */
      ok((say.five ? new RegExp(`^${fl.want} de 9 cafés saben a cítricos${fl.soon && !say.short ? ' · ' : '$'}`) : new RegExp(`· ${fl.want} cafés? hoy${fl.soon ? ` · ${fl.soon} agotados? o por llegar` : ''}$`)).test(fl.count) && fl.cards.length === fl.want && fl.lines === fl.soon && fl.cards.every((c) => c.hit), `«Cítrico» shows ${fl.cards.length} cards and ${fl.lines} lines (${fl.count}), wanted ${fl.want} and ${fl.soon}`);
      ok(fl.cards.every((c) => c.first) && fl.kept && fl.clip === 0, `a card hides its citrus note or shuffles its notes: without ${fl.cards.filter((c) => !c.first).map((c) => c.id)}, kept ${fl.kept}, clipped ${fl.clip}`);
      ok(fl.compact && fl.gap !== null && fl.gap < 170, `in a search the coffee is not right under the count: compact ${fl.compact}, ${fl.gap}px`);
      /* a flavour alone is said by its dark pill and comes off with a second touch: no tag repeats it; the farms that are left keep their size */
      ok(fl.tag === 0 && !fl.clear && fl.dis, `one flavour alone: ${fl.tag} tag(s), «Borrar todo» ${fl.clear}, flavours without results switched off: ${fl.dis}`);
      ok(Math.abs(fl.ringW - ring0) <= 1, `the farm circles change size in a search: ${ring0} → ${fl.ringW}`);
      ok(Math.abs((await ev(() => Math.round(document.querySelector('[data-d-tile][data-f-v="citrus"]').getBoundingClientRect().top))) - y0) <= 2, 'the flavour moved under the finger');
      ok((await over()) <= 0 && await whole('.l-card'), `overflow in the results ${await over()}`);
      await p.click('[data-d-tile][data-f-v="citrus"]'); await wait(500); await p.click('[data-d-tile][data-f-v="fruit"]'); await wait(600);
      const fr = await ev(() => ({ on: [...document.querySelectorAll('[data-d-tile][aria-pressed="true"]')].map((x) => x.innerText.trim()).join('|'), n: DT.idea.F.f().taste.join() }));
      ok(fr.n === 'fruit' && fr.on === 'Fruta', `after «Fruta» the pressed flavour is «${fr.on}»`);
      await p.click('[data-d-tile][data-f-v="fruit"]'); await wait(600);
      ok(await ev(() => !DT.idea.F.active() && !document.querySelector('.d-hit') && !document.querySelector('[data-d-sum]').hidden && document.querySelectorAll('.x-cover').length === 5), 'touching the flavour again does not bring the farms back');

      step = 'switch';
      await toTop(); const h0 = await ev(() => document.querySelector('[data-x-block] .dt-title').textContent); const lab0 = await ev(() => [...document.querySelectorAll('.d-c__t')].map((x) => x.textContent).join('|'));
      await p.locator('.a-words [data-i-view="grower"]').click(); await wait(60);
      ok((await ev(() => document.getAnimations().length)) > 0, 'the switch has no animation'); await wait(1300);
      const gr = await ev(() => { const q = (s) => document.querySelector(s); const vis = (e) => e.getClientRects().length > 0;
        return { v: DT.kept('view', 'farm'), on: [...document.querySelectorAll('[data-i-view]')].every((x) => (x.getAttribute('aria-pressed') === 'true') === (x.getAttribute('data-i-view') === 'grower')), h: q('[data-x-block] .dt-title').textContent,
          lab: [...document.querySelectorAll('.d-c__t')].map((x) => x.textContent).join('|'), sum: q('[data-d-sum]').innerText.trim(), empty: [...document.querySelectorAll('#dt-main .dt-nopic')].filter(vis).length,
          wait: document.querySelectorAll('.d-wait').length, want: DT.growers.filter((g) => !g.portrait).length, pics: [...document.querySelectorAll('.x-cover img')].every((i) => i.getAttribute('src') || i.getAttribute('srcset')) }; });
      ok(gr.v === 'grower' && gr.on && gr.h !== h0 && gr.lab !== lab0, `after the switch ${JSON.stringify({ v: gr.v, on: gr.on, h: gr.h })}`);
      ok(gr.sum.startsWith(say.sum) && (await ev(() => { const x = document.querySelector('[data-e-ov1]'); return x ? x.innerText.trim() : ''; })).toLowerCase() === say.who, `the growers view: count «${gr.sum}»`);
      ok(gr.empty === 0 && gr.wait === (say.five ? 0 : gr.want) && gr.pics, `faces to come: ${gr.empty} empty face(s), ${gr.wait} «Retrato por subir» of ${gr.want}`);
      ok((await over()) <= 0 && await whole('.d-c'), `overflow in the growers view ${await over()}`);
      s = await small('#x-farms'); ok(!s.length, `small targets at the top, growers: ${s}`);
      await p.locator('.a-words [data-i-view="farm"]').click(); await wait(1200); ok((await ev(() => document.querySelector('[data-x-block] .dt-title').textContent)) === h0, 'the switch does not go back');

      step = 'bar';
      ok(!(await ev(() => document.querySelector('[data-x-mini]').classList.contains('is-shown'))), 'the bar shows at the top of the page');
      await ev(() => { const x = document.querySelectorAll('[data-x-block]')[2]; scrollTo({ top: x.getBoundingClientRect().top + scrollY - 170, behavior: 'instant' }); }); await wait(500);
      const bar = await ev(() => { const m = document.querySelector('[data-x-mini]'); const r = m.getBoundingClientRect(); const vis = (e) => !!e && e.getClientRects().length > 0; const want = document.querySelectorAll('[data-x-block]')[2].getAttribute('data-x-block');
        const tabs = [...m.querySelectorAll('[data-d-tabs] [data-i-view]')]; const on = m.querySelector('.x-chip.is-on');
        return { shown: m.classList.contains('is-shown'), top: Math.round(r.top), head: Math.round(DT.idea.headH()), tabs: tabs.map((x) => x.getAttribute('aria-label') + ':' + x.getAttribute('aria-pressed')).join('|'), words: tabs.map((x) => x.innerText.trim()).join(''), icons: tabs.every((x) => x.querySelector('svg') && x.getAttribute('title')), seg: !!m.querySelector('.e-ico--seg'), tabsIn: tabs.every((x) => vis(x) && x.getBoundingClientRect().right <= innerWidth),
          pick: vis(m.querySelector('[data-d-pick]')), cur: m.querySelector('[data-d-cur]').textContent.trim(), chips: [...m.querySelectorAll('.x-chip')].filter(vis).length, on: on && on.getAttribute('data-i-farm'), want, wantName: DT.grower(want).name, find: vis(m.querySelector('[data-x-find]')), inside: r.right <= innerWidth + 0.5 && m.scrollWidth <= m.clientWidth + 1 }; });
      ok(bar.shown && Math.abs(bar.top - bar.head) <= 2 && bar.inside, `the bar while reading: ${JSON.stringify({ shown: bar.shown, top: bar.top, head: bar.head, inside: bar.inside })}`);
      ok(bar.tabs === 'Fincas:true|Caficultores:false' && bar.tabsIn && bar.words === '' && bar.icons && bar.seg, `the bar does not carry the two views as named icons: ${bar.tabs}, words «${bar.words}»`);
      ok(bar.on === bar.want && bar.find && (phone ? bar.pick && (w < 340 || bar.wantName.includes(bar.cur)) && bar.cur.length > 0 && bar.chips === 0 : !bar.pick && bar.chips >= 2), `the bar does not say where you are: ${JSON.stringify(bar)}`);
      s = await small('[data-x-mini]'); ok(!s.length, `small targets in the bar: ${s}`);
      /* the view changes from the bar and you stay with the same farm */
      await p.click('[data-d-tabs] [data-i-view="grower"]'); await wait(1300);
      const stay = await ev((want) => { const m = document.querySelector('[data-x-mini]'); const on = m.querySelector('.x-chip.is-on'); const t = document.getElementById('x-f-' + want).getBoundingClientRect();
        return { v: DT.kept('view', 'farm'), shown: m.classList.contains('is-shown'), on: on && on.getAttribute('data-i-farm'), top: Math.round(t.top), bottom: Math.round(t.bottom), tabs: [...m.querySelectorAll('[data-d-tabs] [data-i-view]')].map((x) => x.getAttribute('aria-pressed')).join() }; }, bar.want);
      ok(stay.v === 'grower' && stay.tabs === 'false,true' && stay.shown && stay.on === bar.want && stay.top < 500 && stay.bottom > 200, `changing the view from the bar loses the place: ${JSON.stringify(stay)} (want ${bar.want})`);
      await p.click('[data-d-tabs] [data-i-view="farm"]'); await wait(1300);
      const y1 = await ev(() => scrollY); await p.click('[data-x-find]'); await wait(450);
      ok(await ev(() => !document.querySelector('#dt-find-p').hidden) && Math.abs((await ev(() => scrollY)) - y1) < 3, 'the filter button of the bar does not open the panel in place'); await p.keyboard.press('Escape'); await wait(300);

      step = 'panel';
      await toTop(); const open = () => ev(() => { const x = document.querySelector('#dt-find-p'); const r = x.getBoundingClientRect(); return { on: !x.hidden, exp: document.querySelector('[data-f-toggle]').getAttribute('aria-expanded'), l: Math.round(r.left), r: Math.round(r.right), t: Math.round(r.top), b: Math.round(r.bottom), W: innerWidth, H: innerHeight, act: x.contains(document.activeElement), lock: getComputedStyle(document.documentElement).overflowY }; });
      await p.click('[data-f-toggle]'); await wait(500); let o = await open();
      ok(o.on && o.exp === 'true' && o.act && o.lock === 'hidden' && o.t >= 0 && o.b <= o.H + 1 && o.l >= 0 && o.r <= o.W + 1, `the panel opened as ${JSON.stringify(o)}`);
      s = await small('#dt-find-p'); ok(!s.length, `small targets in the panel: ${s}`);
      const pn = await ev(() => { const x = document.querySelector('#dt-find-p'); const b = x.querySelector('.l-sheet__b'); const g = (k) => [...x.querySelectorAll(`[data-f-k="${k}"]`)];
        return { title: x.querySelector('#l-sheet-t').textContent.trim(), q: !!x.querySelector('[data-f-q]'), side: b.scrollWidth <= b.clientWidth + 1, taste: g('taste').length, tasteNs: g('taste').every((t) => t.querySelector('svg') && /, \d+ cafés?$/.test(t.querySelector('[data-k-ns]').textContent)),
          max: g('max').map((t) => t.querySelector('span').textContent.trim()).join('|'), maxAsk: g('max')[0].closest('fieldset').querySelector('legend').textContent, maxFit: g('max').every((t) => t.scrollWidth <= t.clientWidth + 1), groups: ['proc', 'vari', 'town'].map((k) => g(k).filter((t) => t.getClientRects().length).length), folded: x.querySelectorAll('details').length, tools: [...x.querySelectorAll('[data-k-tool]')].map((t) => t.getAttribute('data-k-tool')).join(), done: x.querySelector('[data-k-fdone]').textContent.trim() }; });
      ok(pn.title === say.flt && pn.q && pn.side && pn.taste === 5 && pn.tasteNs, `the panel: ${JSON.stringify({ title: pn.title, q: pn.q, side: pn.side, taste: pn.taste, ns: pn.tasteNs })}`);
      ok(pn.max === 'US$18|US$20|US$22|US$25' && /Hasta cuánto/.test(pn.maxAsk) && pn.maxFit, `the price ceilings: ${pn.max} under «${pn.maxAsk}», each in its place: ${pn.maxFit}`);
      ok(pn.groups.every((n) => n >= 3) && pn.folded === 0 && pn.tools === 'farm,lot,crop', `process, variety and town are not all open: ${JSON.stringify(pn.groups)}, ${pn.folded} folded, tools ${pn.tools}`);
      ok(/^Ver (los|9) cafés$/.test(pn.done), `the button says «${pn.done}»`);
      /* one ceiling at a time, and it is a ceiling */
      await p.click('[data-f-k="max"][data-f-v="20"]'); await wait(200); await p.click('[data-f-k="max"][data-f-v="22"]'); await wait(250);
      const mx = await ev(() => ({ on: [...document.querySelectorAll('[data-f-k="max"][aria-pressed="true"]')].map((x) => x.getAttribute('data-f-v')).join(), f: DT.idea.F.f().max.join(), done: document.querySelector('[data-k-fdone]').textContent.trim(), want: DT.openLots().filter((l) => DT.fromPrice(l) <= 22).length }));
      ok(mx.on === '22' && mx.f === '22' && mx.done === `Ver ${mx.want} cafés`, `the ceiling is not one at a time: ${JSON.stringify(mx)}`);
      await p.click('[data-k-fdone]'); await wait(900);
      const pr = await ev(() => ({ prices: [...document.querySelectorAll('.l-card .dt-prod__price')].map((x) => Number((x.textContent.match(/US\$(\d+)/) || [])[1])), chip: [...document.querySelectorAll('.e-chips [data-f-rm]')].map((x) => x.textContent.trim()).join('|'), lines: [...document.querySelectorAll('.l-line')].filter((x) => x.getClientRects().length).length }));
      ok(!(await open()).on && pr.prices.length === mx.want && pr.prices.every((n) => n <= 22) && /Hasta US\$22/.test(pr.chip), `«Hasta US$22» shows ${JSON.stringify(pr)}`);
      /* back from the panel the strip is whole under what is fixed at the top, and both buttons say one filter */
      /* (in v87, on a computer, farms and flavours are one row: what stops under the header is the whole block, from the two views down) */
      const land = await ev((row) => { const s = document.querySelector(row && innerWidth >= 1100 ? '.d-top' : '.e-sec').getBoundingClientRect(); const m = document.querySelector('[data-x-mini]'); const mb = m.classList.contains('is-shown') ? m.getBoundingClientRect().bottom : DT.idea.headH(); const n = (x) => { const e = document.querySelector(x); return e && !e.hidden ? e.textContent.trim() : ''; };
        return { gap: Math.round(s.top - mb), first: Math.round((document.querySelector('.l-card') || document.body).getBoundingClientRect().top), H: innerHeight, page: n('[data-f-n]'), bar: n('[data-e-nb]') }; }, say.off);
      ok(land.gap >= 0 && land.gap <= 40 && land.first < land.H, `after «Ver N cafés» the strip is at ${land.gap}px from the bar and the first coffee at ${land.first}`);
      ok(land.page === '1' && land.bar === '1', `the number of filters: page «${land.page}», bar «${land.bar}»`);
      const two = async () => ev(() => { const vis = (e) => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden'; const m = document.querySelector('[data-x-mini]'); const b = document.querySelector('.e-flt').getBoundingClientRect(); const pageIn = b.top >= m.getBoundingClientRect().bottom - 6 && b.bottom <= innerHeight; return { bar: m.classList.contains('is-shown') && vis(m.querySelector('[data-x-find]')), page: pageIn }; });
      let tw = await two(); ok(tw.page && !tw.bar, `two filter buttons in sight at once after the panel: ${JSON.stringify(tw)}`);
      await ev(() => scrollBy({ top: 420, behavior: 'instant' })); await wait(400); tw = await two(); ok(!tw.page && tw.bar, `further down the bar does not bring its filter button back: ${JSON.stringify(tw)}`);
      await ev(() => document.querySelector('.e-sec').scrollIntoView({ block: 'center', behavior: 'instant' })); await wait(400);
      /* a flavour beside the price: now it has its tag too, and the number says two */
      await p.click('[data-d-tile][data-f-v="fruit"]'); await wait(600);
      const mixd = await ev(() => ({ tags: [...document.querySelectorAll('.e-chips [data-f-rm]')].filter((x) => x.getClientRects().length).map((x) => x.textContent.trim()).join('|'), page: document.querySelector('[data-f-n]').textContent.trim(), bar: document.querySelector('[data-e-nb]').textContent.trim() }));
      ok(/Fruta/.test(mixd.tags) && /Hasta US\$22/.test(mixd.tags) && mixd.page === '2' && mixd.bar === '2', `flavour and price together: ${JSON.stringify(mixd)}`);
      await p.click('[data-d-tile][data-f-v="fruit"]'); await wait(500);
      await p.click('[data-f-toggle]'); await wait(450); await p.click('[data-f-k="max"][data-f-v="22"]'); await wait(200); ok(await ev(() => !DT.idea.F.active()), 'touching the ceiling again does not take it off');
      for (let i = 0; i < 40; i++) await p.keyboard.press('Tab'); ok((await open()).act, 'Tab leaves the panel');
      await p.keyboard.press('Escape'); await wait(250); o = await open(); ok(!o.on && o.lock !== 'hidden' && await ev(() => document.activeElement.hasAttribute('data-f-toggle')), `Escape: ${JSON.stringify(o)}`);
      await p.click('[data-f-toggle]'); await wait(450); await p.fill('[data-f-q]', '<img src=x onerror=window.__x=1>'); await wait(350); ok(!(await ev(() => window.__x)) && !(await p.$('#dt-main img[src="x"]')), 'markup typed in the search was run');
      await p.fill('[data-f-q]', 'naranjos'); await p.keyboard.press('Enter'); await wait(800);
      ok(!(await open()).on && await ev(() => { const x = [...document.querySelectorAll('[data-x-block]')]; return x.length === 1 && x[0].getAttribute('data-x-block') === 'los-naranjos' && x[0].querySelectorAll('.l-card').length === 3; }) && await whole('.l-card'), 'searching «naranjos» does not leave its three coffees whole');
      await ev(() => document.querySelector('[data-f-clear]').click()); await wait(500);
      /* the button of the panel says the number the page says: the coffees for sale today, not the ones sold out or still to come */
      await toTop(); await p.click('[data-f-toggle]'); await wait(450); await p.click('[data-f-k="vari"][data-f-v="Caturra"]'); await wait(300);
      const same = await ev(() => { const all = DT.lots.filter((l) => l.variety === 'Caturra'); return { done: document.querySelector('[data-k-fdone]').textContent.trim(), now: all.filter(DT.isOpen).length, soon: all.filter((l) => !DT.isOpen(l)).length }; });
      await p.click('[data-k-fdone]'); await wait(900); const cnt = await ev(() => document.querySelector('[data-f-count]').textContent.trim());
      ok(same.soon > 0 && same.done === `Ver ${same.now} cafés` && (say.five ? new RegExp(say.short ? `^${same.now} de 9 cafés$` : `^${same.now} de 9 cafés · ${same.soon}\\s(por\\sllegar|agotado)`) : new RegExp(`· ${same.now} cafés hoy · ${same.soon} agotados? o por llegar$`)).test(cnt), `panel «${same.done}» against page «${cnt}» (${same.now} today, ${same.soon} to come)`);
      await ev(() => document.querySelector('[data-f-clear]').click()); await wait(500);

      step = 'jump list';
      /* in the growers view the list to jump with names the family as the page does, with its farm under it */
      await ev(() => { const x = document.querySelectorAll('[data-x-block]')[1]; scrollTo({ top: x.getBoundingClientRect().top + scrollY - 170, behavior: 'instant' }); }); await wait(500);
      if (phone) {
        await p.click('[data-d-tabs] [data-i-view="grower"]'); await wait(1300); await p.click('[data-d-pick]'); await wait(400);
        const menu = await ev(() => ({ open: !document.querySelector('[data-d-menu]').hidden, rows: [...document.querySelectorAll('[data-d-menu] [data-i-farm]')].map((b) => { const g = DT.grower(b.getAttribute('data-i-farm')); return b.querySelector('b').textContent === DT.t(g.person) && b.querySelector('small').textContent.startsWith(DT.ligera.short(g) + ' · ') && /desde US\$\d+$/.test(b.querySelector('small').textContent); }) }));
        ok(menu.open && menu.rows.length === 5 && menu.rows.every(Boolean), `the list to jump with does not name family and farm: ${JSON.stringify(menu)}`);
        await p.click('[data-d-menu] [data-i-farm="los-naranjos"]'); await wait(900);
        ok((await F4.top(p, 'los-naranjos')) < 420 && (await F4.top(p, 'los-naranjos')) >= 0 && await ev(() => document.querySelector('[data-d-menu]').hidden), `the list does not take you to the farm: top ${await F4.top(p, 'los-naranjos')}`);
        await p.click('[data-d-tabs] [data-i-view="farm"]'); await wait(1300);
      }

      step = 'compare';
      await toTop(); if (say.five) { await ev(() => { const x = document.querySelectorAll('[data-x-block]')[2]; scrollTo({ top: x.getBoundingClientRect().top + scrollY - 170, behavior: 'instant' }); }); await wait(500); }
      const cmp = say.five ? '.c-cmp' : '.d-cmp'; await p.click(cmp); await p.waitForSelector('.dt-layer.is-in'); await wait(350); if (say.five) { await p.click('.dt-layer [data-k-kind="farm"]'); await wait(250); }
      const cm = await ev(() => ({ t: document.querySelector('.dt-layer').innerText.slice(0, 600), kinds: [...document.querySelectorAll('.dt-layer [data-k-kind]')].map((x) => x.innerText.trim()).join('|'), act: document.querySelector('.dt-layer').contains(document.activeElement), rows: document.querySelectorAll('.dt-layer [data-k-pick]').length }));
      ok(/COMPARAR/i.test(cm.t) && cm.kinds === 'Fincas|Cafés' && cm.act && cm.rows === 5, `«Comparar» opened as ${JSON.stringify({ kinds: cm.kinds, act: cm.act, rows: cm.rows })}`);
      await p.keyboard.press('Escape'); await wait(450); ok(!(await p.$('.dt-layer.is-in')) && await ev(() => getComputedStyle(document.documentElement).overflowY !== 'hidden' && document.activeElement.matches('.d-cmp,.c-cmp')), '«Comparar» does not close, leaves the page locked or loses the place');

      step = 'coffee page';
      await ev(() => { const a = document.querySelector('.l-card'); a.scrollIntoView({ block: 'center' }); a.click(); }); await p.waitForSelector('.pp-pay'); await wait(300);
      ok(/El envío se ve antes de pagar/.test(await p.textContent('.pp-pay')) && /6 a 10 días hábiles/.test(await p.textContent('.pp-pay')), 'the coffee page does not say when the shipping is shown');
      await p.goBack(); await F4.ready(p); await wait(500); ok(await ev(() => !!document.querySelector('.a-words')), 'back from the coffee does not return to the list');

      step = 'english'; await ev(() => DT.setLang('en')); await wait(500);
      const en = await ev(() => ({ words: [...document.querySelectorAll('.a-words [data-i-view]')].map((x) => x.innerText.trim()).join('|'), cmp: (document.querySelector('.d-cmp') || { textContent: (document.querySelector('.c-cmp') || { title: '' }).title.replace(/ coffees$/, '') }).textContent.trim(), flt: document.querySelector('.e-flt span').textContent.trim(), ovs: [document.querySelector('[data-e-ov1]'), document.querySelector('#e-ov2')].map((x) => (x ? x.textContent.trim() : '')).join('|'), tabs: [...document.querySelectorAll('[data-d-tabs] [data-i-view]')].map((x) => x.getAttribute('aria-label')).join('|'), tiles: [...document.querySelectorAll('[data-d-tile]')].map((x) => x.innerText.trim()).join('|'),
        all: document.querySelector('#x-farms').innerText + document.querySelector('#x-all').innerText + document.querySelector('#dt-find-p').textContent }));
      const left = (en.all.match(/\b(finca[s]?(?! (Miraflores|Villa|El|La))|caficultor\w*|quedan|cafés|sepa|buscar|filtrar|comparar|hasta|retrato|nuevo|últimos|cosecha|municipio|variedad|proceso)\b/gi) || []).slice(0, 6);
      ok(en.words === 'FARMS|GROWERS' && en.cmp === 'Compare' && en.flt === say.en.flt && en.ovs === say.en.ovs && en.tabs === 'Farms|Growers' && en.tiles === 'Chocolate|Caramel|Fruit|Citrus|Floral', `in English: ${JSON.stringify({ words: en.words, cmp: en.cmp, flt: en.flt, ovs: en.ovs, tabs: en.tabs, tiles: en.tiles })}`);
      ok(!left.length, `Spanish left in the English page: ${left}`); ok((await over()) <= 0, `overflow in English ${await over()}`);
      ok(!errs.length, `console: ${errs.slice(0, 3)}`);

      step = '50 farms'; await ev(() => sessionStorage.setItem('dt:scale', '50')); await go('es'); await p.reload({ waitUntil: 'load' }); await F4.ready(p); await wait(600);
      const n50 = await ev(() => ({ c: document.querySelectorAll('.d-c').length, scroll: !!document.querySelector('.d-row.x-row'), more: !!document.querySelector('[data-f-more]'), menu: document.querySelectorAll('[data-d-menu] [data-i-farm]').length, sum: document.querySelector('[data-d-sum]').innerText.trim() }));
      ok(n50.c === 50 && n50.scroll && n50.more && n50.menu === 50 && /^50 fincas/.test(n50.sum) && (await over()) <= 0, `50 farms: ${JSON.stringify(n50)}, overflow ${await over()}`);

      step = 'less motion'; const r = await mk(true); await r.p.goto(`${BASE}#${id}-es`, { waitUntil: 'load' }); await F4.ready(r.p); await r.p.waitForTimeout(400); await r.p.locator('.a-words [data-i-view="grower"]').click(); await r.p.waitForTimeout(40);
      ok(await r.p.evaluate(() => document.getAnimations().filter((a) => a.effect.target && a.effect.target.closest('#dt-main') && (a.effect.getComputedTiming().duration || 0) > 50).length === 0), 'animations run with reduced motion'); await r.ctx.close();
    } catch (e) { fails++; checks++; out.push(`FAIL ${tag} exception at «${step}»: ${String(e.message).split('\n').slice(0, 3).join(' / ')}${errs.length ? ' | ' + errs.slice(0, 2) : ''}`); }
    await ctx.close();
  }
  console.log(out.join('\n')); if (notes.length) console.log(notes.join('\n')); console.log(`${checks - fails}/${checks} checks passed (${FORMS.join(',')} · ${WIDTHS.join(',')} px)`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
