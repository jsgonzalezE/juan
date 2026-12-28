// node hallazgos.js [parts=1,2,3,4] : one check for each defect that the independent review of E1 to E10 confirmed (25-12-2026), so none of them comes back.
// DT_BASE as in the other tests.
const { chromium } = require('playwright');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const PARTS = (process.argv[2] || '1,2,3,4').split(',').map(Number);
const ALL = ['v76', 'v77', 'v78', 'v79', 'v80', 'v81', 'v82', 'v83', 'v84', 'v85', 'v86', 'v87', 'v88', 'v89', 'v90', 'v91', 'v92'];
(async () => {
  const b = await chromium.launch(); let checks = 0; let fails = 0; const out = [];
  /* open(version, width, height, options) and a small box of tools around the page */
  const at = async (id, w, h, o, f) => {
    const phone = Math.min(w, h) < 500; const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: phone, hasTouch: phone, reducedMotion: 'reduce' }); const p = await ctx.newPage(); p.setDefaultTimeout(6000);
    const tag = `${id}@${w}x${h}${o.n ? `·${o.n}` : ''}${o.en ? '·en' : ''}`; const ok = (c, m) => { checks++; if (!c) { fails++; out.push(`FAIL ${tag} ${m}`); } };
    const wait = (t = 200) => p.waitForTimeout(t);
    const t = { p, ok, wait, ev: (g, a) => p.evaluate(g, a),
      to: async (i, d = 190) => { await p.evaluate(([k, dd]) => { const x = document.querySelectorAll('[data-x-block]')[k]; scrollTo(0, x.getBoundingClientRect().top + scrollY - dd); }, [i, d]); await wait(); },
      find: async () => { await p.evaluate(() => [...document.querySelectorAll('[data-x-find],[data-f-toggle]')].filter((x) => { const r = x.getBoundingClientRect(); return r.width > 1 && getComputedStyle(x).visibility !== 'hidden'; }).sort((a, z) => Math.abs(a.getBoundingClientRect().top - 200) - Math.abs(z.getBoundingClientRect().top - 200))[0].click()); await wait(); },
      set: async (flt, q = '') => { await p.evaluate(([f, s]) => { DT.keep('q', s); DT.keep('flt', Object.assign(DT.idea.F.f(), f)); DT.setLang(DT.lang); }, [flt, q]); await wait(300); },
      cur: () => p.evaluate(() => [...document.querySelectorAll('[data-x-chip][aria-current]')].map((c) => c.getAttribute('data-i-farm'))),
      seen: (q) => p.evaluate((s) => { const x = [...document.querySelectorAll(s)].find((y) => y.getClientRects().length); if (!x) return 0; const r = x.getBoundingClientRect(); const v = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)); return v / r.height; }, q) };
    try {
      await p.goto(BASE); await p.evaluate((n) => { sessionStorage.clear(); if (n) sessionStorage.setItem('dt:scale', String(n)); }, o.n || 0);
      await p.goto(`${BASE}#${id}-${o.en ? 'en' : 'es'}`); await p.reload(); await p.waitForSelector('[data-x-block]'); if (!o.vb) await p.addStyleTag({ content: '.vb{display:none!important}' }); await p.evaluate(() => dispatchEvent(new Event('resize'))); await wait(250);
      await f(t);
    } catch (e) { ok(false, `stopped: ${String(e.message).split('\n')[0]}`); }
    await ctx.close();
  };
  const J = [];
  if (PARTS.includes(1)) for (const id of ALL) for (const [w, h] of [[390, 844], [1280, 900]]) {
    J.push([id, w, h, {}, async ({ p, ok, ev, to, find, wait, set }) => {
      /* the panel closed with the X, not with its button: the results come into view */
      if (id === 'v81') { await p.click('[data-e5-all]'); await wait(); } await to(4); await find(); await ev(() => document.querySelector('.l-sheet [data-f-k=taste][data-f-v=flower]').click()); await wait();
      await ev(() => document.querySelector('.l-sheet [data-k-fclose]:not([data-k-fdone])').click()); await wait(300);
      ok(await ev(() => { const r = document.querySelector('[data-x-block]').getBoundingClientRect(); return r.top > 60 && r.top < innerHeight - 40; }), 'closing the filters with the X leaves the results out of sight');
      /* "see all" of one farm shows its other coffees and does not change what the search found */
      const n = () => ev(() => { const x = document.querySelector('[data-e2-ans]') || document.querySelector('[data-f-count]'); return x.textContent.match(/\d+(?= caf)/)[0]; });
      const a = await n(); if (await p.$('[data-f-full]')) { await ev(() => document.querySelector('[data-f-full]').click()); await wait(); ok((await n()) === a, `"Ver todos" changes the count from ${a} to ${await n()}`); }
      /* nothing found: no label over an empty space */
      await set({ taste: [] }, 'zzzz'); ok(await ev(() => { const o = document.querySelector('[data-e-ov1]'); return !o || !o.getClientRects().length || !!document.querySelector('[data-x-idx]').firstElementChild; }), 'with no results the label stays over nothing');
      await set({}, '');
      /* the count is there for a screen reader before the first search */
      ok(await ev(() => getComputedStyle(document.querySelector('[data-f-count]')).display !== 'none'), 'the live count is not there until the first search');
      /* (v91 has no row of farms at all) */
      if (w >= 768 && !['v83', 'v91'].includes(id)) { let two = 0; for (let y = 0; y < 900; y += 14) { const r = await ev((d) => { const s = document.querySelector('#x-farms').getBoundingClientRect().top + scrollY; scrollTo(0, s + d); return new Promise((q) => requestAnimationFrame(() => requestAnimationFrame(() => { const m = document.querySelector('[data-x-mini]'); const ix = document.querySelector('[data-x-idx]'); const row = (ix.querySelector('.d-row') || ix).getBoundingClientRect(); q(m.classList.contains('is-shown') && row.bottom > m.getBoundingClientRect().bottom + 12 ? 1 : 0); }))); }, y); two += r; } ok(!two, `two rows of farms at once in ${two} places`); }
    }]);
    if (w === 390) J.push([id, w, h, {}, async ({ p, ok, ev, to, wait }) => {
      /* the bar's list of farms closes when the view changes and when the keyboard leaves it */
      await to(2); await ev(() => document.querySelector('[data-d-pick]').click()); await wait(); ok(await ev(() => !document.querySelector('[data-d-menu]').hidden), 'the list of the bar does not open');
      await ev(() => document.querySelector('[data-d-tabs] [data-i-view=grower]').click()); await wait(300); ok(await ev(() => document.querySelector('[data-d-menu]').hidden), 'the list of the bar stays open after changing the view');
      await ev(() => document.querySelector('[data-d-pick]').click()); await wait(); await ev(() => { [...document.querySelectorAll('[data-d-menu] button')].pop().focus(); document.querySelector('[data-x-block] a').focus({ preventScroll: true }); }); await wait(); ok(await ev(() => document.querySelector('[data-d-menu]').hidden), 'the list of the bar stays open when the keyboard leaves it');
      /* the panel keeps the focus also backwards from its title */
      await ev(() => document.querySelector('[data-f-toggle]').click()); await wait(); await p.keyboard.press('Shift+Tab'); ok(await ev(() => !!document.activeElement.closest('#dt-find-p')), 'Shift+Tab leaves the panel of filters');
    }]);
    J.push([id, w, h, { en: 1 }, async ({ p, ok, ev, wait }) => { await p.click('.l-find [data-i-view=grower]'); await wait(); ok(await ev(() => !/\b(Family\s+)?(Mirador|Esperanza)\b/.test([...document.querySelectorAll('[data-x-idx] .d-c__t')].map((x) => x.textContent).filter((x) => !/(El Mirador|La Esperanza)/.test(x)).join('|'))), 'in English a grower loses part of the name'); }]);
    /* going back with the keyboard, what has the focus is never covered */
    J.push([id, w, h, {}, async ({ p, ok, ev }) => {
      await ev(() => { const a = [...document.querySelectorAll('[data-x-list] a')].pop(); a.focus(); }); let hid = 0; for (let i = 0; i < 14; i++) { await p.keyboard.press('Shift+Tab'); await p.waitForTimeout(40); hid += await ev(() => { const a = document.activeElement; if (!a.closest('[data-x-list]')) return 0; const r = a.getBoundingClientRect(); const x = document.elementFromPoint(Math.min(innerWidth - 2, r.left + r.width / 2), Math.max(0, Math.min(innerHeight - 1, r.top + r.height / 2))); return x && (a.contains(x) || x.contains(a)) ? 0 : 1; }); } ok(!hid, `${hid} of 14 stops of the keyboard are covered`); }]);
  }
  if (PARTS.includes(2)) {
    /* a search on: the farm you tap is the one marked */
    for (const [id, w, h] of [['v83', 1440, 900], ['v82', 1440, 1000], ['v82', 1920, 1080], ['v76', 820, 1180], ['v80', 1280, 900], ['v85', 820, 1180], ['v86', 820, 1180]]) J.push([id, w, h, {}, async ({ ok, ev, set, wait }) => {
      await set({ taste: ['choco'] }); const ids = await ev(() => [...document.querySelectorAll('[data-x-idx] button[data-i-farm]')].map((x) => x.getAttribute('data-i-farm')));
      for (const g of ids.slice(0, -1)) { await ev((x) => document.querySelector(`[data-x-idx] button[data-i-farm="${x}"]`).click(), g); await wait(260); const c = await ev(() => document.querySelector('[data-d-menu] [aria-current]').getAttribute('data-i-farm')); const reach = await ev((x) => { const r = document.querySelector(`#x-f-${x}`).getBoundingClientRect(); return r.top < 240; }, g); if (reach) ok(c === g, `you tap ${g} and ${c} is marked`); }
    }]);
    /* changing the view from the bar keeps the farm being read */
    J.push(['v82', 1280, 900, {}, async ({ p, ok, ev, wait }) => {
      let bad = 0; await p.click('.l-find [data-i-view=grower]'); await wait(); for (const d of [-90, 0, 60, 130]) for (const i of [1, 2, 3]) { await ev(([k, dd]) => { const x = document.querySelectorAll('[data-x-block]')[k]; scrollTo(0, x.getBoundingClientRect().top + scrollY + dd); }, [i, d]); await wait(120);
        const a = await ev(() => document.querySelector('[data-d-menu] [aria-current]').getAttribute('data-i-farm')); const v = await ev(() => { const x = document.querySelector('[data-d-tabs] [aria-pressed=false]'); x.click(); return 1; }); await wait(160); const c = await ev(() => document.querySelector('[data-d-menu] [aria-current]').getAttribute('data-i-farm')); if (v && a !== c) bad++; } ok(!bad, `changing the view skips to another farm ${bad} times`); }]);
    /* E5 */
    for (const [w, h] of [[390, 844], [1280, 900]]) J.push(['v81', w, h, {}, async ({ p, ok, ev, to, wait }) => {
      await p.click('.e5-b'); await ev(() => scrollTo(0, 0)); await wait(); await ev(() => document.querySelector('a[href="#dt-lots"]').click()); await wait(300); ok((await ev(() => scrollY)) > 200, 'with the farms closed, "Ver los cafés" does nothing');
      await to(4, 400); await ev(() => document.querySelector('#x-f-los-naranjos .e5-b').click()); await wait(); await ev(() => scrollBy(0, 190)); await wait(); const c = await ev(() => document.querySelector('[data-d-menu] [aria-current]').getAttribute('data-i-farm')); ok(c === 'los-naranjos', `reading Los Naranjos the bar says ${c}`); }]);
    /* E4: the two farms of the row are marked; the one you go to is marked alone, at once */
    J.push(['v80', 1280, 900, {}, async ({ ok, ev, to, cur, wait }) => {
      await to(2, 160); ok((await cur()).join() === 'el-mirador,la-esperanza', `the row being read marks ${await cur()}`);
      for (const g of ['el-mirador', 'la-esperanza', 'el-mirador']) { await ev((x) => document.querySelector(`[data-x-chip][data-i-farm="${x}"]`).click(), g); await wait(); ok((await cur()).join() === g, `you tap ${g} and the bar marks ${await cur()}`); } }]);
    for (const w of [768, 1280]) J.push(['v80', w, 900, {}, async ({ ok, ev, set }) => { await set({ taste: ['choco'] }); const n = await ev(() => { const r = [...document.querySelectorAll('.x-farm')]; const l = r[r.length - 1].getBoundingClientRect(); const o = document.querySelector('[data-x-list]').getBoundingClientRect(); return r.length % 2 ? Math.round(l.width / o.width * 100) : 100; }); ok(n > 90, `the last card alone takes ${n} % of the width`); }]);
  }
  if (PARTS.includes(3)) {
    /* E3 */
    for (const [w, h] of [[360, 640], [375, 667], [390, 664], [1280, 720]]) J.push(['v79', w, h, {}, async ({ p, ok, ev, wait, seen }) => {
      if (w > 700) await ev(() => { const x = document.querySelector('.e3-s').getBoundingClientRect(); scrollTo(0, x.bottom + scrollY - innerHeight + 30); }); await p.click('[data-e3=taste]'); await wait(300); ok((await seen('.e3-m:not([hidden])')) > 0.97, 'the choices open out of sight');
      const last = await p.$$('.e3-m:not([hidden]) button'); await last[last.length - 1].focus(); await p.keyboard.press('Tab'); await wait(); ok(!(await p.$('.e3-m:not([hidden])')), 'the choices stay open when the keyboard leaves them');
      ok(await ev(() => /sabor/.test(document.querySelector('[data-e3=taste]').textContent) && /precio/.test(document.querySelector('[data-e3=max]').textContent)), 'the words of the sentence do not say what they choose');
      if (w < 700) { const r = await ev(() => { const a = document.querySelector('[data-e3=taste]').getBoundingClientRect(); const z = document.querySelector('[data-e3=max]').getBoundingClientRect(); return z.top - a.bottom; }); ok(r >= -1, `the two words overlap ${-r} px`); } }]);
    J.push(['v79', 844, 390, {}, async ({ p, ok, wait }) => { await p.click('[data-e3=taste]'); await wait(); await p.setViewportSize({ width: 844, height: 340 }); await wait(); ok(!!(await p.$('.e3-m:not([hidden])')), 'the choices close when only the height changes'); await p.setViewportSize({ width: 390, height: 844 }); await wait(); ok(!(await p.$('.e3-m:not([hidden])')), 'the choices stay open after turning the phone'); }]);
    J.push(['v79', 390, 844, {}, async ({ p, ok, ev, set, wait }) => { await set({ taste: ['choco', 'fruit'] }); await p.click('[data-e3=taste]'); await wait(); await p.click('.e3-o[data-f-v=choco]'); await wait(); ok((await ev(() => DT.idea.F.f().taste.join())) === 'choco', 'with two flavours, tapping one removes it'); }]);
    /* E2 */
    J.push(['v78', 390, 844, {}, async ({ p, ok, ev, set }) => { await set({}, 'kenia'); const a = await p.textContent('[data-e2-ans]'); ok(/otra palabra/.test(a), `it suggests what cannot be done: ${a}`); await set({ taste: ['flower'] }, ''); ok(/desde US\$/.test(await ev(() => document.querySelector('[data-f-count]').textContent)), 'the price of the answer is not read aloud'); }]);
    /* E8 and E9 */
    for (const id of ['v84', 'v85']) J.push([id, 390, 844, {}, async ({ ok, ev, set }) => {
      await set({ taste: ['flower'] }); const r = await ev(() => [...document.querySelectorAll('.is-out')].map((x) => { const t = x.querySelector('.d-c__t,b'); const c = getComputedStyle(t).color.match(/[\d.]+/g).map(Number); let o = 1; for (let y = t; y && y !== x.parentElement; y = y.parentElement) o *= +getComputedStyle(y).opacity; return { t: x.textContent, l: (c[0] + c[1] + c[2]) / 3, o }; }));
      ok(r.length > 0 && r.every((x) => x.o > 0.95 && x.l < 125), `the farms out of the search can hardly be read: ${JSON.stringify(r[0])}`); ok(r.every((x) => !/hoy no hay/.test(x.t)), 'a farm with coffee says that it has none today');
      await set({ taste: [] }, 'zzzz'); ok(await ev(() => document.querySelectorAll('.is-out').length === 5), 'with nothing found the farms disappear'); }]);
    for (const w of [320, 340]) J.push(['v84', w, 568, {}, async ({ p, ok, ev, wait }) => { await p.click('.l-find [data-i-view=grower]'); await wait(); ok(await ev(() => document.querySelector('.e8-u').getBoundingClientRect().right <= innerWidth - 8), 'the words about the altitude leave the screen'); ok(await ev(() => { const r = [...document.querySelectorAll('.e8 .d-c__t')].map((x) => { const g = document.createRange(); g.selectNodeContents(x); return g.getBoundingClientRect(); }); return r.slice(1).every((x, i) => x.left >= r[i].right + 2); }), 'two names run together'); }]);
    for (const [w, h] of [[390, 844], [1280, 720]]) J.push(['v84', w, h, { n: 50 }, async ({ ok, ev, set }) => { await set({}, 'Miraflores · prueba 3'); const r = await ev(() => { const m = document.querySelector('.e8-m').getBoundingClientRect(); const e = document.querySelector('.e8').getBoundingClientRect(); return m.width / e.width; }); ok(r > 0.98, `with one farm the mountain fills ${Math.round(r * 100)} % of its row`); }]);
    for (const id of ['v84', 'v85']) J.push([id, 1280, 900, { n: 50 }, async ({ ok, ev }) => { const r = await ev(() => { const x = document.querySelectorAll('[data-x-idx] button[data-i-farm]')[1]; x.focus({ focusVisible: true }); const a = x.getBoundingClientRect(); const row = x.parentElement.getBoundingClientRect(); const c = getComputedStyle(x); const o = Math.max(0, parseFloat(c.outlineOffset) + parseFloat(c.outlineWidth)); return Math.min(a.top - o - row.top, row.bottom - a.bottom - o); }); ok(r >= -0.5, `the outline of the focus is cut by ${-r} px`); }]);
    /* E10 with the phone lying down */
    J.push(['v86', 844, 390, {}, async ({ ok, ev }) => { ok(await ev(() => { const x = document.querySelector('.e10 .x-cover'); scrollTo(0, x.getBoundingClientRect().top + scrollY - 150); return document.querySelector('.e10 .x-farm .dt-title').getBoundingClientRect().bottom <= innerHeight; }), 'the name of the farm does not fit under its photo'); }]);
  }
  if (PARTS.includes(4)) {
    /* E7 */
    for (const [w, h, n] of [[1440, 900, 5], [1280, 720, 5], [1440, 900, 50]]) J.push(['v83', w, h, { n: n > 5 ? n : 0 }, async ({ p, ok, ev, to, wait }) => {
      for (const i of [2, 4]) { await to(i, 120); await ev(() => document.querySelector('.e-pill[data-f-v=flower]').click()); await wait(260); ok(await ev(() => { const r = document.querySelector('[data-x-block]').getBoundingClientRect(); return r.top > 60 && r.top < 200; }), `a flavour tapped from farm ${i + 1} leaves the results out of sight`); await ev(() => document.querySelector('.e-pill[data-f-v=flower]').click()); await wait(260); }
      await ev(() => scrollTo(0, 0)); await wait(); const y = await ev(() => scrollY); await ev(() => document.querySelector('.e-pill[data-f-v=flower]').click()); await wait(); ok((await ev(() => scrollY)) === y, 'a flavour tapped at the top moves the page'); }]);
    for (const [w, h] of [[1280, 720], [1024, 768], [1366, 768], [1366, 657], [1440, 800], [1440, 840], [1440, 861], [1440, 900]]) for (const en of [0, 1]) J.push(['v83', w, h, { en }, async ({ ok, ev, to }) => { await to(1, 110); const r = await ev(() => { const c = document.querySelector('.x-pick').getBoundingClientRect(); const x = document.querySelector('.e-flt').getBoundingClientRect(); return Math.round(Math.min(c.bottom, innerHeight) - x.bottom); }); ok(r >= 0, `the search button of the column is cut by ${-r} px`); }]);
    /* E7 keeps its bar on a phone on its side: its list closes when the phone turns */
    for (const id of ['v76', 'v83', 'v85']) J.push([id, 390, 844, {}, async ({ p, ok, ev, to, wait }) => { await to(2, 150); await ev(() => document.querySelector('[data-d-pick]').click()); await wait(); const open = () => ev(() => { const m = document.querySelector('[data-d-menu]'); return !!m && !m.hidden; }); ok(await open(), 'the list of farms of the bar does not open'); await p.setViewportSize({ width: 390, height: 780 }); await wait(); ok(await open(), 'the list closes when only the height changes'); await p.setViewportSize({ width: 844, height: 390 }); await wait(300); ok(!(await open()), 'the list of farms stays open after turning the phone'); }]);
    /* with the bar of versions in sight, the bar of E7 sits higher: what the keyboard reaches is still above it */
    for (const [w, h] of [[390, 664], [768, 1024], [820, 1100]]) J.push(['v83', w, h, { vb: 1 }, async ({ p, ok, ev, to, wait }) => { await to(1, 200); await ev(() => document.querySelectorAll('[data-x-block]')[1].querySelector('a,button').focus({ preventScroll: true })); let n = 0; const bad = [];
      for (let i = 0; i < 26; i++) { await p.keyboard.press('Tab'); await wait(60); const r = await ev(() => { const a = document.activeElement; if (!a || !a.closest('[data-x-list]')) return null; const m = document.querySelector('[data-x-mini].is-shown'); if (!m) return { over: 0 }; const x = a.getBoundingClientRect(); return { over: Math.round(x.bottom - m.getBoundingClientRect().top), t: a.textContent.trim().slice(0, 30) }; }); if (!r) continue; n++; if (r.over > 0) bad.push(`${r.t} ${r.over}`); }
      ok(n > 5 && !bad.length, `the bar covers what the keyboard reaches (${n} seen): ${bad.slice(0, 3).join(' | ')}`); }]);
    J.push(['v83', 844, 390, {}, async ({ ok, ev, to, wait }) => { await to(2, 150); await ev(() => document.querySelector('[data-d-pick]').click()); await wait(); await ev(() => { document.querySelector('[data-d-menu]').scrollTop = 0; }); ok(await ev(() => { const r = document.querySelector('[data-d-menu] button').getBoundingClientRect(); const x = document.elementFromPoint(r.left + 40, r.top + 8); return !!x && !!x.closest('[data-d-menu]'); }), 'the first farm of the list is behind the header'); }]);
    /* the portraits on a wide band: the photo is 2:3 and both faces go from 8 % to 44 % of its height */
    for (const id of ['v81', 'v83']) for (const w of [1024, 1280]) J.push([id, w, 800, {}, async ({ p, ok, ev, wait }) => { await p.click('.l-find [data-i-view=grower]'); await wait(300);
      const r = await ev(() => { const i = document.querySelector('[data-x-block] .is-who>img'); const b = i.getBoundingClientRect(); const s = Math.max(b.width / i.naturalWidth, b.height / i.naturalHeight); const H = i.naturalHeight * s; const y = parseFloat(getComputedStyle(i).objectPosition.split(' ')[1]) / 100; const top = (H - b.height) * y; return [top / H, (top + b.height) / H]; }); ok(r[0] < 0.17 && r[1] > 0.415, `the portrait shows from ${Math.round(r[0] * 100)} to ${Math.round(r[1] * 100)} % of the photo`); }]);
    /* text enlarged by 30 % on a phone: no name is cut and no button leaves the screen */
    for (const id of ['v76', 'v77', 'v78', 'v80', 'v81', 'v82', 'v84', 'v85']) J.push([id, 390, 844, {}, async ({ ok, ev, wait }) => {
      await ev(() => { const l = [...document.querySelectorAll('#x-farms *,#x-all *')].map((x) => { const c = getComputedStyle(x); return [x, parseFloat(c.fontSize) * 1.3, parseFloat(c.lineHeight) * 1.3]; }); l.forEach(([x, f, h]) => { x.style.fontSize = `${f}px`; if (h) x.style.lineHeight = `${h}px`; }); }); await wait();
      const r = await ev(() => { const o = [...document.querySelectorAll('.l-find .d-cmp,.l-find .e-flt,.l-find [data-i-view]')].filter((x) => x.getBoundingClientRect().right > innerWidth + 1).map((x) => x.textContent.trim()); const c = [...document.querySelectorAll('.e5-b,.e9-p')].filter((x) => x.querySelector('b').getBoundingClientRect().top < x.getBoundingClientRect().top).map((x) => x.textContent.trim().slice(0, 24)); return o.concat(c); }); ok(!r.length, `with bigger text it is cut or off screen: ${r.join(' · ')}`); }]);
  }
  let k = 0; await Promise.all(Array.from({ length: 4 }, async () => { while (k < J.length) await at(...J[k++]); }));
  await b.close(); out.forEach((x) => console.log(x)); console.log(`${checks - fails}/${checks} checks passed (review of E1 to E10 · parts ${PARTS.join(',')})`); process.exit(fails ? 1 : 0);
})();
