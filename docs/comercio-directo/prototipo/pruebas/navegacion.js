// node navegacion.js [widths=390,1440] [farms=5,50] : finding a farm or a coffee in forms 3 and 4 (audit G10).
// Search while typing, Escape, «nothing found», filters and their chips, «see them all», «see more»,
// previous / next farm (form 3), the strip of farms (form 4), keyboard on the filters, language switch and the way back from a coffee.
// farms=50 uses the scale test: 50 fictitious farms, named «prueba».
const { chromium } = require('playwright');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const WIDTHS = (process.argv[2] || '390,1440').split(',').map(Number);
const SCALES = (process.argv[3] || '5,50').split(',').map(Number);
const TILE = { v33: '.x-grid .dt-tile', v34: '.x-row .dt-tile' };
(async () => {
  const b = await chromium.launch(); let fails = 0, checks = 0; const out = [];
  const ok = (cond, msg) => { checks++; if (!cond) { fails++; out.push('FAIL ' + msg); } };
  for (const w of WIDTHS) for (const n of SCALES) for (const id of Object.keys(TILE)) {
    const tag = `${id}@${w}·${n}`;
    const ctx = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : 900 }, isMobile: w < 700, hasTouch: w < 700, reducedMotion: 'reduce' });
    const p = await ctx.newPage(); p.setDefaultTimeout(10000);
    const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    let step = 'start'; const at = (x) => { step = x; };
    const tiles = () => p.$$eval(TILE[id], (t) => t.length);
    const active = () => p.evaluate(() => { const a = document.activeElement; return a ? a.outerHTML.slice(0, 80) : ''; });
    const over = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    try {
      await p.goto(BASE, { waitUntil: 'load' });
      await p.evaluate((s) => { sessionStorage.clear(); if (s > 5) sessionStorage.setItem('dt:scale', String(s)); }, n);
      await p.goto(`${BASE}#${id}-es`, { waitUntil: 'load' }); await p.reload({ waitUntil: 'load' }); await p.waitForSelector('[data-f-q]');
      const n0 = await tiles();
      ok(id === 'v34' ? n0 === n : n0 === Math.min(n, w < 768 ? 8 : 10), `${tag} portraits at start: ${n0}`);

      at('search'); /* typing narrows the results and the focus stays in the box */
      await p.click('[data-f-q]'); await p.keyboard.type('geisha', { delay: 25 }); await p.waitForTimeout(350);
      ok(await p.evaluate(() => document.activeElement && document.activeElement.matches('[data-f-q]')), `${tag} typing lost the focus: ${await active()}`);
      const cards = await p.$$eval('#dt-main [data-lotcard]', (c) => c.map((x) => x.getAttribute('data-lotcard')));
      ok(cards.length > 0 && cards.every((c) => /gesha/.test(c)), `${tag} «geisha» shows other coffees: ${cards.slice(0, 4)}`);
      ok(/1 lote|\d+ lotes/.test(await p.textContent('[data-f-count]')), `${tag} result count: ${await p.textContent('[data-f-count]')}`);
      const full = await p.$('[data-f-full]'); ok(!!full, `${tag} no «see them all» for a farm cut by the search`);
      if (full) { const c0 = cards.length; await full.click(); await p.waitForTimeout(200); ok((await p.$$eval('#dt-main [data-lotcard]', (c) => c.length)) > c0, `${tag} «see them all» did not add the farm's other lots`); }
      await p.focus('[data-f-q]'); await p.keyboard.press('Escape'); await p.waitForTimeout(250);
      ok((await tiles()) === n0 && (await p.inputValue('[data-f-q]')) === '', `${tag} Escape did not clear the search`);

      at('nothing found'); /* nothing found */
      await p.fill('[data-f-q]', 'zzzz'); await p.waitForTimeout(350);
      ok(!!(await p.$('#dt-main .dt-none')) && (await tiles()) === 0, `${tag} no «nothing found» card`);
      await p.click('[data-f-clear="res"]'); await p.waitForTimeout(200);
      ok((await tiles()) === n0, `${tag} «see every farm» did not bring them back`);

      at('filters'); /* filters, with the keyboard: Enter opens them, Space presses a choice */
      await p.focus('[data-f-toggle]'); await p.keyboard.press('Enter'); await p.waitForTimeout(120);
      ok(await p.evaluate(() => !document.querySelector('#dt-find-p').hidden && document.querySelector('[data-f-toggle]').getAttribute('aria-expanded') === 'true'), `${tag} Enter did not open the filters`);
      ok((await over()) <= 0, `${tag} overflow with the filters open: ${await over()}px`);
      await p.focus('[data-f-k="town"][data-f-v="acevedo"]'); await p.keyboard.press('Space'); await p.waitForTimeout(150);
      await p.focus('[data-f-k="proc"][data-f-v="washed"]'); await p.keyboard.press('Space'); await p.waitForTimeout(150);
      ok(await p.evaluate(() => document.activeElement && document.activeElement.matches('[data-f-v="washed"]')), `${tag} pressing a filter lost the focus: ${await active()}`);
      const towns = await p.$$eval(TILE[id] + ' .dt-tile__sub', (s) => [...new Set(s.map((x) => x.textContent.trim()))]);
      const names = await p.$$eval('#dt-main [data-lotcard] .dt-prod__name', (s) => s.map((x) => x.textContent));
      ok(towns.length === 1 && towns[0].startsWith('Acevedo') && (await p.textContent('[data-f-n]')) === '2', `${tag} Acevedo + Lavado: towns ${towns}, badge ${await p.textContent('[data-f-n]')}`);
      ok(names.length > 0 && names.every((t) => /Lavado/.test(t)), `${tag} a lot that is not washed: ${names}`);
      at('language'); /* language switch keeps the search */
      await p.evaluate(() => DT.setLang('en')); await p.waitForTimeout(250);
      ok((await p.textContent('[data-f-n]')) === '2' && /Washed/.test(await p.textContent('[data-f-chips]')), `${tag} the filters did not survive the language switch: ${await p.textContent('[data-f-chips]')}`);
      await p.evaluate(() => DT.setLang('es')); await p.waitForTimeout(250);
      at('remove chip'); /* remove one chip: the focus goes back to the filters button */
      await p.click('.dt-chipx[data-f-rm="town"]'); await p.waitForTimeout(150);
      ok((await p.textContent('[data-f-n]')) === '1' && await p.evaluate(() => document.activeElement && document.activeElement.matches('[data-f-toggle]')), `${tag} removing a chip: badge ${await p.textContent('[data-f-n]')}, focus ${await active()}`);
      await p.click('.dt-chipx[data-f-rm="proc"]'); await p.waitForTimeout(150);
      ok((await tiles()) === n0 && await p.evaluate(() => document.querySelector('[data-f-n]').hidden), `${tag} filters not all off`);

      at('form 3 steps'); if (id === 'v33') {
        const first = await p.getAttribute('.x-grid .dt-tile.is-on', 'data-i-farm');
        await p.click('.x-bar [data-x-step="1"]'); await p.waitForTimeout(200);
        const second = await p.getAttribute('.x-grid .dt-tile.is-on', 'data-i-farm');
        ok(first !== second && await p.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-x-step') === '1'), `${tag} next farm: ${first} → ${second}, focus ${await active()}`);
        await p.click('.x-bar [data-x-step="-1"]'); await p.waitForTimeout(200);
        ok((await p.getAttribute('.x-grid .dt-tile.is-on', 'data-i-farm')) === first, `${tag} previous farm did not come back`);
        await p.click('[data-x-foot]'); await p.waitForTimeout(250);
        const top = await p.evaluate(() => Math.round(document.querySelector('.x-open').getBoundingClientRect().top));
        ok((await p.getAttribute('.x-grid .dt-tile.is-on', 'data-i-farm')) === second && top >= 0 && top < 300, `${tag} the next-farm button at the foot: open farm top ${top}`);
        if (n > 10) {
          const before = await tiles(); await p.click('[data-f-more]'); await p.waitForTimeout(200);
          ok((await tiles()) > before && await p.evaluate(() => document.activeElement && document.activeElement.matches('.dt-tile')), `${tag} «see more»: ${before} → ${await tiles()}, focus ${await active()}`);
          await p.click(`${TILE[id]} >> nth=-1`); await p.waitForTimeout(200);
          const b2 = await tiles(); await p.click('.x-bar [data-x-step="1"]'); await p.waitForTimeout(200);
          ok((await tiles()) > b2, `${tag} next past the last portrait shown did not show more (${b2})`);
        }
        await p.keyboard.press('Escape'); await p.waitForTimeout(150);
        ok(!(await p.$('.x-open')), `${tag} Escape did not close the farm`);
      } else {
        at('form 4 strip');
        ok(!(await p.$eval('[data-x-mini]', (m) => m.classList.contains('is-shown'))), `${tag} the strip shows over the portraits`);
        await p.evaluate(() => { const b = document.querySelectorAll('[data-x-block]')[1]; window.scrollTo(0, b.getBoundingClientRect().top + window.scrollY - 150); }); await p.waitForTimeout(350);
        const s = await p.evaluate(() => ({ shown: document.querySelector('[data-x-mini]').classList.contains('is-shown'), on: (document.querySelector('.x-chip.is-on') || {}).dataset, second: document.querySelectorAll('[data-x-block]')[1].getAttribute('data-x-block') }));
        ok(s.shown && s.on && s.on.iFarm === s.second, `${tag} the strip: ${JSON.stringify(s)}`);
        await p.click('[data-x-chip] >> nth=0'); await p.waitForTimeout(400);
        const t0 = await p.evaluate(() => Math.round(document.querySelector('[data-x-block]').getBoundingClientRect().top));
        ok(t0 > 0 && t0 < 300, `${tag} a chip did not bring its farm to the top: ${t0}`);
        await p.click('[data-x-find]'); await p.waitForTimeout(400);
        ok(await p.evaluate(() => document.activeElement && document.activeElement.matches('[data-f-q]')), `${tag} the strip's search button did not reach the search`);
        if (n > 10) {
          ok((await p.$$eval('[data-x-block]', (x) => x.length)) === 6 && !!(await p.$('[data-f-more]')), `${tag} not 6 farms and «see more»`);
          const target = await p.$$eval(TILE[id], (t) => { t[29].click(); return t[29].getAttribute('data-i-farm'); }); await p.waitForTimeout(500);
          const top = await p.evaluate((t) => { const el = document.getElementById('x-f-' + t); return el ? Math.round(el.getBoundingClientRect().top) : null; }, target);
          ok(top !== null && top > 0 && top < 400, `${tag} the 30th portrait did not take the page to its farm: ${top}`);
        }
      }

      at('coffee and back'); /* a coffee and back: the search is still there */
      await p.fill('[data-f-q]', 'geisha'); await p.waitForTimeout(350);
      if (id === 'v33' && !(await p.$('.x-open'))) { await p.click(TILE[id] + ' >> nth=0'); await p.waitForTimeout(250); }
      const lot = await p.evaluate(() => { const a = [...document.querySelectorAll('#dt-main a.dt-prod')].find((x) => !x.classList.contains('is-off')); a.scrollIntoView({ block: 'center' }); window.__y = window.scrollY; a.click(); return a.getAttribute('data-lotcard'); });
      await p.waitForSelector('#pp-name');
      ok(p.url().includes('/lote/' + lot), `${tag} the coffee did not open its page`);
      await p.evaluate(() => document.querySelector('.pdp__back').click()); await p.waitForSelector('[data-f-q]'); await p.waitForTimeout(300);
      const back = await p.evaluate(() => ({ q: document.querySelector('[data-f-q]').value, y: window.scrollY, want: window.__y }));
      ok(back.q === 'geisha' && Math.abs(back.y - back.want) < 80, `${tag} back from the coffee: ${JSON.stringify(back)}`);
      ok((await over()) <= 0, `${tag} horizontal overflow: ${await over()}px`);
      ok(!errs.length, `${tag} console errors: ${errs.slice(0, 3).join(' | ')}`);
    } catch (e) { fails++; checks++; out.push(`FAIL ${tag} exception at «${step}»: ${String(e.message).split('\n').filter((l, i) => i === 0 || /waiting for|intercepts|not visible|not stable|outside/.test(l)).slice(0, 4).join(' / ')}${errs.length ? ' | console: ' + errs.slice(0, 2).join(' | ') : ''}`); }
    await ctx.close();
  }
  if (out.length) console.log(out.join('\n'));
  console.log(`${checks - fails}/${checks} checks passed (navigation · ${WIDTHS.join(',')} px · ${SCALES.join(',')} farms)`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
