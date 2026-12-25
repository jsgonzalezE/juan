/* Check for the refined form 4 (v71): the animated Farms / Growers switch, the finer filters (a sheet on phones), the tools made
   for the page (compare farms, compare lots, coming harvests) and each farm's own page with its journal.
   usage: node afinada.js [widths=320,360,390,768,1024,1440] [langs=es,en]      DT_BASE changes the address */
const { chromium } = require('playwright');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const WIDTHS = (process.argv[2] || '320,360,390,768,1024,1440').split(',').map(Number); const LANGS = (process.argv[3] || 'es,en').split(',');
const ID = 'v71';
(async () => {
  const b = await chromium.launch(); let checks = 0; let fails = 0; const out = [];
  const one = async (w, lang) => {
    const tag = `${ID}@${w}·${lang}`; const phone = w < 768; const ok = (c, m) => { checks++; if (!c) { fails++; out.push(`FAIL ${tag} ${m}`); } };
    const ctx = await b.newContext({ viewport: { width: w, height: phone ? 780 : 900 }, isMobile: w < 700, hasTouch: w < 700, reducedMotion: 'reduce' });
    const p = await ctx.newPage(); p.setDefaultTimeout(8000); const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    let step = 'start'; const wait = (t = 200) => p.waitForTimeout(t); const ev = (f, a) => p.evaluate(f, a);
    const over = () => ev(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    const act = () => ev(() => { const a = document.activeElement; return a ? a.outerHTML.slice(0, 90) : ''; });
    const go = async (h) => { await p.goto('about:blank'); await p.goto(`${BASE}#${ID}-${lang}${h || ''}`, { waitUntil: 'load' }); await wait(250); };
    try {
      await go('');
      step = 'switch'; /* the pill moves, the page answers, the focus and the search box stay */
      ok(await ev(() => { const s = document.querySelector('.k-find .k-sw'); return [...s.querySelectorAll('button')].every((x) => x.querySelector('svg') && x.getBoundingClientRect().height >= 38); }), 'the switch has no icons or is too low');
      const h0 = await p.textContent('.dt-phead .dt-title'); await ev(() => { document.querySelector('[data-f-q]').dataset.same = '1'; });
      await ev(() => window.scrollTo(0, 240)); await wait(80); await ev(() => { document.querySelector('[data-i-view="grower"]').focus({ preventScroll: true }); window.__t = document.querySelector('.k-find .k-sw').getBoundingClientRect().top; }); await p.keyboard.press('Enter'); await wait(150);
      const sw = await ev(() => { const s = document.querySelector('.k-find .k-sw'); const t = s.querySelector('.k-sw__t').getBoundingClientRect(); const b = s.querySelector('[aria-pressed="true"]').getBoundingClientRect(); return { d: Math.abs(t.left - b.left), moved: Math.abs(s.getBoundingClientRect().top - window.__t), at: document.activeElement.getAttribute('data-i-view'), same: document.querySelector('[data-f-q]').dataset.same, h: document.querySelector('.dt-phead .dt-title').textContent, tile: document.querySelector('.x-row').textContent }; });
      ok(sw.d < 2 && sw.moved < 3 && sw.at === 'grower' && sw.same === '1' && sw.h !== h0 && /Juanito/.test(sw.tile), `the switch: ${JSON.stringify(sw).slice(0, 200)}`);
      ok((await ev(() => [...document.querySelectorAll('.k-card b')].map((x) => x.textContent).join('|'))).match(lang === 'es' ? /Conoce a la familia de Juanito.*Conoce a la familia de El Mirador.*Conoce a los asociados/ : /Meet the Juanito family.*Meet the El Mirador family/), 'the cards do not name the growers');
      await p.click('[data-i-view="farm"]'); await wait(120); ok((await p.textContent('.dt-phead .dt-title')) === h0, 'back to farms');

      step = 'filters';
      await p.focus('[data-f-toggle]'); await p.keyboard.press('Enter'); await wait(200);
      const f = await ev(() => { const x = document.querySelector('#dt-find-p'); const r = x.getBoundingClientRect(); return { role: x.getAttribute('role'), modal: x.getAttribute('aria-modal'), pos: getComputedStyle(x).position, bottom: Math.round(innerHeight - r.bottom), right: r.right <= innerWidth + 1, inside: x.contains(document.activeElement), lock: document.documentElement.style.overflow }; });
      if (phone) ok(f.role === 'dialog' && f.modal === 'true' && f.pos === 'fixed' && f.bottom === 0 && f.right && f.inside && f.lock === 'hidden', `the filters are not a sheet: ${JSON.stringify(f)}`);
      else ok(f.role === 'group' && f.pos !== 'fixed' && f.right, `the filters are not in the page: ${JSON.stringify(f)}`);
      ok((await over()) <= 0, `overflow with the filters open: ${await over()}`);
      if (phone) { /* Tab goes round inside, Escape closes and gives the focus back */
        for (let i = 0; i < 40; i++) await p.keyboard.press('Tab'); ok(await ev(() => document.querySelector('#dt-find-p').contains(document.activeElement)), `Tab left the sheet: ${await act()}`);
        await p.keyboard.press('Escape'); await wait(120); ok(await ev(() => document.querySelector('#dt-find-p').hidden && document.activeElement.matches('[data-f-toggle]') && !document.documentElement.style.overflow), `Escape on the sheet: ${await act()}`);
        await p.click('[data-f-toggle]'); await wait(120); await p.mouse.click(w / 2, 20); await wait(120); ok(await ev(() => document.querySelector('#dt-find-p').hidden), 'a tap outside does not close the sheet');
        await p.click('[data-f-toggle]'); await wait(120);
      }
      /* every number tells the truth: pressing the option leaves that many lots */
      const n = await ev(async () => {
        const bad = []; const shown = () => { const r = DT.idea.F.res(); return r.reduce((a, x) => a + x.lots.length, 0); };
        for (const k of ['taste', 'price', 'proc', 'town', 'vari']) for (const v of [...document.querySelectorAll(`[data-f-k="${k}"]`)].map((x) => x.getAttribute('data-f-v'))) {
          const q = () => [...document.querySelectorAll(`[data-f-k="${k}"]`)].find((x) => x.getAttribute('data-f-v') === v); const want = +q().querySelector('[data-k-n]').textContent; q().click(); const got = shown(); if (got !== want) bad.push(`${k}:${v} says ${want}, leaves ${got}`); q().click();
        } return { bad, total: DT.lots.length, now: shown() };
      });
      ok(!n.bad.length && n.now === n.total, `option counts: ${n.bad.slice(0, 4).join(' · ')} (${n.now}/${n.total})`);
      ok(await ev(() => ['taste', 'price', 'proc', 'town', 'vari'].every((k) => [...document.querySelectorAll(`[data-f-k="${k}"] [data-k-n]`)].some((x) => +x.textContent < DT.lots.length))), 'a group of filters that filters nothing');
      await p.click('[data-f-k="now"]'); await wait(100); await p.click('[data-f-k="taste"][data-f-v="flower"]'); await wait(120);
      const g = await ev(() => { const F = DT.idea.F; const r = F.res(); return { all: r.every((x) => x.lots.every((l) => DT.isOpen(l) && F.tastes(l).includes('flower'))), n: r.length, done: document.querySelector('[data-k-fdone]').textContent, zero: [...document.querySelectorAll('.k-opt')].filter((x) => x.querySelector('[data-k-n]').textContent === '0').every((x) => x.disabled), badge: document.querySelector('[data-f-n]').textContent, in: document.querySelector('#dt-find-p').contains(document.activeElement) }; });
      ok(g.all && g.n > 0 && /\d/.test(g.done) && g.zero && g.badge === '2' && g.in, `two filters: ${JSON.stringify(g)}`);
      await p.click('[data-k-fdone]'); await wait(150);
      ok(await ev(() => document.querySelector('#dt-find-p').hidden) && (await p.$$('.dt-chipx')).length === 2, 'the button at the foot does not close the filters, or there are no chips');

      step = 'compare farms'; /* opened from a farm's cover while a filter hides others: the tool compares all the farms */
      const first = await ev(() => { const x = document.querySelector('.k-cmpb'); x.scrollIntoView({ block: 'center' }); return x.getAttribute('data-k-add'); });
      await p.click(`.k-cmpb[data-k-add="${first}"]`); await wait(250);
      ok(await ev((id) => { const x = document.querySelector('.dt-layer .k-panel'); return !!x && x.contains(document.activeElement) && x.querySelector(`[data-k-pick="${id}"]`).getAttribute('aria-pressed') === 'true' && x.querySelectorAll('[data-k-row]').length === DT.growers.length; }, first), 'the farm of the cover is not picked, or farms are missing');
      for (const kind of ['farm', 'lot']) {
        await p.click(`.k-panel [data-k-kind="${kind}"]`); await wait(120);
        const bad = await ev(async (kind) => {
          const out = []; const ms = DT.finca.metrics(kind); const get = (id) => (kind === 'lot' ? DT.lot(id) : DT.grower(id));
          for (const m of ms) {
            document.querySelector(`.k-panel [data-k-m="${m.k}"]`).click(); await new Promise((r) => setTimeout(r, 30));
            const ids = [...document.querySelectorAll('[data-k-row]')].map((x) => x.getAttribute('data-k-row')); const vs = ids.map((id) => m.get(get(id))); const have = vs.filter((x) => x != null);
            if (vs.slice(0, have.length).some((x) => x == null)) out.push(`${m.k}: without data in the middle`); if (have.some((x, i) => i && (x - have[i - 1]) * m.dir > 0)) out.push(`${m.k}: order ${have}`);
            const best = m.dir > 0 ? Math.max(...have) : Math.min(...have); const win = [...document.querySelectorAll('[data-k-row]')].filter((x) => x.querySelector('.k-win')).map((x) => m.get(get(x.getAttribute('data-k-row')))); if (have.some((x) => x !== best) && (!win.length || win.some((x) => x !== best))) out.push(`${m.k}: stands out ${win}, best ${best}`);
            if (m.viz === 'bar') { const mx = Math.max(...have); [...document.querySelectorAll('.k-bar>i')].forEach((x, i) => { if (Math.abs(parseFloat(x.style.width) - (have[i] / mx) * 100) > 0.2) out.push(`${m.k}: bar ${i} ${x.style.width}`); }); }
          } return out;
        }, kind);
        ok(!bad.length, `compare ${kind}: ${bad.slice(0, 3).join(' · ')}`);
        const max = phone ? 2 : 3; await ev(() => { document.querySelectorAll('.k-panel [data-k-pick][aria-pressed="true"]').forEach((x) => x.click()); });
        ok(await p.isDisabled('[data-k-side]'), `${kind}: side by side with nothing picked`);
        for (let i = 0; i < max + 1; i++) await p.locator('[data-k-pick]').nth(i).click();
        ok((await p.$$('[data-k-pick][aria-pressed="true"]')).length === max && /\d/.test(await p.textContent('[data-k-say]')), `${kind}: more than ${max} picked, or it does not say so`);
        await p.click('[data-k-side]'); await wait(120);
        const t = await ev((kind) => {
          const cols = [...document.querySelectorAll('.k-col b')].length; const ms = DT.finca.metrics(kind); const ids = DT.kept('kcmp')[kind]; const xs = ids.map((id) => (kind === 'lot' ? DT.lot(id) : DT.grower(id))); const rows = [...document.querySelectorAll('.k-tr')].slice(1); const bad = [];
          ms.forEach((m, i) => { const vs = xs.map((x) => m.get(x)); const have = vs.filter((x) => x != null); const best = m.dir > 0 ? Math.max(...have) : Math.min(...have); const all = have.every((x) => x === best) || have.length < 2; [...rows[i].querySelectorAll('.k-td')].forEach((c, j) => { if (c.classList.contains('is-win') !== (!all && vs[j] === best)) bad.push(`${m.k}[${j}]`); }); });
          const b = document.querySelector('[data-k-body]'); return { cols, bad, wide: b.scrollWidth - b.clientWidth, focus: document.activeElement.hasAttribute('data-k-back') };
        }, kind);
        ok(t.cols === max && !t.bad.length && t.wide <= 0 && t.focus, `${kind} side by side: ${JSON.stringify(t)}`);
        await p.click('[data-k-back]'); await wait(100);
      }
      await ev(() => DT.setLang(DT.lang === 'es' ? 'en' : 'es')); await wait(200);
      ok(await ev(() => { const x = document.querySelector('.k-panel'); return !!x && (DT.lang === 'es' ? /Comparar/ : /Compare/).test(x.textContent) && x.querySelectorAll('[data-k-pick][aria-pressed="true"]').length > 0; }), 'the language switch lost the panel or the picks'); await ev((l) => DT.setLang(l), lang); await wait(150);
      /* from side by side to a farm that the filters hide */
      await p.click('.k-panel [data-k-kind="farm"]'); await wait(80); await p.click('[data-k-side]'); await wait(100);
      const hid = await ev(() => { const on = new Set([...document.querySelectorAll('[data-x-block]')].map((x) => x.getAttribute('data-x-block'))); const b = [...document.querySelectorAll('.k-panel [data-k-go]')]; const x = b.find((y) => !on.has(y.getAttribute('data-k-go'))) || b[0]; x.setAttribute('data-t', '1'); return x.getAttribute('data-k-go'); });
      await p.click('[data-t="1"]'); await wait(600);
      ok(await ev((id) => { const e = document.getElementById('x-f-' + id); if (!e || document.querySelector('.dt-layer')) return false; const r = e.getBoundingClientRect(); return r.top >= 0 && r.top < 420 && e.contains(document.activeElement); }, hid), `«see its lots» did not reach ${hid}: ${await act()}`);
      await ev(() => window.scrollTo(0, 0)); await wait(100);

      step = 'harvests';
      await p.click('.k-kit [data-k-tool="crop"]'); await wait(250);
      const hv = await ev(() => { const x = document.querySelector('.k-panel'); const b = x.querySelector('.k-panel__b'); return { rows: x.querySelectorAll('.k-hv').length, want: DT.growers.length, next: x.querySelectorAll('.k-track .k-hd--next').length, wn: DT.lots.filter(DT.isNext).length, wide: b.scrollWidth - b.clientWidth, months: [...x.querySelectorAll('.k-months span')].map((s) => s.getBoundingClientRect()).every((r, i, a) => a.every((q, j) => i === j || r.right <= q.left || r.left >= q.right)) }; });
      ok(hv.rows === hv.want && hv.next === hv.wn && hv.wide <= 0 && hv.months, `harvests: ${JSON.stringify(hv)}`);
      await p.keyboard.press('Escape'); await wait(250); ok(await ev(() => !document.querySelector('.dt-layer') && document.activeElement.getAttribute('data-k-tool') === 'crop'), `Escape on the harvests: ${await act()}`);

      step = 'farm page';
      await ev(() => { document.querySelector('.k-card').scrollIntoView({ block: 'center' }); }); await wait(100); const y0 = await ev(() => scrollY); await p.click('.k-card'); await wait(350);
      const pg = await ev(() => { const h = document.getElementById('k-pg-t'); return { url: location.hash, h: h && h.textContent, focus: document.activeElement === h, h1: document.querySelectorAll('h1').length, y: scrollY, ents: document.querySelectorAll('.k-ent').length, tag: !!document.querySelector('.k-pg__ex .dt-ex, .k-pg__ex [class*="ex"]') || /por confirmar|to confirm|ejemplo|sample/i.test(document.querySelector('.k-pg__ex').textContent), lots: document.querySelectorAll('[data-lotcard]').length }; });
      ok(/\/finca\/miraflores$/.test(pg.url) && /Miraflores/.test(pg.h) && pg.focus && pg.h1 === 1 && pg.y < 5 && pg.ents >= 2 && pg.tag && pg.lots > 0, `the farm page: ${JSON.stringify(pg)}`);
      ok((await over()) <= 0, `overflow on the farm page: ${await over()}`);
      await p.locator('.k-ent summary').first().click(); await wait(80); ok(await ev(() => document.querySelector('.k-ent details').open), 'an entry does not unfold');
      await ev((l) => DT.setLang(l === 'es' ? 'en' : 'es'), lang); await wait(200); ok(await ev(() => /\/finca\/miraflores/.test(location.hash) && !!document.getElementById('k-pg-t')), 'the language switch left the farm page'); await ev((l) => DT.setLang(l), lang); await wait(150);
      const lot = await ev(() => { const a = [...document.querySelectorAll('#dt-main a[data-lotcard]')].find((x) => !x.classList.contains('is-off')); a.scrollIntoView({ block: 'center' }); window.__y = scrollY; a.click(); return a.getAttribute('data-lotcard'); }); await p.waitForSelector('#pp-name');
      await p.goBack(); await wait(350); const bk = await ev(() => ({ on: !!document.getElementById('k-pg-t'), d: Math.abs(scrollY - window.__y) })); ok(bk.on && bk.d < 80, `back from ${lot} to the farm: ${JSON.stringify(bk)}`);
      await ev(() => document.querySelector('.k-pg__back').click()); await p.waitForSelector('[data-f-q]'); await wait(350); const y1 = await ev(() => scrollY); ok(Math.abs(y1 - y0) < 80, `back to the farms at ${y1}, was at ${y0}`);
      await p.click('.k-news .k-post >> nth=0'); await wait(400);
      ok(await ev(() => { const e = document.querySelector('.k-ent details[open]'); if (!e) return false; const r = e.closest('.k-ent').getBoundingClientRect(); return /\/finca\/[\w~-]+\/[\w-]+$/.test(location.hash) && r.top >= 0 && r.top < 300 && document.activeElement.closest('.k-ent'); }), `an entry from the journal does not open at its place: ${await act()}`);

      step = 'addresses'; /* a farm that does not exist, and markup in the address and the search */
      await go('/finca/no-existe'); ok(!!(await p.$('[data-f-q]')), 'an unknown farm does not open the category');
      await go('/finca/%3Cimg%20src=x%20onerror=window.__x=1%3E'); await go('/finca/miraflores/%3Cimg%20src=x%20onerror=window.__x=1%3E'); await go('');
      await p.fill('[data-f-q]', '<img src=x onerror=window.__x=1>'); await wait(350); ok(!(await ev(() => window.__x)) && !(await p.$('#dt-main img[src="x"]')), 'markup from the address or the search ran');
      await p.fill('[data-f-q]', ''); await wait(250);

      step = 'sizes';
      const sz = await ev(() => { const v = (e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; }; const low = [...document.querySelectorAll('.k-tool,.k-card,.k-cmpb,.k-sw>button,.k-m,.dt-find__btn')].filter(v).filter((e) => e.getBoundingClientRect().height < 36).map((e) => e.className); const tiny = [...document.querySelectorAll('.k-kit *,.k-card *,.k-facts *,.k-news *')].filter((e) => v(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())).filter((e) => parseFloat(getComputedStyle(e).fontSize) < 11).map((e) => e.className || e.tagName); return { low, tiny }; });
      ok(!sz.low.length && !sz.tiny.length, `too small: ${JSON.stringify(sz)}`); ok((await over()) <= 0, `overflow: ${await over()}`);
      const real = errs.filter((e) => !/ERR_|Failed to load/.test(e)); ok(!real.length, `console errors: ${real.slice(0, 3).join(' | ')}`);
    } catch (e) { checks++; fails++; out.push(`FAIL ${tag} exception at «${step}»: ${String(e.message).split('\n').slice(0, 3).join(' / ')}`); }
    await ctx.close();
  };
  const jobs = []; for (const w of WIDTHS) for (const l of LANGS) jobs.push([w, l]);
  const run = async () => { while (jobs.length) { const [w, l] = jobs.shift(); await one(w, l); } }; await Promise.all([run(), run()]);
  if (out.length) console.log(out.join('\n'));
  console.log(`${checks - fails}/${checks} checks passed (refined form 4 · ${WIDTHS.join(',')} px · ${LANGS.join(',')})`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
