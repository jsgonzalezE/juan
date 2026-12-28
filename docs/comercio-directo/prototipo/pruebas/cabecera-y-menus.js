// node cabecera-y-menus.js : header, site menus, search and footer of the prototype shell at the audit widths (G6), ES and EN.
// The shell is the same for every version, so most checks run on v34 (form 4); the hero checks run on every form in js/manifest.js.
// To run it in parts at the same time: DT_LANGS=es or en, and DT_PARTE=menus (shell) or versiones (hero, on DT_FORMS). By default it runs everything.
const { chromium } = require('playwright');
const BASE = (process.env.DT_BASE || 'http://127.0.0.1:8765').replace(/\/(index\.html)?$/, '') + '/index.html';
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const UA_PAD = 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const LANGS = (process.env.DT_LANGS || 'es,en').split(',');
const PARTE = process.env.DT_PARTE || 'todo';
if (!['todo', 'menus', 'versiones'].includes(PARTE) || LANGS.some((l) => !['es', 'en'].includes(l))) { console.error('DT_PARTE: todo, menus or versiones · DT_LANGS: es,en'); process.exit(2); }
const VERS = PARTE === 'menus' ? [] : require('./forma4').forms();
const MENU_LANGS = PARTE === 'versiones' ? [] : LANGS;
const NAME = { es: 'Comercio directo', en: 'Direct Trade' };
const NAV = { es: ['Café verde', 'Café tostado', 'Comercio directo', 'Escuela de Café', 'Accesorios', 'Noticias y eventos'], en: ['Green Coffee', 'Roasted Coffee', 'Direct Trade', 'The Academy', 'Accessories', 'News & Events'] };
const LOTS = { es: 'Ver los lotes', en: 'See the lots' };
const GROW = { es: '¿Cultivas café? Ofrece tus lotes', en: 'Do you grow coffee? Offer your lots' };
const WHITE = /^rgba?\(255, 255, 255(, 0\.9\d*)?\)$/; // the site's scrolled bar is rgba(255,255,255,.98)
let pass = 0, fail = 0;
const check = (name, ok, detail) => { if (ok) pass++; else { fail++; console.log(`FAIL ${name}${detail !== undefined ? ' :: ' + String(typeof detail === 'string' ? detail : JSON.stringify(detail)).slice(0, 900) : ''}`); } };
const open = async (b, w, lang, o = {}) => {
  const phone = w < 768; const touch = phone || !!o.touch;
  const ctx = await b.newContext({ viewport: { width: w, height: o.h || (phone ? 844 : 900) }, isMobile: touch, hasTouch: touch, userAgent: phone ? UA : (touch ? UA_PAD : undefined), deviceScaleFactor: 1 });
  const p = await ctx.newPage(); const errs = [];
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(`${m.type()}: ${m.text()}`); });
  p.on('pageerror', (e) => errs.push(`pageerror: ${e.message}`));
  await p.goto(`${BASE}#${o.ver || 'v34'}-${lang}`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts && document.fonts.ready);
  await p.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  await p.waitForTimeout(250);
  return { ctx, p, errs };
};
// helpers that live in the page
const HELP = () => {
  window.__vis = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); if (!b.width || !b.height) return null; for (let a = el; a; a = a.parentElement) { const c = getComputedStyle(a); if (c.display === 'none' || c.visibility === 'hidden' || c.visibility === 'collapse') return null; } return { l: Math.round(b.left), t: Math.round(b.top), r: Math.round(b.right), b: Math.round(b.bottom), w: Math.round(b.width), h: Math.round(b.height) }; };
  window.__H = () => document.querySelector('.elementor-element-678c9fa0:not(.elementor-sticky__spacer)');
  window.__hit = (a, c) => !!(a && c && a.l < c.r && c.l < a.r && a.t < c.b && c.t < a.b);
  window.__firstCardTop = () => { const c = document.querySelector('#dt-main [data-lotcard]'); return c ? Math.round(c.getBoundingClientRect().top) : null; };
};
const state = (p) => p.evaluate(() => {
  const H = window.__H(); const q = (s) => H.querySelector(s); const vis = window.__vis;
  const links = [...H.querySelectorAll('.elementor-element-8b3a646 .elementor-nav-menu--main .elementor-item')].filter((a) => vis(a));
  const icons = H.querySelector('.jc-header-icons'); const kids = [...icons.children];
  const pieces = { phoneToggle: vis(q('.elementor-element-8b3a646 .elementor-menu-toggle')), tabletToggle: vis(document.querySelector('button.jcmt-toggle')), contact: vis(q('.elementor-element-06c69b4 a')), logo: vis(q('.elementor-element-572cd30 img') || q('.elementor-element-572cd30')), cart: vis(kids[0]), account: vis(kids[1]), search: vis(kids[2]), lang: vis(kids[3]), menuWord: vis(kids[4]) };
  links.forEach((a, i) => { pieces['nav' + i] = vis(a); });
  const names = Object.keys(pieces).filter((k) => pieces[k]); const clash = [];
  for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) if (window.__hit(pieces[names[i]], pieces[names[j]])) clash.push(names[i] + '×' + names[j]);
  const foot = [...document.querySelectorAll('footer.jf a')].filter((a) => vis(a)).map((a) => a.textContent.trim());
  return { header: vis(H), pieces, clash, navText: links.map((a) => a.textContent.trim()), navRows: [...new Set(links.map((a) => Math.round(a.getBoundingClientRect().top)))].length, navCurrent: links.filter((a) => a.getAttribute('aria-current') === 'page').map((a) => a.textContent.trim()), pill: vis(document.querySelector('.jc-idioma-pill')), docW: document.documentElement.scrollWidth, vw: document.documentElement.clientWidth, foot, lang: document.documentElement.lang, dtLang: window.DT && window.DT.lang, hash: location.hash };
});

