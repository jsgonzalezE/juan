// node resumen.js [prefix] : each simulated journey in a few lines, and the totals per version
const fs = require('fs'); const path = require('path'); const pre = process.argv[2] || 'r1-'; const full = process.argv.includes('--full');
const runs = fs.readdirSync('runs').filter((d) => d.startsWith(pre)).sort(); const tot = {};
for (const id of runs) { const f = path.join('runs', id, 'log.jsonl'); if (!fs.existsSync(f)) continue; const L = fs.readFileSync(f, 'utf8').trim().split('\n').map((l) => JSON.parse(l));
  const ver = L[0].ver; const end = L.find((l) => l.a === 'end'); const acts = L.filter((l) => !['new', 'end'].includes(l.a));
  const dead = acts.filter((l) => l.a === 'tap' && l.same).length; const miss = acts.filter((l) => l.a === 'tap' && l.target && !l.target.control).length; const scr = acts.filter((l) => l.a === 'scroll').reduce((n, l) => n + (l.n || 1), 0);
  const t = (tot[ver] = tot[ver] || { runs: 0, steps: 0, dead: 0, miss: 0, scr: 0, ok: 0 }); t.runs++; t.steps += acts.length; t.dead += dead; t.miss += miss; t.scr += scr; if (end && /logrado/.test(end.result)) t.ok++;
  console.log(`\n== ${id} (${ver}) · ${acts.length} pasos · ${end ? end.result : 'SIN TERMINAR'} · toques sin efecto ${dead} · fuera de control ${miss} · pasadas ${scr}`);
  for (const l of acts) { const tg = l.target ? ` → ${l.target.control ? '' : '✗ '}${l.target.tag}${l.target.cls ? '.' + l.target.cls.split(' ').slice(0, 2).join('.') : ''} «${(l.target.text || l.target.aria || '').slice(0, 34)}»${l.target.data && l.target.data.length ? ' [' + l.target.data.slice(0, 2).join(' ') + ']' : ''}` : l.a === 'scroll' ? ` ${l.dir}×${l.n}` : l.a === 'type' ? ` «${l.text}»` : '';
    console.log(`${String(l.step).padStart(2)} ${l.a}${tg}${l.same ? '  [=]' : ''}${l.blocked ? '  [fuera]' : ''}${full ? `\n      «${(l.why || '').slice(0, 230)}»` : ''}`); }
  if (end && full) console.log(`   FIN: ${(end.why || '').slice(0, 300)}`); }
console.log('\nTOTALES'); for (const [v, t] of Object.entries(tot)) console.log(v, JSON.stringify(t));
