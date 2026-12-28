// Phone sessions for simulated buyers of the prototype. A buyer only gets screenshots (390 x 844, like an iPhone);
// every action is logged with what was really under the finger, so the journeys can be studied afterwards.
// Start: node sim-server.js   ·   the buyers use sim.js
const http = require('http'); const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const ROOT = path.join(__dirname, 'runs'); const BASE = 'http://127.0.0.1:8765/index.html';
const VW = 390; const VH = 844; const DPR = 1.5; const KB = 336; const MAX = 30; const PORT = 8790;
const ALLOW = /^(http:\/\/127\.0\.0\.1:8765\/|https:\/\/fonts\.(googleapis|gstatic)\.com\/|data:|blob:|about:)/;
const S = new Map(); let browser;

const HIDE = `(() => { const add = () => { if (document.getElementById('sim-css')) return; const s = document.createElement('style'); s.id = 'sim-css';
  s.textContent = '.vb{display:none!important} #sim-kb{position:fixed;left:0;right:0;bottom:0;height:${KB}px;z-index:2147483647;background:#d1d4da;border-top:1px solid #aeb2ba;font:600 15px system-ui;color:#5b6068;display:flex;align-items:center;justify-content:center;letter-spacing:.04em}';
  (document.head || document.documentElement).appendChild(s); }; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add(); })();`;

/* what is under a point, and the control it belongs to (looking a little around it, as a finger does) */
const PROBE = ({ x, y }) => {
  const SEL = 'a[href],button,input,select,textarea,summary,label,[role="button"],[role="tab"],[role="switch"],[role="link"],[tabindex]:not([tabindex="-1"])';
  const info = (el, ctl) => { const c = ctl || el; const r = c.getBoundingClientRect(); const data = [...c.attributes].filter((a) => a.name.startsWith('data-')).map((a) => a.value ? `${a.name}=${a.value}` : a.name).slice(0, 6);
    return { tag: c.tagName.toLowerCase(), id: c.id || '', cls: String(c.className && c.className.baseVal !== undefined ? c.className.baseVal : c.className).slice(0, 90), text: (c.innerText || c.value || c.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 70), aria: c.getAttribute('aria-label') || '', href: c.getAttribute('href') || '', data, box: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)], leaf: el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : '') }; };
  const at = (px, py) => { const el = document.elementFromPoint(px, py); if (!el) return null; const ctl = el.closest(SEL); return { el, ctl }; };
  const hit = at(x, y); if (!hit) return { none: true };
  if (hit.ctl) return Object.assign(info(hit.el, hit.ctl), { control: true, x, y });
  for (const d of [8, 14]) for (const [dx, dy] of [[0, -d], [0, d], [-d, 0], [d, 0], [-d, -d], [d, -d], [-d, d], [d, d]]) { const h = at(x + dx, y + dy); if (h && h.ctl) return Object.assign(info(h.el, h.ctl), { control: true, snapped: d, x: x + dx, y: y + dy }); }
  return Object.assign(info(hit.el), { control: false, x, y });
};
const STATE = () => { const a = document.activeElement; const typing = !!a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA') && !['checkbox', 'radio', 'button', 'submit', 'range'].includes(a.type);
  const H = document.documentElement; return { hash: location.hash, y: Math.round(scrollY), h: H.scrollHeight, typing, lock: getComputedStyle(H).overflowY === 'hidden', dialog: !!document.querySelector('[role="dialog"]:not([hidden])') }; };

async function shot(s) {
  const st = await s.page.evaluate(STATE);
  await s.page.evaluate(({ on, txt }) => { let k = document.getElementById('sim-kb'); if (on && !k) { k = document.createElement('div'); k.id = 'sim-kb'; k.textContent = txt; document.body.appendChild(k); } if (!on && k) k.remove(); }, { on: st.typing, txt: 'TECLADO DEL TELÉFONO' });
  const file = path.join(s.dir, `${String(s.n).padStart(2, '0')}.jpg`); const buf = await s.page.screenshot({ type: 'jpeg', quality: 72 }); fs.writeFileSync(file, buf);
  const same = s.last && Buffer.compare(s.last, buf) === 0; s.last = buf;
  const screens = Math.max(1, Math.ceil(st.h / VH)); const where = st.lock || st.dialog ? 'hay un panel o una ventana abierta sobre la página' : st.y < 40 ? `arriba del todo (la página mide unas ${screens} pantallas)` : st.y + VH >= st.h - 40 ? 'al final de la página' : `más o menos en la pantalla ${Math.round(st.y / VH) + 1} de ${screens}`;
  return { file, same, st, where };
}
function write(s, rec) { rec.step = s.n; rec.t = Date.now() - s.t0; fs.appendFileSync(path.join(s.dir, 'log.jsonl'), JSON.stringify(rec) + '\n'); }

async function create(q) {
  const id = q.id; if (!/^[a-z0-9-]+$/.test(id || '')) throw new Error('id inválido'); if (S.has(id)) { try { await S.get(id).ctx.close(); } catch (e) {} }
  const dir = path.join(ROOT, id); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: DPR, isMobile: true, hasTouch: true, locale: 'es-CO', reducedMotion: 'no-preference' });
  const s = { id, ver: q.v, dir, ctx, n: 0, t0: Date.now(), blocked: '', chain: Promise.resolve() };
  await ctx.addInitScript(HIDE);
  await ctx.route('**/*', (r) => { const u = r.request().url(); if (ALLOW.test(u)) return r.continue(); if (r.request().isNavigationRequest()) s.blocked = u; return r.abort(); });
  s.page = await ctx.newPage(); s.page.on('dialog', (d) => d.accept().catch(() => {}));
  await s.page.goto(`${BASE}#${q.v}-${q.lang || 'es'}`, { waitUntil: 'networkidle' }); await s.page.waitForSelector('#dt-main'); await s.page.waitForTimeout(900);
  S.set(id, s); const r = await shot(s); write(s, { a: 'new', ver: q.v, persona: q.persona || '', task: q.task || '', hash: r.st.hash });
  return { paso: 0, imagen: r.file, donde: r.where, nota: 'Primera pantalla. La imagen mide 585 x 1266 px; da las coordenadas en píxeles de la imagen.' };
}

