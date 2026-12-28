// node acabado.js [widths=320,390,820,1280] : the finish of E and E1 to E10. White text over a photo is measured on the pixels behind it,
// and the edges that should line up are compared: circles with their label, a coffee's text with its photo, the page with its margins.
// DT_FORMS=v81,v85 limits the versions. DT_BASE as in the other tests.
const { chromium } = require('playwright');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const WIDTHS = (process.argv[2] || '320,390,820,1280').split(',').map(Number);
const ALL = ['v76', 'v77', 'v78', 'v79', 'v80', 'v81', 'v82', 'v83', 'v84', 'v85', 'v86', 'v87', 'v88', 'v89', 'v90', 'v91', 'v92'];
const IDS = (process.env.DT_FORMS ? process.env.DT_FORMS.split(',') : ALL).filter((x) => ALL.includes(x));
/* the versions that write over a photo */
const OVER = { v81: '.e5-t b,.e5-t small', v85: '.e9-t b,.e9-t small', v86: '.e10-s.is-on figcaption span' };
(async () => {
  const b = await chromium.launch(); let checks = 0; let fails = 0; const out = [];
  const jobs = WIDTHS.flatMap((w) => IDS.map((id) => [w, id]));
  const eye = await (await b.newContext()).newPage(); /* a blank page to read pixels */
  const run = async ([w, id]) => {
    const phone = w < 768; const ctx = await b.newContext({ viewport: { width: w, height: phone ? 844 : 900 }, reducedMotion: 'reduce' }); const p = await ctx.newPage(); p.setDefaultTimeout(8000);
    const ok = (c, m) => { checks++; if (!c) { fails++; out.push(`FAIL ${id}@${w} ${m}`); } };
    const ready = () => p.evaluate(async () => { document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; }); await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); });
    try {
      await p.goto(`${BASE}#${id}-es`); await p.waitForSelector('[data-x-block]'); await p.waitForTimeout(200);
      for (const view of ['farm', 'grower']) {
        if (view === 'grower') await p.click('.l-find [data-i-view=grower]'); await ready(); await p.waitForTimeout(200);
        /* the same margin at both sides, and never against the edge of the screen */
        const m = await p.evaluate(() => { const l = document.querySelector('.d-top').getBoundingClientRect().left; const a = [...document.querySelectorAll('[data-x-block]')].map((x) => x.getBoundingClientRect()); return { head: Math.round(l), left: Math.round(Math.min(...a.map((r) => r.left))), right: Math.round(innerWidth - Math.max(...a.map((r) => r.right))) }; });
        ok(m.left >= 12 && m.right >= 12, `${view}: a farm touches the edge of the screen ${JSON.stringify(m)}`);
        const side = (id === 'v83' || id === 'v86') && w >= 1024; /* the farms go in a column at the right */
        if (!side) ok(Math.abs(m.left - m.right) <= 1 && Math.abs(m.left - m.head) <= (phone && id === 'v80' ? 4 : 1), `${view}: uneven margins ${JSON.stringify(m)}`);
        /* the first circle starts where its label starts */
        const c = await p.evaluate(() => { const o = document.querySelector('[data-e-ov1]'); const f = document.querySelector('[data-x-idx] .d-c__ph'); return o && f ? Math.round(f.getBoundingClientRect().left - o.getBoundingClientRect().left) : null; });
        if (c !== null && id !== 'v84') ok(Math.abs(c) <= 6, `${view}: the first circle is ${c} px away from the margin`);
        /* the names of the farms in the row do not run into each other */
        const hit = await p.evaluate(() => { const r = [...document.querySelectorAll('[data-x-idx] .d-c__t')].map((x) => { const g = document.createRange(); g.selectNodeContents(x); return g.getBoundingClientRect(); }).filter((x) => x.width); return r.slice(1).filter((x, i) => Math.abs(x.top - r[i].top) < 8 && x.left < r[i].right + 1).length; });
        ok(!hit, `${view}: ${hit} names of the row touch the next one`);
        /* under its photo, a coffee's text starts where the photo starts */
        const t = await p.evaluate(() => [...document.querySelectorAll('.l-card')].map((x) => { const a = x.querySelector('.dt-prod__media').getBoundingClientRect(); const n = x.querySelector('.dt-prod__name').getBoundingClientRect(); return n.top >= a.bottom - 1 ? Math.abs(n.left - a.left) : 0; }).filter((d) => d > 1).length);
        ok(!t, `${view}: ${t} coffees with the text off the edge of the photo`);
        if (id === 'v80' && !phone) { const l = await p.evaluate(() => { const r = [...document.querySelectorAll('.x-farm')].map((x) => { const y = x.querySelector('.l-lines'); const q = x.getBoundingClientRect(); return y ? [Math.round(q.top), Math.round(q.bottom - y.getBoundingClientRect().bottom)] : null; }).filter(Boolean); return r.filter((x) => r.some((y) => y !== x && y[0] === x[0] && Math.abs(y[1] - x[1]) > 2)).length; }); ok(!l, `${view}: the lines at the foot of two cards side by side do not match`); }
        const sel = OVER[id]; if (!sel || (id === 'v86' && w < 1024)) continue;
        /* the words over the photo stay inside it, and are read: 4.5 to 1, or 3 to 1 from 24 px */
        const cut = await p.evaluate(() => [...document.querySelectorAll('.e5-b,.e9-p')].filter((x) => { const a = x.getBoundingClientRect(); const n = x.querySelector('b').getBoundingClientRect(); return n.top < a.top + 6 || n.right > a.right - 6; }).length);
        ok(!cut, `${view}: ${cut} names leave their photo`);
        const box = await p.evaluate((s) => [...document.querySelectorAll(s)].filter((x) => x.getClientRects().length).map((x) => { const g = document.createRange(); g.selectNodeContents(x); const k = g.getBoundingClientRect(); const cs = getComputedStyle(x); const al = /rgba\(.*,\s*([\d.]+)\)/.exec(cs.color); return { x: k.left, y: k.top + scrollY, w: k.width, h: k.height, t: x.textContent.trim().slice(0, 30), f: parseFloat(cs.fontSize), a: al ? +al[1] : 1 }; }), sel);
        const st = await p.addStyleTag({ content: `${sel},.e5-x,.vb,.x-mini,#hd,header.hd{visibility:hidden!important}` }); const png = (await p.screenshot({ fullPage: true })).toString('base64'); await st.evaluate((x) => x.remove());
        const low = await eye.evaluate(async ([src, bx]) => {
          const i = new Image(); i.src = `data:image/png;base64,${src}`; await i.decode(); const cv = document.createElement('canvas'); cv.width = i.width; cv.height = i.height; const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0);
          const f = (z) => { const q = z / 255; return q <= 0.03928 ? q / 12.92 : ((q + 0.055) / 1.055) ** 2.4; };
          return bx.map((k) => { const d = x.getImageData(Math.floor(k.x), Math.floor(k.y), Math.ceil(k.w), Math.ceil(k.h)).data; const ls = []; for (let n = 0; n < d.length; n += 4) ls.push(0.2126 * f(d[n]) + 0.7152 * f(d[n + 1]) + 0.0722 * f(d[n + 2])); ls.sort((a, z) => a - z); const bg = ls[Math.floor(ls.length * 0.98)]; const c = (k.a + (1 - k.a) * bg + 0.05) / (bg + 0.05); return c < (k.f >= 24 ? 3 : 4.5) ? `${k.t} ${c.toFixed(1)}` : ''; }).filter(Boolean);
        }, [png, box]);
        ok(box.length > 0 && !low.length, `${view}: text hard to read over the photo: ${low.join(' · ')}`);
      }
    } catch (e) { ok(false, `stopped: ${String(e.message).split('\n')[0]}`); }
    await ctx.close();
  };
  let k = 0; await Promise.all(Array.from({ length: 4 }, async () => { while (k < jobs.length) await run(jobs[k++]); }));
  await b.close(); out.forEach((x) => console.log(x)); console.log(`${checks - fails}/${checks} checks passed (finish · ${IDS.join(',')} · ${WIDTHS.join(',')} px)`); process.exit(fails ? 1 : 0);
})();
