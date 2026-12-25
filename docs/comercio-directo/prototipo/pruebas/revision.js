// node revision.js vNN [widths=360,390,820,1440] [--json]
// Automated checks for one Direct Trade version in both languages. Prints only what needs a look.
const { chromium } = require('playwright');
const id = process.argv[2];
if (!/^v\d{2}$/.test(id || '')) { console.error('usage: node revision.js vNN [360,390,820,1440] [--json]'); process.exit(1); }
const ws = ((process.argv[3] && !process.argv[3].startsWith('--')) ? process.argv[3] : '360,390,820,1440').split(',').map(Number);
const asJson = process.argv.includes('--json');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';

const inPage = ({ lang }) => {
  const D = window.DT_DATA; const root = document.querySelector('#dt-main');
  const desc = (el) => { let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; const c = [...el.classList].slice(0, 3).join('.'); if (c) s += '.' + c; const t = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 42); return t ? `${s} "${t}"` : s; };
  const vw = document.documentElement.clientWidth;
  const res = { docW: document.documentElement.scrollWidth, vw };
  if (!root) { res.fatal = 'no #dt-main (version did not render)'; return res; }
  const visible = (el) => { const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return false; const b = el.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
  res.mainH = Math.round(root.getBoundingClientRect().height);
  res.sampleNotes = root.querySelectorAll('.dt-sample').length;
  res.joinLinks = root.querySelectorAll('[data-dt-join]').length;
  res.renderError = /Render error in/.test(root.textContent);
  // lots: referenced through data-dt-lot (opens the sheet) or data-lotcard (marker on a lot's element)
  const ids = new Set([...root.querySelectorAll('[data-lotcard],[data-dt-lot]')].map((e) => e.getAttribute('data-lotcard') || e.getAttribute('data-dt-lot')));
  /* a lot one tap away behind its farm's selector (role=tab) counts as present */
  res.lotsNotMarked = D.lots.filter((l) => !ids.has(l.id) && !root.querySelector(`[role="tab"][data-x-farm="${l.grower}"]`)).map((l) => l.id);
  const srcs = [...root.querySelectorAll('img')].map((i) => i.currentSrc || i.getAttribute('src') || '');
  res.growersWithoutPhoto = D.growers.filter((g) => !srcs.some((s) => s.includes('/' + g.photo + '.') || s.includes('/' + g.cover + '.'))).map((g) => g.id);
  res.brokenImgs = [...root.querySelectorAll('img')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'));
  res.imgsNoAlt = [...root.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).map((i) => i.getAttribute('src'));
  // geometry: things outside the viewport that are not inside a horizontal scroller
  const inScroller = (el) => { for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { const ox = getComputedStyle(a).overflowX; if (ox === 'auto' || ox === 'scroll' || ox === 'hidden' || ox === 'clip') return true; } return false; };
  res.sticksOut = [];
  root.querySelectorAll('*').forEach((el) => { if (!visible(el)) return; const b = el.getBoundingClientRect(); if ((b.right > vw + 1 || b.left < -1) && !inScroller(el)) res.sticksOut.push(`${desc(el)} [${Math.round(b.left)}→${Math.round(b.right)}]`); });
  res.sticksOut = res.sticksOut.slice(0, 12);
  // text cut off inside a box (ellipsis or hidden overflow), ignoring media boxes and scrollers
  res.clipped = [];
  root.querySelectorAll('*').forEach((el) => { if (!visible(el)) return; const cs = getComputedStyle(el); { const bb = el.getBoundingClientRect(); if (bb.width <= 1.5 && bb.height <= 1.5) return; } /* text hidden on purpose for screen readers */ const hid = cs.overflowX === 'hidden' || cs.overflowX === 'clip' || cs.textOverflow === 'ellipsis' || cs.webkitLineClamp !== 'none'; if (!hid || el.querySelector('img,svg,picture,video')) return; if ((el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 2) && el.textContent.trim()) res.clipped.push(desc(el)); });
  res.clipped = res.clipped.slice(0, 12);
  // tap targets (reported for phones only)
  res.smallTargets = [];
  root.querySelectorAll('a[href],button,select,input:not([type=hidden]),textarea,[role=button],[tabindex="0"]').forEach((el) => {
    if (!visible(el)) return; const cs = getComputedStyle(el); const b = el.getBoundingClientRect();
    if (el.tagName === 'A' && cs.display === 'inline' && el.closest('p,li,span')) return; // inline text links are fine
    if (el.matches('input[type=checkbox],input[type=radio]')) { const lb = el.closest('label'); if (lb && lb.getBoundingClientRect().height >= 44) return; }
    for (const pe of ['::after', '::before']) { const ps = getComputedStyle(el, pe); if (ps.content !== 'none' && ps.position === 'absolute' && parseFloat(ps.height) >= 43.5 && b.width >= 24) return; } // enlarged hit area
    if (b.height < 43.5 || b.width < 24) res.smallTargets.push(`${desc(el)} ${Math.round(b.width)}×${Math.round(b.height)}`);
  });
  res.smallTargets = res.smallTargets.slice(0, 15);
  // type: families, tiny text, long uppercase Poppins
  const fams = {}; res.tinyText = []; res.capsBody = []; const seen = new Set();
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT) });
  for (let n = tw.nextNode(); n; n = tw.nextNode()) {
    const el = n.parentElement; if (!el || seen.has(el) || !visible(el)) continue; seen.add(el);
    const cs = getComputedStyle(el); const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
    fams[fam] = (fams[fam] || 0) + 1;
    const fs = parseFloat(cs.fontSize); if (fs < 11) res.tinyText.push(`${desc(el)} ${fs}px`);
    if (cs.textTransform === 'uppercase' && /poppins/i.test(fam) && n.nodeValue.trim().length > 28) res.capsBody.push(desc(el));
  }
  res.fonts = fams; res.tinyText = res.tinyText.slice(0, 10); res.capsBody = res.capsBody.slice(0, 6);
  // surfaces: colours, radii, shadows, gradients
  const bgs = {}, radii = {}; res.shadows = []; res.gradients = [];
  root.querySelectorAll('*').forEach((el) => {
    if (!visible(el)) return; const cs = getComputedStyle(el);
    if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)') bgs[cs.backgroundColor] = (bgs[cs.backgroundColor] || 0) + 1;
    if (cs.borderTopLeftRadius !== '0px') radii[cs.borderTopLeftRadius] = (radii[cs.borderTopLeftRadius] || 0) + 1;
    if (cs.boxShadow && cs.boxShadow !== 'none') res.shadows.push(desc(el) + ' ' + cs.boxShadow.slice(0, 50));
    if (/gradient/.test(cs.backgroundImage) && !el.classList.contains('dt-shade')) res.gradients.push(desc(el));
  });
  res.bgColors = bgs; res.radii = radii; res.shadows = res.shadows.slice(0, 8); res.gradients = res.gradients.slice(0, 8);
  // language leaks (heuristic; proper names removed)
  let t = root.innerText;
  const names = [...D.growers.map((g) => g.name), ...D.lots.map((l) => l.name), 'Gigante', 'Acevedo', 'Pitalito', 'Huila', 'Cueva de los Guácharos', 'Magdalena', 'Cenicafé', 'Juanito', 'Colombia', 'Panamá', 'Etiopía'];
  /* names are removed whatever their case: titles on photos are set in capitals */
  names.sort((a, b) => b.length - a.length).forEach((n) => { t = t.replace(new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), ' '); });
  if (lang === 'en') res.maybeSpanish = [...new Set((t.match(/\b[\wáéíóúñ]*[áéíóúñ¿¡][\wáéíóúñ]*\b|\b(de|del|las|los|en|con|para|por|que|finca|fincas|lote|lotes|quedan|agotado|cosecha|comprar|tostado|verde|hoy)\b/gi) || []))].slice(0, 20);
  else res.maybeEnglish = [...new Set((t.match(/\b(the|and|with|from|your|you|lot|lots|farm|farms|buy|sold|roasted|green|left|harvest|price|cart|add|see|more|all|new|next|only|per|bag|bags|ships?|grower|growers|available)\b/gi) || []))].slice(0, 20);
  // hero button target
  const hb = document.querySelector('#dt-slot .banner-btn');
  res.heroHref = hb ? hb.getAttribute('href') : null;
  try { res.heroTarget = !!(res.heroHref && res.heroHref.length > 1 && document.querySelector(res.heroHref)); } catch (e) { res.heroTarget = false; }
  return res;
};