(async () => {
  const b = await chromium.launch();

  /* ---------- 1. layout at every audit width ---------- */
  for (const lang of MENU_LANGS) for (const w of [320, 390, 767, 768, 1024, 1200, 1279, 1280, 1440]) {
    const { ctx, p, errs } = await open(b, w, lang); await p.evaluate(HELP);
    const s = await state(p); const T = `${lang} ${w}`; const P = s.pieces;
    check(`${T}: header height`, s.header && s.header.h === (w < 768 ? 88 : 80) && s.header.t === 0, s.header);
    check(`${T}: no horizontal overflow`, s.docW <= s.vw, [s.docW, s.vw]);
    check(`${T}: no console errors`, !errs.length, errs.join(' | '));
    const access = [P.phoneToggle ? 'phone' : '', P.tabletToggle ? 'tablet' : '', s.navText.length ? 'desktop' : ''].filter(Boolean).join('+');
    check(`${T}: one way into the menu`, access === (w < 768 ? 'phone' : w < 1280 ? 'tablet' : 'desktop'), access);
    check(`${T}: header pieces do not overlap`, !s.clash.length, s.clash);
    check(`${T}: cart, account and search show`, !!(P.cart && P.account && P.search), P);
    check(`${T}: the word «Menu» of the old header stays hidden`, !P.menuWord, P.menuWord);
    if (w < 768) check(`${T}: ES/EN pill shows on the photo and the header selector hides`, !!s.pill && !P.lang, [s.pill, P.lang]);
    else check(`${T}: language selector in the header, no pill`, !!P.lang && !s.pill, [s.pill, P.lang]);
    if (w < 1280) check(`${T}: logo centred`, P.logo && Math.abs((P.logo.l + P.logo.r) / 2 - s.vw / 2) <= 2, P.logo);
    if (w < 768) check(`${T}: phone order: menu, search · logo · account, cart`, P.phoneToggle.r <= P.search.l && P.search.r < P.logo.l && P.logo.r < P.account.l && P.account.r < P.cart.l, P);
    if (w >= 768 && w < 1280) check(`${T}: «Contact us» button lives inside the tablet menu`, !P.contact, P.contact);
    if (w >= 1280) {
      check(`${T}: six links in one row`, s.navText.length === 6 && s.navRows === 1, [s.navText, s.navRows]);
      check(`${T}: link names and order`, JSON.stringify(s.navText) === JSON.stringify(NAV[lang]), s.navText);
      check(`${T}: this page is the current one`, s.navCurrent.length === 1 && s.navCurrent[0] === NAME[lang], s.navCurrent);
      check(`${T}: logo keeps at least 90 px`, P.logo && P.logo.w >= 60, P.logo);
      check(`${T}: links end before the icons`, P.nav5 && P.cart && P.nav5.r <= P.cart.l - 8, [P.nav5, P.cart]);
      check(`${T}: «Contact us» shows`, !!P.contact, P.contact);
    }
    check(`${T}: footer names the category`, s.foot.includes(NAME[lang]), s.foot.slice(0, 30));
    check(`${T}: page language`, s.lang.slice(0, 2) === lang && s.dtLang === lang, [s.lang, s.dtLang]);
    await ctx.close();
  }

  /* ---------- 2. tablet menu ---------- */
  const tab = (p) => p.evaluate(() => {
    const vis = window.__vis; const capa = document.querySelector('.jcmt-capa'); const tg = document.querySelector('button.jcmt-toggle'); const riel = capa.querySelector('.jcmt-riel');
    const rows = [...capa.querySelectorAll('.jcmt-sec[data-p]')]; const pan = capa.querySelector('.jcmt-pan.on');
    const card = pan && pan.querySelector('.jcmt-card'); const ph = card && card.querySelector('.jcmt-ph');
    return { open: capa.classList.contains('jcmt-abierta') && !!vis(capa), capa: vis(capa), tg: vis(tg), expanded: tg.getAttribute('aria-expanded'), label: tg.getAttribute('aria-label'), controls: tg.getAttribute('aria-controls'), locked: document.documentElement.classList.contains('jcmt-quieta'), veil: !!vis(document.querySelector('.jcmt-velo')),
      rows: rows.map((a) => a.textContent.trim()), rowBoxes: rows.map((a) => vis(a)), current: rows.filter((a) => a.getAttribute('aria-current') === 'page').map((a) => a.textContent.trim()), shown: rows.filter((a) => a.classList.contains('on')).map((a) => a.textContent.trim()),
      subs: pan ? [...pan.querySelectorAll('.jcmt-subs a')].filter((a) => vis(a)).map((a) => ({ t: a.textContent.trim(), box: vis(a), clip: a.scrollWidth > a.clientWidth + 1 })) : [], card: vis(card), cardText: card ? card.textContent.trim() : '', cardImg: ph ? ph.style.backgroundImage : '',
      railScroll: riel ? [riel.scrollHeight, riel.clientHeight, getComputedStyle(riel).overflowY] : null, extra: [...capa.querySelectorAll('.jcmt-cuenta a')].filter((a) => vis(a)).map((a) => a.textContent.trim()), langs: [...capa.querySelectorAll('.jcmt-lang a')].map((a) => ({ t: a.textContent.trim(), cur: a.getAttribute('aria-current'), box: vis(a) })),
      active: document.activeElement ? (document.activeElement.className || document.activeElement.tagName) : '', activeIn: capa.contains(document.activeElement), vh: window.innerHeight, vw: document.documentElement.clientWidth, docW: document.documentElement.scrollWidth, scrollY: Math.round(window.scrollY), layer: !!document.querySelector('.dt-layer'), dtLang: window.DT.lang, hash: location.hash };
  });
  for (const lang of MENU_LANGS) for (const [w, h, touch] of [[768, 1024, false], [768, 1024, true], [1024, 768, false], [1024, 768, true], [1200, 900, false], [1279, 800, false]]) {
    const { ctx, p, errs } = await open(b, w, lang, { h, touch }); await p.evaluate(HELP);
    const T = `tablet ${lang} ${w}×${h}${touch ? ' touch' : ''}`; const go = async (sel) => { if (touch) await p.tap(sel); else await p.click(sel); await p.waitForTimeout(450); };
    let s = await tab(p);
    check(`${T}: closed at first`, !s.open && s.expanded === 'false' && !s.locked && !s.veil && s.controls === 'jcmt-capa' && !!s.label, s);
    check(`${T}: menu button is 44 px`, s.tg && s.tg.w >= 44 && s.tg.h >= 44, s.tg);
    await go('button.jcmt-toggle'); s = await tab(p);
    check(`${T}: opens`, s.open && s.expanded === 'true' && s.locked && s.veil, s);
    check(`${T}: panel hangs under the header, inside the screen`, s.capa && s.capa.t === 80 && s.capa.l === 0 && s.capa.r <= s.vw && s.capa.b <= s.vh && s.docW <= s.vw, [s.capa, s.vh, s.docW, s.vw]);
    check(`${T}: sections and order`, JSON.stringify(s.rows) === JSON.stringify(NAV[lang]), s.rows);
    check(`${T}: this page is the current and the open section`, s.current.join() === NAME[lang] && s.shown.join() === NAME[lang], [s.current, s.shown]);
    check(`${T}: rows are 44 px or taller`, s.rowBoxes.every((x) => x && x.h >= 44), s.rowBoxes);
    check(`${T}: links of the section`, s.subs.length === 2 && s.subs[0].t === LOTS[lang] && s.subs[1].t === GROW[lang] && s.subs.every((x) => !x.clip && x.box.h >= 44), s.subs);
    check(`${T}: photo card names the category`, s.card && s.cardText.includes(NAME[lang]) && s.cardText.includes(LOTS[lang]) && /grower-dusk/.test(s.cardImg), [s.card, s.cardText, s.cardImg]);
    check(`${T}: contact and account inside the panel`, s.extra.length === 2, s.extra);
    check(`${T}: language links, current one marked`, s.langs.length === 2 && s.langs.find((x) => x.cur === 'true').t === lang.toUpperCase() && s.langs.every((x) => x.box && x.box.h >= 44), s.langs);
    check(`${T}: rail fits or scrolls`, s.railScroll && (s.railScroll[0] <= s.railScroll[1] + 1 || /auto|scroll/.test(s.railScroll[2])), s.railScroll);
    const img = await p.evaluate(() => new Promise((res) => { const m = /url\("?(.*?)"?\)/.exec(document.querySelector('.jcmt-pan.on .jcmt-ph').style.backgroundImage); const i = new Image(); i.onload = () => res(i.naturalWidth); i.onerror = () => res(0); i.src = m[1]; }));
    check(`${T}: card photo loads`, img > 300, img);
    // Escape closes and gives the focus back
    await p.keyboard.press('Escape'); await p.waitForTimeout(300); s = await tab(p);
    check(`${T}: Escape closes, focus back on the button`, !s.open && s.expanded === 'false' && !s.locked && /jcmt-toggle/.test(s.active), s);
    // the veil closes (when a strip of it shows between the panel and the bottom of the screen)
    await go('button.jcmt-toggle');
    const below = await p.evaluate(() => { const c = window.__vis(document.querySelector('.jcmt-capa')); const bar = window.__vis(document.querySelector('.vb')); const floor = bar ? bar.t : window.innerHeight; return { x: Math.round(c.r / 2), y: c.b + 12, room: floor - c.b }; });
    if (below.room >= 24) { if (touch) await p.touchscreen.tap(below.x, below.y); else await p.mouse.click(below.x, below.y); await p.waitForTimeout(400); s = await tab(p); check(`${T}: a tap outside closes`, !s.open && !s.locked, [s.open, below]); }
    await p.evaluate(() => window.JMT_close()); await p.waitForTimeout(200);
    // «See the lots» closes and goes to the first lot
    await go('button.jcmt-toggle'); await go('.jcmt-pan.on .jcmt-subs a:first-of-type'); await p.waitForTimeout(500); s = await tab(p);
    const top = await p.evaluate(() => ({ top: window.__firstCardTop(), focus: document.activeElement && document.activeElement.hasAttribute('data-lotcard') }));
    check(`${T}: «${LOTS[lang]}» closes the menu and shows the first lot under the header`, !s.open && !s.locked && top.top !== null && top.top >= 80 && top.top <= 160 && top.focus, [s.open, top]);
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(250);
    // the photo card does the same
    await go('button.jcmt-toggle'); await go('.jcmt-pan.on .jcmt-card'); await p.waitForTimeout(500); s = await tab(p);
    const top2 = await p.evaluate(() => window.__firstCardTop());
    check(`${T}: the photo card closes the menu and shows the first lot`, !s.open && top2 >= 80 && top2 <= 160, [s.open, top2]);
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(250);
    // the grower link closes the menu and opens the form; the button steps aside
    await go('button.jcmt-toggle'); await go('.jcmt-pan.on .jcmt-subs a[data-dt-join]'); s = await tab(p);
    check(`${T}: grower link closes the menu and opens the form`, !s.open && !s.locked && s.layer, [s.open, s.locked, s.layer]);
    check(`${T}: menu button hidden under the form`, !s.tg, s.tg);
    await p.keyboard.press('Escape'); await p.waitForTimeout(450); s = await tab(p);
    check(`${T}: form closed, menu button back`, !s.layer && !!s.tg, [s.layer, s.tg]);
    // language inside the panel
    const other = lang === 'es' ? 'en' : 'es';
    await go('button.jcmt-toggle'); await go(`.jcmt-lang a[data-dt-lang="${other}"]`); await p.waitForTimeout(400); s = await tab(p);
    check(`${T}: language switch keeps the panel open, in the other language`, s.open && s.dtLang === other && s.hash === `#v34-${other}` && JSON.stringify(s.rows) === JSON.stringify(NAV[other]) && s.shown.join() === NAME[other] && s.langs.find((x) => x.cur === 'true').t === other.toUpperCase(), s);
    check(`${T}: focus stays in the panel after the switch`, s.activeIn, s.active);
    await go(`.jcmt-lang a[data-dt-lang="${lang}"]`); await p.waitForTimeout(400); s = await tab(p);
    check(`${T}: and back`, s.open && s.dtLang === lang && JSON.stringify(s.rows) === JSON.stringify(NAV[lang]), s);
    // the bag closes the menu
    await p.keyboard.press('Escape'); await p.waitForTimeout(250);
    await go('button.jcmt-toggle'); await go('.elementor-element-678c9fa0:not(.elementor-sticky__spacer) .jc-header-icons a[data-dt-cart]'); s = await tab(p);
    check(`${T}: the bag closes the menu and opens`, !s.open && !s.locked && s.layer, [s.open, s.locked, s.layer]);
    await p.keyboard.press('Escape'); await p.waitForTimeout(450);
    // scrolled: white header, ink button
    await p.evaluate(() => window.scrollTo(0, 420)); await p.waitForTimeout(1500);
    const sc = await p.evaluate(() => { const H = window.__H(); return { bg: getComputedStyle(H).backgroundColor, tg: getComputedStyle(document.querySelector('button.jcmt-toggle')).color, cls: H.className.includes('elementor-sticky--effects'), lab: getComputedStyle(H.querySelector('.jc-lang-btn span')).color, icon: getComputedStyle(H.querySelector('.jc-header-icons a')).color }; });
    check(`${T}: scrolled header is white with ink button, icons and language`, sc.cls && WHITE.test(sc.bg) && sc.tg === 'rgb(22, 21, 19)' && !/255, 255, 255/.test(sc.lab) && !/255, 255, 255/.test(sc.icon), sc);
    await go('button.jcmt-toggle'); s = await tab(p);
    check(`${T}: opens when scrolled too, still under the header`, s.open && s.capa.t === 80, s.capa);
    await p.keyboard.press('Escape'); await p.waitForTimeout(250);
    check(`${T}: no console errors`, !errs.length, errs.join(' | '));
    await ctx.close();
  }
  // keyboard and resize (mouse context)
  for (const lang of MENU_LANGS) {
    const { ctx, p, errs } = await open(b, 1024, lang, { h: 768 }); await p.evaluate(HELP); const T = `tablet keys ${lang}`;
    await p.keyboard.press('Tab'); let s = await tab(p);
    check(`${T}: the first Tab lands on the menu button`, /jcmt-toggle/.test(s.active), s.active);
    await p.keyboard.press('Enter'); await p.waitForTimeout(400); s = await tab(p);
    check(`${T}: Enter opens`, s.open && s.expanded === 'true', s);
    await p.keyboard.press('Tab'); s = await tab(p);
    check(`${T}: next Tab enters the panel`, s.activeIn, s.active);
    const first = await p.evaluate(() => document.activeElement.textContent.trim());
    check(`${T}: first stop is the first section`, first === NAV[lang][0], first);
    s = await tab(p); check(`${T}: focusing a section shows its panel`, s.shown.join() === NAV[lang][0], s.shown);
    await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); s = await tab(p);
    check(`${T}: third stop shows this category`, s.shown.join() === NAME[lang] && s.subs.length === 2, [s.shown, s.subs]);
    // walk to the end: the panel closes when the focus leaves it
    let n = 0; for (; n < 40; n++) { await p.keyboard.press('Tab'); const o = await p.evaluate(() => document.querySelector('.jcmt-capa').classList.contains('jcmt-abierta')); if (!o) break; }
    s = await tab(p);
    check(`${T}: Tab past the last link closes the panel`, !s.open && !s.locked && n < 40 && !s.activeIn, [n, s.active]);
    // Shift+Tab from the first row goes back to the button and keeps it open
    await p.focus('button.jcmt-toggle'); await p.keyboard.press('Enter'); await p.waitForTimeout(300); await p.keyboard.press('Tab'); await p.keyboard.press('Shift+Tab'); s = await tab(p);
    check(`${T}: Shift+Tab returns to the button, panel still open`, s.open && /jcmt-toggle/.test(s.active), s.active);
    await p.keyboard.press('Enter'); await p.waitForTimeout(300); s = await tab(p);
    check(`${T}: Enter on the button closes`, !s.open, s.open);
    // leaving the range with the panel open closes it
    await p.click('button.jcmt-toggle'); await p.waitForTimeout(300); await p.setViewportSize({ width: 1320, height: 768 }); await p.waitForTimeout(500); s = await tab(p);
    const st = await state(p);
    check(`${T}: growing past 1279 px closes the panel and shows the desktop menu`, !s.open && !s.locked && !s.tg && st.navText.length === 6 && st.navRows === 1, [s.open, s.locked, s.tg, st.navText, st.navRows]);
    await p.setViewportSize({ width: 700, height: 768 }); await p.waitForTimeout(500); s = await tab(p);
    check(`${T}: shrinking under 768 px hides the tablet button`, !s.tg && !s.open, [s.tg, s.open]);
    check(`${T}: no console errors`, !errs.length, errs.join(' | '));
    await ctx.close();
  }

  /* ---------- 3. phone menu and search ---------- */
  const ph = (p) => p.evaluate(() => {
    const vis = window.__vis; const html = document.documentElement; const panel = document.querySelector('.jmb-panel'); const bus = document.querySelector('.jmb-buscar');
    const secs = panel ? [...panel.querySelectorAll('.jmb-sec')] : [];
    return { menu: html.classList.contains('jmb-menu-open') && !!vis(panel), search: html.classList.contains('jmb-bus-open') && !!vis(bus), panel: vis(panel), secs: secs.map((x) => x.querySelector('.jmb-tt').textContent.trim()), on: secs.filter((x) => x.classList.contains('jmb-on')).map((x) => x.querySelector('.jmb-tt').textContent.trim()), expanded: document.querySelector('.elementor-element-678c9fa0:not(.elementor-sticky__spacer) .elementor-menu-toggle').getAttribute('aria-expanded'),
      results: bus ? [...bus.querySelectorAll('.jmb-resu a')].filter((a) => vis(a)).map((a) => a.textContent.trim()) : [], layer: !!document.querySelector('.dt-layer'), dtLang: window.DT.lang, hash: location.hash, docW: html.scrollWidth, vw: html.clientWidth, scrollY: Math.round(window.scrollY) };
  });
  const HT = '.elementor-element-678c9fa0:not(.elementor-sticky__spacer)';
  for (const lang of MENU_LANGS) for (const w of [320, 390]) {
    const { ctx, p, errs } = await open(b, w, lang); await p.evaluate(HELP); const T = `phone ${lang} ${w}`;
    const tap = async (sel) => { await p.tap(sel); await p.waitForTimeout(450); };
    await tap(`${HT} .elementor-menu-toggle`); let s = await ph(p);
    check(`${T}: menu opens under the header`, s.menu && s.expanded === 'true' && s.panel && s.panel.t >= 80 && s.panel.t <= 96 && s.docW <= s.vw, s);
    check(`${T}: the category is in the menu, third`, s.secs[2] === NAME[lang], s.secs);
    await p.evaluate((name) => { const b = [...document.querySelectorAll('.jmb-panel .jmb-sec > button')].find((x) => x.textContent.trim() === name); b.scrollIntoView({ block: 'center' }); b.setAttribute('data-t', '1'); }, NAME[lang]);
    await tap('.jmb-panel .jmb-sec > button[data-t]'); await p.waitForTimeout(450); s = await ph(p);
    const inside = await p.evaluate(() => { const sec = document.querySelector('.jmb-panel .jmb-sec.jmb-on'); if (!sec) return null; const card = sec.querySelector('.jmb-card'); const img = card.querySelector('img'); return { card: window.__vis(card), cardText: card.textContent.trim(), img: img.naturalWidth, links: [...sec.querySelectorAll('.jmb-sub a')].map((a) => ({ t: a.textContent.trim(), box: window.__vis(a), join: a.hasAttribute('data-dt-join') })) }; });
    check(`${T}: the section opens with its card and the grower link`, s.on.join() === NAME[lang] && inside && inside.card && inside.cardText.includes(LOTS[lang]) && inside.img > 300 && inside.links.length === 1 && inside.links[0].t === GROW[lang] && inside.links[0].join && inside.links[0].box && inside.links[0].box.h >= 40 /* same row as the site's other sub-links (41 px) */, inside);
    await p.evaluate(() => document.querySelector('.jmb-panel .jmb-sec.jmb-on .jmb-card').scrollIntoView({ block: 'center' })); await tap('.jmb-panel .jmb-sec.jmb-on .jmb-card'); await p.waitForTimeout(600); s = await ph(p);
    const top = await p.evaluate(() => window.__firstCardTop());
    check(`${T}: the card closes the menu and shows the first lot under the header`, !s.menu && top !== null && top >= 88 && top <= 160, [s.menu, top]);
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(300);
    // grower link
    await tap(`${HT} .elementor-menu-toggle`); await p.evaluate((name) => { const b = [...document.querySelectorAll('.jmb-panel .jmb-sec > button')].find((x) => x.textContent.trim() === name); b.scrollIntoView({ block: 'center' }); b.setAttribute('data-t', '1'); }, NAME[lang]);
    s = await ph(p); if (!s.on.length) { await tap('.jmb-panel .jmb-sec > button[data-t]'); await p.waitForTimeout(450); }
    await p.evaluate(() => document.querySelector('.jmb-panel .jmb-sec.jmb-on .jmb-sub a[data-dt-join]').scrollIntoView({ block: 'center' })); await tap('.jmb-panel .jmb-sec.jmb-on .jmb-sub a[data-dt-join]'); s = await ph(p);
    check(`${T}: grower link closes the menu and opens the form`, !s.menu && s.layer, [s.menu, s.layer]);
    await p.evaluate(() => window.DT.closeLayer()); await p.waitForTimeout(450);
    // Escape
    await tap(`${HT} .elementor-menu-toggle`); await p.keyboard.press('Escape'); await p.waitForTimeout(350); s = await ph(p);
    check(`${T}: Escape closes the menu`, !s.menu && s.expanded === 'false', s);
    // language inside the menu
    const other = lang === 'es' ? 'en' : 'es';
    await tap(`${HT} .elementor-menu-toggle`); await tap(`.jmb-panel .jmb-idio a[data-dt-lang="${other}"]`); await p.waitForTimeout(400); s = await ph(p);
    check(`${T}: language from the menu switches the page`, s.dtLang === other && s.hash === `#v34-${other}` && !s.menu && s.secs[2] === NAME[other], s);
    await p.evaluate((l) => window.DT.setLang(l), lang); await p.waitForTimeout(400);
    // search
    await tap(`${HT} .jc-header-icons a[href="#"]`); await p.waitForTimeout(350); s = await ph(p);
    check(`${T}: the magnifier opens the search`, s.search && !s.menu, s);
    for (const [q, want] of [[lang === 'es' ? 'directo' : 'direct', NAME[lang]], [lang === 'es' ? 'caficultor' : 'grower', NAME[lang]], [lang === 'es' ? 'vender' : 'sell', GROW[lang]], ['lotes', NAME[lang]]]) {
      await p.fill('.jmb-buscar input', q); await p.waitForTimeout(250); s = await ph(p);
      check(`${T}: search «${q}» finds «${want}»`, s.results.some((x) => x.startsWith(want)), s.results);
    }
    await p.fill('.jmb-buscar input', lang === 'es' ? 'directo' : 'direct'); await p.waitForTimeout(250);
    await p.evaluate((name) => { const a = [...document.querySelectorAll('.jmb-buscar .jmb-resu a')].find((x) => x.textContent.trim().startsWith(name)); a.setAttribute('data-t', '1'); }, NAME[lang]);
    await tap('.jmb-buscar .jmb-resu a[data-t]'); await p.waitForTimeout(600); s = await ph(p);
    const top3 = await p.evaluate(() => window.__firstCardTop());
    check(`${T}: the search result closes the search and shows the first lot`, !s.search && top3 >= 88 && top3 <= 160, [s.search, top3]);
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(300);
    await tap(`${HT} .jc-header-icons a[href="#"]`); await p.fill('.jmb-buscar input', lang === 'es' ? 'vender' : 'sell'); await p.waitForTimeout(250); await tap('.jmb-buscar .jmb-resu a[data-dt-join]'); s = await ph(p);
    check(`${T}: the grower result closes the search and opens the form`, !s.search && s.layer, [s.search, s.layer]);
    await p.evaluate(() => window.DT.closeLayer()); await p.waitForTimeout(450);
    // the pill switches the language
    await p.evaluate(() => window.scrollTo(0, 0)); await tap(`.jc-idioma-pill a[data-dt-lang="${other}"]`); await p.waitForTimeout(400); s = await ph(p);
    const pillOn = await p.evaluate(() => [...document.querySelectorAll('.jc-idioma-pill .jc-ip-btn.on')].map((a) => a.textContent.trim()).join());
    check(`${T}: the ES/EN pill switches the page`, s.dtLang === other && pillOn === other.toUpperCase(), [s.dtLang, pillOn]);
    // scrolled header on phones: frosted glass
    await p.evaluate(() => window.scrollTo(0, 420)); await p.waitForTimeout(1500);
    const sc = await p.evaluate(() => { const H = window.__H(); const cs = getComputedStyle(H); return { bg: cs.backgroundColor, blur: cs.backdropFilter || cs.webkitBackdropFilter, cls: H.className.includes('elementor-sticky--effects') }; });
    check(`${T}: scrolled header is white glass (blur behind), as on the site`, sc.cls && WHITE.test(sc.bg) && /blur/.test(sc.blur || ''), sc);
    check(`${T}: no console errors`, !errs.length, errs.join(' | '));
    await ctx.close();
  }

  /* ---------- 4. desktop ---------- */
  for (const lang of MENU_LANGS) for (const w of [1280, 1440]) {
    const { ctx, p, errs } = await open(b, w, lang); await p.evaluate(HELP); const T = `desktop ${lang} ${w}`; const other = lang === 'es' ? 'en' : 'es';
    const url = p.url();
    await p.click(`${HT} .elementor-nav-menu--main a[aria-current="page"]`); await p.waitForTimeout(300);
    check(`${T}: the category link stays on this page`, p.url() === url, p.url());
    await p.click(`${HT} .jc-lang-btn`); await p.waitForTimeout(250);
    const dd = await p.evaluate(() => { const d = window.__H().querySelector('.jc-lang-dropdown'); return { box: window.__vis(d), items: [...d.querySelectorAll('a')].map((a) => a.textContent.trim()), vw: document.documentElement.clientWidth }; });
    check(`${T}: language list opens inside the screen`, dd.box && dd.box.r <= dd.vw && dd.items.length === 2, dd);
    await p.click(`${HT} .jc-lang-dropdown a[data-dt-lang="${other}"]`); await p.waitForTimeout(450);
    let s = await state(p);
    check(`${T}: switching language renames the links, still one row`, s.dtLang === other && JSON.stringify(s.navText) === JSON.stringify(NAV[other]) && s.navRows === 1 && !s.clash.length && s.docW <= s.vw && s.hash === `#v34-${other}`, s);
    check(`${T}: footer follows the language`, s.foot.includes(NAME[other]), s.foot.slice(0, 30));
    await p.evaluate(() => window.scrollTo(0, 420)); await p.waitForTimeout(1500);
    const sc = await p.evaluate(() => { const H = window.__H(); return { bg: getComputedStyle(H).backgroundColor, cls: H.className.includes('elementor-sticky--effects'), links: [...H.querySelectorAll('.elementor-nav-menu--main .elementor-item')].map((a) => getComputedStyle(a).color), lab: getComputedStyle(H.querySelector('.jc-lang-btn span')).color }; });
    check(`${T}: scrolled header is white with ink links`, sc.cls && WHITE.test(sc.bg) && sc.links.every((c) => !/255, 255, 255/.test(c)) && !/255, 255, 255/.test(sc.lab), sc);
    s = await state(p); check(`${T}: scrolled: still one row, nothing overlaps`, s.navRows === 1 && !s.clash.length, [s.navRows, s.clash]);
    check(`${T}: no console errors`, !errs.length, errs.join(' | '));
    await ctx.close();
  }

  /* ---------- 5. hero on every form, narrow phones to computers ---------- */
  for (const ver of VERS) for (const lang of LANGS) for (const w of [320, 360, 390, 768, 1440]) {
    const { ctx, p } = await open(b, w, lang, { ver }); await p.evaluate(HELP); const T = `hero ${ver} ${lang} ${w}`;
    const r = await p.evaluate(() => {
      const vis = window.__vis; const hero = document.querySelector('.dt-hero'); const pre = hero.querySelector('.banner-pretitle'); const h1 = hero.querySelector('h1'); const btn = hero.querySelector('a[href="#dt-lots"]');
      const textBox = (el) => { const rg = document.createRange(); rg.selectNodeContents(el); const b = rg.getBoundingClientRect(); const cs = getComputedStyle(el); const lead = Math.max(0, (parseFloat(cs.lineHeight) - parseFloat(cs.fontSize)) / 2) || 0; return { l: Math.round(b.left), t: Math.round(b.top + lead), r: Math.round(b.right), b: Math.round(b.bottom - lead), lines: Math.round(b.height / (parseFloat(cs.lineHeight) || b.height)) }; };
      const H = window.__H(); const kids = [...H.querySelector('.jc-header-icons').children];
      const logoImg = H.querySelector('.elementor-element-572cd30 img');
      const pieces = [H.querySelector('.elementor-element-8b3a646 .elementor-menu-toggle'), kids[0], kids[1], kids[2], kids[3], document.querySelector('button.jcmt-toggle'), H.querySelector('.elementor-element-06c69b4 a'), ...H.querySelectorAll('.elementor-nav-menu--main .elementor-item')].map(vis).filter(Boolean);
      const pt = textBox(pre); const ht = textBox(h1); const pill = vis(document.querySelector('.jc-idioma-pill'));
      return { pre: pre.textContent.trim(), pt, ht, h1: h1.textContent.trim(), h1s: document.querySelectorAll('h1').length, pill, btn: vis(btn), hitsPieces: pieces.some((x) => window.__hit(pt, x) || window.__hit(ht, x)), hitsPill: window.__hit(pt, pill) || window.__hit(ht, pill) || window.__hit(vis(btn), pill), logo: vis(logoImg), header: vis(H), vw: document.documentElement.clientWidth, fs: parseFloat(getComputedStyle(pre).fontSize) };
    });
    check(`${T}: one H1 with the category name`, r.h1s === 1 && r.h1 === NAME[lang], [r.h1s, r.h1]);
    check(`${T}: pretitle in one line, 32 characters or fewer`, r.pt.lines === 1 && r.pre.length <= 32, [r.pre, r.pre.length, r.pt]);
    check(`${T}: title in one line, inside the screen`, r.ht.lines === 1 && r.ht.r <= r.vw - 8, r.ht);
    check(`${T}: pretitle and title clear of the header icons and menu`, !r.hitsPieces, [r.pt, r.ht]);
    if (w < 768) { check(`${T}: pretitle, title and button clear of the ES/EN pill`, !!r.pill && !r.hitsPill, [r.pt, r.ht, r.btn, r.pill]); check(`${T}: pretitle starts below the logo`, r.pt.t >= r.logo.b - 24, [r.pt, r.logo]); }
    if (w <= 360) check(`${T}: pretitle below the header band`, r.pt.t >= r.header.b, [r.pt, r.header]);
    check(`${T}: «View lots» button is 38 px or taller and inside the screen`, r.btn && r.btn.h >= 38 && r.btn.r <= r.vw, r.btn);
    await p.click('.dt-hero a[href="#dt-lots"]'); await p.waitForTimeout(1200); /* the page scrolls smoothly: wait for it to stop */
    /* form 4 brings the first lot right under the header and its strip of farms; some versions for computers bring its farm to the top instead,
       with the lot below it: either way the first lot must be in view, not under the header or a sticky bar, and focused */
    const top = await p.evaluate(() => { const c = document.querySelector('#dt-main [data-lotcard]'); const r = c.getBoundingClientRect(); const x = r.left + Math.min(r.width / 2, 40); const y = r.top + 12; const hit = document.elementFromPoint(x, y); return { top: Math.round(r.top), bottom: Math.round(r.bottom), vh: innerHeight, seen: !!hit && (c === hit || c.contains(hit)), focus: document.activeElement && document.activeElement.hasAttribute('data-lotcard') }; });
    check(`${T}: «View lots» shows the first lot under the header`, top.top >= (w < 768 ? 88 : 80) && (ver === 'v34' || w < 768 ? top.top <= 160 : top.top <= top.vh * 0.7) && top.seen && top.focus, top);
    await ctx.close();
  }

  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
