// node humo.js [widths=390,1440] [langs=es,en] : the path a buyer takes in form 4 and each of its versions for computers.
// Farm navigation, Fincas/Caficultores switch, picking a farm, its lots as product cards, the product page, add to cart and back to the same place.
// MOTION=1 runs it with normal motion instead of reduced motion.
const { chromium } = require('playwright');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const F4 = require('./forma4'); const FORMS = F4.forms();
const WIDTHS = (process.argv[2] || '390,1440').split(',').map(Number);
const LANGS = (process.argv[3] || 'es,en').split(',');
const innerHeightOf = (w) => (w < 700 ? 844 : 900);
(async () => {
  const b = await chromium.launch(); let fails = 0, checks = 0; const out = [];
  const ok = (cond, msg) => { checks++; if (!cond) { fails++; out.push('FAIL ' + msg); } };
  for (const w of WIDTHS) for (const lang of LANGS) for (const id of FORMS) {
    const tag = `${id}-${lang}@${w}`;
    const ctx = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : 900 }, deviceScaleFactor: 1, isMobile: w < 700, hasTouch: w < 700, reducedMotion: process.env.MOTION ? 'no-preference' : 'reduce' });
    const p = await ctx.newPage(); p.setDefaultTimeout(15000);
    const errs = []; p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
    try {
      await p.goto(`${BASE}#${id}-${lang}`, { waitUntil: 'load' }); await p.waitForSelector('#dt-main [data-x-block]'); await p.waitForTimeout(250);
      const over = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      ok((await over()) <= 0, `${tag} horizontal overflow on category: ${await over()}px`);
      const n0 = (await F4.navIds(p)).length; ok(n0 === 5, `${tag} the farm navigation reaches ${n0} farms (want 5)`);
      const ids = await F4.blocks(p); ok(ids.length === 5, `${tag} ${ids.length} farm blocks`);
      ok(await p.evaluate(() => document.querySelectorAll('#dt-main a[data-lotcard]').length > 0), `${tag} no product cards`);
      ok(await p.evaluate(() => !!document.querySelector('#dt-main .dt-how')), `${tag} how-it-works card missing`);
      /* view switch */
      const text = () => p.evaluate(() => document.querySelector('#dt-main').innerText);
      const before = await text();
      const cur = await p.evaluate(() => document.querySelector('[data-i-view][aria-pressed="true"]').getAttribute('data-i-view'));
      const to = cur === 'farm' ? 'grower' : 'farm';
      await p.click(`[data-i-view="${to}"]`); await p.waitForTimeout(120);
      const after = await text();
      ok(before !== after, `${tag} view switch did not change the page`);
      ok(await p.evaluate((t) => document.querySelector(`[data-i-view="${t}"]`).getAttribute('aria-pressed') === 'true' && document.activeElement === document.querySelector(`[data-i-view="${t}"]`), to), `${tag} view switch state/focus`);
      ok((await over()) <= 0, `${tag} overflow after view switch`);
      await p.click(`[data-i-view="${cur}"]`); await p.waitForTimeout(120);
      /* pick the 2nd farm from the navigation */
      const second = ids[1];
      ok(await F4.markNav(p, second), `${tag} no visible button in the farm navigation for ${second}`);
      await p.evaluate(() => { const t = document.querySelector('[data-t-nav]'); if (t) { t.scrollIntoView({ block: 'center', inline: 'nearest' }); t.click(); } }); await p.waitForTimeout(500);
      const shown = await p.evaluate((gid) => { const blk = document.querySelector('#x-f-' + gid); const r = blk && blk.getBoundingClientRect(); return { top: r ? Math.round(r.top) : null, lots: blk ? blk.querySelectorAll('a[data-lotcard]').length : 0 }; }, second);
      ok(shown.top !== null && shown.top >= 0 && shown.top < innerHeightOf(w) && shown.lots > 0, `${tag} picking ${second} did not show its farm and lots ${JSON.stringify(shown)}`);
      ok((await over()) <= 0, `${tag} overflow after picking`);
      /* product page */
      const lotId = await p.evaluate((x) => { const sel = `#x-f-${x.second} a[data-lotcard]`; const a = [...document.querySelectorAll(sel)].find((el) => !el.classList.contains('is-off')); a.scrollIntoView({ block: 'center' }); window.__y = window.scrollY; a.click(); return a.getAttribute('data-lotcard'); }, { id, second });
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
      await p.evaluate(() => document.querySelector('.pdp__back').click()); await p.waitForSelector('#dt-main [data-x-block]'); await p.waitForTimeout(350);
      const back = await p.evaluate(() => ({ y: window.scrollY, want: window.__y, hash: location.hash }));
      ok(!back.hash.includes('/lote/') && Math.abs(back.y - back.want) < 80, `${tag} back did not return to the same place ${JSON.stringify(back)}`);
      ok(!errs.length, `${tag} console errors: ${errs.slice(0, 3).join(' | ')}`);
    } catch (e) { fails++; checks++; out.push(`FAIL ${tag} exception: ${String(e.message).split('\n')[0]}${errs.length ? ' | console: ' + errs.slice(0, 2).join(' | ') : ''}`); }
    await ctx.close();
  }
  console.log(out.join('\n')); console.log(`${checks - fails}/${checks} checks passed (${FORMS.join(',')} · ${WIDTHS.join(',')} px · ${LANGS.join(',')})`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
