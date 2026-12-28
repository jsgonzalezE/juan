// node navegacion.js [widths=390,1440] [farms=5,50] : finding a farm or a coffee in form 4 and its versions for computers (audit G10).
// Search while typing, Escape, «nothing found», filters and their chips, «see them all», «see more»,
// the farm navigation while you read (the strip on phones; on computers each version's own: side list, tabs, dots…),
// keyboard on the filters, language switch and the way back from a coffee.
// farms=50 uses the scale test: 50 fictitious farms, named «prueba». DT_FORMS=v34,v41 limits the forms.
const { chromium } = require('playwright');
const F4 = require('./forma4');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const WIDTHS = (process.argv[2] || '390,1440').split(',').map(Number);
const SCALES = (process.argv[3] || '5,50').split(',').map(Number);
const FORMS = F4.forms();
(async () => {
  const b = await chromium.launch(); let fails = 0, checks = 0; const out = []; const notes = [];
  const ok = (cond, msg) => { checks++; if (!cond) { fails++; out.push('FAIL ' + msg); } };
  for (const w of WIDTHS) for (const n of SCALES) for (const id of FORMS) {
    const tag = `${id}@${w}·${n}`; const H = w < 700 ? 844 : 900;
    const ctx = await b.newContext({ viewport: { width: w, height: H }, isMobile: w < 700, hasTouch: w < 700, reducedMotion: 'reduce' });
    const p = await ctx.newPage(); p.setDefaultTimeout(10000);
    const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    let step = 'start'; const at = (x) => { step = x; };
    const nav = async () => (await F4.navIds(p)).length;
    const active = () => p.evaluate(() => { const a = document.activeElement; return a ? a.outerHTML.slice(0, 80) : ''; });
    const over = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    const jump = async (gid, max) => {
      const has = await F4.markNav(p, gid); if (!has) return { has };
      await p.evaluate(() => document.querySelector('[data-t-nav]').scrollIntoView({ block: 'nearest', inline: 'nearest' }));
      await p.click('[data-t-nav]'); await p.waitForTimeout(500);
      const t = await F4.top(p, gid); return { has, top: t, ok: t !== null && t >= 0 && t < max };
    };
    try {
      await p.goto(BASE, { waitUntil: 'load' });
      await p.evaluate((s) => { sessionStorage.clear(); if (s > 5) sessionStorage.setItem('dt:scale', String(s)); }, n);
      await p.goto(`${BASE}#${id}-es`, { waitUntil: 'load' }); await p.reload({ waitUntil: 'load' }); await F4.ready(p); const panel = await F4.inPanel(p);
      const n0 = await nav();
      ok(n0 === n, `${tag} the farm navigation reaches ${n0} farms at start (want ${n})`);

      at('search'); /* typing narrows the results and the focus stays in the box */
      await F4.openSearch(p); await p.click('[data-f-q]'); await p.keyboard.type('geisha', { delay: 25 }); await p.waitForTimeout(350);
      ok(await p.evaluate(() => document.activeElement && document.activeElement.matches('[data-f-q]')), `${tag} typing lost the focus: ${await active()}`);
      const cards = await p.$$eval('#dt-main [data-lotcard]', (c) => c.map((x) => x.getAttribute('data-lotcard')));
      ok(cards.length > 0 && cards.every((c) => /gesha/.test(c)), `${tag} «geisha» shows other coffees: ${cards.slice(0, 4)}`);
      /* a form may call them coffees instead of lots */
      ok(/1 (lote|café)|\d+ (lotes|cafés)/.test(await p.textContent('[data-f-count]')), `${tag} result count: ${await p.textContent('[data-f-count]')}`);
      const full = await p.$('[data-f-full]'); ok(!!full, `${tag} no «see them all» for a farm cut by the search`);
      if (full) { const c0 = cards.length; await F4.closeSearch(p); await full.click(); await p.waitForTimeout(200); ok((await p.$$eval('#dt-main [data-lotcard]', (c) => c.length)) > c0, `${tag} «see them all» did not add the farm's other lots`); }
      await F4.openSearch(p); await p.focus('[data-f-q]'); await p.keyboard.press('Escape'); await p.waitForTimeout(250);
      ok((await nav()) === n0 && (await p.inputValue('[data-f-q]')) === '', `${tag} Escape did not clear the search`);

      at('nothing found');
      await p.fill('[data-f-q]', 'zzzz'); await p.waitForTimeout(350);
      ok(!!(await p.$('#dt-main .dt-none')) && (await F4.blocks(p)).length === 0 && (await nav()) === 0, `${tag} no «nothing found» card, or farms still offered (${await nav()})`);
      await F4.closeSearch(p); await p.click('[data-f-clear="res"]'); await p.waitForTimeout(200);
      ok((await nav()) === n0, `${tag} «see every farm» did not bring them back`);

      at('filters'); /* filters, with the keyboard: Enter opens them (or they are always open), Space presses a choice */
      const toggle = await F4.shown(p, '[data-f-toggle]');
      if (toggle) {
        await p.focus('[data-f-toggle]'); await p.keyboard.press('Enter'); await p.waitForTimeout(120);
        ok(await p.evaluate(() => !document.querySelector('#dt-find-p').hidden && document.querySelector('[data-f-toggle]').getAttribute('aria-expanded') === 'true'), `${tag} Enter did not open the filters`);
      } else ok(await F4.shown(p, '#dt-find-p'), `${tag} no filters button and the filters are not shown`);
      ok((await over()) <= 0, `${tag} overflow with the filters open: ${await over()}px`);
      await F4.moreFilters(p);
      await p.focus('[data-f-k="town"][data-f-v="acevedo"]'); await p.keyboard.press('Space'); await p.waitForTimeout(150);
      await p.focus('[data-f-k="proc"][data-f-v="washed"]'); await p.keyboard.press('Space'); await p.waitForTimeout(150);
      ok(await p.evaluate(() => document.activeElement && document.activeElement.matches('[data-f-v="washed"]')), `${tag} pressing a filter lost the focus: ${await active()}`);
      const towns = await p.evaluate(() => { const ids = [...new Set([...document.querySelectorAll('#dt-main [data-i-farm]')].filter((el) => !el.closest('[data-x-block]') && !el.classList.contains('is-out')).map((el) => el.getAttribute('data-i-farm')))]; return [...new Set(ids.map((g) => (DT.grower(g) || {}).town))]; });
      const btowns = await p.evaluate(() => [...new Set([...document.querySelectorAll('#dt-main [data-x-block]')].map((e) => (DT.grower(e.getAttribute('data-x-block')) || {}).town))]);
      const names = await p.$$eval('#dt-main [data-lotcard]', (s) => s.map((x) => DT.lot(x.getAttribute('data-lotcard')).process.es));
      ok(towns.length === 1 && towns[0] === 'acevedo' && btowns.length === 1 && btowns[0] === 'acevedo' && (await p.textContent('[data-f-n]')) === '2', `${tag} Acevedo + Lavado: towns in the navigation ${towns}, in the blocks ${btowns}, badge ${await p.textContent('[data-f-n]')}`);
      ok(names.length > 0 && names.every((t) => /Lavado/.test(t)), `${tag} a lot that is not washed: ${names}`);
      at('language'); /* language switch keeps the search */
      await p.evaluate(() => DT.setLang('en')); await p.waitForTimeout(250);
      ok((await p.textContent('[data-f-n]')) === '2' && /Washed/.test(await p.textContent('[data-f-chips]')), `${tag} the filters did not survive the language switch: ${await p.textContent('[data-f-chips]')}`);
      await p.evaluate(() => DT.setLang('es')); await p.waitForTimeout(250);
      at('remove chip'); /* remove one filter: the focus goes back to the filters (their button, or the filter column when it is always open).
         A version whose filter column shows every choice as a checkbox hides the chips: there the same choice is pressed again. */
      await F4.closeSearch(p);
      const chips = await F4.shown(p, '.dt-chipx[data-f-rm="town"]');
      if (chips) await p.click('.dt-chipx[data-f-rm="town"]');
      else { await p.focus('[data-f-k="town"][data-f-v="acevedo"]'); await p.keyboard.press('Space'); }
      await p.waitForTimeout(150);
      const fb = await p.evaluate(() => { const a = document.activeElement; const t = document.querySelector('[data-f-toggle]'); const tv = !!t && getComputedStyle(t).display !== 'none' && t.getBoundingClientRect().width > 1; return { onToggle: a === t, inFilters: !!(a && a !== document.body && a.closest('[data-f]')), tv }; });
      ok((await p.textContent('[data-f-n]')) === '1' && (chips && fb.tv ? fb.onToggle : fb.inFilters), `${tag} removing a filter: badge ${await p.textContent('[data-f-n]')}, focus ${await active()}`);
      if (await F4.shown(p, '.dt-chipx[data-f-rm="proc"]')) await p.click('.dt-chipx[data-f-rm="proc"]');
      else { await p.focus('[data-f-k="proc"][data-f-v="washed"]'); await p.keyboard.press('Space'); }
      await p.waitForTimeout(150);
      ok((await nav()) === n0 && await p.evaluate(() => document.querySelector('[data-f-n]').hidden), `${tag} filters not all off`);

      at('navigation while reading');
      const ids = await F4.blocks(p);
      /* the farm to scroll to: the second block, or, where farms sit side by side, the first block of the second row */
      const second = await p.evaluate(() => { const b = [...document.querySelectorAll('#dt-main [data-x-block]')]; const t0 = b[0].getBoundingClientRect().top; const n = b.find((x) => x.getBoundingClientRect().top > t0 + 40) || b[1]; return n.getAttribute('data-x-block'); });
      /* the strip of v34 (always on phones); on computers a version may replace it with its own navigation */
      const strip = await p.evaluate(() => { const m = document.querySelector('[data-x-mini]'); return !!m && getComputedStyle(m).display !== 'none'; });
      /* closing the panel after a search may leave the page at the results: there the strip can show, but never with the portraits also in sight under it. Back at the top it hides */
      if (strip) ok(await p.evaluate(() => { const m = document.querySelector('[data-x-mini]'); const x = document.querySelector('[data-x-idx]'); if (!x || !m.classList.contains('is-shown') || m.getBoundingClientRect().top > innerHeight / 2) return true; return x.getBoundingClientRect().bottom <= m.getBoundingClientRect().bottom + 12; }), `${tag} after the filters, the strip shows together with the portraits`);
      await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(250);
      if (strip) ok(!(await p.$eval('[data-x-mini]', (m) => m.classList.contains('is-shown'))), `${tag} the strip shows over the portraits`);
      else ok(id !== 'v34' && w >= 768, `${tag} the strip of farms is missing`);
      await p.evaluate((gid) => { const b = document.getElementById('x-f-' + gid); window.scrollTo(0, b.getBoundingClientRect().top + window.scrollY - 150); }, second); await p.waitForTimeout(400);
      /* a form may fold the farms of the strip into a picker on phones: it opens a list with every farm and marks the one being read */
      const picker = await F4.shown(p, '[data-x-mini].is-shown [data-d-pick]');
      if (picker) {
        await p.click('[data-d-pick]'); await p.waitForTimeout(250);
        const m = await p.evaluate(() => { const m = document.querySelector('[data-d-menu]'); const c = m.querySelector('[aria-current="true"]'); return { open: !m.hidden, n: m.querySelectorAll('[data-i-farm]').length, cur: c && c.getAttribute('data-i-farm'), fits: m.getBoundingClientRect().bottom <= innerHeight && m.getBoundingClientRect().left >= 0 && m.getBoundingClientRect().right <= innerWidth }; });
        ok(m.open && m.fits && m.n >= ids.length && m.cur === second, `${tag} the farm picker: ${JSON.stringify(m)} (want ${ids.length} farms or more, ${second} marked)`);
      }
      const seen = await F4.navInView(p);
      /* phones show the strip, a sliding row with one or two chips whole, or the open picker with four or more; computers must show at least two farms */
      ok(seen.length >= (picker ? Math.min(ids.length, 4) : w < 768 ? 1 : 2), `${tag} halfway down only ${seen.length} farm button(s) in view`);
      if (picker) {
        await p.keyboard.press('Escape'); await p.waitForTimeout(150);
        ok(await p.evaluate(() => document.querySelector('[data-d-menu]').hidden && document.activeElement === document.querySelector('[data-d-pick]')), `${tag} Escape does not close the farm picker, or the place is lost`);
        /* and it takes you to a farm: the last one of the page */
        const last = ids[ids.length - 1]; await p.click('[data-d-pick]'); await p.waitForTimeout(200); await p.click(`[data-d-menu] [data-i-farm="${last}"]`); await p.waitForTimeout(700);
        const t = await F4.top(p, last); const st = await p.evaluate(() => ({ shut: document.querySelector('[data-d-menu]').hidden, cur: document.querySelector('[data-d-cur]').textContent.trim() }));
        ok(t !== null && t >= 0 && t < 420 && st.shut && st.cur.length > 0, `${tag} the farm picker did not bring ${last} to the top: top ${t}, ${JSON.stringify(st)}`);
        await p.evaluate((gid) => { const b = document.getElementById('x-f-' + gid); window.scrollTo(0, b.getBoundingClientRect().top + window.scrollY - 150); }, second); await p.waitForTimeout(400);
      }
      if (strip) {
        const s = await p.evaluate(() => ({ shown: document.querySelector('[data-x-mini]').classList.contains('is-shown'), on: (document.querySelector('.x-chip.is-on') || {}).dataset }));
        ok(s.shown && s.on && s.on.iFarm === second, `${tag} the strip: ${JSON.stringify(s)} (want ${second} on)`);
      } else {
        const cur = await p.evaluate((gid) => [...document.querySelectorAll(`#dt-main [data-i-farm="${CSS.escape(gid)}"]`)].some((el) => !el.closest('[data-x-block]') && (el.classList.contains('is-on') || (el.getAttribute('aria-current') || 'false') !== 'false')), second);
        if (!cur) notes.push(`note ${tag}: the navigation does not mark the farm being read (${second})`);
      }
      const j = await jump(ids[0], 420);
      ok(j.ok, `${tag} the navigation did not bring the first farm to the top: ${JSON.stringify(j)}`);
      /* the search is in view, or a button in view takes you to it */
      if (!(await F4.inView(p, '[data-f-q]'))) {
        const find = await F4.inView(p, '[data-x-find]');
        ok(find, `${tag} halfway down the search is out of reach (no search box or [data-x-find] in view)`);
        if (find) {
          await p.evaluate(() => { const f = [...document.querySelectorAll('[data-x-find]')].find((el) => { const r = el.getBoundingClientRect(); return r.width > 1 && r.top >= 0 && r.bottom <= innerHeight; }); f.click(); }); await p.waitForTimeout(450);
          ok(await p.evaluate(() => document.activeElement && document.activeElement.matches('[data-f-q]')) || (panel && await F4.inView(p, '[data-f-q]') && await p.evaluate(() => !!document.activeElement.closest('[role="dialog"]'))), `${tag} the search button did not reach the search`); await F4.closeSearch(p);
        }
      }
      if (n > 10) {
        at('50 farms');
        const nb = (await F4.blocks(p)).length; const more = !!(await p.$('[data-f-more]'));
        ok((id === 'v34' || w < 768 ? nb === 6 : nb >= 4 && nb <= 12) && more, `${tag} ${nb} farms first, «see more» ${more}`);
        const all = await F4.navIds(p);
        const j30 = await jump(all[29], 420);
        ok(j30.ok, `${tag} the 30th farm in the navigation (${all[29]}) did not take the page to its block: ${JSON.stringify(j30)}`);
      }

      at('coffee and back'); /* a coffee and back: the search is still there */
      await F4.openSearch(p); await p.fill('[data-f-q]', 'geisha'); await p.waitForTimeout(350); await F4.closeSearch(p);
      const lot = await p.evaluate(() => { const a = [...document.querySelectorAll('#dt-main a[data-lotcard]')].find((x) => !x.classList.contains('is-off')); a.scrollIntoView({ block: 'center' }); window.__y = window.scrollY; a.click(); return a.getAttribute('data-lotcard'); });
      await p.waitForSelector('#pp-name');
      ok(p.url().includes('/lote/' + lot), `${tag} the coffee did not open its page`);
      await p.evaluate(() => document.querySelector('.pdp__back').click()); await F4.ready(p); await p.waitForTimeout(300);
      const back = await p.evaluate(() => ({ q: document.querySelector('[data-f-q]').value, y: window.scrollY, want: window.__y }));
      ok(back.q === 'geisha' && Math.abs(back.y - back.want) < 80, `${tag} back from the coffee: ${JSON.stringify(back)}`);
      ok((await over()) <= 0, `${tag} horizontal overflow: ${await over()}px`);
      ok(!errs.length, `${tag} console errors: ${errs.slice(0, 3).join(' | ')}`);
    } catch (e) { fails++; checks++; out.push(`FAIL ${tag} exception at «${step}»: ${String(e.message).split('\n').filter((l, i) => i === 0 || /waiting for|intercepts|not visible|not stable|outside/.test(l)).slice(0, 4).join(' / ')}${errs.length ? ' | console: ' + errs.slice(0, 2).join(' | ') : ''}`); }
    await ctx.close();
  }
  if (out.length) console.log(out.join('\n'));
  if (notes.length) console.log(notes.join('\n'));
  console.log(`${checks - fails}/${checks} checks passed (navigation · ${FORMS.join(',')} · ${WIDTHS.join(',')} px · ${SCALES.join(',')} farms)`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
