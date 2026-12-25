# python3 cuadros.py <run> <from> <to> <outdir> : one small picture per screen of a simulated journey, with a red mark where the
# buyer tapped next (or an arrow when they scrolled), and a JSON line per picture with what they did and what they were thinking.
import json, sys, os
from PIL import Image, ImageDraw
run, a, b, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]; W = 330; k = W / 585; H = int(1266 * k); RED = (224, 0, 27)
L = [json.loads(l) for l in open(f'runs/{run}/log.jsonl')]; acts = {}
for l in L:
    if l.get('a') == 'end': acts[max([k for k in acts] or [0]) + 1] = l  # the end shares its number with the last action
    else: acts[l['step']] = l
os.makedirs(out, exist_ok=True); res = []
for s in range(a, b + 1):
    p = f'runs/{run}/{s:02d}.jpg'
    if not os.path.exists(p): continue
    im = Image.open(p).convert('RGB').resize((W, H), Image.LANCZOS); d = ImageDraw.Draw(im); nx = acts.get(s + 1); did = ''
    if nx:
        if nx['a'] == 'tap' and 'xy' in nx:
            cx, cy = nx['xy'][0] * 1.5 * k, nx['xy'][1] * 1.5 * k; r = 19
            d.ellipse((cx - r - 2, cy - r - 2, cx + r + 2, cy + r + 2), outline=(255, 255, 255), width=3); d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=RED, width=5)
            t = nx.get('target') or {}; import re; name = re.sub(r'\s*,\s*\d+ (lotes?|cafés?)\s*$', '', ' '.join((t.get('text') or t.get('aria') or '').split()))[:38]; did = ('Toca «%s»' % name) if name else 'Toca'
            if nx.get('same'): did += ' (no pasó nada)'
        elif nx['a'] == 'scroll':
            up = nx.get('dir') == 'up'; x = W - 34; y0, y1 = (H * .62, H * .38) if up else (H * .38, H * .62)
            d.line((x, y0, x, y1), fill=(255, 255, 255), width=11); d.line((x, y0, x, y1), fill=RED, width=6)
            hd = [(x - 13, y1 + (13 if up else -13)), (x, y1 + (-4 if up else 4)), (x + 13, y1 + (13 if up else -13))]; d.line(hd, fill=(255, 255, 255), width=11); d.line(hd, fill=RED, width=6)
            n = nx.get('n', 1); did = ('Sube' if up else 'Baja') + (f' {n} pantallas' if n > 1 else '')
        elif nx['a'] == 'type': did = 'Escribe «%s»' % (nx.get('text') or '')[:30]
        elif nx['a'] == 'swipe': did = 'Desliza de lado'
        elif nx['a'] == 'back': did = 'Vuelve atrás'
        elif nx['a'] == 'end': did = 'Termina'
        else: did = {'enter': 'Enter', 'hidekb': 'Cierra el teclado', 'wait': 'Espera'}.get(nx['a'], nx['a'])
    f = f'{run}-{s:02d}.jpg'; im.save(os.path.join(out, f), quality=72, optimize=True)
    res.append({'img': f, 'n': s, 'did': did, 'why': (nx or {}).get('why', '') if nx else ''})
print(json.dumps(res, ensure_ascii=False))