(async () => {
  const b = await chromium.launch();
  const all = [];
  for (const lang of ['es', 'en']) {
    for (const w of ws) {
      const mobile = w < 700;
      const ctx = await b.newContext({ viewport: { width: w, height: mobile ? 844 : 900 }, isMobile: mobile, hasTouch: mobile, userAgent: mobile ? UA : undefined });
      const p = await ctx.newPage();
      const errs = [];
      p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(`${m.type()}: ${m.text()}`); });
      p.on('pageerror', (e) => errs.push(`pageerror: ${e.message}`));
      p.on('requestfailed', (r) => errs.push(`reqfail: ${r.url()}`));
      await p.goto(`${BASE}#${id}-${lang}`, { waitUntil: 'networkidle' });
      await p.evaluate(() => document.fonts && document.fonts.ready);
      await p.evaluate(async () => { document.querySelectorAll('img[loading=lazy]').forEach((i) => { i.loading = 'eager'; }); for (let y = 0; y < document.body.scrollHeight; y += 800) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } window.scrollTo(0, 0); });
      await p.waitForLoadState('networkidle');
      await p.waitForTimeout(300);
      const r = await p.evaluate(inPage, { lang });
      if (r.heroTarget) {
        await p.click('#dt-slot .banner-btn');
        await p.waitForTimeout(1600);
        r.afterHeroJump = await p.evaluate((href) => { const t = document.querySelector(href); const h = document.querySelector('.elementor-element-678c9fa0'); const tb = t.getBoundingClientRect(); const hb = h ? h.getBoundingClientRect() : { bottom: 0 }; return { targetTop: Math.round(tb.top), headerBottom: Math.round(hb.bottom), ok: tb.top >= hb.bottom - 2 && tb.top < window.innerHeight * 0.5 }; }, r.heroHref);
      }
      all.push({ lang, w, errors: [...new Set(errs)], ...r });
      await ctx.close();
    }
  }
  await b.close();
  if (asJson) { console.log(JSON.stringify(all, null, 1)); return; }
  const allowedFam = /^(Yanone Kaffeesatz|Oswald|Poppins)$/i;
  const okBg = new Set(['rgb(255, 255, 255)', 'rgb(255, 238, 222)', 'rgb(245, 241, 234)', 'rgb(231, 220, 196)', 'rgb(22, 21, 19)', 'rgb(72, 41, 34)', 'rgb(156, 91, 59)', 'rgb(201, 169, 110)', 'rgb(218, 212, 211)', 'rgb(0, 0, 0)']);
  const okRad = new Set(['2px', '6px', '10px', '12px', '16px', '999px', '60px', '50%', '9999px']); // 2 meter, 6 tag, 10 nested/small (kit)
  let problems = 0;
  for (const r of all) {
    const out = [];
    const tag = `${id}-${r.lang} @${r.w}`;
    if (r.fatal) out.push('FATAL ' + r.fatal);
    if (r.renderError) out.push('render() threw (see the page)');
    if (r.errors.length) out.push('console/page errors:\n    ' + r.errors.join('\n    '));
    if (r.docW > r.vw) out.push(`horizontal page overflow: doc ${r.docW}px > viewport ${r.vw}px`);
    if (r.sticksOut && r.sticksOut.length) out.push('outside the viewport (not in a scroller):\n    ' + r.sticksOut.join('\n    '));
    if (r.clipped && r.clipped.length) out.push('text cut off in its box:\n    ' + r.clipped.join('\n    '));
    if (r.sampleNotes !== 1) out.push(`DT.sampleNote() appears ${r.sampleNotes} times (must be exactly 1)`);
    if (!r.joinLinks) out.push('no DT.joinLink() (discreet grower link) found');
    if (r.lotsNotMarked && r.lotsNotMarked.length) out.push('lots without data-dt-lot / data-lotcard in the content (fine only if deliberately hidden): ' + r.lotsNotMarked.join(', '));
    if (r.growersWithoutPhoto && r.growersWithoutPhoto.length) out.push('growers whose photo/cover never appears: ' + r.growersWithoutPhoto.join(', '));
    if (r.brokenImgs && r.brokenImgs.length) out.push('broken images: ' + r.brokenImgs.join(', '));
    if (r.imgsNoAlt && r.imgsNoAlt.length) out.push('images without alt: ' + r.imgsNoAlt.join(', '));
    if (r.w < 700 && r.smallTargets && r.smallTargets.length) out.push('tap targets under 44px (check; inline text links are exempt):\n    ' + r.smallTargets.join('\n    '));
    if (r.tinyText && r.tinyText.length) out.push('text under 11px:\n    ' + r.tinyText.join('\n    '));
    if (r.capsBody && r.capsBody.length) out.push('long uppercase body text:\n    ' + r.capsBody.join('\n    '));
    const badFam = Object.keys(r.fonts || {}).filter((f) => !allowedFam.test(f));
    if (badFam.length) out.push('fonts outside Yanone/Oswald/Poppins: ' + badFam.join(', '));
    const badBg = Object.keys(r.bgColors || {}).filter((c) => !okBg.has(c) && !/rgba\((22, 21, 19|255, 255, 255|0, 0, 0|72, 41, 34|156, 91, 59|255, 238, 222|201, 169, 110)/.test(c));
    if (badBg.length) out.push('background colours outside the palette: ' + badBg.join(' | '));
    const badRad = Object.keys(r.radii || {}).filter((x) => !okRad.has(x) && parseFloat(x) < 400 && !/%/.test(x));
    if (badRad.length) out.push('border radii outside 12/16/60/999: ' + badRad.join(', '));
    if (r.shadows && r.shadows.length) out.push('box shadows (site cards are flat; focus rings are fine):\n    ' + r.shadows.join('\n    '));
    if (r.gradients && r.gradients.length) out.push('gradients outside dt-shade: ' + r.gradients.join(', '));
    if (r.maybeSpanish && r.maybeSpanish.length) out.push('EN page, possibly untranslated: ' + r.maybeSpanish.join(', '));
    if (r.maybeEnglish && r.maybeEnglish.length) out.push('ES page, possibly untranslated: ' + r.maybeEnglish.join(', '));
    if (r.heroHref && !r.heroTarget) out.push(`hero button points to ${r.heroHref}, which does not exist`);
    if (r.afterHeroJump && !r.afterHeroJump.ok) out.push(`after the hero jump the target sits at ${r.afterHeroJump.targetTop}px (header ends at ${r.afterHeroJump.headerBottom}px)`);
    console.log(`\n== ${tag}  main ${r.mainH}px` + (out.length ? '' : '  OK'));
    if (out.length) { problems += out.length; out.forEach((o) => console.log(' - ' + o)); }
  }
  console.log(`\n${problems ? problems + ' item(s) to look at' : 'No automated findings'} (automated checks only; still look at the screenshots).`);
})();
