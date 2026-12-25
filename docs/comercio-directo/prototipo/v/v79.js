/* v79 · E3 · the filters as a sentence: "I want a coffee that tastes like [anything], for [any price]". Each blank opens
   its few choices right under the sentence; everything else is still in the panel. */
(function () {
  const P = DT.pulida; const L = DT.ligera; const K = DT.finca; const I = DT.idea; const F = I.F; const e = DT.esc; const T = (en, es) => DT.t({ en, es });
  /* the flavours as they sound inside the sentence */
  const SAY = () => ({ choco: T('chocolate', 'chocolate'), caramel: T('caramel', 'panela'), fruit: T('fruit', 'fruta'), citrus: T('citrus', 'cítricos'), flower: T('flowers', 'flores') });
  const blank = (k) => {
    const f = F.f()[k]; if (k === 'max') return f.length ? T(`up to ${DT.money(Math.max(...f.map(Number)))}`, `hasta ${DT.money(Math.max(...f.map(Number)))}`) : T('any price', 'cualquier precio');
    const w = f.map((x) => SAY()[x]).filter(Boolean); return !w.length ? T('anything', 'lo que sea') : w.length > 2 ? T(`${w[0]} and ${w.length - 1} more`, `${w[0]} y ${w.length - 1} más`) : w.join(T(' or ', ' o '));
  };
  const gap = (k) => `<button type="button" class="e3-b" data-e3="${k}" aria-expanded="false" aria-controls="e3-m-${k}"><span data-e3-t="${k}">${e(blank(k))}</span>${DT.icon('chevd')}<span class="dt-sr">: ${e(k === 'max' ? T('choose the price', 'escoger el precio') : T('choose the flavour', 'escoger el sabor'))}</span></button>`;
  const opt = (k, val, inner) => `<button type="button" class="e3-o" data-f-k="${k}" data-f-v="${e(val)}" data-f-one aria-pressed="${F.f()[k].includes(val)}">${inner}</button>`;
  const any = (k, text) => `<button type="button" class="e3-o" data-e3-any="${k}" aria-pressed="${!F.f()[k].length}"><span>${e(text)}</span></button>`;
  DT.register(P({
    id: 'v79', n: 'E3',
    name: { es: 'En una frase', en: 'In one sentence' },
    idea: { es: 'Los filtros se leen: «Quiero un café que sepa a chocolate, de hasta US$20». Tocas lo subrayado y escoges ahí mismo.', en: 'The filters read as a sentence: “I want a coffee that tastes like chocolate, for up to US$20”. Tap what is underlined and choose right there.' },
    sec() {
      return `<div class="e-sec e3" data-f-sum><p class="e3-s" id="e-ov2">${e(T('I want a coffee that tastes like', 'Quiero un café que sepa a'))} <span class="e3-br">${gap('taste')}</span><span class="e3-br"> ${e(T('for', 'de'))} ${gap('max')}</span></p>
        <div class="e3-m" id="e3-m-taste" data-e3-m="taste" role="group" aria-label="${e(T('What should it taste like?', '¿A qué quieres que sepa?'))}" hidden>${any('taste', T('Anything', 'Lo que sea'))}${P.TASTE().map(([val, ico, text]) => opt('taste', val, `${K.icon(ico)}<span>${e(text)}</span>`)).join('')}</div>
        <div class="e3-m" id="e3-m-max" data-e3-m="max" role="group" aria-label="${e(T('Up to how much for a 12 oz bag?', '¿Hasta cuánto por la bolsa de 340 g?'))}" hidden>${any('max', T('Any price', 'Cualquier precio'))}${F.opts().max.map(([val, text]) => opt('max', val, `<span>${e(text)}</span>`)).join('')}<p>${e(T('For a 12 oz bag', 'Por la bolsa de 340 g'))}</p></div>
        <div class="e3-foot">${P.info(this)}${P.fbtn(`${DT.icon('filter')}<span>${e(T('Search and filters', 'Buscar y filtros'))}</span>`)}</div>${P.chips(this)}</div>`;
    },
    /* short, because it shares its line with the button */
    foundText(res) { const all = res.reduce((a, r) => a.concat(r.found), []); const now = all.filter(DT.isOpen).length; return now || !all.length ? L.coffees(now) : T(`${all.length} sold out or to come`, `${all.length} ${all.length === 1 ? 'agotado' : 'agotados'} o por llegar`); },
    menu(root, k, focus) {
      root.querySelectorAll('[data-e3-m]').forEach((m) => { const on = m.getAttribute('data-e3-m') === k; m.hidden = !on; root.querySelector(`[data-e3="${m.getAttribute('data-e3-m')}"]`).setAttribute('aria-expanded', String(on)); });
      if (k) { const m = root.querySelector(`[data-e3-m="${k}"]`); const b = root.querySelector(`[data-e3="${k}"]`); const box = root.querySelector('.e3').getBoundingClientRect(); const r = b.getBoundingClientRect();
        m.style.top = `${Math.round((I.phone() ? root.querySelector('.e3-s').getBoundingClientRect().bottom : r.bottom) - box.top + 8)}px`; m.style.left = I.phone() ? '0' : `${Math.round(Math.max(0, Math.min(r.left - box.left, box.width - m.offsetWidth)))}px`; I.focus(m.querySelector('[aria-pressed=true]') || m.querySelector('button')); m.scrollIntoView({ block: 'nearest', behavior: I.reduced() ? 'auto' : 'smooth' }); } else if (focus) I.focus(focus);
    },
    also(root) {
      const f = F.f();
      ['taste', 'max'].forEach((k) => { const t = root.querySelector(`[data-e3-t="${k}"]`); if (t) t.textContent = blank(k); const b = root.querySelector(`[data-e3="${k}"]`); if (b) b.classList.toggle('is-on', f[k].length > 0); const a = root.querySelector(`[data-e3-any="${k}"]`); if (a) a.setAttribute('aria-pressed', String(!f[k].length));
        root.querySelectorAll(`.e3-o[data-f-k="${k}"]`).forEach((o) => { const val = o.getAttribute('data-f-v'); o.disabled = !f[k].includes(val) && !F.count(k, val); }); });
    },
    wire(root) {
      this._e3 = (ev) => {
        const t = ev.target; if (!t || !t.closest || !root.isConnected) return; const b = t.closest('[data-e3]'); const a = t.closest('[data-e3-any]'); const o = t.closest('.e3-o');
        if (b && root.contains(b)) { this.menu(root, b.getAttribute('aria-expanded') === 'true' ? '' : b.getAttribute('data-e3'), b); return; }
        if (a) { const k = a.getAttribute('data-e3-any'); const f = F.f(); f[k] = []; DT.keep('flt', f); F.reset(); this.fill(root); F.sync(root, this); this.menu(root, '', root.querySelector(`[data-e3="${k}"]`)); return; }
        if (o) { this.menu(root, '', root.querySelector(`[data-e3="${o.getAttribute('data-f-k')}"]`)); return; }
        if (!t.closest('.e3-m') && root.querySelector('.e3-m:not([hidden])')) this.menu(root, '');
      };
      this._e3k = (ev) => { if (ev.key !== 'Escape') return; const m = root.querySelector('.e3-m:not([hidden])'); if (!m) return; ev.stopPropagation(); this.menu(root, '', root.querySelector(`[data-e3="${m.getAttribute('data-e3-m')}"]`)); };
      /* the choices hang from the word: they close when the screen turns (not when the phone hides its address bar) and when the keyboard leaves them */
      let w = window.innerWidth; this._e3r = () => { if (window.innerWidth === w) return; w = window.innerWidth; this.menu(root, ''); };
      root.addEventListener('focusout', (ev) => { const to = ev.relatedTarget; const m = root.querySelector('.e3-m:not([hidden])'); if (m && to && !m.contains(to) && to.getAttribute('data-e3') !== m.getAttribute('data-e3-m')) this.menu(root, ''); });
      document.addEventListener('click', this._e3, true); document.addEventListener('keydown', this._e3k, true); window.addEventListener('resize', this._e3r);
    },
    unwire() { document.removeEventListener('click', this._e3, true); document.removeEventListener('keydown', this._e3k, true); window.removeEventListener('resize', this._e3r); this._e3 = this._e3k = this._e3r = null; },
    css: `
.V .e3{position:relative}
.V .e3-s{margin:0;font:400 27px/1.5 Poppins,sans-serif;letter-spacing:-.015em;color:var(--ink)}
.V .e3-b{display:inline-flex;align-items:center;gap:4px;min-height:44px;margin:-4px 0;font:inherit;font-weight:500;letter-spacing:inherit;color:var(--copper);white-space:nowrap}
.V .e3-b>span:not(.dt-sr){border-bottom:2px solid currentColor;line-height:1.25}
.V .e3-b .dt-ico{width:20px;height:20px;stroke-width:2}
.V .e3-b.is-on{color:var(--brown)}
.V .e3-m{position:absolute;z-index:20;display:flex;flex-wrap:wrap;gap:8px;width:min(430px,100%);padding:14px;border-radius:20px;background:#fff;box-shadow:0 0 0 1px var(--line),0 18px 44px rgba(22,21,19,.18)}
.V .e3-m[hidden]{display:none}
.V .e3-m p{flex:1 0 100%;margin:2px 4px 0;font:400 12.5px/1.4 Poppins,sans-serif;color:var(--ink-3)}
.V .e3-o{display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 17px;border-radius:999px;background:var(--paper);font:500 14px/1 Poppins,sans-serif;color:var(--ink);white-space:nowrap}
.V .e3-o .dt-ico{width:21px;height:21px;color:var(--brown)}
.V .e3-o[aria-pressed=true]{background:var(--ink);color:#fff}.V .e3-o[aria-pressed=true] .dt-ico{color:#fff}
.V .e3-o:disabled{opacity:.36;cursor:default}
.V .e3-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:8px}
.V .e3-foot .e-info{margin:0}
.V .e3 .e-chips{margin-top:8px}
/* the sentence already says the flavour and the price */
.V .e3 .e-chips:not(:has([data-f-rm]:not([data-f-rm=taste]):not([data-f-rm=max]))),.V .e3 .e-chips [data-f-rm=taste],.V .e3 .e-chips [data-f-rm=max]{display:none}
@media (hover:hover){.V .e3-o:hover:not(:disabled):not([aria-pressed=true]){background:var(--cream)}}
@media (prefers-reduced-motion:no-preference){.V .e3-b .dt-ico{transition:transform .2s}.V .e3-m:not([hidden]){animation:k-rise .18s ease both}}
.V .e3-b[aria-expanded=true] .dt-ico{transform:rotate(180deg)}
@media (min-width:768px){.V .e3-br{white-space:nowrap}}
@media (max-width:767px){
  .V .e3{padding-top:14px}
  .V .e3-s{font-size:21px;line-height:1.4}
  .V .e3-b{gap:3px;margin:-6px 0}.V .e3-b .dt-ico{width:17px;height:17px}
  .V .e3-br{display:block}.V .e3-br+.e3-br{margin-top:12px}
  .V .e3-foot{margin-top:6px;gap:10px}
  .V .e3-foot .d-sum .e-ex{display:none}
  .V .e3-o{height:44px;padding:0 14px;font-size:13.5px}
}
@media (max-width:374px){.V .e3-s{font-size:19px}.V .e3-foot .e-cnt,.V .e3-foot .d-sum{font-size:12px}}
@media (max-width:339px){.V .e3-s{font-size:17.5px}}`
  }));
})();
