/* Phone check for the forms built on DT.herr (4.11-4.15, v61-v65).
   node movil.js <id> [widths=360,390] [--swap file.js] [--swap-kit herr.js]
   Phone context at each width (isMobile, touch, reduced motion, 844 px tall), Spanish. Checks:
     load     no page or console errors, nothing scrolls sideways, text >= 11 px, targets >= 40 px
              ([data-h-open], [data-h-close], strip [data-i-farm], .h-cbox, [data-h-up]; a ::before/::after hit area counts)
     tools    every function in the bar opens a visible panel [data-h-panel=k] below the bar and above the version bar,
              focus goes into it, its targets are >= 40 px and its text >= 11 px, nothing in it or in the page sticks out
              sideways, the bar stays usable, Escape closes it with the focus back on its button, and its ✕ closes it too
     strip    the strip [data-x-mini] has the farms, stays in view when you scroll down, and a farm tapped in it lands
              its block in [0,420) with the focus inside and not covered
     compare  ticking two «Comparar» checks counts 2 on the badge, the panel shows both lots, a 4th check is refused,
              and «back» from a lot opened in the panel opens the comparison again
     fincas   with 50 farms, «Ver todas» lists them and the last one tapped lands its block; in the Caficultores view too,
              where a grower with no portrait must keep its placeholder inside its small circle (not over the list)
     up       far down the page a visible [data-h-up] brings the search field back into view
   --swap serves file.js in place of v/<id>.js, --swap-kit in place of js/herr.js (to prove the check fails on a broken
   copy without touching the real files). Exit 1 on any FAIL. */
const fs = require('fs');
const { chromium } = require('playwright');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const args = process.argv.slice(2); const take = (flag) => { const i = args.indexOf(flag); return i >= 0 ? args.splice(i, 2)[1] : ''; };
const SWAP = take('--swap'); const SWAPKIT = take('--swap-kit');
const ID = args[0]; const WIDTHS = (args[1] || '360,390').split(',').map(Number);
if (!ID) { console.error('usage: node movil.js <id> [widths] [--swap file.js]'); process.exit(2); }
const MIN = 40; const MINTXT = 11;

/* ---------- in-page probes ---------- */
const probe = (sel) => {
  const vis = (el) => { if (!el.getClientRects().length) return false; for (let a = el; a; a = a.parentElement) { const s = getComputedStyle(a); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false; } const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
  const hit = (el) => {
    let r = el.getBoundingClientRect(); let w = r.width; let h = r.height;
    if (el.matches('input[type=checkbox],input[type=radio]')) { const l = el.closest('label') || (el.id && document.querySelector(`label[for="${el.id}"]`)); if (l) { const b = l.getBoundingClientRect(); w = Math.max(w, b.width); h = Math.max(h, b.height); } }
    for (const ps of ['::before', '::after']) { const s = getComputedStyle(el, ps); if (s.content === 'none' || s.position !== 'absolute' || s.display === 'none') continue; w = Math.max(w, parseFloat(s.width) || 0); h = Math.max(h, parseFloat(s.height) || 0); }
    return [Math.round(w), Math.round(h)];
  };
  const name = (el) => (el.getAttribute('aria-label') || el.innerText || el.textContent || el.getAttribute('data-h-open') || el.className || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 40);
  const small = [];
  document.querySelectorAll(sel.targets).forEach((el) => {
    if (!vis(el)) return; if (el.matches('input[type=checkbox],input[type=radio]') && el.closest('label') && !vis(el.closest('label'))) return;
    const [w, h] = hit(el); if (w < sel.min || h < sel.min) small.push(`${el.tagName.toLowerCase()} «${name(el)}» ${w}x${h}`);
  });
  const tiny = [];
  document.querySelectorAll(sel.text).forEach((root) => root.querySelectorAll('*').forEach((el) => {
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return; if (!vis(el)) return;
    const r = el.getBoundingClientRect(); if (r.width <= 2 || r.height <= 2) return; if (el.closest('.dt-sr,[aria-hidden=true] .dt-sr')) return;
    const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < sel.mintxt) tiny.push(`«${el.textContent.trim().slice(0, 30)}» ${fs}px`);
  }));
  const over = document.documentElement.scrollWidth - window.innerWidth;
  return { small: [...new Set(small)], tiny: [...new Set(tiny)], over };
};
const TARGETS = '[data-h-open],[data-h-close],[data-x-mini] [data-i-farm],.h-cbox,[data-h-up]';
const PANEL_TARGETS = (k) => `[data-h-panel="${k}"] :is(button,input:not([type=hidden]),select,textarea,summary,a:not(.dt-link))`;

