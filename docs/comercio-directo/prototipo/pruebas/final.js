// node final.js [widths=390,1280] : what is special about v87, the D the owner chose, finished (it also goes through pulida.js,
// variantes.js, acabado.js and hallazgos.js). Farms and flavours in one block, farms that never move, and the way back always in sight.
const { chromium } = require('playwright');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const WIDTHS = (process.argv[2] || '390,1280').split(',').map(Number); const ID = 'v87';
(async () => {
  const b = await chromium.launch(); let checks = 0, fails = 0; const out = [];
  const run = async (w) => {
    const phone = w < 768; const row = w >= 1100; const h = phone ? 780 : 900; const ok = (c, m) => { checks++; if (!c) { fails++; out.push(`FAIL ${ID}@${w} ${m}`); } };
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: phone, hasTouch: phone, reducedMotion: 'reduce' }); const p = await ctx.newPage(); p.setDefaultTimeout(9000);
    const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    const ev = (f, a) => p.evaluate(f, a); const wait = (t = 300) => p.waitForTimeout(t); const over = () => ev(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    const mids = (s) => ev((q) => [...document.querySelectorAll(q)].map((x) => { const r = x.getBoundingClientRect(); return Math.round(r.left + r.width / 2); }), s);
    try {
      for (const l of ['es', 'en']) {
        await p.goto(`${BASE}#${ID}-${l}`); await p.waitForSelector('[data-x-block]'); await wait(500);
        /* ---- one block ---- */
        const g = await ev(() => { const r = (s) => document.querySelector(s).getBoundingClientRect(); const a = r('[data-x-idx]'), z = r('.f-sec'), t = r('.f-ts'); const c = getComputedStyle(document.querySelector('.f-sec')); const q = r('.d-q'), f = r('.f-h .e-flt');
          return { below: Math.round(z.top - a.bottom), side: Math.round(z.left - a.right), dy: Math.round(z.top - a.top), line: [parseFloat(c.borderTopWidth), parseFloat(c.borderLeftWidth)], rows: new Set([...document.querySelectorAll('.f-t')].map((x) => Math.round(x.getBoundingClientRect().top))).size, head: Math.abs(q.top + q.height / 2 - f.top - f.height / 2), apart: Math.round(f.left - q.right), inW: t.right <= innerWidth }; });
        if (row) ok(g.side >= 0 && Math.abs(g.dy) <= 2 && g.line[0] === 0 && g.line[1] === 1, `farms and flavours are not one row (${l}): ${JSON.stringify(g)}`); else ok(g.below >= 0 && g.below <= 60 && g.line[0] === 1 && g.line[1] === 0, `the flavours do not follow the farms (${l}): ${JSON.stringify(g)}`);
        ok(g.rows === 1 && g.head <= 2 && g.apart >= 4 && g.inW, `the question, its button or the five flavours do not hold on one line (${l}): ${JSON.stringify(g)}`);
        if (phone) { const a = await mids('.d-c'); const z = await mids('.f-t'); ok(a.length === 5 && z.length === 5 && a.every((x, i) => Math.abs(x - z[i]) <= 3), `the flavours are not under the farms (${l}): ${a} / ${z}`); }
        const cut = await ev(() => [...document.querySelectorAll('.f-t span,.d-q,.f-h .e-flt span')].filter((x) => x.scrollWidth > x.clientWidth + 1 && x.clientWidth).map((x) => x.textContent)); ok(!cut.length, `cut words (${l}): ${cut}`);
        const gaps = await ev(() => { const r = [...document.querySelectorAll('.f-t')].map((x) => { const n = document.createRange(); n.selectNodeContents(x.querySelector('span')); return n.getBoundingClientRect(); }); return Math.min(...r.slice(1).map((x, i) => x.left - r[i].right)); }); ok(gaps >= 4, `two flavours touch each other (${l}): ${gaps.toFixed(1)}px`);
        ok((await over()) <= 0, `horizontal overflow (${l})`);
      }
      await p.goto(`${BASE}#${ID}-es`); await p.waitForSelector('[data-x-block]'); await wait(400);
      /* ---- the line under the flavours is true ---- */
      const both = await ev(() => ({ all: DT.openLots().every((l) => ['green', 'roasted'].every((f) => DT.data.formats[f].sizes.some((s) => DT.fits(l, f, s.id) && DT.price(l, f, s.id) > 0))), n: DT.openLots().length, t: document.querySelector('[data-d-sum]').innerText }));
      ok(both.all && both.t.startsWith(`${both.n} cafés hoy, tostados o verdes`) && /Datos de ejemplo/.test(both.t), `the line promises what is not so: ${JSON.stringify(both)}`);
      /* and it stops saying it as soon as one coffee is left with less green than the smallest bag */
      const left = await ev(() => { const l = DT.openLots()[0]; DT.ledger.adj[l.id] = -(DT.avail(l) - 600); document.dispatchEvent(new CustomEvent('dt:stock')); return { open: DT.isOpen(l), id: l.id }; }); await ev(() => DT.setLang('en')); await wait(300); await ev(() => DT.setLang('es')); await wait(300);
      const less = await ev(() => document.querySelector('[data-d-sum]').innerText); ok(left.open && /^9 cafés hoy/.test(less) && !/verdes/.test(less), `with a coffee that has no green left the line says «${less}»`); await ev((id) => { delete DT.ledger.adj[id]; }, left.id); await ev(() => DT.setLang('en')); await wait(250); await ev(() => DT.setLang('es')); await wait(300);
      /* ---- drawings without a box, chosen with the copper line ---- */
      const plain = await ev(() => [...document.querySelectorAll('.f-t')].every((x) => { const c = getComputedStyle(x); return c.backgroundColor === 'rgba(0, 0, 0, 0)' && parseFloat(c.borderTopWidth) === 0 && !!x.querySelector('svg'); })); ok(plain, 'the drawings went back into boxes');
      await p.click('[data-f-toggle]'); await wait(400); await p.click('#dt-find-p [data-f-k="taste"][data-f-v="fruit"]'); await wait(200);
      const twin = await ev(() => { const x = document.querySelector('#dt-find-p [data-f-k="taste"][data-f-v="fruit"]'); const c = getComputedStyle(x.querySelector('.l-taste__i')); const a = getComputedStyle(x, '::after'); return { box: c.backgroundColor === 'rgba(0, 0, 0, 0)', line: a.transform === 'none' && a.height === '3px', h: x.getBoundingClientRect().height >= 44 }; }); ok(twin.box && twin.line && twin.h, `the flavours of the panel are not drawn as those of the page: ${JSON.stringify(twin)}`);
      await p.click('#dt-find-p [data-f-k="taste"][data-f-v="fruit"]'); await p.keyboard.press('Escape'); await wait(300); await ev(() => scrollTo(0, 0)); await wait(200);
      /* ---- farms that never move ---- */
      const place = () => ev(() => [...document.querySelectorAll('.d-row .d-c')].map((x) => `${x.querySelector('.d-c__t').textContent.trim()}@${Math.round(x.getBoundingClientRect().left)}`).join('|')); const p0 = await place();
      const all = await ev(() => [...document.querySelectorAll('[data-d-tile]')].map((x) => x.getAttribute('data-f-v')));
      for (const k of all) {
        await p.click(`[data-d-tile][data-f-v="${k}"]`); await wait(260);
        const s = await ev((v) => { const F = DT.idea.F; const fam = F.family[v]; const has = new Set(DT.lots.filter((l) => l.notes.en.some((n) => fam.some((x) => n.toLowerCase().includes(x)))).map((l) => l.grower)); const lit = [...document.querySelectorAll('.d-row button[data-i-farm]')].map((x) => x.getAttribute('data-i-farm')); const off = [...document.querySelectorAll('.d-row .is-out')]; const t = document.querySelector(`[data-d-tile][data-f-v="${v}"]`); const a = getComputedStyle(t, '::after');
          return { want: [...has].sort().join(), lit: lit.slice().sort().join(), off: off.length, total: DT.growers.length, dead: off.every((x) => x.tagName === 'SPAN' && x.getAttribute('aria-hidden') === 'true' && x.tabIndex < 0), line: a.transform === 'none' && parseFloat(a.height) === 3, blocks: document.querySelectorAll('[data-x-block]').length }; }, k);
        ok((await place()) === p0, `«${k}» moves the farms: ${await place()}`); ok(s.lit === s.want && s.dead && s.off === s.total - s.want.split(',').length && s.blocks === s.want.split(',').length && s.line, `«${k}» lights the wrong farms: ${JSON.stringify(s)}`);
        await p.click(`[data-d-tile][data-f-v="${k}"]`); await wait(200);
      }
      /* ---- the way back, on the page of a coffee and of a farm ---- */
      const back = (sel) => ev((q) => { const x = document.querySelector(q); const r = x.getBoundingClientRect(); const a = x.matches('a') ? x : x.querySelector('a'); const z = a.getBoundingClientRect(); const e = document.elementFromPoint(z.left + 30, z.top + z.height / 2); return { top: Math.round(r.top), h: Math.round(z.height), head: Math.round(DT.idea.headH()), hit: !!e && a.contains(e), left: Math.round(a.querySelector('span,svg').getBoundingClientRect().left), t: a.innerText.trim() }; }, sel);
      const stays = async (sel, what) => { for (const y of [700, 1600]) { await ev((v) => scrollTo(0, v), y); await wait(200); const r = await back(sel); ok(Math.abs(r.top - r.head) <= 2 && r.h >= 44 && r.hit && r.left >= 12, `${what}, at ${y}px the way back is not in sight: ${JSON.stringify(r)}`); } };
      const lot = await ev(() => document.querySelector('.l-card').getAttribute('data-lotcard')); const farm = await ev((x) => DT.lot(x).grower, lot);
      await p.click('.l-card'); await p.waitForSelector('.pp-pay'); await wait(400); await stays('.pdp__back', 'coffee');
      const heads = () => ev(() => [...document.querySelectorAll('#dt-main h1,#dt-main h2,#dt-main h3,#dt-main .banner-btn')].filter((x) => x.getClientRects().length && !x.closest('.dt-how')).map((x) => x.textContent.trim()).filter((x) => /\blotes?\b/i.test(x)));
      ok(!(await heads()).length, `headings of the coffee still say «lote»: ${await heads()}`); ok((await over()) <= 0, 'horizontal overflow on the coffee');
      /* going with the keyboard, nothing with the focus stays behind the header or the bar (upwards, the hard way) */
      const hid = async (what) => { await ev(() => scrollTo(0, 1500)); await wait(150); await ev(() => { const x = [...document.querySelectorAll('#dt-main a,#dt-main button')].filter((y) => y.getClientRects().length && y.getBoundingClientRect().top > 300 && !y.closest('.f-back,.pdp__back')); x[0].focus({ preventScroll: true }); }); const bad = []; for (let i = 0; i < 14; i++) { await p.keyboard.press('Shift+Tab'); await wait(40); const r = await ev(() => { const a = document.activeElement; if (!a || !a.closest('#dt-main') || a.closest('.f-back,.pdp__back')) return null; const z = document.querySelector('.f-back,.pdp__back').getBoundingClientRect(); const c = a.getBoundingClientRect(); return c.bottom <= z.bottom + 1 && c.bottom > 0 ? `${a.className || a.tagName} «${a.textContent.trim().slice(0, 24)}»` : null; }); if (r) bad.push(r); } ok(!bad.length, `${what}: the focus hides behind the way back: ${bad.slice(0, 4)}`); };
      await hid('coffee');
      const med = await ev(() => { scrollTo(0, 120); return new Promise((k) => setTimeout(() => { const m = document.querySelector('.pdp__media'); const z = document.querySelector('.pdp__back').getBoundingClientRect(); k(getComputedStyle(m).position === 'sticky' ? Math.round(m.getBoundingClientRect().top - z.bottom) : 99); }, 200)); }); if (!phone) ok(med >= 0, `the photo slides under the way back: ${med}px`);
      await ev(() => scrollTo(0, 1200)); await wait(150); await p.click('.pdp__back'); await p.waitForSelector('.a-words'); await wait(700); const at = await ev((x) => { const r = document.querySelector(`[data-x-block="${x}"]`).getBoundingClientRect(); return Math.round(r.top); }, farm); ok(at > -200 && at < h, `back from the coffee the farm is not in sight: ${at}`);
      await p.click(`[data-x-block="${farm}"] .l-go`); await p.waitForSelector('.f-back'); await wait(400); await stays('.f-back', 'farm'); ok(!(await heads()).length, `headings of the farm still say «lote»: ${await heads()}`); ok((await over()) <= 0, 'horizontal overflow on the farm'); await hid('farm');
      ok(await ev(() => [...document.querySelectorAll('.k-pg__back')].every((x) => !x.getClientRects().length)), 'the farm has two ways back'); ok(await ev(() => { const y = document.querySelector('#k-pg-j').previousElementSibling.getBoundingClientRect(); const t = document.querySelector('#k-pg-j').getBoundingClientRect(); return t.top - y.bottom >= 5; }), 'the label sits on the title of the farm notes');
      await p.click('.f-back__a'); await p.waitForSelector('.a-words'); await wait(400); ok(await ev(() => !!document.querySelector('[data-x-block]')), 'the way back from the farm does not return to the list');
      ok(!errs.length, `console: ${errs.slice(0, 3)}`);
    } catch (e) { fails++; checks++; out.push(`FAIL ${ID}@${w} stopped: ${String(e.message).split('\n')[0]}`); }
    await ctx.close();
  };
  await Promise.all(WIDTHS.map(run)); await b.close(); out.forEach((x) => console.log(x)); console.log(`${checks - fails}/${checks} checks passed (v87 · ${WIDTHS.join()} px)`); process.exit(fails ? 1 : 0);
})();
