#!/usr/bin/env node
// The buyer's hands. Every command answers with the path of the new screenshot.
//   node sim.js new <sesion> <version>
//   node sim.js <sesion> tap <x> <y> '<lo que pienso>'
//   node sim.js <sesion> scroll down|up [veces] '<lo que pienso>'
//   node sim.js <sesion> swipe <x> <y> left|right '<lo que pienso>'
//   node sim.js <sesion> type '<texto>' '<lo que pienso>'
//   node sim.js <sesion> enter|back|wait|hidekb '<lo que pienso>'
//   node sim.js <sesion> end logrado|abandonado '<resumen>'
const http = require('http'); const a = process.argv.slice(2);
const get = (p, q) => new Promise((ok) => { const u = new URL(`http://127.0.0.1:8790${p}`); Object.entries(q).forEach(([k, v]) => v !== undefined && u.searchParams.set(k, String(v)));
  http.get(u, (r) => { let d = ''; r.on('data', (c) => (d += c)); r.on('end', () => ok(d)); }).on('error', (e) => ok(JSON.stringify({ error: 'el simulador no responde: ' + e.message }))); });
(async () => {
  let out;
  if (a[0] === 'new') out = await get('/new', { id: a[1], v: a[2], persona: a[3], task: a[4] });
  else { const [id, act, ...r] = a; const q = { id, a: act };
    if (act === 'tap') Object.assign(q, { x: r[0], y: r[1], why: r[2] });
    else if (act === 'scroll') { q.dir = r[0]; if (/^\d+$/.test(r[1] || '')) { q.n = r[1]; q.why = r[2]; } else q.why = r[1]; }
    else if (act === 'swipe') Object.assign(q, { x: r[0], y: r[1], dir: r[2], why: r[3] });
    else if (act === 'type') Object.assign(q, { text: r[0], why: r[1] });
    else if (act === 'end') Object.assign(q, { result: r[0], why: r[1] });
    else q.why = r[0];
    out = await get('/act', q); }
  try { const o = JSON.parse(out); console.log(Object.entries(o).map(([k, v]) => `${k}: ${v}`).join('\n')); } catch (e) { console.log(out); }
})();
