// node variantes.js [widths=390,1280] : the ten versions built on E (E1 to E10, v77-v86). First what they share with E, then the idea of each one.
// DT_FORMS=v77,v84 limits the versions. DT_BASE as in the other tests.
const { chromium } = require('playwright');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const WIDTHS = (process.argv[2] || '390,1280').split(',').map(Number);
const ALL = ['v77', 'v78', 'v79', 'v80', 'v81', 'v82', 'v83', 'v84', 'v85', 'v86', 'v87'];
const IDS = (process.env.DT_FORMS ? process.env.DT_FORMS.split(',') : ALL).filter((x) => ALL.includes(x));
(async () => {
  const b = await chromium.launch(); let checks = 0, fails = 0; const out = [];
  const jobs = []; WIDTHS.forEach((w) => IDS.forEach((id) => [5, 50].forEach((n) => jobs.push([w, id, n]))));
  const run = async ([w, id, n]) => {
    const phone = w < 768; const tag = `${id}@${w}·${n}`; const ok = (c, m) => { checks++; if (!c) { fails++; out.push(`FAIL ${tag} ${m}`); } };
    const ctx = await b.newContext({ viewport: { width: w, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, reducedMotion: 'reduce' }); const p = await ctx.newPage(); p.setDefaultTimeout(8000);
    const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    const ev = (f, a) => p.evaluate(f, a); const wait = (t = 220) => p.waitForTimeout(t);
    const over = async (where) => ok((await ev(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0, `horizontal overflow (${where})`);
    const to = (i) => ev((k) => { const x = document.querySelectorAll('[data-x-block]')[k]; scrollTo(0, x.getBoundingClientRect().top + scrollY - 190); }, i);
    const idx = '[data-x-idx] button[data-i-farm]'; const barShown = () => ev(() => { const m = document.querySelector('[data-x-mini]'); return !!m && m.classList.contains('is-shown') && getComputedStyle(m).display !== 'none'; });
    const col = id === 'v83' && w >= 1024;
    try {
      await p.goto(BASE); await ev((s) => { sessionStorage.clear(); if (s > 5) sessionStorage.setItem('dt:scale', String(s)); }, n);
      await p.goto(`${BASE}#${id}-es`); await p.reload(); await p.waitForSelector('[data-x-block]'); await wait(300);

      /* ---- shared with E ---- */
      ok((await p.$$(idx)).length === n, `the row at the top offers ${(await p.$$(idx)).length} farms`);
      ok(/Fincas/i.test(await p.textContent('.l-find [data-i-view=farm]')) && /Caficultores/i.test(await p.textContent('.l-find [data-i-view=grower]')), 'the two views have their word at the top');
      await over('open');
      const names0 = await p.$$eval('[data-x-block] h3', (h) => h.map((x) => x.textContent.trim()));
      await p.click('.l-find [data-i-view=grower]'); await wait();
      ok(await ev(() => document.querySelector('.l-find [data-i-view=grower]').getAttribute('aria-pressed') === 'true') && (await p.$$eval('[data-x-block] h3', (h) => h.map((x) => x.textContent.trim())))[0] !== names0[0], 'Growers does not change the names of the list');
      await over('growers'); await p.click('.l-find [data-i-view=farm]'); await wait();
      if (n === 5) { ok(await ev(() => !/undefined|NaN|\[object/.test(document.querySelector('#dt-main').innerText)), 'a broken text on the page'); }
      await to(1); await wait(350);
      if (!col) {
        ok(await barShown(), 'the bar does not come in while reading the list');
        const bar = await ev(() => { const v = [...document.querySelectorAll('[data-x-mini] [data-i-view]')]; return { n: v.length, h: Math.min(...v.map((x) => x.getBoundingClientRect().height)), w: Math.min(...v.map((x) => x.getBoundingClientRect().width)), lab: v.every((x) => x.getAttribute('aria-label') || x.textContent.trim()), ico: v.every((x) => x.querySelector('svg')) }; });
        ok(bar.n === 2 && bar.h >= 43.5 && bar.w >= 43.5 && bar.lab && bar.ico, `the two views in the bar: ${JSON.stringify(bar)}`);
      } else ok(!(await barShown()), 'the bar shows next to the column');
      await over('reading');
      /* the panel of filters: nothing of the page over it, and one filter button in view while reading */
      ok(await ev(() => [...document.querySelectorAll('.e-flt,[data-x-find]')].filter((x) => { const r = x.getBoundingClientRect(); const c = getComputedStyle(x); return r.width > 1 && r.top >= 0 && r.bottom <= innerHeight && c.visibility !== 'hidden' && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) && x.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); }).length === 1), 'not exactly one filter button in view while reading');
      await ev(() => [...document.querySelectorAll('[data-x-find]')].find((x) => x.getBoundingClientRect().width > 1).click()); await wait(350);
      ok(await ev(() => { const q = document.querySelector('[data-f-q]').getBoundingClientRect(); const t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return !!t && !!t.closest('#dt-find-p'); }), 'the panel of filters is behind the page'); await p.keyboard.press('Escape'); await wait();

      /* ---- each idea ---- */
      await ev(() => scrollTo(0, 0)); await wait();
      if (id === 'v77') {
        const th = () => ev(() => { const s = document.querySelector('.l-find .e1-sel'); const t = s.querySelector('.e1-th').getBoundingClientRect(); const on = s.querySelector('[aria-pressed=true]').getBoundingClientRect(); return Math.abs(t.left - on.left) + Math.abs(t.width - on.width); });
        ok((await th()) < 2, 'the dark pill is not on Farms'); await p.click('.l-find [data-i-view=grower]'); await wait(); ok((await th()) < 2, 'the dark pill did not move to Growers');
        await to(1); await wait(350); const wd = () => ev(() => [...document.querySelectorAll('.e1-sel--bar .e1-w')].map((x) => Math.round(x.getBoundingClientRect().width)));
        let a = await wd(); /* the narrowest phones have no room: icons only */ if (w < 340) ok(a[0] < 2 && a[1] < 2, `icons only at ${w}: ${a}`); else ok(a[0] < 2 && a[1] > 30, `in the bar the word stays only where you are: ${a}`);
        await p.click('.e1-sel--bar [data-i-view=farm]'); await wait(350); a = await wd(); if (w >= 340) ok(a[0] > 20 && a[1] < 2, `the word did not follow the change of view: ${a}`);
      }
      if (id === 'v78') {
        ok(/A qué quieres que sepa/.test(await p.textContent('.e2-q')) && (await p.$$('.e2-t svg')).length === 5, 'the question and its five drawings');
        await p.click('.e2-t[data-f-v=choco]'); await wait(); const r = await ev(() => { const F = DT.idea.F; const now = F.res().flatMap((x) => x.lots).filter(DT.isOpen); return { n: now.length, min: DT.money(Math.min(...now.map(DT.fromPrice))), text: document.querySelector('[data-e2-ans]').innerText }; });
        ok(r.text.startsWith(`${r.n} café`) && r.text.includes(`desde ${r.min}`), `the answer does not say how many and from what price: ${JSON.stringify(r)}`);
        await p.click('.e2-t[data-f-v=choco]'); await wait(); ok(/en \d+ fincas/.test(await p.textContent('[data-e2-ans]')), 'the answer did not come back to every coffee');
        await ev(() => { DT.keep('q', 'zzzz'); DT.setLang('en'); }); await wait(350); ok(/Nothing like that/.test(await p.textContent('[data-e2-ans]')), `the answer with nothing found: ${await p.textContent('[data-e2-ans]')}`);
      }
      if (id === 'v79') {
        const say = async (k) => (await p.textContent(`[data-e3-t="${k}"]`)).trim(); ok((await say('taste')) === 'lo que sea' && (await say('max')) === 'cualquier precio', 'the sentence at the start');
        const h0 = await ev(() => document.querySelector('.e3').offsetHeight);
        await p.click('[data-e3=taste]'); await wait(); const m = await ev(() => { const x = document.querySelector('[data-e3-m=taste]'); const r = x.getBoundingClientRect(); return { open: !x.hidden, in: r.left >= 0 && r.right <= innerWidth + 0.5 && r.top >= document.querySelector('[data-e3=taste]').getBoundingClientRect().bottom, foc: x.contains(document.activeElement), small: [...x.querySelectorAll('button')].filter((q) => q.getBoundingClientRect().height < 43.5).length }; });
        ok(m.open && m.in && m.foc && !m.small, `the flavours of the sentence: ${JSON.stringify(m)}`);
        await p.keyboard.press('Escape'); await wait(120); ok(await ev(() => document.querySelector('[data-e3-m=taste]').hidden && document.activeElement === document.querySelector('[data-e3=taste]')), 'Escape does not close the choices or loses the place');
        await p.click('[data-e3=taste]'); await wait(120); await p.click('.e3-o[data-f-v=choco]'); await wait(); ok((await say('taste')) === 'chocolate' && await ev(() => DT.idea.F.f().taste.join() === 'choco' && document.querySelector('[data-e3-m=taste]').hidden), `choosing chocolate: ${await say('taste')}`);
        await p.click('[data-e3=max]'); await wait(120); await p.click('.e3-o[data-f-k=max][data-f-v="20"]'); await wait(); ok(/hasta US\$20/.test(await say('max')) && (await p.textContent('.e3 [data-f-n]')) === '2', `the price in the sentence: ${await say('max')}`);
        ok(await ev(() => [...document.querySelectorAll('#dt-main a[data-lotcard]')].every((c) => { const l = DT.lot(c.getAttribute('data-lotcard')); return DT.isOpen(l) && DT.fromPrice(l) <= 20; })), 'a coffee over the price of the sentence');
        if (phone) ok(Math.abs((await ev(() => document.querySelector('.e3').offsetHeight)) - h0) <= 1, 'the page moves when a choice changes the sentence');
        await p.click('[data-e3=taste]'); await wait(120); await p.click('[data-e3-any=taste]'); await wait(); ok((await say('taste')) === 'lo que sea' && await ev(() => !DT.idea.F.f().taste.length), '«lo que sea» does not take the flavour off');
        await p.click('[data-e3=max]'); await wait(120); await p.click('.d-top', { position: { x: 3, y: 3 } }); await wait(120); ok(await ev(() => document.querySelector('[data-e3-m=max]').hidden), 'tapping outside does not close the choices');
      }
      if (id === 'v80') {
        const g = await ev(() => { const x = [...document.querySelectorAll('.x-farm')].slice(0, 2).map((e) => e.getBoundingClientRect()); const c = document.querySelector('.x-farm'); return { side: Math.abs(x[0].top - x[1].top) < 2, same: Math.abs(x[0].height - x[1].height) < 2, bg: getComputedStyle(c).backgroundColor, page: getComputedStyle(document.querySelector('.x-all')).backgroundColor, inside: !!c.querySelector('.x-cover') && !!c.querySelector('[data-lotcard]') }; });
        ok(g.inside && g.bg === 'rgb(255, 255, 255)' && g.page !== g.bg, `the card: ${JSON.stringify(g)}`); ok(phone ? !g.side : g.side && g.same, `two by two: ${JSON.stringify(g)}`);
        if (!phone && n === 5) ok(await ev(() => { const x = [...document.querySelectorAll('.x-farm')]; return x[4].getBoundingClientRect().width > x[0].getBoundingClientRect().width * 1.8; }), 'the fifth farm does not fill its row');
      }
      if (id === 'v81') {
        const open = () => p.$$eval('.e5', (a) => a.map((x) => (x.querySelector('.e5-b').getAttribute('aria-expanded') === 'true') + (x.querySelector('.e5-p').hidden ? 0 : 1))); let o = await open();
        ok(o[0] === 2 && o.slice(1).every((x) => x === 0), `only the first farm starts open: ${o}`);
        await p.click('.e5:nth-of-type(2) .e5-b'); await wait(); o = await open(); ok(o[0] === 2 && o[1] === 2, `tapping the second did not open it: ${o}`);
        await p.click('.e5:nth-of-type(2) .e5-b'); await wait(); ok((await open())[1] === 0, 'tapping again did not close it');
        await p.click('[data-e5-all]'); await wait(); ok((await open()).every((x) => x === 2) && /Cerrar todas/.test(await p.textContent('[data-e5-all]')) && await ev(() => document.activeElement.hasAttribute('data-e5-all')), '«Abrir todas»');
        await p.click('[data-e5-all]'); await wait(); ok((await open()).every((x) => x === 0), '«Cerrar todas»');
        await ev(() => document.querySelectorAll('[data-x-idx] button[data-i-farm]')[3].click()); await wait(500); const t = await ev(() => { const x = document.querySelectorAll('.e5')[3]; return { open: x.classList.contains('is-open'), top: x.getBoundingClientRect().top }; }); ok(t.open && t.top >= 60 && t.top < 320, `going to a farm from its circle opens it: ${JSON.stringify(t)}`);
        await ev(() => DT.setLang('en')); await wait(300); ok((await open())[3] === 2, 'the open farm closes when the language changes');
      }
      if (id === 'v82') {
        const r = await ev(() => { const c = [...document.querySelectorAll('.e6')]; const right = c.map((x) => Math.round(x.querySelector('.dt-prod__price').getBoundingClientRect().right)); const art = document.querySelector('[data-x-block]').getBoundingClientRect(); return { n: c.length, h: Math.max(...c.map((x) => x.getBoundingClientRect().height)), right: new Set(right).size, art: art.height, unit: c.every((x) => /340 g/.test(x.textContent) && /Quedan/.test(x.textContent)) }; });
        ok(r.n > 0 && r.h <= (w < 340 ? 130 : 118) && r.unit, `the lines of the menu: ${JSON.stringify(r)}`); ok(r.right === 1, `the prices are not in one column: ${r.right}`); ok(r.art < (phone ? 640 : 560), `a whole farm does not fit on the screen: ${Math.round(r.art)} px`);
      }
      if (id === 'v83') {
        if (!col) { await to(1); await wait(350); const r = await ev(() => { const m = document.querySelector('[data-x-mini]').getBoundingClientRect(); const v = document.querySelector('.vb').getBoundingClientRect(); return { low: m.top > innerHeight * 0.7, free: m.bottom <= v.top, words: [...document.querySelectorAll('.e7-tabs span,.e7-l')].map((x) => x.textContent) }; }); ok(r.low && r.free && r.words.join() === 'Fincas,Caficultores,Filtros', `the bar at the bottom: ${JSON.stringify(r)}`);
          await p.click('[data-d-pick]'); await wait(); ok(await ev(() => { const m = document.querySelector('[data-d-menu]').getBoundingClientRect(); return m.height > 100 && m.top >= 0 && m.bottom <= document.querySelector('[data-x-mini]').getBoundingClientRect().top + 2; }), 'the list of farms does not open upwards'); await p.keyboard.press('Escape'); }
        else { const a = await ev(() => { const c = document.querySelector('#x-farms').getBoundingClientRect(); const f = document.querySelector('[data-x-block]').getBoundingClientRect(); return { left: c.right <= f.left, top: Math.abs(c.top - f.top) }; }); ok(a.left && a.top < 4, `the column and the first farm: ${JSON.stringify(a)}`);
          await to(2); await wait(400); const s = await ev(() => { const c = document.querySelector('#x-farms'); const r = c.getBoundingClientRect(); const on = [...document.querySelectorAll('.d-idx [aria-current=true]')].map((x) => x.getAttribute('data-i-farm')); return { top: Math.round(r.top), bottom: r.bottom <= innerHeight, on, want: document.querySelectorAll('[data-x-block]')[2].getAttribute('data-x-block'), q: document.querySelector('.e-flt').getBoundingClientRect().bottom <= innerHeight, apart: document.querySelector('.d-idx').getBoundingClientRect().bottom <= document.querySelector('.e-sec').getBoundingClientRect().top + 1 && document.querySelector('.d-idx .d-row').getBoundingClientRect().height <= 330 }; }); ok(s.top > 60 && s.top < 130 && s.bottom && s.on.length === 1 && s.on[0] === s.want && s.q && s.apart, `the column while reading: ${JSON.stringify(s)}`); }
      }
      if (id === 'v84') {
        const r = await ev(() => { const mid = (g) => { const x = (String(DT.grower(g).altitude).replace(/,/g, '').match(/\d{4}/g) || []).map(Number); return x.reduce((a, c) => a + c, 0) / x.length; }; const c = [...document.querySelectorAll('.e8 button[data-i-farm]')].map((x) => [mid(x.getAttribute('data-i-farm')), x.querySelector('.d-c__ph').getBoundingClientRect().top, x.querySelector('.e8-a').textContent.trim()]); const s = [...c].sort((a, d) => d[0] - a[0]); return { order: s.every((x, i) => !i || x[1] >= s[i - 1][1] - 0.6), m: c.every((x) => /\d/.test(x[2])), h: document.querySelector('.e8-m').getBoundingClientRect().width / document.querySelector('.e8').scrollWidth }; });
        ok(r.order && r.m && r.h > 0.9, `the farms on the mountain: ${JSON.stringify(r)}`);
        if (n === 5) { await p.click('.e-pill[data-f-v=flower]'); await wait(); const f = await ev(() => ({ all: document.querySelectorAll('.e8 .d-c').length, out: document.querySelectorAll('.e8 .is-out').length, btn: document.querySelectorAll('.e8 button').length, res: DT.idea.F.res().length })); ok(f.all === 5 && f.btn === f.res && f.out === 5 - f.res, `the mountain with a search: ${JSON.stringify(f)}`); }
      }
      if (id === 'v85') {
        const r = await ev(() => { const c = [...document.querySelectorAll('.e9-p')]; return { h: Math.min(...c.map((x) => x.getBoundingClientRect().height)), text: c.every((x) => /\d+ cafés?( ·)? desde US\$\d+/.test(x.innerText.replace(/\s+/g, ' ')) || /hoy no hay/.test(x.innerText)), photo: document.querySelectorAll('.x-farm .x-cover').length }; }); ok(r.h >= 118 && r.text && !r.photo, `the big photos: ${JSON.stringify(r)}`);
        await ev(() => document.querySelectorAll('.e9-p')[2].click()); await wait(500); const t = await ev(() => document.querySelectorAll('[data-x-block]')[2].getBoundingClientRect().top); ok(t >= 60 && t < 320, `a photo did not take you to its coffees: ${t}`);
        if (n === 5) { await p.click('.e-pill[data-f-v=flower]'); await wait(); const f = await ev(() => ({ out: document.querySelectorAll('.e9 .is-out').length, res: DT.idea.F.res().length })); ok(f.out === 5 - f.res, `the photos with a search: ${JSON.stringify(f)}`); }
      }
      if (id === 'v86') {
        await to(1); await wait(500);
        if (w >= 1024) { const g = () => ev(() => { const s = document.querySelector('.e10-side').getBoundingClientRect(); const on = [...document.querySelectorAll('.e10-s.is-on')].map((x) => x.getAttribute('data-e10')); return { top: Math.round(s.top), bottom: s.bottom <= innerHeight, on: on.join() }; }); const a = await g(); await to(3); await wait(500); const c = await g(); const ids = await p.$$eval('[data-x-block]', (x) => x.map((q) => q.getAttribute('data-x-block'))); ok(a.on === ids[1] && c.on === ids[3] && a.bottom && Math.abs(a.top - c.top) < 2, `the photo at the left: ${JSON.stringify([a, c])}`); }
        else { const r = await ev(() => { const x = document.querySelectorAll('[data-x-block]')[1]; const cv = x.querySelector('.x-cover'); const y0 = cv.getBoundingClientRect().top; const m = document.querySelector('[data-x-mini]').getBoundingClientRect(); scrollBy(0, y0 - m.bottom + 60); return m.bottom; }); await wait(300); const s = await ev(() => { const x = document.querySelectorAll('[data-x-block]')[1]; return { photo: Math.round(x.querySelector('.x-cover').getBoundingClientRect().top), bar: Math.round(document.querySelector('[data-x-mini]').getBoundingClientRect().bottom), over: x.querySelector('.a-body').getBoundingClientRect().top < x.querySelector('.x-cover').getBoundingClientRect().bottom - 60 }; }); ok(Math.abs(s.photo - s.bar) <= 3 && s.over, `the photo holds under the bar: ${JSON.stringify([r, s])}`); }
      }
      await over('at the end');
      /* what is typed is shown as text, never as markup */
      await ev(() => { DT.keep('q', '<img src=x onerror="window.__x=1"><b id=zz>hola</b>'); DT.setLang(DT.lang === 'es' ? 'en' : 'es'); }); await wait(300);
      ok(await ev(() => !window.__x && !document.querySelector('#zz')), 'markup typed in the search ran');
      ok(!errs.length, `console errors: ${errs.slice(0, 3).join(' | ')}`);
    } catch (e) { checks++; fails++; out.push(`FAIL ${tag} exception: ${String(e.message).split('\n')[0]}${errs.length ? ` | ${errs[0]}` : ''}`); }
    await ctx.close();
  };
  await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await run(jobs.shift()); }));
  if (out.length) console.log(out.sort().join('\n')); console.log(`${checks - fails}/${checks} checks passed (E1 to E10 · ${IDS.join(',')} · ${WIDTHS.join(',')} px)`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
