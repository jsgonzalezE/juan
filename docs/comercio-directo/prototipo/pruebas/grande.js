/* Check for the forms built on DT.grande (4.16-4.20, v66-v70).
   node grande.js <id>[,<id>…] [widths=320,360,390,768,1024,1440]
   Each width runs in its own page (up to 4 at once), in Spanish, reduced motion; phones with touch. Checks:
     load     no page or console errors, nothing scrolls sideways; on phones text >= 11 px and targets >= 40 px
     tools    each tool the form offers opens the one panel [data-h-panel=k] above the version bar, with the focus inside,
              nothing sticking out, and the page locked (unless it unfolds in the page); Escape closes it and the focus goes
              to something visible; its ✕ closes it; the dim closes it
     menu     where there is a list of tools: arrows move in it, Escape and a click outside close it
     suggest  (v67) the list opens with the field, offers farms and tools, narrows with the words, arrows reach it and
              Escape closes it; a word that finds only a tool leaves the farms in place
     strip    hidden above the lots, one thin line (<= 56 px) while you read them; a farm tapped in it lands uncovered; its
              magnifier brings the search back
     search   words narrow the farms (in v67 Escape clears them too); the sort (computers) changes the order and says so
     compare  no pill until a lot is ticked; two ticks count 2; the panel shows both and the pill hides; a 4th is refused;
              back from a lot opened in the panel opens it again
     fincas   with 50 farms, «Ver todas» lists them and the last one lands; the photos stay a short row, not a wall
   Exit 1 on any FAIL. */
const { chromium } = require('playwright');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const IDS = (process.argv[2] || 'v66,v67,v68,v69,v70').split(','); const WIDTHS = (process.argv[3] || '320,360,390,768,1024,1440').split(',').map(Number);
const vis = `(e) => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden'`;
let n = 0; let bad = 0; const out = [];

