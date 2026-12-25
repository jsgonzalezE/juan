// Purchase-module tests for the Codex audit (G2, G3, G5 + language and old links).
// The lot opens as a product page (.dt-pp) in the forms and as a sheet (.dt-layer) in older versions: LOT is whichever is on screen.
// usage: node compra.js [baseUrl] [version]   e.g. node compra.js http://127.0.0.1:8765 v34
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const BASE = (process.argv[2] || process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '');
const VER = process.argv[3] || 'v34';
const OUT = path.join(__dirname, 'salida', 'compra', VER); // one folder per version
fs.mkdirSync(OUT, { recursive: true });

const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok: !!ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`); };

(async () => {
  const b = await chromium.launch();
  for (const vp of [{ w: 390, h: 844, tag: 'm' }, { w: 1440, h: 900, tag: 'd' }]) {
    const ctx = await b.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 1, timezoneId: 'America/New_York', locale: 'es-CO' });
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(`${BASE}/index.html#${VER}-es`, { waitUntil: 'load' });
    await page.waitForSelector('#dt-main');
    await page.waitForTimeout(300);
    const T = (n) => `${vp.tag}·${n}`;
    const shot = async (n) => { await page.waitForTimeout(260); await page.screenshot({ path: path.join(OUT, `${vp.tag}-${n}.png`) }); };
    await page.evaluate(() => { window.__lot = () => document.querySelector('.dt-pp') || [...document.querySelectorAll('.dt-layer')].pop(); });
    const LOT = () => page.evaluate(() => (document.querySelector('.dt-pp') ? '.dt-pp' : '.dt-layer'));
    const reset = async () => { await page.evaluate((v) => { DT.sim.reset(); DT.closeLayer(); if (/\/lote\//.test(location.hash)) location.hash = `#${v}-es`; }, VER); await page.waitForTimeout(320); };

    if (vp.tag === 'm') {
      const g = await page.evaluate(() => [DT.gramsOf('roasted', 's12'), DT.gramsOf('roasted', 's2lb'), DT.gramsOf('green', 'k1'), DT.gramsOf('green', 'k5'), DT.gramsOf('green', 'k10')]);
      check('G3 grams per unit: 12 oz 401 g, 2 lb 1068 g, green 1/5/10 kg', JSON.stringify(g) === '[401,1068,1000,5000,10000]', JSON.stringify(g));

      // shared balance across formats
      await reset();
      const shared = await page.evaluate(() => {
        const id = 'mir-caturra-natural'; const a0 = DT.avail(id);
        DT.cart.add({ lot: id, format: 'roasted', size: 's12', qty: 2, silent: true });
        const f1 = DT.freeGrams(id);
        DT.cart.add({ lot: id, format: 'green', size: 'k10', qty: 3, silent: true });
        const f2 = DT.freeGrams(id);
        return { a0, f1, f2, lines: DT.cart.items.length };
      });
      check('G3 one balance for roasted and green: 2 × 12 oz take 802 g from the same lot', shared.a0 - shared.f1 === 802, JSON.stringify(shared));
      check('G3 green 3 × 10 kg goes into the same balance (34 kg lot)', shared.f2 === shared.a0 - 802 - 30000, JSON.stringify(shared));
      const over = await page.evaluate(() => DT.cart.add({ lot: 'mir-caturra-natural', format: 'green', size: 'k5', qty: 1, silent: true }));
      check('G3 adding beyond the balance is refused (3.2 kg free, 5 kg asked)', over === false);

      // 4 kg left: 5 and 10 kg blocked, 1 kg and roasted allowed; old link to 5 kg explains
      await reset();
      await page.evaluate(() => DT.scenarios[0].run());
      await page.waitForSelector('.dt-pp [data-size], .dt-layer [data-size]');
      const four = await page.evaluate(() => {
        const L = window.__lot();
        const dis = [...L.querySelectorAll('[data-size]')].map((b) => [b.dataset.size, b.disabled, b.getAttribute('aria-pressed')]);
        return { dis, warn: (L.querySelector('.dt-warn') || {}).textContent || '', hash: location.hash };
      });
      check('G3 4 kg left: 5 kg and 10 kg disabled, 1 kg selected', JSON.stringify(four.dis) === JSON.stringify([['k1', false, 'true'], ['k5', true, 'false'], ['k10', true, 'false']]), JSON.stringify(four.dis));
      check('G5 old link to 5 kg explains the change', /no está disponible/.test(four.warn), four.warn.trim());
      check('sheet state mirrored in the address', /\/lote\/elm-pink-washed\/green\/k1$/.test(four.hash), four.hash);
      await shot('01-four-kg');
      await page.click(`${await LOT()} [data-fmt="roasted"]`);
      const roastedOk = await page.evaluate(() => [...window.__lot().querySelectorAll('[data-size]')].map((b) => b.disabled));
      check('G3 4 kg left: 12 oz and 2 lb still available', JSON.stringify(roastedOk) === '[false,false]', JSON.stringify(roastedOk));

      // language switch keeps the open sheet and its options
      await page.click(`${await LOT()} [data-size="s2lb"]`);
      await page.evaluate(() => DT.setLang('en'));
      await page.waitForTimeout(200);
      const kept = await page.evaluate(() => ({ hash: location.hash, pressed: [...window.__lot().querySelectorAll('[data-size][aria-pressed=true]')].map((b) => b.dataset.size), fmt: [...window.__lot().querySelectorAll('[data-fmt][aria-pressed=true]')].map((b) => b.dataset.fmt), lang: document.documentElement.lang, title: (window.__lot().querySelector('h1, h2') || {}).textContent }));
      check('language switch keeps lot, format and size', kept.hash === `#${VER}-en/lote/elm-pink-washed/roasted/s2lb` && kept.pressed[0] === 's2lb' && kept.fmt[0] === 'roasted' && kept.lang === 'en-US', JSON.stringify(kept));
      await page.evaluate(() => DT.setLang('es'));

      // two buyers, one last kilo
      await reset();
      await page.evaluate(() => DT.scenarios[1].run());
      await page.waitForSelector('.dt-layer [data-authorize]');
      await page.click('.dt-layer [data-authorize]');
      await page.waitForTimeout(150);
      const last = await page.evaluate(() => ({ err: ([...document.querySelectorAll('.dt-layer')].pop().querySelector('.dt-err') || {}).textContent || '', mine: DT.orders().length, avail: DT.avail('nar-gesha-natural'), focus: document.activeElement && document.activeElement.className }));
      check('G3 two buyers for the last kilo: the second gets an error and nothing is authorized', /otra persona/.test(last.err) && last.mine === 0 && last.avail === 0, JSON.stringify(last));
      check('G9 the error takes the focus', /dt-err/.test(last.focus || ''), last.focus);
      await shot('02-last-kilo');

      // stock reported changing outside the store
      await reset();
      await page.evaluate(() => DT.scenarios[2].run());
      await page.waitForSelector('.dt-layer [data-pay]');
      const ext = await page.evaluate(() => ({ warn: ([...document.querySelectorAll('.dt-layer')].pop().querySelector('.dt-warn') || {}).textContent || '', pay: [...document.querySelectorAll('.dt-layer')].pop().querySelector('[data-pay]').disabled }));
      check('G3 outside sale: the cart shows the new balance and blocks payment', /quedan 6 kg/.test(ext.warn) && ext.pay === true, JSON.stringify(ext));
      await shot('03-outside-sale');
      await page.click('.dt-layer [data-cq="-1"]');
      const after = await page.evaluate(() => DT.cart.items.length);
      check('lowering the quantity clears the conflict (line removed at 0)', after === 0, String(after));

      // two farms: one confirms, the other expires; only the first is charged
      await reset();
      const two = await page.evaluate(() => {
        DT.scenarios[3].run();
        const o = DT.orders();
        return { st: o.map((x) => x.status), charged: o.map((x) => x.charged || 0), lots: o.map((x) => x.lot), availVB: DT.avail('vb-caturra-washed'), baseVB: Math.round(DT.lot('vb-caturra-washed').kg0 * 1000) };
      });
      check('G2 two farms: separate orders, one captured and one expired', JSON.stringify(two.st) === '["captured","expired"]', JSON.stringify(two.st));
      check('G2 only the confirmed one is charged', two.charged[0] > 0 && two.charged[1] === 0, JSON.stringify(two.charged));
      check('G3 the expired order gives its grams back', two.availVB === two.baseVB, `${two.availVB} / ${two.baseVB}`);
      await page.waitForSelector('.dt-layer .dt-order');
      await shot('04-two-farms');
      const once = await page.evaluate(() => { const o = DT.orders()[0]; const r1 = DT.orderAction(o.id, 'confirm'); const r2 = DT.orderAction(o.id, 'fail'); return { r1, r2, st: o.status }; });
      check('G4 a settled order cannot be charged or failed again', once.r1 === false && once.r2 === false && once.st === 'captured', JSON.stringify(once));
      const late = await page.evaluate(() => { const o = DT.orders()[1]; DT.orderAction(o.id, 'late'); return o.status; });
      check('G4 a late answer after expiry keeps it cancelled', late === 'expired', late);

      // cancel twice: the balance comes back once
      await reset();
      const cx = await page.evaluate(() => {
        const id = 'esp-bourbon-washed'; DT.cart.add({ lot: id, format: 'green', size: 'k10', qty: 1, silent: true });
        const a0 = DT.avail(id); const r = DT.authorize(id); const a1 = DT.avail(id);
        DT.orderAction(r.order.id, 'cancel'); const a2 = DT.avail(id); DT.orderAction(r.order.id, 'cancel'); const a3 = DT.avail(id);
        return { a0, a1, a2, a3 };
      });
      check('G3 single restoration on cancel', cx.a1 === cx.a0 - 10000 && cx.a2 === cx.a0 && cx.a3 === cx.a0, JSON.stringify(cx));

      // reject pauses the lot; failed capture releases the grams and charges nothing
      await reset();
      const rj = await page.evaluate(() => {
        DT.cart.add({ lot: 'nar-tabi-washed', format: 'green', size: 'k5', qty: 1, silent: true });
        const r = DT.authorize('nar-tabi-washed'); DT.orderAction(r.order.id, 'reject');
        const paused = !DT.isOpen(DT.lot('nar-tabi-washed')); const txt = DT.statusText(DT.lot('nar-tabi-washed'));
        const add = DT.cart.add({ lot: 'nar-tabi-washed', format: 'green', size: 'k1', qty: 1, silent: true });
        DT.cart.add({ lot: 'nar-castillo-washed', format: 'roasted', size: 's12', qty: 1, silent: true });
        const a0 = DT.avail('nar-castillo-washed'); const r2 = DT.authorize('nar-castillo-washed'); DT.orderAction(r2.order.id, 'fail');
        return { paused, txt, add, failed: r2.order.status, back: DT.avail('nar-castillo-washed') === a0, charged: r2.order.charged || 0 };
      });
      check('G4 the farm says no: lot paused before release, no new purchases', rj.paused && rj.add === false && /pausa/.test(rj.txt), JSON.stringify(rj));
      check('G4 capture failure: nothing charged, grams released', rj.failed === 'failed' && rj.back && rj.charged === 0, JSON.stringify(rj));

      // destination rules
      await reset();
      const dst = await page.evaluate(() => {
        DT.cart.add({ lot: 'vb-caturra-washed', format: 'green', size: 'k1', qty: 1, silent: true });
        const hi = DT.authorize('vb-caturra-washed', { dest: 'us-hi' });
        const other = DT.authorize('vb-caturra-washed', { dest: 'other' });
        const us = DT.authorize('vb-caturra-washed', { dest: 'us' });
        return { hi: hi.reason, other: other.reason, us: us.ok, amounts: us.order && us.order.amounts };
      });
      check('C8 green coffee to Hawaii refused, unknown country refused, US accepted', dst.hi === 'dest' && dst.other === 'dest' && dst.us === true, JSON.stringify(dst));
      check('G4 the order keeps product, shipping, tax and total', dst.amounts && Math.abs(dst.amounts.product + dst.amounts.ship + dst.amounts.tax - dst.amounts.total) < 0.01, JSON.stringify(dst.amounts));

      // checkout sheet shows who does what, deadline, dispatch and total before authorizing
      await reset();
      await page.evaluate(() => { DT.cart.add({ lot: 'mir-castillo-honey', format: 'roasted', size: 's12', qty: 2, silent: true }); DT.openCheckout('mir-castillo-honey'); });
      await page.waitForSelector('.dt-layer [data-authorize]');
      const pay = await page.evaluate(() => { const t = [...document.querySelectorAll('.dt-layer')].pop().innerText; return ['Cultiva', 'Vende y atiende', 'Tuesta al pedido', 'Despacha desde Colombia', 'Tramita la importación', 'La finca confirma', 'Despacho estimado', 'Entrega estimada', 'Total a autorizar', 'retención'].filter((k) => !t.includes(k)); });
      check('G4 before authorizing: seller, roaster, origin, deadline, dispatch, delivery, total and hold text', pay.length === 0, pay.length ? 'missing: ' + pay.join(', ') : '');
      await shot('05-checkout');
      await page.selectOption('.dt-layer [data-dest]', 'us-hi');
      const roastHi = await page.evaluate(() => ![...document.querySelectorAll('.dt-layer')].pop().querySelector('[data-authorize]').disabled);
      check('C8 roasted coffee to Hawaii is allowed', roastHi);
      await page.selectOption('.dt-layer [data-dest]', 'us');
      await page.click('.dt-layer [data-authorize]');
      await page.waitForSelector('.dt-layer .dt-order');
      await shot('06-authorized');

      // next harvest: alerts only, from an old link, a restored cart and after a language change
      await reset();
      await page.evaluate(() => DT.scenarios[5].run());
      await page.waitForSelector('.dt-pp [data-dt-alert], .dt-layer [data-dt-alert]');
      const nx = await page.evaluate(() => ({ add: !!window.__lot().querySelector('[data-add]'), stepper: !!window.__lot().querySelector('.dt-stepper'), warn: (window.__lot().querySelector('.dt-warn') || {}).textContent || '', meter: !!window.__lot().querySelector('.dt-meter'), price: /US\$/.test([...window.__lot().querySelectorAll('[data-dt-buy],[data-pp-buy],[data-pp-price]')].map((x) => x.textContent).join(' ')) }));
      check('G5 old purchase link to a coming harvest opens only the alert (no add, no quantity, no price, no meter)', !nx.add && !nx.stepper && !nx.price && !nx.meter && /próxima cosecha/.test(nx.warn), JSON.stringify(nx));
      await shot('07-next-harvest');
      await page.click(`${await LOT()} [data-dt-alert] button[type=submit]`);
      const empty = await page.evaluate(() => ({ err: (window.__lot().querySelector('.dt-err') || {}).textContent || '', on: DT.hasAlert('mir-tabi-next') }));
      check('G9 empty email: clear error, no alert saved', /correo válido/.test(empty.err) && !empty.on, JSON.stringify(empty));
      await page.fill(`${await LOT()} [data-dt-alert] input`, 'comprador@example.com');
      await page.click(`${await LOT()} [data-dt-alert] button[type=submit]`);
      const on = await page.evaluate(() => ({ on: DT.hasAlert('mir-tabi-next'), un: !!window.__lot().querySelector('[data-dt-unalert]') }));
      check('G5 alert saved locally with a one-click removal', on.on && on.un, JSON.stringify(on));
      await page.click(`${await LOT()} [data-dt-unalert]`);
      check('D19 removing the alert works', !(await page.evaluate(() => DT.hasAlert('mir-tabi-next'))));
      const blocked = await page.evaluate(() => { const r = []; r.push(DT.cart.add({ lot: 'mir-tabi-next', format: 'green', size: 'k1', qty: 1, silent: true })); DT.setLang('en'); r.push(DT.cart.add({ lot: 'vb-honey-next', format: 'roasted', size: 's12', qty: 1, silent: true })); DT.setLang('es'); return r; });
      check('G5 adding a coming harvest is refused, also after a language change', JSON.stringify(blocked) === '[false,false]', JSON.stringify(blocked));

      await reset();
      await page.evaluate(() => DT.scenarios[6].run());
      await page.waitForSelector('.dt-layer [data-pay]');
      const rc = await page.evaluate(() => ({ pays: [...[...document.querySelectorAll('.dt-layer')].pop().querySelectorAll('[data-pay]')].map((b) => [b.dataset.pay, b.disabled]), next: DT.authorize('vb-honey-next').reason, sold: DT.authorize('elm-pink-natural').reason }));
      check('G5 restored cart: coming harvest and sold-out groups cannot be paid, the available one can', JSON.stringify(rc.pays) === JSON.stringify([['vb-honey-next', true], ['elm-pink-natural', true], ['esp-bourbon-washed', false]]) && rc.next === 'next' && rc.sold === 'sold', JSON.stringify(rc));
      await shot('08-restored-cart');
      await page.evaluate(() => DT.setLang('en'));
      await page.waitForTimeout(150);
      const rcEn = await page.evaluate(() => ({ pays: [...[...document.querySelectorAll('.dt-layer')].pop().querySelectorAll('[data-pay]')].map((b) => b.disabled), txt: [...document.querySelectorAll('.dt-layer')].pop().innerText.includes('coming harvest') }));
      check('G5 restored cart stays blocked after switching to English', JSON.stringify(rcEn.pays) === '[true,true,false]' && rcEn.txt, JSON.stringify(rcEn));
      await shot('09-restored-cart-en');
      await page.evaluate(() => DT.setLang('es'));

      // price changed after adding: needs explicit consent
      await reset();
      const pr = await page.evaluate(() => { DT.scenarios[7].run(); const a = DT.authorize('esp-bourbon-washed'); const b = DT.authorize('esp-bourbon-washed', { acceptPrice: true }); return { a: a.reason, b: b.ok, price: b.order && b.order.lines[0].price }; });
      check('C9 a higher price needs consent before authorizing', pr.a === 'price' && pr.b === true && pr.price === 21, JSON.stringify(pr));
      await reset();
      await page.evaluate(() => DT.scenarios[7].run());
      await page.waitForSelector('.dt-layer [data-accept]');
      await shot('10-price-changed');

      // stock wording and example tags
      await reset();
      const words = await page.evaluate(() => { const l = DT.lot('mir-castillo-honey'); return { line: DT.stockLine(l), stale: DT.isStale(DT.lot('esp-caturra-mitaca')), meterNext: DT.meter(DT.lot('mir-tabi-next')), tagNext: DT.statusTag(DT.lot('mir-tabi-next')) }; });
      check('C4 stock line: kg of green available · updated date by farm', /^96 kg de café verde disponibles · actualizado el 13 de dic, 8:40 a\. m\. por Finca Miraflores$/.test(words.line), words.line);
      check('C4 a figure older than 3 days is flagged for reconfirmation', words.stale === true);
      check('D4 no meter for coming harvests', words.meterNext === '');
      await page.evaluate(() => DT.openGrower('villa-betulia'));
      await page.waitForSelector('.dt-layer .dt-ex');
      const gr = await page.evaluate(() => ({ ex: [...document.querySelectorAll('.dt-layer')].pop().querySelector('.dt-ex').textContent, next: [...[...document.querySelectorAll('.dt-layer')].pop().querySelectorAll('[data-dt-lot]')].map((b) => b.textContent.trim()) }));
      check('G1 example story marked in the grower sheet; coming harvest shows "Avísame"', /ejemplo/i.test(gr.ex) && gr.next.some((x) => /Avísame/.test(x)), JSON.stringify(gr));
      await shot('11-grower');
      await page.evaluate(() => DT.closeLayer());

      // hero button: first lot below the fixed header
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.click('.dt-hero .banner-btn');
      await page.waitForTimeout(900);
      const hero = await page.evaluate(() => { const h = document.querySelector('.elementor-element-678c9fa0'); const f = document.activeElement; const r = f.getBoundingClientRect(); return { text: document.querySelector('.dt-hero .banner-btn').textContent, h1: document.querySelector('.dt-hero h1').textContent, top: Math.round(r.top), header: Math.round(h.getBoundingClientRect().height), isLot: !!(f.matches('[data-lotcard]') || f.querySelector('[data-dt-lot],[data-lotcard]')) }; });
      check('B hero: H1 "Comercio directo", button "Ver lotes" (or the name the version gives its coffees) lands on the first lot below the header', hero.h1 === 'Comercio directo' && /^Ver (lotes|los cafés)$/.test(hero.text) && hero.isLot && hero.top >= hero.header, JSON.stringify(hero));

      // forms in versions never send
      const sent = await page.evaluate(() => { const f = document.createElement('form'); f.innerHTML = '<input name="x" value="1"><button>go</button>'; document.querySelector('#dt-main').appendChild(f); let nav = false; window.addEventListener('beforeunload', () => { nav = true; }); f.requestSubmit(); const ok = !nav && location.pathname.endsWith('index.html'); f.remove(); return ok; });
      check('G9 a form a version forgets to stop is stopped by the kit', sent);
    } else {
      // desktop: just the key screens
      await reset();
      await page.evaluate(() => DT.scenarios[0].run()); await shot('01-four-kg');
      await reset();
      await page.evaluate(() => { DT.cart.add({ lot: 'mir-castillo-honey', format: 'roasted', size: 's12', qty: 2, silent: true }); DT.cart.add({ lot: 'vb-caturra-washed', format: 'green', size: 'k5', qty: 1, silent: true }); DT.cart.open(); }); await shot('04-cart-two-lots');
      await page.evaluate(() => DT.openCheckout('mir-castillo-honey')); await shot('05-checkout');
      await reset();
      await page.evaluate(() => DT.scenarios[3].run()); await shot('06-two-farms');
      await reset();
      await page.evaluate(() => DT.scenarios[5].run()); await page.waitForSelector('.dt-pp [data-dt-alert], .dt-layer [data-dt-alert]'); await shot('07-next-harvest');
    }
    check(T('no console or page errors'), errors.length === 0, errors.slice(0, 4).join(' | '));
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(results, null, 1));
  const fails = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - fails}/${results.length} passed`);
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
