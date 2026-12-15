// node humo.js [widths=390,1440] [langs=es,en] : the path a buyer takes in each of the five forms.
// Farms panel, Fincas/Caficultores switch, picking a farm, its lots as product cards, the product page, add to cart and back to the same place.
// MOTION=1 runs it with normal motion instead of reduced motion.
const { chromium } = require('playwright');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const FORMS = { v31: '.x-row .dt-tile', v32: '.x-row .dt-tile', v33: '.x-grid .dt-tile', v34: '.x-row .dt-tile', v35: '.x-cards .x-card' };
const WIDTHS = (process.argv[2] || '390,1440').split(',').map(Number);
const LANGS = (process.argv[3] || 'es,en').split(',');
(async () => {
  const b = await chromium.launch(); let fails = 0, checks = 0; const out = [];
  const ok = (cond, msg) => { checks++; if (!cond) { fails++; out.push('FAIL ' + msg); } };
  for (const w of WIDTHS) for (const lang of LANGS) for (const id of Object.keys(FORMS)) {
    const tag = `${id}-${lang}@${w}`;
    const ctx = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : 900 }, deviceScaleFactor: 1, isMobile: w < 700, hasTouch: w < 700, reducedMotion: process.env.MOTION ? 'no-preference' : 'reduce' });
    const p = await ctx.newPage(); p.setDefaultTimeout(15000);
    const errs = []; p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
    try {
      await p.goto(`${BASE}#${id}-${lang}`, { waitUntil: 'load' }); await p.waitForSelector('#dt-main ' + FORMS[id]); await p.waitForTimeout(250);
      const over = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      ok((await over()) <= 0, `${tag} horizontal overflow on category: ${await over()}px`);
      const n0 = await p.evaluate((s) => document.querySelectorAll('#dt-main ' + s).length, FORMS[id]); ok(n0 === 5, `${tag} ${n0} portraits`);
      ok(await p.evaluate(() => document.querySelectorAll('#dt-main a.dt-prod').length > 0), `${tag} no product cards`);
      ok(await p.evaluate(() => !!document.querySelector('#dt-main .dt-how')), `${tag} how-it-works card missing`);
      /* view switch */
      const before = await p.evaluate((s) => document.querySelector('#dt-main ' + s).textContent.trim().slice(0, 40), FORMS[id]);
      const cur = await p.evaluate(() => document.querySelector('[data-i-view][aria-pressed="true"]').getAttribute('data-i-view'));
      const to = cur === 'farm' ? 'grower' : 'farm';
      await p.click(`[data-i-view="${to}"]`); await p.waitForTimeout(120);
      const after = await p.evaluate((s) => document.querySelector('#dt-main ' + s).textContent.trim().slice(0, 40), FORMS[id]);
      ok(before !== after, `${tag} view switch did not change the portrait text (${before})`);
      ok(await p.evaluate((t) => document.querySelector(`[data-i-view="${t}"]`).getAttribute('aria-pressed') === 'true' && document.activeElement === document.querySelector(`[data-i-view="${t}"]`), to), `${tag} view switch state/focus`);
      ok((await over()) <= 0, `${tag} overflow after view switch`);
      await p.click(`[data-i-view="${cur}"]`); await p.waitForTimeout(120);
      /* pick the 2nd portrait */
      const second = await p.evaluate((s) => { const t = document.querySelectorAll('#dt-main ' + s)[1]; t.scrollIntoView({ block: 'center' }); return t.getAttribute('data-i-farm'); }, FORMS[id]);
      await p.evaluate((s) => document.querySelectorAll('#dt-main ' + s)[1].click(), FORMS[id]); await p.waitForTimeout(500);
      const shown = await p.evaluate((gid) => { const a = document.querySelector('#dt-main #x-shop a.dt-prod, #dt-main .x-open a.dt-prod'); const first = a && a.getAttribute('data-lotcard'); const l = first && DT.lot(first); const blk = document.querySelector('#x-f-' + gid); return { viaShop: !!l && l.grower === gid, viaBlock: !!blk && Math.abs(blk.getBoundingClientRect().top) < window.innerHeight }; }, second);
      ok(id === 'v34' ? shown.viaBlock : shown.viaShop, `${tag} picking ${second} did not show its lots ${JSON.stringify(shown)}`);
      ok((await over()) <= 0, `${tag} overflow after picking`);
      /* product page */
      const lotId = await p.evaluate((x) => { const sel = x.id === 'v34' ? `#x-f-${x.second} a.dt-prod` : '#dt-main #x-shop a.dt-prod, #dt-main .x-open a.dt-prod'; const a = [...document.querySelectorAll(sel)].find((el) => !el.classList.contains('is-off')); a.scrollIntoView({ block: 'center' }); window.__y = window.scrollY; a.click(); return a.getAttribute('data-lotcard'); }, { id, second });
      await p.waitForSelector('#pp-name'); await p.waitForTimeout(250);
      ok(p.url().includes(`/lote/${lotId}`), `${tag} product url ${p.url()}`);
      ok(await p.evaluate(() => window.scrollY === 0 && document.activeElement && document.activeElement.id === 'pp-name'), `${tag} product page did not open at the top with focus on its name`);
      ok((await over()) <= 0, `${tag} overflow on product page: ${await over()}px`);
      ok(await p.evaluate(() => document.querySelectorAll('.pp-info > div').length >= 6 && !!document.querySelector('.pp-text') && document.querySelectorAll('.pp-notes li').length > 0), `${tag} product page lacks description / notes / information`);
      const c0 = await p.evaluate(() => DT.cart.count());
      await p.evaluate(() => { const z = [...document.querySelectorAll('[data-size]')].filter((x) => !x.disabled); z[z.length - 1].click(); }); await p.waitForTimeout(80);
      await p.evaluate(() => document.querySelector('[data-add]').click()); await p.waitForTimeout(350);
      const c1 = await p.evaluate(() => DT.cart.count()); ok(c1 === c0 + 1, `${tag} add to cart ${c0} -> ${c1}`);
      await p.evaluate(() => { if (DT.closeLayer) DT.closeLayer(); }); await p.waitForTimeout(150);
      /* back to the same place */
      await p.evaluate(() => document.querySelector('.pdp__back').click()); await p.waitForSelector('#dt-main ' + FORMS[id]); await p.waitForTimeout(350);
      const back = await p.evaluate(() => ({ y: window.scrollY, want: window.__y, hash: location.hash }));
      ok(!back.hash.includes('/lote/') && Math.abs(back.y - back.want) < 80, `${tag} back did not return to the same place ${JSON.stringify(back)}`);
      ok(!errs.length, `${tag} console errors: ${errs.slice(0, 3).join(' | ')}`);
    } catch (e) { fails++; checks++; out.push(`FAIL ${tag} exception: ${String(e.message).split('\n')[0]}${errs.length ? ' | console: ' + errs.slice(0, 2).join(' | ') : ''}`); }
    await ctx.close();
  }
  console.log(out.join('\n')); console.log(`${checks - fails}/${checks} checks passed (${WIDTHS.join(',')} px · ${LANGS.join(',')})`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