(async () => {
  const b = await chromium.launch(); const out = []; let n = 0; let bad = 0;
  const ok = (cond, w, what, why) => { n++; if (!cond) { bad++; out.push(`FAIL ${ID}@${w} ${what}: ${why}`); } return cond; };
  const open = async (w, scale) => {
    const ctx = await b.newContext({ viewport: { width: w, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    if (SWAP) await ctx.route(new RegExp(`/v/${ID}\\.js(\\?.*)?$`), (r) => r.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(SWAP, 'utf8') }));
    if (SWAPKIT) await ctx.route(/\/js\/herr\.js(\?.*)?$/, (r) => r.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(SWAPKIT, 'utf8') }));
    const p = await ctx.newPage(); p.setDefaultTimeout(8000); const errs = [];
    p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(BASE, { waitUntil: 'load' }); await p.evaluate((s) => { sessionStorage.clear(); if (s) sessionStorage.setItem('dt:scale', String(s)); }, scale || 0);
    await p.goto(`${BASE}#${ID}-es`, { waitUntil: 'load' }); await p.reload({ waitUntil: 'load' }); await p.waitForSelector('[data-f-q]'); await p.waitForTimeout(500);
    return { ctx, p, errs };
  };
  const vbTop = (p) => p.evaluate(() => { const v = document.querySelector('.vb'); if (!v || getComputedStyle(v).display === 'none') return innerHeight; return Math.min(innerHeight, v.getBoundingClientRect().top); });
  const panelState = (p, k) => p.evaluate((k) => {
    const el = document.querySelector(`[data-h-panel="${k}"]`); if (!el) return { none: true };
    const r = el.getBoundingClientRect(); const s = getComputedStyle(el);
    const shown = !el.hidden && s.display !== 'none' && s.visibility !== 'hidden' && r.height > 60;
    return { shown, top: Math.round(r.top), bottom: Math.round(r.bottom), focusIn: el.contains(document.activeElement), close: !!el.querySelector('[data-h-close]') };
  }, k);
  /* the visible opener of k: the one in the bar first, else any shown one */
  const opener = async (p, k) => p.evaluateHandle((k) => {
    const all = [...document.querySelectorAll(`[data-h-open="${k}"]`)].filter((e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden');
    return all.find((e) => !e.closest('[data-x-mini]')) || all[0] || null;
  }, k);
  const tap = async (p, h) => { await h.asElement().scrollIntoViewIfNeeded().catch(() => {}); await h.asElement().click(); };

  for (const w of WIDTHS) {
    /* ---- load ---- */
    let { ctx, p, errs } = await open(w);
    const keys = await p.evaluate(() => [...new Set([...document.querySelectorAll('[data-h-open]')].map((e) => e.getAttribute('data-h-open')))]);
    ok(keys.length >= 8, w, 'load', `the page offers ${keys.length} functions (${keys.join(', ')}); the kit has 8`);
    let r = await p.evaluate(probe, { targets: TARGETS, text: '#dt-main', min: MIN, mintxt: MINTXT });
    ok(r.over <= 0, w, 'load', `the page scrolls sideways by ${r.over}px`);
    ok(!r.small.length, w, 'load', `targets under ${MIN}px: ${r.small.slice(0, 4).join('; ')}`);
    ok(!r.tiny.length, w, 'load', `text under ${MINTXT}px: ${r.tiny.slice(0, 4).join('; ')}`);

    /* ---- tools ---- */
    for (const k of keys) {
      const what = `tool «${k}»`;
      const h = await opener(p, k); if (!ok(!!h.asElement(), w, what, 'no visible button opens it')) continue;
      try { await tap(p, h); } catch (e) { ok(false, w, what, 'its button cannot be tapped: ' + e.message.split('\n')[0]); continue; }
      await p.waitForTimeout(450);
      const st = await panelState(p, k); const vb = await vbTop(p);
      if (!ok(!st.none && st.shown, w, what, 'no visible [data-h-panel] after tapping its button')) { await p.keyboard.press('Escape'); continue; }
      ok(st.top >= 0 && st.top < 844 - 200, w, what, `the panel starts at ${st.top}px, off the screen`);
      ok(st.bottom <= vb + 1, w, what, `the panel ends at ${st.bottom}px, under the version bar (${vb}px)`);
      ok(st.focusIn, w, what, 'the focus did not go into the panel');
      ok(st.close, w, what, 'the panel has no [data-h-close]');
      const barOk = await p.evaluate((el) => { const r = el.getBoundingClientRect(); const x = r.left + r.width / 2; const y = r.top + r.height / 2; if (y < 0 || y > innerHeight || x < 0 || x > innerWidth) return 'off screen'; const t = document.elementFromPoint(x, y); return t && (el.contains(t) || t.contains(el)) ? '' : 'covered by ' + (t ? t.className || t.tagName : 'nothing'); }, h);
      ok(!barOk, w, what, `its button is ${barOk} while the panel is open`);
      /* nothing in the panel sticks out sideways (only a row that scrolls on its own, inside the panel, may hold more) */
      const side = await p.evaluate((k) => {
        const pan = document.querySelector(`[data-h-panel="${k}"]`); const pr = pan.getBoundingClientRect(); const bad = [];
        pan.querySelectorAll('*').forEach((el) => {
          if (!el.getClientRects().length) return; const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return;
          if (r.right <= pr.right + 1 && r.left >= pr.left - 1) return;
          for (let a = el.parentElement; a && a !== pan; a = a.parentElement) {
            if (a.querySelector('[id^="h-t-"]')) break; /* the panel's own scroller holds the heading: it does not count */
            const ox = getComputedStyle(a).overflowX; const ar = a.getBoundingClientRect();
            if (ox !== 'visible' && ar.right <= pr.right + 1 && ar.left >= pr.left - 1) return;
          }
          bad.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} ${Math.round(r.left)}–${Math.round(r.right)}`);
        });
        return bad;
      }, k);
      ok(!side.length, w, what, `the panel content sticks out sideways (panel 0–${w}): ${side.slice(0, 3).join('; ')}`);
      r = await p.evaluate(probe, { targets: PANEL_TARGETS(k), text: `[data-h-panel="${k}"]`, min: MIN, mintxt: MINTXT });
      ok(r.over <= 0, w, what, `the page scrolls sideways by ${r.over}px`);
      ok(!r.small.length, w, what, `targets under ${MIN}px: ${r.small.slice(0, 4).join('; ')}`);
      ok(!r.tiny.length, w, what, `text under ${MINTXT}px: ${r.tiny.slice(0, 4).join('; ')}`);
      await p.keyboard.press('Escape'); await p.waitForTimeout(300);
      const after = await panelState(p, k); const back = await p.evaluate((el) => document.activeElement === el, h);
      ok(!after.shown, w, what, 'Escape did not close it');
      ok(back, w, what, 'after Escape the focus is not on its button');
      /* its ✕ */
      try { await tap(p, h); await p.waitForTimeout(400); await p.click(`[data-h-panel="${k}"] [data-h-close]`); await p.waitForTimeout(300); ok(!(await panelState(p, k)).shown, w, what, 'its ✕ did not close it'); } catch (e) { ok(false, w, what, 'its ✕ cannot be tapped: ' + e.message.split('\n')[0]); await p.keyboard.press('Escape'); }
    }

    /* ---- strip ---- */
    const chips = await p.evaluate(() => [...document.querySelectorAll('[data-x-mini] [data-i-farm]')].map((e) => e.getAttribute('data-i-farm')));
    if (ok(chips.length >= 3, w, 'strip', `${chips.length} farms in the strip`)) {
      await p.evaluate(() => { const b = document.querySelectorAll('[data-x-block]')[1]; window.scrollTo(0, b.getBoundingClientRect().top + window.scrollY - 150); }); await p.waitForTimeout(600);
      const sv = await p.evaluate(() => { const m = document.querySelector('[data-x-mini]'); const r = m.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom) }; });
      ok(sv.top >= 0 && sv.bottom <= 844 / 2, w, 'strip', `the strip is not in view after scrolling down (top ${sv.top}, bottom ${sv.bottom})`);
      const id = chips[2];
      try {
        await p.evaluate((id) => { const c = document.querySelector(`[data-x-mini] [data-i-farm="${CSS.escape(id)}"]`); c.scrollIntoView({ inline: 'center', block: 'nearest' }); }, id); await p.waitForTimeout(200);
        await p.click(`[data-x-mini] [data-i-farm="${id}"]`); await p.waitForTimeout(900);
        const land = await p.evaluate((id) => {
          const b = document.querySelector(`[data-x-block="${CSS.escape(id)}"]`); if (!b) return { none: true }; const a = document.activeElement; const r = a.getBoundingClientRect();
          const t = document.elementFromPoint(r.left + Math.min(r.width / 2, 40), r.top + Math.min(r.height / 2, 14));
          return { top: Math.round(b.getBoundingClientRect().top), inside: b.contains(a), covered: !(t && (a.contains(t) || t.contains(a))) ? (t ? (t.className || t.tagName) : 'nothing') : '' };
        }, id);
        ok(!land.none && land.top >= 0 && land.top < 420, w, 'strip', `farm ${id} landed at ${land.top}px`);
        ok(land.inside, w, 'strip', `the focus is not inside farm ${id}`);
        ok(!land.covered, w, 'strip', `the focused title of ${id} is covered by ${land.covered}`);
      } catch (e) { ok(false, w, 'strip', 'tapping a farm failed: ' + e.message.split('\n')[0]); }
    }

    /* ---- up ---- */
    await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight * 0.6)); await p.waitForTimeout(500);
    const up = await p.evaluateHandle(() => [...document.querySelectorAll('[data-h-up]')].find((e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.top >= 0 && r.bottom <= innerHeight; }) || null);
    if (ok(!!up.asElement(), w, 'up', 'far down the page there is no visible [data-h-up]')) {
      await up.asElement().click(); await p.waitForTimeout(900);
      const q = await p.evaluate(() => { const r = document.querySelector('[data-f-q]').getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), y: Math.round(scrollY) }; });
      ok(q.top >= 0 && q.bottom <= 844, w, 'up', `after «Arriba» the search field is at ${q.top}px`);
    }
    ok(!errs.length, w, 'load', `errors: ${errs.slice(0, 2).join(' | ')}`);
    await ctx.close();

    /* ---- compare ---- */
    ({ ctx, p, errs } = await open(w));
    try {
      const ids = [];
      for (let i = 0; i < 2; i++) {
        const box = await p.evaluateHandle((i) => [...document.querySelectorAll('#dt-main .h-cbox')].filter((e) => e.getClientRects().length)[i] || null, i);
        if (!box.asElement()) break; await box.asElement().scrollIntoViewIfNeeded(); await box.asElement().click(); await p.waitForTimeout(250);
        ids.push(await box.asElement().evaluate((e) => e.querySelector('[data-h-cmp]').getAttribute('data-h-cmp')));
      }
      if (ok(ids.length === 2, w, 'compare', `found ${ids.length} «Comparar» checks`)) {
        const badge = await p.evaluate(() => { const b = [...document.querySelectorAll('[data-h-badge="comparar"]')].find((e) => e.getClientRects().length); return b ? b.textContent.trim() : ''; });
        ok(badge === '2', w, 'compare', `the badge says «${badge}» after two checks`);
        const h = await opener(p, 'comparar'); await tap(p, h); await p.waitForTimeout(450);
        const txt = await p.evaluate(() => { const e = document.querySelector('[data-h-panel="comparar"]'); return e ? e.innerText : ''; });
        const names = await p.evaluate((ids) => ids.map((id) => DT.lotTitle(DT.lot(id))), ids);
        ok(names.every((t) => txt.includes(t)), w, 'compare', `the panel does not show ${names.filter((t) => !txt.includes(t)).join(', ')}`);
        /* back from a lot opened in the panel */
        const lotBtn = await p.$('[data-h-panel="comparar"] [data-dt-lot]');
        if (ok(!!lotBtn, w, 'compare', 'no «Ver el lote» in the panel')) {
          await lotBtn.click(); await p.waitForTimeout(700);
          const onLot = await p.evaluate(() => !document.querySelector('[data-x-block]'));
          ok(onLot, w, 'compare', '«Ver el lote» did not open the lot');
          /* attached, not visible: in a form where a tool takes the farms' place (v65) the blocks are hidden again once the
             comparison reopens; the next check is the one that matters */
          await p.goBack(); await p.waitForSelector('[data-x-block]', { state: 'attached' }); await p.waitForTimeout(900);
          ok((await panelState(p, 'comparar')).shown, w, 'compare', 'back from the lot, the comparison is not open again');
          await p.keyboard.press('Escape'); await p.waitForTimeout(300);
        }
        /* a 4th is refused */
        for (let i = 2; i < 6; i++) {
          const box = await p.evaluateHandle((i) => [...document.querySelectorAll('#dt-main .h-cbox')].filter((e) => e.getClientRects().length && !e.querySelector('input').checked)[0] || null, i);
          if (!box.asElement()) break; await box.asElement().scrollIntoViewIfNeeded(); await box.asElement().click(); await p.waitForTimeout(250);
        }
        const nChosen = await p.evaluate(() => DT.herr.cmp.ids().length);
        ok(nChosen === 3, w, 'compare', `${nChosen} lots chosen after ticking more than 3`);
      }
    } catch (e) { ok(false, w, 'compare', e.message.split('\n')[0]); }
    ok(!errs.length, w, 'compare', `errors: ${errs.slice(0, 2).join(' | ')}`);
    await ctx.close();

    /* ---- 50 farms ---- */
    ({ ctx, p, errs } = await open(w, 50));
    try {
      const h = await p.evaluateHandle(() => [...document.querySelectorAll('[data-x-mini] [data-h-open="fincas"], [data-h-open="fincas"]')].find((e) => e.getClientRects().length) || null);
      if (ok(!!h.asElement(), w, 'fincas', 'no «Ver todas» button')) {
        await tap(p, h); await p.waitForTimeout(500);
        const farms = await p.evaluate(() => [...document.querySelectorAll('[data-h-panel="fincas"] [data-h-farm]')].map((e) => e.getAttribute('data-h-farm')));
        if (ok(farms.length >= 50, w, 'fincas', `the panel lists ${farms.length} farms of 50`)) {
          const id = farms[farms.length - 1];
          await p.click(`[data-h-panel="fincas"] [data-h-farm="${id}"]`); await p.waitForTimeout(1100);
          const land = await p.evaluate((id) => { const b = document.querySelector(`[data-x-block="${CSS.escape(id)}"]`); return b ? { top: Math.round(b.getBoundingClientRect().top), inside: b.contains(document.activeElement) } : { none: true }; }, id);
          ok(!land.none && land.top >= 0 && land.top < 420, w, 'fincas', `the last farm landed at ${land.none ? 'nowhere' : land.top + 'px'}`);
          ok(land.inside, w, 'fincas', 'the focus is not inside the last farm');
          ok(!(await panelState(p, 'fincas')).shown, w, 'fincas', 'the panel is still open after choosing a farm');
        }
      }
    } catch (e) { ok(false, w, 'fincas', e.message.split('\n')[0]); }
    /* the same in the Caficultores view (portraits; some growers have none yet) */
    try {
      await p.evaluate(() => DT.keep('view', 'grower')); await p.reload({ waitUntil: 'load' }); await p.waitForSelector('[data-f-q]'); await p.waitForTimeout(500);
      const h = await p.evaluateHandle(() => [...document.querySelectorAll('[data-x-mini] [data-h-open="fincas"], [data-h-open="fincas"]')].find((e) => e.getClientRects().length) || null);
      if (ok(!!h.asElement(), w, 'fincas (grower)', 'no «Ver todas» button')) {
        await tap(p, h); await p.waitForTimeout(500);
        const st = await p.evaluate(() => {
          const pan = document.querySelector('[data-h-panel="fincas"]'); if (!pan) return { none: true };
          const big = [...pan.querySelectorAll('.dt-nopic')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 64 || r.height > 64; }).length;
          const fs = [...pan.querySelectorAll('[data-h-farm]')]; const last = fs[fs.length - 1]; if (!last) return { n: 0, big };
          last.scrollIntoView({ block: 'center' }); const r = last.getBoundingClientRect(); const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          return { n: fs.length, big, id: last.getAttribute('data-h-farm'), covered: t && (last === t || last.contains(t)) ? '' : (t ? String(t.className || t.tagName) : 'nothing') };
        });
        if (ok(!st.none && st.n >= 50, w, 'fincas (grower)', `the panel lists ${st.n || 0} farms of 50`)) {
          ok(!st.big, w, 'fincas (grower)', `${st.big} «no portrait» placeholders spill out of their circle`);
          ok(!st.covered, w, 'fincas (grower)', `the last farm is covered by ${st.covered}`);
          await p.click(`[data-h-panel="fincas"] [data-h-farm="${st.id}"]`); await p.waitForTimeout(1100);
          const land = await p.evaluate((id) => { const b = document.querySelector(`[data-x-block="${CSS.escape(id)}"]`); return b ? { top: Math.round(b.getBoundingClientRect().top), inside: b.contains(document.activeElement) } : { none: true }; }, st.id);
          ok(!land.none && land.top >= 0 && land.top < 420 && land.inside, w, 'fincas (grower)', `the last grower landed at ${land.none ? 'nowhere' : land.top + 'px'}${land.inside ? '' : ', focus outside'}`);
        }
      }
    } catch (e) { ok(false, w, 'fincas (grower)', e.message.split('\n')[0]); }
    ok(!errs.length, w, 'fincas', `errors: ${errs.slice(0, 2).join(' | ')}`);
    await ctx.close();
  }
  await b.close();
  if (out.length) console.log(out.join('\n'));
  console.log(`movil ${ID}${SWAP || SWAPKIT ? ' (swap ' + [SWAP, SWAPKIT].filter(Boolean).map((f) => f.split('/').pop()).join(', ') + ')' : ''}: ${n - bad}/${n} checks pass (${WIDTHS.join(', ')} px)`);
  process.exit(bad ? 1 : 0);
})();
