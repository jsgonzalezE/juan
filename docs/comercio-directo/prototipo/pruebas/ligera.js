// node ligera.js [widths=390] [forms=v72,v73,v74] : what is special about the light forms (A, B and C).
// The first coffee close to the top, their three switches, the one panel (search, filters, compare), short cards, languages and the farm's page.
const { chromium } = require('playwright');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const F4 = require('./forma4');
const WIDTHS = (process.argv[2] || '390').split(',').map(Number); const FORMS = (process.argv[3] || 'v72,v73,v74').split(',');
(async () => {
  const b = await chromium.launch(); let fails = 0, checks = 0; const out = []; const notes = [];
  for (const w of WIDTHS) for (const id of FORMS) {
    const tag = `${id}@${w}`; const phone = w < 700; let step = 'open';
    const ok = (c, m) => { checks++; if (!c) { fails++; out.push(`FAIL ${tag} [${step}] ${m}`); } };
    const mk = async (reduce) => { const ctx = await b.newContext({ viewport: { width: w, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, reducedMotion: reduce ? 'reduce' : 'no-preference' }); const p = await ctx.newPage(); p.setDefaultTimeout(12000); const errs = []; p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message)); return { ctx, p, errs }; };
    const { ctx, p, errs } = await mk(false); const wait = (t) => p.waitForTimeout(t); const ev = (f, a) => p.evaluate(f, a);
    const over = () => ev(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    const go = async (h) => { await p.goto(`${BASE}#${id}-${h}`, { waitUntil: 'load' }); };
    /* visible controls at least 44 px to the finger, counting the extra area drawn with ::after or ::before */
    const small = (root) => ev((root) => [...document.querySelectorAll(`${root} button, ${root} a, ${root} summary, ${root} input`)].filter((el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); if (!r.width || s.visibility === 'hidden' || el.closest('.dt-how,.dt-pp') || el.matches('.dt-link,.dt-chipx')) return false; let h = r.height; ['::after', '::before'].forEach((x) => { const a = getComputedStyle(el, x); if (a.content !== 'none' && a.position === 'absolute') h = Math.max(h, parseFloat(a.height) || 0); }); return h < 43.5; }).map((el) => `${el.className || el.tagName} ${Math.round(el.getBoundingClientRect().height)}`), root);
    try {
      await go('es'); await F4.ready(p); await wait(700);
      const top = await ev(() => { const q = (s) => { const e = document.querySelector(s); return e ? Math.round(e.getBoundingClientRect().top + scrollY) : null; }; const s = document.querySelector('#x-farms').getBoundingClientRect().top + scrollY; return { sec: Math.round(s), farm: q('[data-x-block]'), bag: q('.l-card img') }; });
      ok(top.bag !== null && top.bag - top.sec < (phone ? 640 : 700), `the first coffee is ${top.bag - top.sec}px below the start of the section`); notes.push(`${tag}: section ${top.sec}, first farm ${top.farm}, first bag ${top.bag}`);
      ok((await over()) <= 0, `horizontal overflow ${await over()}`);
      ok(await ev(() => document.querySelectorAll('#x-farms [data-k-tool]').length === 3 && [...document.querySelectorAll('#x-farms [data-k-tool], #x-farms [data-f-q], #x-farms [data-f-k]')].every((e) => !e.getClientRects().length)), 'tools or filters are showing before the panel is opened');
      ok(await ev(() => /ejemplo/i.test(document.querySelector('#x-farms .l-ex').textContent) && document.querySelector('#x-farms .l-ex').getClientRects().length > 0), 'the «example prices» tag is missing at the top');
      ok(await ev(() => { const n = DT.openLots().length; return [...document.querySelectorAll('.l-card')].length === n && [...document.querySelectorAll('.l-line')].length === DT.lots.length - n; }), 'cards for sale and lines for the rest do not add up');
      ok(await ev(() => [...document.querySelectorAll('.l-card')].every((a) => /US\$\d/.test(a.innerText) && /Quedan [\d.,]+ kg/.test(a.innerText) && a.innerText.split('\n').length <= 8)), 'a card without price or kilos');
      let s = await small('#x-farms'); ok(!s.length, `small targets at the top: ${s}`); s = await small('#x-all'); ok(!s.length, `small targets in the list: ${s.slice(0, 5)}`);

      step = 'switch';
      const sw = () => ev(() => { const v = DT.kept('view', 'farm'); return { v, on: [...document.querySelectorAll('[data-i-view][aria-pressed="true"]')].every((x) => x.getAttribute('data-i-view') === v), h: document.querySelector('[data-x-block] .dt-title').textContent, act: document.activeElement.getAttribute('data-i-view') }; });
      const h0 = (await sw()).h; await ev(() => document.querySelector('[data-i-view="grower"]').scrollIntoView({ block: 'center', behavior: 'instant' })); await wait(500);
      const at = () => ev(() => Math.round(document.querySelector('[data-i-view="grower"]').getBoundingClientRect().top)); const y0 = await at();
      await p.locator('[data-i-view="grower"]').first().click(); await wait(60);
      const moving = await ev(() => document.getAnimations().length); ok(moving > 0, 'the switch has no animation');
      await wait(1300); let g = await sw(); ok(g.v === 'grower' && g.on && g.act === 'grower' && g.h !== h0, `after the switch ${JSON.stringify(g)}`); ok(Math.abs((await at()) - y0) <= 2, `the switch moved ${(await at()) - y0}px under the finger`);
      if (id === 'v73') ok(await ev(() => [...document.querySelectorAll('.b-in')].every((x) => x.classList.contains('is-b') && x.querySelector('.b-face--a').getAttribute('aria-hidden') === 'true' && !x.querySelector('.b-face--b').hasAttribute('aria-hidden'))), 'the photos did not end on the growers’ side');
      ok((await over()) <= 0, `overflow in the growers view ${await over()}`);
      ok(await ev(() => [...document.querySelectorAll('.dt-nopic__t')].filter((t) => t.getClientRects().length).every((t) => { const b = t.closest('[data-x-block]'); const h = b.querySelector('.dt-title').getBoundingClientRect(); const r = t.getBoundingClientRect(); return r.bottom <= h.top || r.top >= h.bottom || r.right <= h.left || r.left >= h.right; })), 'the «portrait to come» tag sits on the name');
      await ev(() => { const e = [...document.querySelectorAll('[data-i-view="farm"]')].find((x) => x.getClientRects().length); e.click(); }); await wait(1200); ok((await sw()).h === h0, 'the switch does not go back');

      step = 'panel';
      await ev(() => scrollTo(0, 0)); await wait(200); const open = () => ev(() => { const x = document.querySelector('#dt-find-p'); const r = x.getBoundingClientRect(); return { on: !x.hidden, exp: document.querySelector('[data-f-toggle]').getAttribute('aria-expanded'), l: Math.round(r.left), r: Math.round(r.right), t: Math.round(r.top), b: Math.round(r.bottom), H: innerHeight, W: innerWidth, lock: getComputedStyle(document.documentElement).overflowY, act: x.contains(document.activeElement) }; });
      await p.click('[data-f-toggle]'); await wait(500); let o = await open();
      ok(o.on && o.exp === 'true' && o.act && o.lock === 'hidden' && o.t >= 0 && o.b <= o.H + 1 && o.l >= 0 && o.r <= o.W + 1, `the panel opened as ${JSON.stringify(o)}`);
      const yb = await ev(() => scrollY); await p.mouse.move(phone ? w / 2 : 60, phone ? 20 : 500); if (!phone) await p.mouse.wheel(0, 500); await wait(200); ok((await ev(() => scrollY)) === yb, 'the page moves behind the panel');
      s = await small('#dt-find-p'); ok(!s.length, `small targets in the panel: ${s}`);
      ok(await ev(() => { const b = document.querySelector('.l-sheet__b'); return b.scrollWidth <= b.clientWidth + 1; }), 'the panel overflows sideways');
      ok(await ev(() => [...document.querySelectorAll('.l-taste')].length === 5 && [...document.querySelectorAll('.l-taste')].every((t) => t.querySelector('svg') && /, \d+ lotes?/.test(t.querySelector('[data-k-ns]').textContent))), 'tastes without icon or without their count for screen readers');
      for (let i = 0; i < 26; i++) await p.keyboard.press('Tab'); ok((await open()).act, 'Tab leaves the panel');
      await p.keyboard.press('Escape'); await wait(200); o = await open(); ok(!o.on && o.lock !== 'hidden' && await ev(() => document.activeElement.hasAttribute('data-f-toggle')), `Escape: ${JSON.stringify(o)}, focus on ${await ev(() => document.activeElement.className)}`);
      await p.click('[data-f-toggle]'); await wait(450); await p.mouse.click(phone ? w / 2 : 60, phone ? 20 : 500); await wait(200); ok(!(await open()).on, 'touching outside does not close it');
      await p.click('[data-f-toggle]'); await wait(450); await p.click('[data-f-k][data-f-v="flower"]'); await wait(200);
      ok(/Ver \d+ lotes?/.test(await p.textContent('[data-k-fdone]')) && await ev(() => document.querySelector('[data-f-k][data-f-v="flower"]').getAttribute('aria-pressed') === 'true'), `after «Floral» the button says ${await p.textContent('[data-k-fdone]')}`);
      const want = Number((await p.textContent('[data-k-fdone]')).match(/\d+/)[0]); await p.click('[data-k-fdone]'); await wait(900);
      const res = await ev(() => { const c = document.querySelector('[data-f-count]').getBoundingClientRect(); const m = document.querySelector('[data-x-mini]'); const mr = m.classList.contains('is-shown') && getComputedStyle(m).visibility === 'visible' ? m.getBoundingClientRect() : null; return { n: document.querySelectorAll('#x-all [data-lotcard]').length, seen: c.height > 0 && c.top >= DT.idea.headH() - 2 && c.bottom <= innerHeight && (!mr || c.top >= mr.bottom - 1 || c.bottom <= mr.top + 1), first: !!document.querySelector('[data-x-block] .l-card') }; });
      ok(res.n === want && res.seen && res.first, `the results: ${JSON.stringify(res)}, wanted ${want}`);
      ok(await ev(() => [...document.querySelectorAll('[data-x-find]')].some((x) => x.classList.contains('has-n')) && !document.querySelector('[data-f-n]').hidden), 'the button does not say that a filter is on');
      await p.click('[data-f-toggle]'); await wait(450); const dis = await ev(() => document.querySelectorAll('#dt-find-p [data-f-k]:disabled').length); ok(dis > 0, 'options without results are not switched off'); await p.click('[data-k-fclear]'); await wait(250); ok(await ev(() => !DT.idea.F.active()), '«Borrar todo» left something on');
      await p.fill('[data-f-q]', '<img src=x onerror=window.__x=1>'); await wait(350); ok(!(await ev(() => window.__x)) && !(await p.$('#dt-main img[src="x"]')), 'markup typed in the search was run');
      await p.fill('[data-f-q]', 'gigante'); await p.keyboard.press('Enter'); await wait(800); ok(!(await open()).on && await ev(() => [...document.querySelectorAll('[data-x-block]')].every((x) => DT.grower(x.getAttribute('data-x-block')).town === 'gigante')), 'Enter in the search does not show Gigante');
      await p.click('[data-f-toggle]'); await wait(400); await p.click('[data-k-fclear]'); await wait(150); await p.click('.l-more>summary'); await wait(150); ok(await ev(() => document.querySelectorAll('.l-more[open] [data-f-k]').length > 6), '«Más filtros» does not open');
      for (const [k, txt] of [['farm', /fincas/i], ['lot', /cafés|lotes/i], ['crop', /cosecha/i]]) {
        if (!(await open()).on) { await p.click('[data-f-toggle]'); await wait(400); }
        await p.click(`[data-k-tool="${k}"]`); await p.waitForSelector('.dt-layer.is-in'); await wait(350); const t = await ev(() => ({ t: document.querySelector('.dt-layer').innerText.slice(0, 900), act: document.querySelector('.dt-layer').contains(document.activeElement), sheet: !document.querySelector('#dt-find-p').hidden })); ok(txt.test(t.t) && t.act && !t.sheet, `the tool ${k}: ${JSON.stringify(t).slice(0, 160)}`);
        await p.keyboard.press('Escape'); await wait(450); ok(!(await p.$('.dt-layer.is-in')) && await ev(() => getComputedStyle(document.documentElement).overflowY !== 'hidden'), `the tool ${k} does not close or leaves the page locked`);
      }

      step = 'strip';
      await ev(() => { const x = document.querySelectorAll('[data-x-block]')[2]; scrollTo({ top: x.getBoundingClientRect().top + scrollY - 160, behavior: 'instant' }); }); await wait(500);
      const st = await ev(() => { const m = document.querySelector('[data-x-mini]'); const r = m.getBoundingClientRect(); const on = m.querySelector('.is-on'); return { top: Math.round(r.top), head: Math.round(DT.idea.headH()), on: on && on.getAttribute('data-i-farm'), want: document.querySelectorAll('[data-x-block]')[2].getAttribute('data-x-block'), shown: m.classList.contains('is-shown') }; });
      ok(st.shown && Math.abs(st.top - st.head) <= 2 && st.on === st.want, `the strip while reading: ${JSON.stringify(st)}`);
      const y1 = await ev(() => scrollY); await p.click('[data-x-find]'); await wait(450); { const o2 = await open(); const y2 = await ev(() => scrollY); ok(o2.on && Math.abs(y2 - y1) < 3, `the strip button: open ${o2.on}, page ${y1} → ${y2}`); } await p.keyboard.press('Escape'); await wait(200); ok(await ev(() => document.activeElement.hasAttribute('data-x-find')), 'the focus did not go back to the strip button');

      step = 'farm page';
      await ev(() => { const a = document.querySelectorAll('[data-x-block]')[1].querySelector('.l-go'); a.scrollIntoView({ block: 'center' }); window.__y = scrollY; a.click(); }); await p.waitForSelector('#k-pg-t'); await wait(300); ok(p.url().includes('/finca/'), `the farm page: ${p.url()}`); await ev(() => document.querySelector('.k-pg__back').click()); await F4.ready(p); await wait(400); ok(await ev(() => Math.abs(scrollY - window.__y) < 80), 'back from the farm page lost the place');

      step = 'english'; await ev(() => DT.setLang('en')); await wait(400);
      const en = await ev(() => document.querySelector('#x-farms').innerText + document.querySelector('#x-all').innerText + document.querySelector('#dt-find-p').textContent); const left = (en.match(/\b(finca[s]?(?! (Miraflores|Villa|El|La))|caficultor\w*|quedan|buscar|cosecha|cafés|hoy|ver)\b/gi) || []); ok(!left.length, `Spanish left in English: ${left.slice(0, 6)}`); ok((await over()) <= 0, 'overflow in English');
      ok(!errs.length, `console: ${errs.slice(0, 3)}`);

      step = '50 farms'; await ev(() => sessionStorage.setItem('dt:scale', '50')); await go('es'); await p.reload({ waitUntil: 'load' }); await F4.ready(p); await wait(500);
      const n50 = await ev(() => ({ b: document.querySelectorAll('[data-x-block]').length, c: document.querySelectorAll('[data-x-chip]').length, more: !!document.querySelector('[data-f-more]') })); ok(n50.b === 6 && n50.c === 50 && n50.more, `50 farms: ${JSON.stringify(n50)}`); ok((await over()) <= 0, 'overflow with 50 farms');
      await p.click('[data-f-more]'); await wait(300); ok(await ev(() => document.querySelectorAll('[data-x-block]').length === 12 && document.activeElement.matches('.dt-title')), '«Ver más» does not add six or loses the focus');

      step = 'less motion'; const r = await mk(true); await r.p.goto(`${BASE}#${id}-es`, { waitUntil: 'load' }); await F4.ready(r.p); await r.p.waitForTimeout(400); await r.p.locator('[data-i-view="grower"]').first().click(); await r.p.waitForTimeout(40);
      ok(await r.p.evaluate(() => document.getAnimations().filter((a) => a.effect.target && a.effect.target.closest('#dt-main') && (a.effect.getComputedTiming().duration || 0) > 50).length === 0), 'animations run with reduced motion'); await r.ctx.close();
    } catch (e) { fails++; checks++; out.push(`FAIL ${tag} exception at «${step}»: ${String(e.message).split('\n').slice(0, 3).join(' / ')}${errs.length ? ' | ' + errs.slice(0, 2) : ''}`); }
    await ctx.close();
  }
  console.log(out.join('\n')); console.log(notes.join('\n')); console.log(`${checks - fails}/${checks} checks passed (${FORMS.join(',')} · ${WIDTHS.join(',')} px)`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
