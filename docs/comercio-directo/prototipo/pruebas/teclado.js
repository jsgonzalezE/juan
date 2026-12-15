// node teclado.js [forms=v31,v32,v33,v34,v35] : the buyer's path with the keyboard only (audit G9).
// View switch, portraits, product card, product page options, the cart dialog (focus goes in, Tab stays in, Escape returns it),
// the alert form of a coming harvest and the list of forms.
const { chromium } = require('playwright');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const ALL = { v31: '.x-row .dt-tile', v32: '.x-row .dt-tile', v33: '.x-grid .dt-tile', v34: '.x-row .dt-tile', v35: '.x-cards .x-card' };
const IDS = (process.argv[2] || Object.keys(ALL).join(',')).split(',');
(async () => {
  const b = await chromium.launch(); let fails = 0, checks = 0; const out = [];
  const ok = (cond, msg) => { checks++; if (!cond) { fails++; out.push('FAIL ' + msg); } };
  for (const id of IDS) {
    const S = ALL[id]; const tag = id;
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const p = await ctx.newPage(); p.setDefaultTimeout(15000);
    const errs = []; p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
    const focusOn = (sel) => p.evaluate((s) => { const el = document.querySelector(s); if (!el) return false; el.focus(); return document.activeElement === el; }, sel);
    const active = () => p.evaluate(() => { const a = document.activeElement; if (!a) return ''; const at = ['data-i-view', 'data-i-farm', 'data-fmt', 'data-size', 'data-q', 'data-vb'].filter((n) => a.hasAttribute(n)).map((n) => `[${n}="${a.getAttribute(n)}"]`).join(''); return `${a.tagName.toLowerCase()}${a.id ? '#' + a.id : ''}${at}${a.hasAttribute('data-add') ? '[data-add]' : ''}`; });
    try {
      await p.goto(`${BASE}#${id}-es`, { waitUntil: 'load' }); await p.waitForSelector('#dt-main ' + S); await p.waitForTimeout(250);
      ok(await p.evaluate(() => !document.querySelector('#dt-main [tabindex]:not([tabindex="0"]):not([tabindex="-1"])')), `${tag} a positive tabindex changes the reading order`);
      ok(await p.evaluate((s) => [...document.querySelectorAll('#dt-main ' + s + ', #dt-main a.dt-prod, #dt-main [data-i-view]')].every((el) => el.matches('button, a[href]')), S), `${tag} portraits, switch and product cards are not all buttons or links`);

      /* view switch */
      const cur = await p.evaluate(() => document.querySelector('[data-i-view][aria-pressed="true"]').getAttribute('data-i-view'));
      const to = cur === 'farm' ? 'grower' : 'farm';
      ok(await focusOn(`[data-i-view="${to}"]`), `${tag} the view switch cannot take the focus`);
      await p.keyboard.press('Enter'); await p.waitForTimeout(150);
      ok(await p.evaluate((t) => document.querySelector(`[data-i-view="${t}"]`).getAttribute('aria-pressed') === 'true', to), `${tag} Enter on the switch did not change the view`);
      ok((await active()).includes(`[data-i-view="${to}"]`), `${tag} after switching the view the focus is on ${await active()}`);
      await focusOn(`[data-i-view="${cur}"]`); await p.keyboard.press('Space'); await p.waitForTimeout(150);
      ok(await p.evaluate((t) => document.querySelector(`[data-i-view="${t}"]`).getAttribute('aria-pressed') === 'true', cur), `${tag} Space on the switch did not change the view back`);

      /* portraits */
      const tabs = await p.evaluate((s) => document.querySelector('#dt-main ' + s).getAttribute('role') === 'tab', S);
      const ids = await p.evaluate((s) => [...document.querySelectorAll('#dt-main ' + s)].map((el) => el.getAttribute('data-i-farm')), S);
      if (tabs) {
        ok(await p.evaluate((s) => [...document.querySelectorAll('#dt-main ' + s)].filter((el) => el.tabIndex === 0).length === 1, S), `${tag} the row of portraits should have one Tab stop`);
        await focusOn(`#dt-main ${S}[aria-selected="true"]`);
        /* arrows move the focus along the row; Enter chooses (choosing redraws the farm below, so it is not done on every arrow) */
        await p.keyboard.press('ArrowRight'); await p.waitForTimeout(150);
        const r = await p.evaluate((s) => { const t = [...document.querySelectorAll('#dt-main ' + s)]; return { focused: t.indexOf(document.activeElement), stops: t.filter((el) => el.tabIndex === 0).length }; }, S);
        ok(r.focused === 1 && r.stops === 1, `${tag} ArrowRight did not move the focus to the second portrait ${JSON.stringify(r)}`);
        await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(150);
        ok(await p.evaluate((s) => [...document.querySelectorAll('#dt-main ' + s)].indexOf(document.activeElement) === 0, S), `${tag} ArrowLeft did not return the focus to the first portrait`);
        await p.keyboard.press('End'); await p.waitForTimeout(150);
        ok(await p.evaluate((s) => { const t = [...document.querySelectorAll('#dt-main ' + s)]; return t.indexOf(document.activeElement) === t.length - 1; }, S), `${tag} End did not move the focus to the last portrait`);
        await p.keyboard.press('Home'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); await p.waitForTimeout(450);
        const c = await p.evaluate((s) => { const sel = document.querySelector('#dt-main ' + s + '[aria-selected="true"]'); return { farm: sel && sel.getAttribute('data-i-farm'), focused: document.activeElement === sel }; }, S);
        ok(c.farm === ids[1] && c.focused, `${tag} Enter did not choose the second portrait and keep the focus on it ${JSON.stringify(c)}`);
      } else {
        await p.evaluate((s) => document.querySelectorAll('#dt-main ' + s)[1].focus(), S);
        await p.keyboard.press('Enter'); await p.waitForTimeout(450);
        const r = await p.evaluate((x) => { const t = document.querySelectorAll('#dt-main ' + x.s)[1]; const blk = document.querySelector('#x-f-' + x.gid); const open = document.querySelector('#dt-main .x-open'); const a = document.activeElement; return { expanded: t.getAttribute('aria-expanded'), blockTop: blk ? Math.round(blk.getBoundingClientRect().top) : null, inBlock: !!(blk && (a === blk || blk.contains(a))), open: !!open, active: a.tagName.toLowerCase() + (a.className ? '.' + String(a.className).split(' ')[0] : '') }; }, { s: S, gid: ids[1] });
        if (id === 'v34') ok(r.blockTop !== null && r.blockTop >= 0 && r.blockTop < 500 && r.inBlock, `${tag} Enter on a portrait did not take the page and the focus to its farm ${JSON.stringify(r)}`);
        else {
          ok(r.expanded === 'true' && r.open, `${tag} Enter on a portrait did not open its farm ${JSON.stringify(r)}`);
          await p.evaluate(() => { const o = document.querySelector('#dt-main .x-open'); const f = o.querySelector('a[href], button'); f.focus(); });
          await p.keyboard.press('Escape'); await p.waitForTimeout(350);
          const c = await p.evaluate((x) => { const t = document.querySelectorAll('#dt-main ' + x.s)[1]; return { expanded: t.getAttribute('aria-expanded'), focused: document.activeElement === t }; }, { s: S });
          ok(c.expanded === 'false' && c.focused, `${tag} Escape did not close the farm and return the focus to its portrait ${JSON.stringify(c)}`);
          await p.keyboard.press('Enter'); await p.waitForTimeout(450);
        }
      }

      /* product card -> product page */
      const lotId = await p.evaluate((x) => { const sel = x.id === 'v34' ? `#x-f-${x.gid} a.dt-prod` : '#dt-main #x-shop a.dt-prod, #dt-main .x-open a.dt-prod, #dt-main .x-prof a.dt-prod, #dt-main a.dt-prod'; const a = [...document.querySelectorAll(sel)].find((el) => !el.classList.contains('is-off')); a.focus(); return document.activeElement === a ? a.getAttribute('data-lotcard') : null; }, { id, gid: ids[1] });
      ok(!!lotId, `${tag} a product card cannot take the focus`);
      await p.keyboard.press('Enter'); await p.waitForSelector('#pp-name'); await p.waitForTimeout(250);
      ok(p.url().includes(`/lote/${lotId}`) && (await active()) === 'h1#pp-name', `${tag} Enter on a product card: ${p.url().split('#')[1]} focus on ${await active()}`);

      /* options */
      await focusOn('[data-fmt="green"]'); await p.keyboard.press('Enter'); await p.waitForTimeout(120);
      ok(await p.evaluate(() => document.querySelector('[data-fmt="green"]').getAttribute('aria-pressed') === 'true') && (await active()).includes('[data-fmt="green"]'), `${tag} choosing «Verde» with Enter: focus on ${await active()}`);
      await focusOn('[data-fmt="roasted"]'); await p.keyboard.press('Space'); await p.waitForTimeout(120);
      ok(await p.evaluate(() => document.querySelector('[data-fmt="roasted"]').getAttribute('aria-pressed') === 'true') && (await active()).includes('[data-fmt="roasted"]'), `${tag} choosing «Tostado» with Space: focus on ${await active()}`);
      await focusOn('[data-q="1"]'); await p.keyboard.press('Enter'); await p.waitForTimeout(120);
      ok(await p.evaluate(() => document.querySelector('.dt-pp .dt-stepper output').textContent.trim() === '2') && (await active()).includes('[data-q="1"]'), `${tag} «Uno más» with Enter: focus on ${await active()}`);

      /* add -> the cart dialog */
      const c0 = await p.evaluate(() => DT.cart.count());
      await focusOn('.dt-pp [data-add]'); await p.keyboard.press('Enter'); await p.waitForSelector('.dt-layer.is-in'); await p.waitForTimeout(250);
      ok(await p.evaluate((n) => DT.cart.count() === n + 2, c0), `${tag} Enter on «Añadir al carrito» did not add the two bags`);
      const inLayer = () => p.evaluate(() => { const l = document.querySelector('.dt-layer'); return !!l && l.contains(document.activeElement); });
      ok(await inLayer(), `${tag} the cart opened but the focus stayed on ${await active()}`);
      let stays = true; for (let i = 0; i < 24; i++) { await p.keyboard.press('Tab'); if (!(await inLayer())) { stays = false; break; } }
      ok(stays, `${tag} Tab leaves the cart dialog (focus on ${await active()})`);
      stays = true; for (let i = 0; i < 24; i++) { await p.keyboard.press('Shift+Tab'); if (!(await inLayer())) { stays = false; break; } }
      ok(stays, `${tag} Shift+Tab leaves the cart dialog (focus on ${await active()})`);
      /* one bag less from inside the cart: the page under it redraws, and the focus must still come back */
      await p.evaluate(() => { const m = document.querySelector('.dt-layer [data-cq="-1"]'); if (m) { m.focus(); } }); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
      ok(await inLayer(), `${tag} after changing a quantity in the cart the focus left the dialog (${await active()})`);
      await p.keyboard.press('Escape'); await p.waitForTimeout(350);
      ok(await p.evaluate(() => !document.querySelector('.dt-layer.is-in')), `${tag} Escape did not close the cart`);
      ok((await active()).includes('[data-add]'), `${tag} after closing the cart the focus is on ${await active()}, not on «Añadir al carrito»`);

      /* a coming harvest: the alert form */
      await p.goto(`${BASE}#${id}-es/lote/mir-tabi-next`, { waitUntil: 'load' }); await p.waitForSelector('.dt-pp [data-dt-alert]'); await p.waitForTimeout(200);
      ok(await p.evaluate(() => !document.querySelector('.dt-pp [data-add]') && !document.querySelector('.dt-pp [data-size]')), `${tag} a coming harvest shows purchase controls`);
      await focusOn('.dt-pp [data-dt-alert] input'); await p.keyboard.type('no-es-un-correo'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
      const bad = await p.evaluate(() => { const f = document.querySelector('.dt-pp [data-dt-alert]'); const i = f.querySelector('input'); const e = f.querySelector('.dt-err'); return { err: !e.hidden && e.textContent.trim(), invalid: i.getAttribute('aria-invalid'), focused: document.activeElement === i, on: DT.hasAlert('mir-tabi-next') }; });
      ok(!!bad.err && bad.invalid === 'true' && bad.focused && !bad.on, `${tag} a wrong email: ${JSON.stringify(bad)}`);
      await p.evaluate(() => { document.querySelector('.dt-pp [data-dt-alert] input').value = ''; }); await p.keyboard.type('comprador@example.com'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
      ok(await p.evaluate(() => DT.hasAlert('mir-tabi-next') && !!document.querySelector('.dt-pp [data-dt-unalert]')), `${tag} the alert was not saved with Enter`);
      await focusOn('.dt-pp [data-dt-unalert]'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
      ok(await p.evaluate(() => !DT.hasAlert('mir-tabi-next')), `${tag} the alert was not removed with Enter`);

      /* the list of forms */
      await p.evaluate(() => DT.sim.reset());
      ok(await focusOn('[data-vb="open"]'), `${tag} the list of forms has no button to focus`);
      await p.keyboard.press('Enter'); await p.waitForTimeout(200);
      const inSheet = () => p.evaluate(() => { const s = document.querySelector('.vb-sheet'); return !!s && !s.hidden && s.contains(document.activeElement); });
      ok(await inSheet(), `${tag} the list of forms opened but the focus stayed on ${await active()}`);
      stays = true; for (let i = 0; i < 20; i++) { await p.keyboard.press('Tab'); if (!(await inSheet())) { stays = false; break; } }
      ok(stays, `${tag} Tab leaves the list of forms (focus on ${await active()})`);
      await p.keyboard.press('Escape'); await p.waitForTimeout(200);
      ok(await p.evaluate(() => document.querySelector('.vb-sheet').hidden) && (await active()).includes('[data-vb="open"]'), `${tag} Escape on the list of forms: focus on ${await active()}`);
      ok(!errs.length, `${tag} console errors: ${errs.slice(0, 3).join(' | ')}`);
    } catch (e) { fails++; checks++; out.push(`FAIL ${tag} exception: ${String(e.message).split('\n')[0]}${errs.length ? ' | console: ' + errs.slice(0, 2).join(' | ') : ''}`); }
    await ctx.close();
  }
  if (out.length) console.log(out.join('\n'));
  console.log(`${checks - fails}/${checks} checks passed (keyboard · ${IDS.join(',')})`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