async function run(b, ID, w) {
  const phone = w < 768; const H = phone ? 844 : 900;
  const ok = (c, what, why) => { n++; if (!c) { bad++; out.push(`FAIL ${ID}@${w} ${what}: ${why}`); } return !!c; };
  const open = async (scale) => {
    const ctx = await b.newContext({ viewport: { width: w, height: H }, isMobile: phone, hasTouch: phone, reducedMotion: 'reduce' });
    const p = await ctx.newPage(); p.setDefaultTimeout(6000); const errs = [];
    p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    if (scale) await p.addInitScript((s) => sessionStorage.setItem('dt:scale', String(s)), scale);
    await p.goto(`${BASE}#${ID}-es`, { waitUntil: 'load' }); await p.waitForSelector('[data-f-q]'); await p.waitForTimeout(500); return { ctx, p, errs };
  };
  const step = async (what, fn) => { try { await fn(); } catch (e) { ok(false, what, e.message.split('\n')[0]); } };
  const locked = (p) => p.evaluate(() => getComputedStyle(document.documentElement).overflowY === 'hidden');
  const st = (p, k) => p.evaluate((k) => {
    const el = document.querySelector(`[data-h-panel="${k}"]`); if (!el || el.hidden || !el.getClientRects().length) return { shown: false }; const r = el.getBoundingClientRect(); const v = document.querySelector('.vb').getBoundingClientRect().top;
    const outside = [...el.querySelectorAll('*')].filter((x) => { const q = x.getBoundingClientRect(); if (!x.getClientRects().length || q.width < 2 || (q.right <= r.right + 1 && q.left >= r.left - 1)) return false; for (let a = x.parentElement; a && a !== el; a = a.parentElement) { if (a.matches('.h-scroll')) break; if (getComputedStyle(a).overflowX !== 'visible') return false; } return true; }).map((x) => String(x.className || x.tagName)).slice(0, 3);
    return { shown: true, inline: el.classList.contains('is-inline'), top: r.top, bottom: r.bottom, left: r.left, right: r.right, vb: v, focus: el.contains(document.activeElement), outside, title: !!el.querySelector(`#h-t-${k}`), over: document.documentElement.scrollWidth - innerWidth };
  }, k);
  const small = (p, sel) => p.evaluate((sel) => {
    const o = { small: [], tiny: [] };
    document.querySelectorAll(sel).forEach((root) => {
      root.querySelectorAll('button,select,summary,a.g-all,input:not([type=hidden]),.h-cbox').forEach((e) => {
        if (!e.getClientRects().length || getComputedStyle(e).visibility === 'hidden') return; const l = e.closest('label') || e; let { width: x, height: y } = l.getBoundingClientRect(); if (x < 2 || y < 2) return;
        for (const s of ['::before', '::after']) { const c = getComputedStyle(l, s); if (c.content !== 'none' && c.position === 'absolute') { x = Math.max(x, parseFloat(c.width) || 0); y = Math.max(y, parseFloat(c.height) || 0); } }
        if (x < 40 || y < 40) o.small.push(`«${(e.getAttribute('aria-label') || e.textContent || e.className).trim().slice(0, 24)}» ${Math.round(x)}x${Math.round(y)}`);
      });
      root.querySelectorAll('*').forEach((e) => { if (![...e.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()) || !e.getClientRects().length || e.closest('.dt-sr')) return; const f = parseFloat(getComputedStyle(e).fontSize); if (f < 11) o.tiny.push(`«${e.textContent.trim().slice(0, 24)}» ${f}px`); });
    }); return { small: [...new Set(o.small)], tiny: [...new Set(o.tiny)] };
  }, sel);
  const size = async (p, what, sel) => { if (!phone) return; const r = await small(p, sel); ok(!r.small.length, what, `targets under 40px: ${r.small.slice(0, 4).join('; ')}`); ok(!r.tiny.length, what, `text under 11px: ${r.tiny.slice(0, 4).join('; ')}`); };
  /* taps the way to tool k: a visible button of its own, the list of tools, or the suggestions */
  const reach = async (p, k) => {
    const direct = await p.evaluateHandle(([k, vis]) => [...document.querySelectorAll(`[data-h-open="${k}"]`)].find((e) => eval(vis)(e) && !e.closest('[data-x-mini],[data-g-cmp]')) || null, [k, vis]);
    if (direct.asElement()) { await direct.asElement().click(); return 'button'; }
    const menu = await p.$('.dt-tools [data-g-menu]'); if (menu) { await menu.click(); await p.click(`.g-mi[data-h-open="${k}"]`); return 'menu'; }
    if (await p.$('[data-g-sug]') && k !== 'fincas') { await p.click('[data-f-q]'); await p.waitForTimeout(150); await p.click(`[data-g-sug] [data-h-open="${k}"]`); return 'suggestions'; }
    return '';
  };
  const seenFocus = (p) => p.evaluate((vis) => { const a = document.activeElement; return a && a !== document.body && eval(vis)(a) && !!a.closest('#dt-main') ? '' : (a ? a.className || a.tagName : 'nothing'); }, vis);

  let { ctx, p, errs } = await open();
  await step('load', async () => {
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'load', 'the page scrolls sideways'); await size(p, 'load', '#x-farms,#x-all,.g-end');
    ok(await p.evaluate(() => document.querySelector('[data-g-cmp]').hidden), 'load', 'the pill «Comparar» shows with nothing chosen');
  });
  const found = [];
  for (const k of ['comparar', 'encuentra', 'escanea', 'diario', 'receta', 'comprar', 'fincas']) await step(`tool ${k}`, async () => {
    const what = `tool ${k}`; const via = await reach(p, k); if (!via) return; found.push(k); await p.waitForTimeout(250);
    let s = await st(p, k); if (!ok(s.shown, what, `did not open (${via})`)) { await p.keyboard.press('Escape'); return; }
    ok(s.focus, what, 'the focus is not inside'); ok(s.title, what, 'no heading'); ok(!s.outside.length, what, `sticks out: ${s.outside.join(', ')}`); ok(s.over <= 0, what, `the page scrolls sideways by ${s.over}px`);
    ok(s.inline || (s.top >= -1 && s.bottom <= s.vb + 1 && s.left >= -1 && s.right <= w + 1), what, `not inside the screen: ${JSON.stringify(s)}`); ok(s.inline || await locked(p), what, 'the page behind still scrolls');
    await size(p, what, `[data-h-panel="${k}"]`);
    await p.keyboard.press('Escape'); await p.waitForTimeout(150); ok(!(await st(p, k)).shown, what, 'Escape did not close it'); ok(!(await locked(p)), what, 'the page stays locked'); const f = await seenFocus(p); ok(!f, what, `the focus went to ${f}`);
    ok(await p.evaluate(() => { const e = document.querySelector('[data-g-sug]'); return !e || e.hidden; }), what, 'the suggestions opened again');
    await reach(p, k); await p.waitForTimeout(150); await p.click(`[data-h-panel="${k}"] [data-h-close]`); await p.waitForTimeout(120); ok(!(await st(p, k)).shown, what, 'its ✕ did not close it');
    await reach(p, k); await p.waitForTimeout(150); s = await st(p, k); if (!s.inline) { await p.mouse.click(phone ? w / 2 : 20, phone ? 12 : 400); await p.waitForTimeout(120); ok(!(await st(p, k)).shown, what, 'the dim did not close it'); } else await p.keyboard.press('Escape');
  });
  ok(found.length >= (ID === 'v70' ? 5 : 6), 'tools', `only ${found.join(', ')} can be reached`);
  if (await p.$('.dt-tools [data-g-menu]')) await step('menu', async () => {
    const shown = () => p.evaluate(() => !document.querySelector('[data-g-menup]').hidden); const at = () => p.evaluate(() => [...document.querySelectorAll('.g-mi')].indexOf(document.activeElement));
    await p.click('.dt-tools [data-g-menu]'); await p.waitForTimeout(150); ok(await shown() && await at() === 0, 'menu', 'it did not open on its first tool');
    const r = await p.evaluate(() => { const q = document.querySelector('[data-g-menup]').getBoundingClientRect(); return { l: q.left, r: q.right, t: q.top, b: q.bottom, vb: document.querySelector('.vb').getBoundingClientRect().top }; }); ok(r.l >= 0 && r.r <= w && r.t >= 0 && r.b <= r.vb + 1, 'menu', `out of the screen ${JSON.stringify(r)}`);
    await size(p, 'menu', '[data-g-menup]'); await p.keyboard.press('ArrowDown'); ok(await at() === 1, 'menu', 'the arrow does not move'); await p.keyboard.press('Escape'); ok(!(await shown()), 'menu', 'Escape did not close it'); ok(await p.evaluate(() => document.activeElement.matches('[data-g-menu]')), 'menu', 'the focus did not go back to its button');
    await p.click('.dt-tools [data-g-menu]'); await p.waitForTimeout(100); await p.mouse.click(phone ? w / 2 : 20, phone ? 12 : 420); await p.waitForTimeout(100); ok(!(await shown()) && !(await locked(p)), 'menu', 'a click outside did not close it');
  });
  if (await p.$('[data-g-sug]')) await step('suggest', async () => {
    const S = () => p.evaluate(() => { const e = document.querySelector('[data-g-sug]'); const r = e.getBoundingClientRect(); return { on: !e.hidden, farms: e.querySelectorAll('[data-i-farm]').length, lots: e.querySelectorAll('[data-dt-lot]').length, tools: [...e.querySelectorAll('[data-h-open]')].map((x) => x.getAttribute('data-h-open')), b: r.bottom, vb: document.querySelector('.vb').getBoundingClientRect().top, in: e.contains(document.activeElement) }; });
    await p.click('[data-f-q]'); await p.waitForTimeout(200); let s = await S(); ok(s.on && s.farms === 5 && s.tools.length === 6, 'suggest', `it opened with ${JSON.stringify(s)}`); ok(s.b <= s.vb, 'suggest', 'it goes under the version bar'); await size(p, 'suggest', '[data-g-sug]');
    await p.keyboard.type('caturra'); await p.waitForTimeout(400); s = await S(); ok(s.on && s.lots > 0 && s.b <= s.vb, 'suggest', `«caturra» shows ${s.lots} coffees`);
    await p.keyboard.press('ArrowDown'); ok((await S()).in, 'suggest', 'the arrow does not enter it'); await p.keyboard.press('Escape'); await p.waitForTimeout(80); s = await S(); ok(!s.on, 'suggest', 'Escape did not close it'); ok(await p.evaluate(() => document.activeElement.matches('[data-f-q]')), 'suggest', 'the focus left the field');
    await p.fill('[data-f-q]', 'receta'); await p.waitForTimeout(400); s = await S(); ok(s.tools.includes('receta'), 'suggest', '«receta» does not find the recipe'); await p.click('[data-g-sug] [data-h-open="receta"]'); await p.waitForTimeout(200); ok((await st(p, 'receta')).shown, 'suggest', 'the recipe did not open'); ok(await p.evaluate(() => document.querySelectorAll('[data-x-block]').length > 0), 'suggest', 'the farms are gone behind the recipe'); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  });
  await step('search', async () => {
    const q = async (t) => { await p.fill('[data-f-q]', t); await p.waitForTimeout(400); return p.evaluate(() => document.querySelectorAll('[data-x-block]').length); };
    const all = await q(''); const some = await q('acevedo'); ok(some > 0 && some < all, 'search', `«acevedo» leaves ${some} of ${all}`); ok(await p.evaluate(() => { const e = document.querySelector('[data-f-sum]'); return e.getClientRects().length > 0; }), 'search', 'no summary of the search'); ok(await q('') === all, 'search', 'clearing does not bring all back'); await p.keyboard.press('Escape'); await p.waitForTimeout(60);
    if (ID === 'v67') { await p.focus('[data-f-q]'); await p.keyboard.type('acevedo'); await p.waitForTimeout(400); await p.keyboard.press('Escape'); await p.waitForTimeout(250); ok(await p.evaluate(() => document.querySelector('[data-f-q]').value === '' && document.querySelector('[data-g-sug]').hidden), 'search', 'Escape in the field did not close the list and clear the words'); }
    if (!phone) { const first = () => p.evaluate(() => document.querySelector('[data-x-block]').getAttribute('data-x-block')); await p.selectOption('[data-x-sort]', 'kilos'); await p.waitForTimeout(150); const a = await first(); ok(await p.evaluate(() => document.querySelector('[data-x-sortv]').textContent === document.querySelector('[data-x-sort]').selectedOptions[0].text && document.querySelector('[data-x-said]').textContent.length > 0), 'search', 'the order is not said'); await p.selectOption('[data-x-sort]', 'rec'); await p.waitForTimeout(150); ok(a !== await first(), 'search', 'the order did not change'); }
  });
  await step('strip', async () => {
    const m = () => p.evaluate(() => { const e = document.querySelector('[data-x-mini]'); const r = e.getBoundingClientRect(); return { on: getComputedStyle(e).visibility !== 'hidden', h: r.height, t: r.top }; });
    await p.evaluate(() => scrollTo(0, document.querySelector('#x-farms').getBoundingClientRect().top + scrollY - 100)); await p.waitForTimeout(200); ok(!(await m()).on, 'strip', 'it shows above the lots');
    await p.evaluate(() => scrollTo(0, document.querySelectorAll('[data-x-block]')[1].getBoundingClientRect().top + scrollY - 160)); await p.waitForTimeout(250); const s = await m(); ok(s.on && s.h <= 56 && s.t > 40, 'strip', JSON.stringify(s)); await size(p, 'strip', '[data-x-mini]');
    const id = await p.evaluate(() => { const c = document.querySelectorAll('[data-x-mini] [data-i-farm]')[3]; c.scrollIntoView({ inline: 'center', block: 'nearest' }); return c.getAttribute('data-i-farm'); }); await p.waitForTimeout(150); await p.click(`[data-x-mini] [data-i-farm="${id}"]`); await p.waitForTimeout(400);
    const l = await p.evaluate((id) => { const a = document.activeElement; const r = a.getBoundingClientRect(); const t = document.elementFromPoint(r.left + Math.min(r.width / 2, 30), r.top + r.height / 2); return { in: document.querySelector(`[data-x-block="${id}"]`).contains(a), top: document.querySelector(`[data-x-block="${id}"]`).getBoundingClientRect().top, free: !!t && (a.contains(t) || t.contains(a)) }; }, id); ok(l.in && l.free && l.top > 0 && l.top < 260, 'strip', `the farm landed ${JSON.stringify(l)}`);
    await p.click('[data-x-find]'); await p.waitForTimeout(300); ok(await p.evaluate(() => { const r = document.querySelector('[data-f-q]').getBoundingClientRect(); return document.activeElement.matches('[data-f-q]') && r.top > 40 && r.bottom < innerHeight - 100; }), 'strip', 'the magnifier does not bring the search back');
  });
  ok(!errs.length, 'load', `errors: ${errs.slice(0, 2).join(' | ')}`); await ctx.close();

  ({ ctx, p, errs } = await open());
  await step('compare', async () => {
    const tick = async () => { const h = await p.evaluateHandle((vis) => [...document.querySelectorAll('#x-all .h-cbox')].find((e) => eval(vis)(e) && !e.querySelector('input').checked) || null, vis); await h.asElement().evaluate((e) => e.scrollIntoView({ block: 'center', inline: 'center' })); await h.asElement().click(); await p.waitForTimeout(120); };
    const pill = () => p.evaluate(() => { const e = document.querySelector('[data-g-cmp]'); return { on: !e.hidden, n: e.querySelector('[data-h-badge]').textContent.trim(), b: e.getBoundingClientRect().bottom, vb: document.querySelector('.vb').getBoundingClientRect().top }; });
    await tick(); await tick(); let s = await pill(); ok(s.on && s.n === '2' && s.b < s.vb, 'compare', `the pill says ${JSON.stringify(s)}`);
    await p.click('[data-g-cmp] button'); await p.waitForTimeout(250); const names = await p.evaluate(() => { const t = document.querySelector('[data-h-panel="comparar"]').innerText; return DT.herr.cmp.ids().every((id) => t.includes(DT.lotTitle(DT.lot(id)))); }); ok(names, 'compare', 'the panel does not show both lots'); ok(!(await pill()).on, 'compare', 'the pill floats over the panel');
    await p.click('[data-h-panel="comparar"] [data-dt-lot]'); await p.waitForTimeout(500); ok(await p.evaluate(() => !document.querySelector('[data-x-block]')), 'compare', '«Ver el lote» did not open it'); await p.goBack(); await p.waitForSelector('[data-x-block]', { state: 'attached' }); await p.waitForTimeout(600); ok((await st(p, 'comparar')).shown, 'compare', 'back from the lot it is not open again'); await p.keyboard.press('Escape'); await p.waitForTimeout(150);
    await tick(); await tick(); ok(await p.evaluate(() => DT.herr.cmp.ids().length) === 3, 'compare', 'more than 3 lots were taken');
  });
  ok(!errs.length, 'compare', `errors: ${errs.slice(0, 2).join(' | ')}`); await ctx.close();

  ({ ctx, p, errs } = await open(50));
  await step('fincas', async () => {
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'fincas', 'the page scrolls sideways with 50 farms'); const tall = await p.evaluate(() => document.querySelector('.x-row').getBoundingClientRect().height); ok(tall < (phone ? 1100 : 560), 'fincas', `the photos take ${Math.round(tall)}px with 50 farms`);
    ok(await p.evaluate(() => [...document.querySelectorAll('.x-row .dt-tile')].filter((e) => e.getClientRects().length).length === 50), 'fincas', 'some farms are missing from the photos');
    const via = await reach(p, 'fincas'); ok(via, 'fincas', 'no way to all the farms'); await p.waitForTimeout(300); const ids = await p.evaluate(() => [...document.querySelectorAll('[data-h-panel="fincas"] [data-h-farm]')].map((e) => e.getAttribute('data-h-farm'))); if (!ok(ids.length >= 50, 'fincas', `it lists ${ids.length}`)) return;
    const id = ids[ids.length - 1]; await p.click(`[data-h-panel="fincas"] [data-h-farm="${id}"]`); await p.waitForTimeout(600); const l = await p.evaluate((id) => { const b = document.querySelector(`[data-x-block="${CSS.escape(id)}"]`); return b ? { top: b.getBoundingClientRect().top, in: b.contains(document.activeElement) } : {}; }, id); ok(l.in && l.top > 0 && l.top < 300, 'fincas', `the last farm landed ${JSON.stringify(l)}`); ok(!(await st(p, 'fincas')).shown && !(await locked(p)), 'fincas', 'the panel stays open');
  });
  ok(!errs.length, 'fincas', `errors: ${errs.slice(0, 2).join(' | ')}`); await ctx.close();
}
(async () => {
  const b = await chromium.launch(); const jobs = IDS.flatMap((id) => WIDTHS.map((w) => [id, w]));
  await Promise.all([0, 1, 2, 3].map(async () => { for (let j = jobs.shift(); j; j = jobs.shift()) await run(b, ...j).catch((e) => { n++; bad++; out.push(`FAIL ${j.join('@')} run: ${e.message.split('\n')[0]}`); }); }));
  await b.close(); if (out.length) console.log(out.sort().join('\n')); console.log(`grande ${IDS.join(',')}: ${n - bad}/${n} checks pass (${WIDTHS.join(', ')} px)`); process.exit(bad ? 1 : 0);
})();
