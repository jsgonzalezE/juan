// node version.js vNN [--shots] : checks one version against the audit rules that can be automated (G1, G5, G6, G7, G9, G10)
const { chromium } = require('playwright');
const VER = process.argv[2] || 'v31';
const SHOTS = process.argv.includes('--shots');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const OUT = require('path').join(__dirname, 'salida', VER);
if (SHOTS) require('fs').mkdirSync(require('path').join(__dirname, 'salida'), { recursive: true });
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
let pass = 0, fail = 0;
const check = (name, ok, detail) => { if (ok) pass++; else { fail++; console.log(`FAIL ${name}${detail ? ' :: ' + String(detail).slice(0, 700) : ''}`); } };
const open = async (b, w, lang, o = {}) => {
  const mobile = w < 700;
  const ctx = await b.newContext({ viewport: { width: w, height: mobile ? 844 : 900 }, isMobile: mobile, hasTouch: mobile, userAgent: mobile ? UA : undefined, deviceScaleFactor: 1 });
  if (o.scale) await ctx.addInitScript(() => sessionStorage.setItem('dt:scale', '50'));
  const p = await ctx.newPage(); const errs = [];
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(`${m.type()}: ${m.text()}`); });
  p.on('pageerror', (e) => errs.push(`pageerror: ${e.message}`));
  await p.goto(`${BASE}#${VER}-${lang}`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts && document.fonts.ready);
  await p.waitForTimeout(250);
  return { ctx, p, errs };
};
const full = async (p, path) => {
  await p.evaluate(async () => { document.documentElement.classList.add('dt-shot'); for (const i of document.images) i.loading = 'eager'; for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } window.scrollTo(0, 0); await Promise.all([...document.images].map((i) => (i.complete ? i.decode().catch(() => {}) : new Promise((r) => { i.onload = i.onerror = r; })))); });
  await p.waitForTimeout(200);
  const box = await p.evaluate(() => { const m = document.querySelector('#dt-main').getBoundingClientRect(); return { y: Math.max(0, Math.round(m.top + scrollY) - 8), h: Math.round(m.height) + 16 }; });
  await p.screenshot({ path, fullPage: true, clip: { x: 0, y: box.y, width: await p.evaluate(() => document.documentElement.clientWidth), height: Math.min(box.h, 9000) } });
  await p.evaluate(() => document.documentElement.classList.remove('dt-shot'));
};
(async () => {
  const b = await chromium.launch();
  // widths
  for (const lang of ['es', 'en']) for (const w of [320, 390, 768, 1024, 1200, 1280, 1440]) {
    const { ctx, p, errs } = await open(b, w, lang);
    const r = await p.evaluate(() => { const root = document.querySelector('#dt-main'); const vw = document.documentElement.clientWidth; const inScroller = (el) => { for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { const ox = getComputedStyle(a).overflowX; if (ox !== 'visible') return true; } return false; }; const out = []; root.querySelectorAll('*').forEach((el) => { const bx = el.getBoundingClientRect(); if (!bx.width || !bx.height) return; if ((bx.right > vw + 1 || bx.left < -1) && !inScroller(el)) out.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} ${Math.round(bx.left)}→${Math.round(bx.right)}`); }); return { docW: document.documentElement.scrollWidth, vw, out: out.slice(0, 5), err: /Render error/.test(root.textContent) }; });
    check(`G6 ${lang} ${w}: no horizontal overflow`, r.docW <= r.vw && !r.out.length, JSON.stringify(r));
    check(`${lang} ${w}: no errors`, !errs.length && !r.err, errs.join(' | '));
    if (SHOTS && lang === 'es' && [320, 768, 1024].includes(w)) await full(p, `${OUT}-${w}.png`);
    await ctx.close();
  }
  // content rules, both languages, phone and desktop
  for (const lang of ['es', 'en']) for (const w of [390, 1440]) {
    const { ctx, p, errs } = await open(b, w, lang);
    if (SHOTS) { await p.screenshot({ path: `${OUT}-${w}-${lang}-fold.png` }); await full(p, `${OUT}-${w}-${lang}.png`); }
    const r = await p.evaluate((lang) => {
      const D = window.DT_DATA; const root = document.querySelector('#dt-main'); const txt = root.innerText;
      const res = { bad: [], g7: [], next: [], sold: [] };
      const banned = lang === 'es' ? [/última venta/i, /vendid[oa]s? hace/i, /ventas hasta/i, /reservad/i, /\breserva\b/i, /reservar(?! todavía)/i, /\d,\d{3}\s?m\b/] : [/last sale/i, /sold \d/i, /sales to date/i, /\breserve\b(?!d yet)/i, /reservation/i, /\d\.\d{3}\s?m\b/];
      banned.forEach((re) => { const m = txt.match(re); if (m && !/ni reservar|or reserved yet|sin reserva|no reservation/i.test(txt.slice(Math.max(0, m.index - 30), m.index + 40))) res.bad.push(m[0] + ' @ ' + txt.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\s+/g, ' ')); });
      res.sample = root.querySelectorAll('.dt-sample').length; res.join = root.querySelectorAll('[data-dt-join]').length; res.ex = root.querySelectorAll('.dt-ex').length;
      const cards = [...root.querySelectorAll('[data-lotcard]')];
      res.cards = cards.length;
      const seen = new Set();
      cards.forEach((c) => {
        const id = c.getAttribute('data-lotcard'); const l = DT.lot(id); if (!l || seen.has(id)) return; seen.add(id);
        if (!c.getBoundingClientRect().height) return;
        const g = DT.growerOf(l); const t = c.innerText; const scope = (c.closest('[data-x-farm],.x-farm,[data-x-shop]') || c).innerText;
        const act = [...c.querySelectorAll('button,a')].filter((x) => x.getBoundingClientRect().height > 0);
        if (DT.isOpen(l)) {
          const miss = [];
          if (!scope.includes(g.name)) miss.push('producer');
          if (!c.querySelector('img') && !(c.closest('[data-x-farm],.x-farm,[data-x-shop]') || c).querySelector('img')) miss.push('photo');
          if (!t.toLowerCase().includes(l.variety.toLowerCase())) miss.push('variety');
          if (!t.toLowerCase().includes(DT.t(l.process).toLowerCase())) miss.push('process');
          if (!t.toLowerCase().includes(DT.harvest(l).toLowerCase())) miss.push('harvest');
          if (!(lang === 'es' ? /kg de café verde/ : /kg of green coffee|of green coffee left/).test(t)) miss.push('kg');
          if (!(lang === 'es' ? /actualizado el/i : /updated /i).test(t)) miss.push('updated');
          if (!/US\$\s?\d|\$\d/.test(t)) miss.push('price');
          if (!act.length) miss.push('action');
          if (miss.length) res.g7.push(`${id}: ${miss.join(', ')}`);
        } else if (DT.isNext(l)) {
          const miss = [];
          if (/US\$\s?\d|\$\d/.test(t)) miss.push('shows a price');
          if (c.querySelector('.dt-meter')) miss.push('shows a meter');
          if (!(lang === 'es' ? /Avísame|Aviso activo/ : /Notify me|Alert on/).test(t)) miss.push('no alert action');
          if (!(lang === 'es' ? /estimada para/ : /expected in/).test(t)) miss.push('no estimated month');
          if (miss.length) res.next.push(`${id}: ${miss.join(', ')}`);
        } else {
          const miss = [];
          if (c.querySelector('[data-add],[data-x-add]')) miss.push('has add');
          if (!c.querySelector('[data-dt-follow]') && !c.querySelector('[data-dt-lot]') && !c.querySelector('[data-x-view]')) miss.push('no follow/view');
          if (miss.length) res.sold.push(`${id}: ${miss.join(', ')}`);
        }
      });
      /* a lot is on the page, or one tap away behind its farm's selector (role=tab) */
      res.markedAll = D.lots.filter((l) => !root.querySelector(`[data-lotcard="${l.id}"],[data-dt-lot="${l.id}"]`) && !root.querySelector(`[role="tab"][data-x-farm="${l.grower}"]`)).map((l) => l.id);
      const first = root.querySelector('[data-lotcard]') || root.querySelector('[data-dt-lot]');
      res.firstLot = first ? (first.getAttribute('data-lotcard') || first.getAttribute('data-dt-lot')) : null;
      res.firstLotOpen = res.firstLot ? DT.isOpen(DT.lot(res.firstLot)) : false;
      res.small = [];
      root.querySelectorAll('a[href],button,select,input:not([type=hidden]),textarea,summary').forEach((el) => { const cs = getComputedStyle(el); const bx = el.getBoundingClientRect(); if (!bx.width || !bx.height || cs.visibility === 'hidden') return; if (el.tagName === 'A' && cs.display === 'inline' && el.closest('p,li,span')) return; if (el.matches('input[type=checkbox],input[type=radio]')) { const lb = el.closest('label'); if (lb && lb.getBoundingClientRect().height >= 43.5) return; } for (const pe of ['::after', '::before']) { const ps = getComputedStyle(el, pe); if (ps.content !== 'none' && ps.position === 'absolute' && parseFloat(ps.height) >= 43.5) return; } if (bx.height < 43.5 || bx.width < 24) res.small.push(`${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 2).join('.')} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 24)}" ${Math.round(bx.width)}×${Math.round(bx.height)}`); });
      res.small = res.small.slice(0, 8);
      res.tiny = []; const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const seenEl = new Set();
      for (let n = tw.nextNode(); n; n = tw.nextNode()) { const el = n.parentElement; if (!n.nodeValue.trim() || !el || seenEl.has(el)) continue; seenEl.add(el); const bx = el.getBoundingClientRect(); if (!bx.width) continue; const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < 11) res.tiny.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} ${fs}px`); }
      res.tiny = res.tiny.slice(0, 6);
      res.noAlt = [...root.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length;
      return res;
    }, lang);
    check(`${lang} ${w}: no banned wording (last sale, reservations, raw altitude)`, !r.bad.length, r.bad.join(' || '));
    check(`${lang} ${w}: G7 open lots show producer, variety, process, harvest, kg, update, price, action`, !r.g7.length && r.cards > 0, `${r.cards} cards :: ` + r.g7.join(' | '));
    check(`${lang} ${w}: G5 coming harvests are alert-only`, !r.next.length, r.next.join(' | '));
    check(`${lang} ${w}: sold-out lots are not buyable`, !r.sold.length, r.sold.join(' | '));
    check(`${lang} ${w}: every lot is on the page`, !r.markedAll.length, r.markedAll.join(','));
    check(`${lang} ${w}: the first lot in the page is available`, r.firstLotOpen, r.firstLot);
    check(`${lang} ${w}: G1 one sample note, example tags, grower link`, r.sample === 1 && r.join >= 1 && r.ex >= 1, JSON.stringify({ sample: r.sample, join: r.join, ex: r.ex }));
    if (w === 390) check(`${lang} ${w}: G9 tap targets ≥ 44 px`, !r.small.length, r.small.join(' | '));
    check(`${lang} ${w}: no text under 11 px, all images with alt`, !r.tiny.length && !r.noAlt, r.tiny.join(' | ') + ' noAlt:' + r.noAlt);
    check(`${lang} ${w}: no console errors`, !errs.length, errs.join(' | '));
    // hero button lands on the first lot, below the header
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.click('.dt-hero .banner-btn'); await p.waitForTimeout(900);
    const h = await p.evaluate(() => { const hd = document.querySelector('.elementor-element-678c9fa0').getBoundingClientRect(); const f = document.activeElement; const bx = f.getBoundingClientRect(); return { top: Math.round(bx.top), header: Math.round(hd.bottom), isLot: !!(f.matches('[data-lotcard]') || f.querySelector('[data-dt-lot],[data-lotcard]')), tag: f.tagName + '.' + f.className }; });
    check(`${lang} ${w}: hero button lands on the first lot under the header`, h.isLot && h.top >= h.header && h.top < 600, JSON.stringify(h));
    // keyboard: from the hero target, Tab reaches a control of that lot and Enter opens a layer or adds to the cart
    if (w === 1440) {
      await p.keyboard.press('Tab');
      const k = await p.evaluate(() => { const f = document.activeElement; const bx = f.getBoundingClientRect(); const o = getComputedStyle(f); return { tag: f.tagName, txt: (f.textContent || f.getAttribute('aria-label') || '').trim().slice(0, 30), inMain: !!f.closest('#dt-main'), outline: o.outlineStyle !== 'none' && parseFloat(o.outlineWidth) >= 1, vis: bx.top >= 0 && bx.bottom <= innerHeight }; });
      check(`${lang} ${w}: G9 Tab from the first lot reaches a visible focused control`, k.inMain && k.outline && k.vis, JSON.stringify(k));
    }
    await ctx.close();
  }
  // 50 farms
  for (const w of [390, 1440]) {
    const { ctx, p, errs } = await open(b, w, 'es', { scale: true });
    const r = await p.evaluate(() => { const root = document.querySelector('#dt-main'); return { growers: DT.growers.length, lots: DT.lots.length, cards: root.querySelectorAll('[data-lotcard]').length, h: Math.round(root.getBoundingClientRect().height), docW: document.documentElement.scrollWidth, vw: document.documentElement.clientWidth, controls: root.querySelectorAll('input[type=search],[data-x-more],[data-x-page],select').length }; });
    check(`G10 ${w}: 50 farms load without errors or overflow`, r.growers === 50 && !errs.length && r.docW <= r.vw, JSON.stringify(r) + errs.join('|'));
    check(`G10 ${w}: the list stays manageable (search, paging or filters; page under ${w < 700 ? 16000 : 9000} px)`, r.controls > 0 && r.h < (w < 700 ? 16000 : 9000), JSON.stringify(r));
    if (SHOTS) { await p.screenshot({ path: `${OUT}-${w}-50-fold.png` }); await full(p, `${OUT}-${w}-50.png`); }
    await ctx.close();
  }
  // scenarios re-render the version
  {
    const { ctx, p, errs } = await open(b, 390, 'es');
    await p.evaluate(() => DT.scenarios[0].run()); await p.waitForTimeout(400);
    await p.evaluate(() => DT.closeLayer()); await p.waitForTimeout(400);
    /* a version that shows one farm at a time: open the lot's farm first */
    const show = async (id) => { await p.evaluate((id) => { if (document.querySelector(`#dt-main [data-lotcard="${id}"]`)) return; const t = document.querySelector(`#dt-main [role="tab"][data-x-farm="${DT.lot(id).grower}"]`); if (t) t.click(); }, id); await p.waitForTimeout(300); };
    await show('elm-pink-washed');
    const four = await p.evaluate(() => { const c = document.querySelector('#dt-main [data-lotcard="elm-pink-washed"]'); return c ? c.innerText.replace(/\s+/g, ' ') : ''; });
    check('scenario «Quedan 4 kg»: the card shows 4 kg after closing the sheet', /4 kg/.test(four), four.slice(0, 300));
    if (SHOTS) { const c = await p.$('#dt-main [data-lotcard="elm-pink-washed"]'); if (c) { await c.scrollIntoViewIfNeeded(); await p.waitForTimeout(200); await p.screenshot({ path: `${OUT}-scen-4kg.png` }); } }
    await p.evaluate(() => DT.scenarios[7].run()); await p.waitForTimeout(400);
    await p.evaluate(() => DT.closeLayer()); await p.waitForTimeout(400);
    await show('esp-bourbon-washed');
    const pr = await p.evaluate(() => { const c = document.querySelector('#dt-main [data-lotcard="esp-bourbon-washed"]'); return c ? c.innerText.replace(/\s+/g, ' ') : ''; });
    check('scenario «Cambió el precio»: the card shows the new price (US$21)', /US\$\s?21\b/.test(pr), pr.slice(0, 300));
    check('scenarios: no console errors', !errs.length, errs.join(' | '));
    await ctx.close();
  }
  await b.close();
  console.log(`${VER}: ${pass} passed, ${fail} failed`);
})();