async function act(s, q) {
  if (s.ended) return { error: 'esta sesión ya terminó' };
  if (q.a === 'end') { s.ended = true; write(s, { a: 'end', result: q.result || '', why: q.why || '' }); await s.ctx.close().catch(() => {}); return { fin: true, pasos: s.n }; }
  if (s.n >= MAX) return { error: `Llegaste al límite de ${MAX} pasos. Termina con: end` };
  const p = s.page; const before = await p.evaluate(STATE); const rec = { a: q.a, why: q.why || '', from: { hash: before.hash, y: before.y } }; let note = ''; s.blocked = '';
  if (q.a === 'tap') {
    const x = Math.round(Number(q.x) / DPR); const y = Math.round(Number(q.y) / DPR); if (!(x >= 0 && x <= VW && y >= 0 && y <= VH)) return { error: 'coordenadas fuera de la imagen (585 x 1266)' };
    if (before.typing && y > VH - KB) { rec.kb = true; note = 'Tocaste el teclado del teléfono. Para escribir usa: type'; }
    else { const t = await p.evaluate(PROBE, { x, y }); rec.target = t; rec.xy = [x, y]; await p.touchscreen.tap(t.x || x, t.y || y); await p.waitForTimeout(950); }
  } else if (q.a === 'scroll') {
    const n = Math.min(4, Math.max(1, Number(q.n) || 1)); const dy = (q.dir === 'up' ? -1 : 1) * 560; rec.dir = q.dir; rec.n = n;
    await p.mouse.move(VW / 2, before.typing ? 300 : 460); for (let i = 0; i < n; i++) { await p.mouse.wheel(0, dy); await p.waitForTimeout(260); } await p.waitForTimeout(450);
  } else if (q.a === 'swipe') {
    const x = Math.round(Number(q.x) / DPR); const y = Math.round(Number(q.y) / DPR); rec.xy = [x, y]; rec.dir = q.dir;
    await p.mouse.move(x, y); await p.mouse.wheel((q.dir === 'right' ? -1 : 1) * 260, 0); await p.waitForTimeout(600);
  } else if (q.a === 'type') {
    if (!before.typing) note = 'No hay ningún campo de texto activo: primero toca el campo donde quieres escribir.'; else { rec.text = q.text || ''; await p.keyboard.type(q.text || '', { delay: 35 }); await p.waitForTimeout(700); }
  } else if (q.a === 'enter') { await p.keyboard.press('Enter'); await p.waitForTimeout(800);
  } else if (q.a === 'hidekb') { await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.waitForTimeout(300);
  } else if (q.a === 'back') { await p.goBack({ waitUntil: 'commit' }).catch(() => {}); await p.waitForTimeout(500); if (!p.url().startsWith(BASE)) { await p.goForward({ waitUntil: 'commit' }).catch(() => {}); await p.waitForTimeout(600); if (!p.url().startsWith(BASE)) { await p.goto(`${BASE}#${s.ver}-es`, { waitUntil: 'networkidle' }); } note = 'No hay una página anterior: sigues donde estabas.'; } await p.waitForTimeout(400);
  } else if (q.a === 'wait') { await p.waitForTimeout(1200);
  } else return { error: `acción desconocida: ${q.a}` };
  s.n += 1; const r = await shot(s); rec.to = { hash: r.st.hash, y: r.st.y, h: r.st.h, typing: r.st.typing, lock: r.st.lock }; rec.same = !!r.same; if (s.blocked) { rec.blocked = s.blocked; note = 'Ese enlace lleva a otra parte del sitio, fuera de esta prueba. Sigues en la misma página.'; }
  write(s, rec);
  return Object.assign({ paso: s.n, imagen: r.file, cambio: r.same ? 'NO: la pantalla quedó igual' : 'sí', donde: r.where }, r.st.typing ? { teclado: 'abierto (tapa la parte de abajo; hidekb lo cierra)' } : {}, note ? { nota: note } : {});
}

(async () => {
  fs.mkdirSync(ROOT, { recursive: true }); browser = await chromium.launch();
  http.createServer((req, res) => {
    const u = new URL(req.url, 'http://x'); const q = Object.fromEntries(u.searchParams); const send = (o) => { res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(o)); };
    if (u.pathname === '/ping') return send({ ok: true, sessions: [...S.keys()] });
    if (u.pathname === '/new') return create(q).then(send, (e) => send({ error: String(e.message || e) }));
    if (u.pathname === '/act') { const s = S.get(q.id); if (!s) return send({ error: `no existe la sesión ${q.id}: créala con new` }); s.chain = s.chain.then(() => act(s, q)).then(send, (e) => send({ error: String(e.message || e) })); return; }
    send({ error: 'ruta desconocida' });
  }).listen(PORT, '127.0.0.1', () => console.log('sim listo en', PORT));
})();
