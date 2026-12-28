// D1 «Con cara» (v88): who grows the coffee is in every farm of the list. Called by cinco.js with its helpers.
/* where the hat and the faces are in the two photos of people, in parts of the photo (left, top, right, bottom) */
const FACES = { 'grower-dusk': [['hat', 0.46, 0.33, 0.56, 0.42], ['face', 0.49, 0.39, 0.54, 0.46]], 'family-miraflores': [['hat', 0.35, 0.17, 0.67, 0.295], ['his face', 0.44, 0.23, 0.59, 0.36], ['her face', 0.65, 0.31, 0.8, 0.43]] };

module.exports = async ({ p, ev, ok, wait, go, w, phone, page, over, taste, clear, small, step, BASE }) => {
  const to = async (view, q = p) => { await q.evaluate((v) => { const b = document.querySelector(`.l-find [data-i-view="${v}"]`); if (b.getAttribute('aria-pressed') !== 'true') b.click(); }, view); await q.waitForTimeout(350); };
  /* every image drawn, none of them waiting for the scroll */
  const drawn = () => ev(async () => { document.querySelectorAll('[data-x-list] img').forEach((i) => { i.loading = 'eager'; }); await Promise.all([...document.querySelectorAll('[data-x-list] img')].map((i) => i.decode().catch(() => 0))); });
  /* what each farm says in the list, as it is seen */
  const read = () => ev(() => [...document.querySelectorAll('[data-x-block]')].map((x) => {
    const g = DT.grower(x.getAttribute('data-x-block')); const one = (s) => { const y = x.querySelector(s); return y && y.getClientRects().length ? y.innerText.trim() : ''; }; const file = (s) => { const y = x.querySelector(s); return y ? y.getAttribute('src').replace(/.*\/|\.jpg/g, '') : ''; };
    const seen = (y) => y && y.getClientRects().length; const o = x.querySelector('.q-o'); const c = seen(o) ? o : x.querySelector('.d-hit__ph'); /* on a phone, in a search, the one circle there is */ const r = c ? c.getBoundingClientRect() : { width: 0, height: 0 };
    return { id: g.id, real: !!g.real, portrait: g.portrait, cover: g.cover || g.photo, farm: g.name, person: DT.t(g.person), title: x.querySelector('.dt-title').textContent.trim(), small: one('.q-who>span'), miss: one('.q-who small'), say: one('.q-say p').replace(/\s+/g, ' '), quote: DT.t(g.quote), says: [...x.querySelectorAll('.q-say')].filter((y) => y.getClientRects().length).length,
      big: file('.x-cover>img,.d-hit__ph>img'), round: file('.q-o>img'), alt: ((o && o.querySelector('img')) || { alt: '' }).alt, hat: !!o && !!o.querySelector('svg .k-hat') && !!o.getAttribute('aria-label'), w: Math.round(r.width), h: Math.round(r.height), first: Math.round(x.querySelector('[data-lotcard]').getBoundingClientRect().top - x.getBoundingClientRect().top) };
  }));

  step('D1 who grows it'); await to('farm'); await drawn(); const farm = await read();
  ok(farm.length === 5 && farm.every((x) => x.title === x.farm && x.small === (x.real ? x.person : /^Finca /.test(x.farm) ? 'La trabaja una familia' : 'Asociación de 6 fincas') && x.say.includes(x.quote) && x.says === 1 && x.w >= (phone && x.hat ? 60 : 70) && x.w === x.h), `a farm does not say who grows it, or its line: ${JSON.stringify(farm.filter((x) => x.title !== x.farm || !x.small || !x.say.includes(x.quote) || x.says !== 1 || x.w < 70)[0])}`);
  ok(farm.every((x) => (x.portrait ? x.round === x.portrait && x.big === x.cover && x.alt : x.hat && !x.round)), 'the round piece is neither their photo nor the drawn hat');
  /* on a computer it is set on a corner, part of it out of the photo; on a phone, inside it, on the sky, where it is seen before anyone moves the page. Always with its white ring and over no word */
  const seat = () => ev(() => [...document.querySelectorAll('.q-farm')].map((x) => { const r = (s) => x.querySelector(s).getBoundingClientRect(); const o = r('.q-o'); const c = r('.x-cover'); const cx = (o.left + o.right) / 2; const cy = (o.top + o.bottom) / 2; const R = o.width / 2;
    const text = [...x.querySelectorAll('.q-who>span,.q-who small,.dt-title,.l-where,.c-has,.l-go,.q-say p,.l-card')].filter((y) => y.getClientRects().length).filter((y) => { const g = document.createRange(); g.selectNodeContents(y); return [...g.getClientRects()].some((k) => k.width && Math.hypot(Math.max(k.left - cx, 0, cx - k.right), Math.max(k.top - cy, 0, cy - k.bottom)) < R + 2); }).map((y) => y.className || y.parentElement.className);
    return { id: x.getAttribute('data-x-block'), over: o.left < c.right && o.right > c.left && o.top < c.bottom && o.bottom > c.top, out: Math.round(Math.max(o.bottom - c.bottom, o.right - c.right)), ring: /rgb\(255, 255, 255\) 0px 0px 0px [4-6]px/.test(getComputedStyle(x.querySelector('.q-o')).boxShadow), round: getComputedStyle(x.querySelector('.q-o')).borderRadius === '50%', text, left: o.left >= 0 && o.right <= innerWidth }; }));
  let s = await seat(); ok(s.length === 5 && s.every((x) => x.over && (phone ? x.out < 0 : x.out >= 14) && x.ring && x.round && x.left && !x.text.length), `the portrait is not in its place, or covers a word: ${JSON.stringify(s.filter((x) => !x.over || (phone ? x.out >= 0 : x.out < 14) || !x.ring || x.text.length)[0])}`);
  if (phone) { const o = await ev(() => { scrollTo({ top: 0, behavior: 'instant' }); const r = document.querySelector('.q-farm .q-o>img').parentElement.getBoundingClientRect(); return [Math.round(r.bottom), innerHeight - document.querySelector('.vb').offsetHeight]; }); ok(o[0] <= o[1] || h < 700, `the first face is not seen on opening: ${o}`); }

  /* nothing on the hat or the face: each point of them, on the screen, belongs to the photo itself; and the circle does not cut them */
  const clearOf = (view) => ev(async ([faces, view]) => {
    const bad = []; const photos = [...document.querySelectorAll('[data-x-list] .q-ph .x-cover>img,[data-x-list] .q-o>img')].filter((i) => Object.keys(faces).some((k) => i.getAttribute('src').includes(k)));
    for (const i of photos) {
      i.scrollIntoView({ block: 'center', behavior: 'instant' }); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const key = Object.keys(faces).find((k) => i.getAttribute('src').includes(k)); const cs = getComputedStyle(i); const [px, py] = cs.objectPosition.split(' ').map((x) => parseFloat(x) / 100); const b = i.getBoundingClientRect(); const z = b.width / i.offsetWidth; const W = i.offsetWidth; const H = i.offsetHeight;
      const k = Math.max(W / i.naturalWidth, H / i.naturalHeight); const ox = (W - i.naturalWidth * k) * px; const oy = (H - i.naturalHeight * k) * py; const small = !!i.closest('.q-o'); const box = i.parentElement.getBoundingClientRect(); if (small && key === 'grower-dusk') continue; /* there he is the farm, a hand high */
      faces[key].forEach(([name, l, t, r, d]) => { for (let a = 0; a <= 4; a++) for (let c = 0; c <= 4; c++) {
        const x = b.left + (ox + (l + (r - l) * a / 4) * i.naturalWidth * k) * z; const y = b.top + (oy + (t + (d - t) * c / 4) * i.naturalHeight * k) * z;
        const inside = small ? Math.hypot(x - (box.left + box.right) / 2, y - (box.top + box.bottom) / 2) <= box.width / 2 + 1 : x >= box.left && x <= box.right && y >= box.top && y <= box.bottom; const edge = small && (a === 0 || a === 4) && (c === 0 || c === 4); /* a face is round: its corners are air */
        const top = document.elementsFromPoint(x, y).find((e) => !e.matches('.c-door,.q-o,.d-hit__ph')); /* the way to the farm lies over the photo and is not drawn */ if (!(inside || edge) || (inside && top !== i && !(top && top.closest('.vb,header,.x-mini')))) bad.push(`${view} ${small ? 'round' : 'big'} ${name} ${a},${c}: ${inside ? (top && (top.className || top.tagName)) : 'cut'}`); } });
    }
    scrollTo({ top: 0, behavior: 'instant' }); return { n: photos.length, bad };
  }, [FACES, view]);
  step('D1 hat and face'); let c = await clearOf('farm'); ok(c.n >= 2 && !c.bad.length, `something is on the hat or the face: ${c.bad.slice(0, 4).join(' | ')} (${c.n})`);

  /* the two views, understood on one farm: the two photos and the two names change places */
  step('D1 the swap'); await to('grower'); await drawn(); const who = await read();
  ok(who.length === 5 && who.every((x, i) => x.title === x.person && x.small === farm[i].title), 'the two names do not change places, or one is said twice');
  ok(who.filter((x) => x.portrait).every((x, i) => { const f = farm.filter((y) => y.portrait)[i]; return x.big === f.round && x.round === f.big && x.alt; }), `the two photos do not change places: ${JSON.stringify(who.filter((x) => x.portrait).map((x) => [x.big, x.round]))}`);
  ok(who.filter((x) => !x.portrait).every((x) => x.hat && x.big === x.cover), 'a family without a photo does not say so');
  ok(who.every((x, i) => Math.abs(x.first - farm[i].first) <= 4), `the coffees jump when the view changes: ${who.map((x, i) => x.first - farm[i].first)}`);
  s = await seat(); ok(s.every((x) => x.over && !x.text.length), `growers: the round photo covers a word: ${JSON.stringify(s.filter((x) => x.text.length)[0])}`);
  c = await clearOf('grower'); ok(c.n >= 2 && !c.bad.length, `growers: something is on the hat or a face: ${c.bad.slice(0, 4).join(' | ')} (${c.n})`);
  ok((await over()) <= 0, `overflow in growers ${await over()}`);

  /* said honestly: whose words are a sample, whose are to be confirmed, and what the photo of the hands is */
  step('D1 honest'); for (const l of ['es', 'en']) {
    await go(l); await to('farm'); const h = await ev(() => ({ say: [...document.querySelectorAll('.q-say')].map((x) => ({ id: x.closest('[data-x-block]').getAttribute('data-x-block'), t: x.textContent.replace(/\s+/g, ' ').trim() })), notes: [...document.querySelectorAll('.d-sum .e-ex,.l-end .l-ex')].filter((x) => x.getClientRects().length).map((x) => x.textContent.trim()), hands: [...document.querySelectorAll('.q-o>img')].filter((i) => /sorting-hands/.test(i.src)).map((i) => i.alt).join(), t: document.querySelector('[data-x-list]').innerText }));
    ok(h.say.length === 5 && h.say.every((x) => (DTreal(x.id) ? /por confirmar|to be confirmed/.test(x.t) && !x.t.includes('*') : /”\*/.test(x.t) && /frase de muestra|placeholder quote/.test(x.t))), `${l}: a line without its mark: ${JSON.stringify(h.say)}`);
    ok(h.notes.length === 2 && h.notes.every((x) => /^\* .*(ejemplo|sample|example)/i.test(x)) && /frases|quotes/.test(h.notes[1]), `${l}: the asterisk is not explained: ${h.notes}`);
    ok(/Manos|Hands/.test(h.hands) && !/retrato|portrait|cara|face/i.test(h.hands), `${l}: the hands are said to be a portrait: ${h.hands}`); ok(!/\breal(es)?\b/i.test(h.t), `${l}: sample data called real`);
  }

  /* with a filter, the short heading keeps the portrait, the name and the line */
  step('D1 filter'); await go(); await taste('fruit'); for (const view of ['farm', 'grower']) {
    await to(view); const hit = await read(); const heads = await ev(() => document.querySelectorAll('.d-hit').length);
    ok(hit.length > 2 && heads === hit.length && hit.every((x) => (x.portrait ? (view === 'grower' ? [x.big, x.round] : [x.round]).includes(x.portrait) : x.hat) && x.say.includes(x.quote) && x.title === (view === 'farm' ? x.farm : x.person) && !!x.small && x.small !== x.title && x.w >= 52 && x.w === x.h), `${view}: the short heading loses who grows it: ${JSON.stringify(hit[0])}`);
    ok((await over()) <= 0 && !(await small('#x-all')).length, `${view}: overflow or small targets in the search`);
  }
  await to('farm'); await clear();

  /* computer: a farm with one coffee does not leave a hole; its line stands beside it, level with the photos */
  if (w >= 1000) {
    step('D1 one coffee'); const room = await ev(() => [...document.querySelectorAll('.q-farm')].map((x) => { const l = x.querySelector('.l-lots'); const q = l.querySelector('.q-say').getBoundingClientRect(); const cells = [...l.querySelectorAll('.l-card,.l-line')].map((y) => y.getBoundingClientRect()); const m = l.querySelector('.dt-prod__media').getBoundingClientRect(); const b = l.getBoundingClientRect(); return { id: x.getAttribute('data-x-block'), n: l.querySelectorAll('.l-card').length, all: cells.length, row: cells.every((r) => Math.abs(r.top - cells[0].top) < 2), beside: q.left >= Math.max(...cells.map((r) => r.right)) - 1 && q.right <= b.right + 1, level: Math.abs((q.top + q.bottom) / 2 - (m.top + m.bottom) / 2) < 12, above: q.bottom <= cells[0].top }; }));
    ok(room.filter((x) => x.n === 1).length === 2 && room.every((x) => x.row && (x.all < 3 ? x.beside && x.level : x.above)), `the line does not fill the room beside a short farm: ${JSON.stringify(room.filter((x) => !x.row || (x.all < 3 ? !x.beside || !x.level : !x.above)))}`);
  }

  /* the swap moves, is short, leaves nothing behind, even if the finger goes back and forth; with reduced motion it does not move */
  step('D1 motion'); const moving = (q) => q.evaluate(() => document.getAnimations().filter((a) => a.effect && a.effect.target && a.effect.target.closest('.q-farm') && !a.animationName && !a.transitionProperty).map((a) => a.effect.getComputedTiming().endTime));
  await ev(() => document.querySelector('.q-farm').scrollIntoView({ block: 'center', behavior: 'instant' })); await ev(() => document.querySelector('.l-find [data-i-view="grower"]').click()); await wait(30); ok(!(await moving(p)).length, 'it moves with reduced motion'); await to('farm');
  const q = await page({ motion: true }); await go('es', q); await q.evaluate(() => document.querySelector('.q-farm').scrollIntoView({ block: 'center', behavior: 'instant' })); await q.waitForTimeout(500);
  await q.evaluate(() => document.querySelector('.l-find [data-i-view="grower"]').click()); let run = []; for (let i = 0; i < 20 && run.length < 4; i++) { await q.waitForTimeout(20); run = await moving(q); } ok(run.length >= 4 && run.every((x) => x <= 500), `the swap does not move, or takes too long: ${run}`);
  await q.evaluate(async () => { const b = (v) => document.querySelector(`.l-find [data-i-view="${v}"]`).click(); for (const v of ['farm', 'grower', 'farm', 'grower']) { b(v); await new Promise((r) => setTimeout(r, 90)); } }); await q.waitForTimeout(1500);
  const left = await q.evaluate(() => ({ was: document.querySelectorAll('.q-was').length, dim: [...document.querySelectorAll('.q-farm .q-o,.q-farm .x-cover>img,.q-farm .dt-title')].filter((x) => getComputedStyle(x).opacity !== '1' || getComputedStyle(x).clipPath !== 'none').length, t: document.querySelector('.q-farm .dt-title').textContent })); ok(!left.was && !left.dim && left.t === 'La familia de Juanito', `the swap leaves something behind: ${JSON.stringify(left)}`); await q.context().close();

  /* 50 farms: each one with its people too */
  step('D1 50 farms'); await ev(() => sessionStorage.setItem('dt:scale', '50')); await p.reload(); await p.waitForSelector('[data-x-block]'); await wait(400); const many = await read(); ok(many.length >= 5 && many.every((x) => (x.portrait ? x.round === x.portrait : x.hat) && x.small && x.small !== x.title && x.say) && (await over()) <= 0, '50 farms: one without its people'); s = await seat(); ok(s.every((x) => !x.text.length), `50 farms: the portrait covers a word: ${JSON.stringify(s.find((x) => x.text.length))}`); await ev(() => { sessionStorage.clear(); localStorage.clear(); });
};
const DTreal = (id) => id === 'miraflores';
