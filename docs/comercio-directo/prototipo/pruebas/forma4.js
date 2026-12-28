// Helpers shared by the tests. Every form on the page is form 4 or one of its versions for computers.
// On phones they all look the same; on computers each one moves the farm navigation somewhere else
// (portrait row, side list, map, tabs, dots…). So the tests do not look for one fixed selector: they use
// the buttons [data-i-farm] that sit outside the farm blocks, and the blocks article[data-x-block]#x-f-<id>.
// DT_FORMS=v34,v41 limits the run to some forms; by default every form in js/manifest.js is tested.
const fs = require('fs'); const path = require('path');

exports.forms = () => {
  if (process.env.DT_FORMS) return process.env.DT_FORMS.split(',').filter(Boolean);
  const m = fs.readFileSync(path.join(__dirname, '..', 'js', 'manifest.js'), 'utf8');
  return [...m.matchAll(/"id":\s*"(v\d+)"/g)].map((x) => x[1]);
};

/* the farms the navigation reaches, in page order (hidden ones too, such as a strip that is not shown yet).
   In D2 a faded photo still opens its story, but it is not offered as a result: it does not count */
exports.navIds = (p) => p.evaluate(() => [...new Set([...document.querySelectorAll('#dt-main [data-i-farm]')]
  .filter((el) => !el.closest('[data-x-block]') && !el.classList.contains('is-out')).map((el) => el.getAttribute('data-i-farm')))]);

/* the farm blocks on the page, in order */
exports.blocks = (p) => p.$$eval('#dt-main [data-x-block]', (x) => x.map((e) => e.getAttribute('data-x-block')));

/* marks with data-t-nav one visible navigation button for a farm (one in the window if there is one) */
exports.markNav = (p, id) => p.evaluate((id) => {
  document.querySelectorAll('[data-t-nav]').forEach((e) => e.removeAttribute('data-t-nav'));
  const vis = (el) => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.visibility !== 'hidden' && s.display !== 'none' && r.width > 0 && r.height > 0; };
  const inView = (el) => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth; };
  const c = [...document.querySelectorAll(`#dt-main [data-i-farm="${CSS.escape(id)}"]`)].filter((el) => !el.closest('[data-x-block]') && vis(el));
  let el = c.find(inView) || c[0];
  /* D2 opens the story of a farm from its photo, and D4 keeps the farms under a pill: there the way to a farm is one tap further */
  if (el && el.getAttribute('aria-haspopup') === 'dialog') { el.click(); el = document.querySelector('.dt-layer [data-s-see]'); }
  const pill = document.querySelector('[data-n-go]'); if (!el && pill && vis(pill)) { pill.click(); el = document.querySelector(`[data-n-menu] [data-i-farm="${CSS.escape(id)}"]`); }
  if (!el) return false; el.setAttribute('data-t-nav', '1'); return true;
}, id);

/* farms whose navigation button is visible in the window right now */
exports.navInView = (p) => p.evaluate(() => {
  const vis = (el) => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.visibility !== 'hidden' && s.display !== 'none' && s.opacity !== '0' && r.width > 0 && r.height > 0 && r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth; };
  return [...new Set([...document.querySelectorAll('#dt-main [data-i-farm]')].filter((el) => !el.closest('[data-x-block]') && vis(el)).map((el) => el.getAttribute('data-i-farm')))];
});

/* whether an element is shown (not display:none, not zero size) */
exports.shown = (p, sel) => p.evaluate((s) => { const el = document.querySelector(s); if (!el) return false; const st = getComputedStyle(el); const r = el.getBoundingClientRect(); return st.display !== 'none' && st.visibility !== 'hidden' && r.width > 1 && r.height > 1; }, sel);

/* whether an element is shown and inside the window */
exports.inView = (p, sel) => p.evaluate((s) => [...document.querySelectorAll(s)].some((el) => { const st = getComputedStyle(el); const r = el.getBoundingClientRect(); return st.display !== 'none' && st.visibility !== 'hidden' && st.opacity !== '0' && r.width > 1 && r.height > 1 && r.top >= 0 && r.bottom <= innerHeight; }), sel);

/* top of a farm block in the window */
exports.top = (p, id) => p.evaluate((id) => { const el = document.getElementById('x-f-' + id); return el ? Math.round(el.getBoundingClientRect().top) : null; }, id);

/* The light forms (v72-v74) keep the search inside a panel that a button opens. These three let the same test run on every form:
   ready waits for the page, openSearch opens that panel with its button if the search is not on the page, closeSearch closes it. */
exports.ready = async (p) => { await p.waitForSelector('[data-f-q]', { state: 'attached' }); if (!(await p.$('[role="dialog"] [data-f-q]'))) await p.waitForSelector('[data-f-q]'); };
exports.inPanel = (p) => p.evaluate(() => !!document.querySelector('[role="dialog"] [data-f-q]'));
exports.openSearch = async (p) => { if (await exports.shown(p, '[data-f-q]')) return; await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(120); await p.click('[data-f-toggle]'); await p.waitForSelector('[data-f-q]'); await p.waitForTimeout(120); };
/* some filters of the light forms sit under «Más filtros» */
exports.moreFilters = async (p) => { const s = await p.$('#dt-find-p details:not([open])>summary'); if (s) { await s.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(80); } };
exports.closeSearch = async (p) => { if (!(await exports.inPanel(p)) || !(await exports.shown(p, '[data-f-q]'))) return; await p.click('button[data-k-fclose]:not([data-k-fdone])'); await p.waitForTimeout(150); };
