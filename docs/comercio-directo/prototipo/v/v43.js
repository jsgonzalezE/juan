/* v43 · Portada panorámica (refinement of v34 «Todas a la vista» for computers). The portrait row is still the index and every
   farm follows on the same page. On a computer each farm opens with a wide panoramic cover (place, altitude, name and its
   quote over the photo); under it, its lots as compact product cards with the story beside them, in columns that line up
   with the portraits. The strip becomes a slim bar of farm names with a thin line that fills as you read each farm.
   Phones (≤767 px) keep v34 exactly: every desktop rule lives in a min-width query and new pieces are hidden there. */
(function () {
  /* the lots and the story share one column grid of k columns. The lots take as many columns as they have and the story
     takes the rest, so a farm with two lots never leaves an empty column in the middle. The story keeps at least minS
     columns; when the lots leave less, either they wrap (mode 'wrap') or the story drops under them (mode 'below').
     The follow button (.x-fol) comes after the lots in the page, so Tab reaches the lots first, as the eye does, and it
     sits at the foot of the story column, level with the bottom of the cards. */
  const grid = (k, minS, mode) => {
    let s = '';
    for (let n = 0; n <= 6; n++) {
      const want = n === 0 ? Math.min(2, k - minS) : n;
      const beside = want <= k - minS || mode === 'wrap';
      const span = beside ? Math.min(want, k - minS) : k;
      const cols = n === 0 ? 1 : beside ? span : Math.min(n, k);
      const L = `.V .x-n${n}`;
      s += `${L} .x-lots{grid-column:1/span ${span};grid-row:${beside ? '2/span 2' : '2'}}${L} .x-lots .dt-prods{grid-template-columns:repeat(${cols},minmax(0,1fr))}`;
      s += beside
        ? `${L} .x-more,${L} .x-fol{grid-column:${span + 1}/-1;padding-left:var(--x-g);border-left:1px solid var(--line);border-top:0}${L} .x-more{grid-row:2;margin-top:var(--x-mt);padding-top:4px}${L} .x-fol{grid-row:3;padding-top:18px}`
        : `${L} .x-more,${L} .x-fol{grid-column:1/-1;padding-left:0;border-left:0}${L} .x-more{grid-row:3;margin-top:26px;padding-top:22px;border-top:1px solid var(--line)}${L} .x-fol{grid-row:4;padding-top:16px}`;
    }
    return s;
  };
  const pad = (x) => String(x).padStart(2, '0');

  DT.register({
    id: 'v43', n: '4.3', lotPage: true, defView: 'farm',
    name: { es: 'Portada panorámica', en: 'Panoramic cover' },
    idea: { es: 'En la computadora cada finca abre con una foto panorámica con su nombre, altura y frase; debajo, sus lotes en fichas compactas junto a su historia. Una barra fina marca la finca que lees. En el celular queda igual.', en: 'On a computer each farm opens with a panoramic photo with its name, altitude and quote; below it, its lots as compact cards beside its story. A slim bar marks the farm you are reading. The phone stays the same.' },
    hero: { img: 'harvest-pair', alt: { en: 'Two people picking ripe coffee in a coffee field', es: 'Dos personas recogen café maduro en un cafetal' }, pretitle: { en: 'Meet who grows your coffee', es: 'Conoce a quien cultiva tu café' } },
    pageSize: 6,
    css: `
.V .x-pick{padding-bottom:6px}
.V .x-row{gap:16px;margin:24px -6px 0;padding:6px;scroll-padding:0 6px}
.V .x-row .dt-tile{width:calc((100% - 64px) / 5)}
.V .x-row .dt-tile__ph{aspect-ratio:1}
.V .x-under{display:flex;align-items:center;gap:6px 16px;flex-wrap:wrap;margin-top:14px;min-height:44px}
.V .x-under .dt-arrs{margin-left:auto}
/* ---------- the strip of farms: it appears at the top once the portraits are behind ---------- */
.V .x-mini{position:fixed;left:0;right:0;top:var(--i-head,84px);z-index:30;padding:0 16px;background:rgba(255,255,255,.97);border-bottom:1px solid var(--line);box-shadow:0 6px 18px rgba(22,21,19,.06);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transform:translateY(-12px);opacity:0;visibility:hidden;pointer-events:none}
.V .x-mini.is-shown{transform:none;opacity:1;visibility:visible;pointer-events:auto}
@media (prefers-reduced-motion:no-preference){.V .x-mini{transition:transform .22s ease,opacity .22s ease,visibility 0s linear .22s}.V .x-mini.is-shown{transition:transform .22s ease,opacity .22s ease,visibility 0s}}
.V .x-minin{display:flex;align-items:center;gap:8px;max-width:1200px;margin:0 auto;padding:8px 0}
.V .x-find{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:var(--ink);border:1px solid var(--line-2);background:#fff}
.V .x-find:hover{border-color:var(--ink)}
.V .x-minirow{display:flex;gap:6px;min-width:0;overflow-x:auto;scrollbar-width:none}
.V .x-minirow::-webkit-scrollbar{display:none}
.V .x-chip{flex:none;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:4px 14px 4px 4px;border-radius:999px;border:1px solid transparent;font:500 13px/1.2 Poppins,sans-serif;color:var(--ink-2);white-space:nowrap;transition:background .2s,color .2s,border-color .2s}
.V .x-chip .dt-photo{width:34px;height:34px;border-radius:50%;flex:none}
.V .x-chip:hover{border-color:var(--line-2)}
.V .x-chip.is-on{background:var(--ink);color:#fff}
/* ---------- one farm after another ---------- */
.V .x-all{padding-top:0}
.V .x-farm{display:grid;grid-template-columns:minmax(0,340px) minmax(0,1fr);gap:28px 52px;align-items:start;padding:44px 0;border-bottom:1px solid var(--line)}
.V .x-farm:last-of-type{border-bottom:0}
.V .x-side{display:grid;gap:14px;align-content:start}
.V .x-cover{aspect-ratio:4/3;margin:0}
.V .x-cover .dt-on-photo{left:20px;right:20px;bottom:18px}
.V .x-cover .dt-eyebrow{color:rgba(255,255,255,.92)}
.V .x-cover .dt-title{color:#fff;margin-top:4px}
.V .x-cover .dt-title:focus{outline:none}
.V .x-more{display:contents}
.V .x-more>summary{display:none}
.V .x-morein{display:grid;gap:14px}
.V .x-lots{min-width:0}
.V .x-lots .dt-prods{grid-template-columns:repeat(3,minmax(0,1fr));margin-top:20px}
.V .x-lots .dt-noprod{margin-top:20px}
.V .x-top{display:flex;justify-content:center;margin-top:18px}
.V .x-top .dt-link{display:inline-flex;align-items:center;gap:6px;min-height:44px}
.V .x-top .dt-ico{width:16px;height:16px}
/* pieces that only exist on wider screens */
.V .x-bq,.V .x-cnt,.V .x-barr,.V .x-fol,.V .x-town{display:none}
@media (max-width:1099px){
  .V .x-farm{grid-template-columns:minmax(0,280px) minmax(0,1fr);gap:24px 32px}
  .V .x-lots .dt-prods{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:1023px){.V .x-row{gap:12px}.V .x-row .dt-tile{width:calc((100% - 48px) / 5)}}
/* phones: cover, then the products in a row you swipe, then the story folded */
@media (max-width:767px){
  .V .x-row{margin:18px -16px 0;padding:6px 16px;scroll-padding-left:16px;gap:12px}
  .V .x-row .dt-tile{width:140px}
  .V .x-row .dt-tile__name{font-size:19px}
  .V .x-under{margin-top:8px}
  .V .x-minin{padding:6px 0;gap:6px}
  .V .x-find{width:40px;height:40px}
  .V .x-chip{min-height:40px;font-size:12.5px;padding-right:12px}
  .V .x-chip .dt-photo{width:30px;height:30px}
  .V .x-farm{grid-template-columns:1fr;gap:16px;padding:30px 0 26px}
  .V .x-side{display:contents}
  .V .x-cover{order:1;aspect-ratio:16/9}
  .V .x-lots{order:2}
  .V .x-more{order:3;display:block;border:1px solid var(--line-2);border-radius:12px}
  .V .x-more>summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px;padding:0 16px;font:500 13.5px/1.3 Poppins,sans-serif;color:var(--ink);cursor:pointer;list-style:none}
  .V .x-more>summary::-webkit-details-marker{display:none}
  .V .x-more>summary .dt-ico{width:18px;height:18px;transition:transform .2s}
  .V .x-more[open]>summary .dt-ico{transform:rotate(180deg)}
  .V .x-morein{padding:4px 16px 18px}
  .V .x-lots .dt-prods{display:flex;gap:12px;margin:14px -16px 0;padding:6px 16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-padding:0 16px}
  .V .x-lots .dt-prods::-webkit-scrollbar{display:none}
  .V .x-lots .dt-prods>li{flex:none;width:160px;scroll-snap-align:start}
}
/* =================== tablets and computers: the panoramic cover =================== */
@media (min-width:768px){
  .V{--x-k:3;--x-g:16px;--x-mt:24px}
  /* the slim bar: names only, the one you are reading underlined by how far you have read it */
  .V .x-mini{background:rgba(255,255,255,.96);box-shadow:none}
  .V .x-minin{gap:6px;padding:4px 0}
  .V .x-find{border-color:transparent;background:none}
  .V .x-find:hover{border-color:var(--line-2)}
  .V .x-minirow{flex:1 1 auto;gap:0;padding:0 2px;--fl:0px;--fr:0px;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 var(--fl),#000 calc(100% - var(--fr)),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 var(--fl),#000 calc(100% - var(--fr)),transparent 100%)}
  .V .x-minirow.is-l{--fl:40px}
  .V .x-minirow.is-r{--fr:40px}
  .V .x-chip{position:relative;gap:0;padding:0 14px;border:0;border-radius:8px;color:var(--ink-3);background:none}
  .V .x-chip .dt-photo{display:none}
  .V .x-chip:hover{color:var(--ink);border-color:transparent}
  .V .x-chip.is-on{background:none;color:var(--ink)}
  .V .x-chip::before,.V .x-chip::after{content:"";position:absolute;left:14px;right:14px;bottom:6px;height:2px;border-radius:2px;opacity:0}
  .V .x-chip::before{background:var(--line-2)}
  .V .x-chip::after{background:var(--brown);transform:scaleX(var(--p,0));transform-origin:0 50%}
  .V .x-chip.is-on::before,.V .x-chip.is-on::after{opacity:1}
  .V .x-chip:focus-visible{outline-offset:-2px}
  .V .x-cnt{display:block;flex:none;padding:0 6px 0 20px;font:500 11px/1 Oswald,sans-serif;letter-spacing:1.6px;color:var(--ink-3);font-variant-numeric:tabular-nums;white-space:nowrap}
  .V .x-barr{display:flex;flex:none;gap:4px}
  .V .x-barr[hidden]{display:none}
  /* the farm: cover across the top, then the lots and the story on one column grid */
  .V .x-farm{grid-template-columns:repeat(var(--x-k),minmax(0,1fr));gap:0 var(--x-g);padding:40px 0 46px}
  .V .x-side{display:contents}
  .V .x-cover{grid-column:1/-1;grid-row:1;justify-self:stretch;width:100%;aspect-ratio:21/9;max-height:max(260px,100vh - 530px);border-radius:16px}
  .V .x-cover>img{object-position:50% 55%}
  .V .x-gv .x-cover>img{object-position:50% 30%}
  /* people photos: name and quote stacked on the left so no line runs over a face */
  .V .x-gv .x-cover .dt-on-photo{grid-template-columns:minmax(0,1fr)}
  .V .x-gv .x-bq{grid-column:1;grid-row:auto;max-width:520px;margin-top:14px}
  .V .x-cover .dt-shade{background:linear-gradient(180deg,rgba(0,0,0,.26) 0,rgba(0,0,0,0) 20%,rgba(0,0,0,0) 34%,rgba(0,0,0,.66) 100%),linear-gradient(90deg,rgba(0,0,0,.18) 0,rgba(0,0,0,0) 55%)}
  .V .x-cover .dt-on-photo{left:28px;right:28px;bottom:24px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,300px);column-gap:40px;align-items:end}
  .V .x-cover .dt-eyebrow{grid-column:1;font-size:11.5px;letter-spacing:2.2px}
  .V .x-cover .dt-title{grid-column:1;margin-top:6px;font-size:46px;line-height:.94}
  .V .x-bq{display:block;grid-column:2;grid-row:1/span 2;padding-bottom:4px}
  .V .x-bq .dt-quote{padding-left:16px;border-left-color:rgba(255,255,255,.75);color:#fff;font-size:15px;line-height:1.5;text-wrap:pretty}
  .V .x-lots{margin-top:var(--x-mt)}
  .V .x-lots .dt-prods{gap:24px var(--x-g);margin-top:12px}
  .V .x-lots .dt-noprod{margin-top:12px}
  .V .x-lots .dt-prod{gap:9px}
  .V .x-lots .dt-prod__media{aspect-ratio:5/4}
  .V .x-more{display:block;align-self:stretch;min-width:0;container-type:inline-size}
  .V .x-morein{gap:12px;max-width:560px}
  /* the quote is on the cover; the follow button is in .x-fol, after the lots */
  .V .x-morein>.dt-quote,.V .x-morein>.dt-followrow{display:none}
  .V .x-fol{display:flex;flex-direction:column;justify-content:flex-end;align-self:stretch;min-width:0}
  /* the town the farm is in, from the data: shown when the story column has room for it */
  .V .x-town{padding-top:12px;border-top:1px solid var(--line)}
  .V .x-town__t{font:500 11.5px/1.3 Oswald,sans-serif;letter-spacing:1.6px;text-transform:uppercase;color:var(--ink-3)}
  .V .x-town .dt-small{margin-top:4px}
  @container (min-width:420px){.V .x-town{display:block}}
  /* a wide story (a farm with one or two lots): the text set larger in a column of its own, the town beside it */
  @container (min-width:700px){
    .V .x-morein{max-width:none;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);column-gap:44px;align-items:start}
    .V .x-morein>.dt-label{grid-column:1;grid-row:1}
    .V .x-morein>.dt-text{grid-column:1;grid-row:2;font-size:18px;line-height:1.6;color:var(--ink);text-wrap:pretty}
    .V .x-morein>.dt-small{grid-column:1;grid-row:3}
    .V .x-morein>.x-town{grid-column:2;grid-row:2/span 2;margin-top:6px;padding:0 0 0 20px;border-top:0;border-left:1px solid var(--line)}
  }
  ${grid(3, 1, 'below')}
}
@media (min-width:960px){.V{--x-k:4}${grid(4, 2, 'below')}}
@media (min-width:1100px){
  .V{--x-k:5;--x-g:20px;--x-mt:28px}
  .V .dt-wrap--wide,.V .x-minin{max-width:min(1400px,max(1200px,100% - 88px))}
  .V .x-row{gap:var(--x-g)}
  .V .x-row .dt-tile{width:calc((100% - 4 * var(--x-g)) / 5)}
  .V .x-cover{aspect-ratio:21/8}
  .V .x-cover .dt-on-photo{left:36px;right:36px;bottom:30px;grid-template-columns:minmax(0,1fr) minmax(0,380px);column-gap:56px}
  .V .x-cover .dt-title{font-size:60px}
  .V .x-bq .dt-quote{font-size:16px}
  .V .x-farm{padding:36px 0 44px}
  ${grid(5, 1, 'wrap')}
}
@media (min-width:1360px){.V{--x-g:24px}.V .x-cover .dt-title{font-size:66px}}
@media (min-width:1700px){.V .x-cover .dt-title{font-size:72px}${grid(5, 1, 'below')}}`,
    farm(DT, r, view, i) {
      const I = DT.idea; const T = I.T; const g = r.g; const f = I.face(g, view);
      return `<article class="x-farm x-n${Math.min(6, r.lots.length)}${view === 'grower' ? ' x-gv' : ''}" id="x-f-${DT.esc(g.id)}" data-x-block="${DT.esc(g.id)}" aria-labelledby="x-t-${DT.esc(g.id)}">
      <div class="x-side">
        <figure class="dt-photo x-cover">${DT.pic(f.img || g.cover, f.img ? f.alt : DT.t(g.coverAlt), { eager: i < 2, sizes: '(max-width:767px) 100vw, (max-width:1099px) 100vw, 1400px' })}<span class="dt-shade"></span>
          <figcaption class="dt-on-photo"><p class="dt-eyebrow">${DT.esc(f.where)}</p><h3 class="dt-title dt-title--md" id="x-t-${DT.esc(g.id)}" tabindex="-1">${DT.esc(f.name)}</h3><div class="x-bq">${I.quote(g)}</div></figcaption>
        </figure>
        <details class="x-more"><summary><span>${DT.esc(view === 'grower' ? T(`Meet ${f.name}`, `Conoce a ${f.name}`) : T(`Meet ${g.name}`, `Conoce ${g.name}`))}</span>${DT.icon('chevd')}</summary>
          <div class="x-morein">${I.whoLabel(g, view)}<p class="dt-text">${DT.esc(DT.t(g.story))}</p>${I.quote(g)}${I.storyNote(g)}${I.follow(g)}${this.town(DT, g)}</div>
        </details>
      </div>
      <div class="x-lots">
        ${I.lotsHead(g, { note: false, title: T('What it has today', 'Lo que tiene hoy') })}
        ${I.prods(g, { eager: i < 2, lots: r.lots })}
        ${I.F.cutNote(r)}
      </div>
      <div class="x-fol">${I.follow(g)}</div>
    </article>`;
    },
    /* the town the farm is in (computers only, hidden on phones) */
    town(DT, g) {
      const t = DT.town(g.town); const b = t && t.blurb ? DT.t(t.blurb) : '';
      return b ? `<div class="x-town"><p class="x-town__t">${DT.esc(t.name)}, ${DT.esc(t.dept || 'Huila')}</p><p class="dt-small">${DT.esc(b)}</p></div>` : '';
    },
    /* the portraits: every result, in one row */
    index(DT, res, view) {
      const I = DT.idea; const T = I.T;
      if (!res.length) return I.F.empty();
      return `<div class="dt-scroller x-row" role="group" aria-label="${DT.esc(view === 'grower' ? T('Go to a grower', 'Ir a un caficultor') : T('Go to a farm', 'Ir a una finca'))}">${res.map((r, i) => I.tile(r.g, { view, lots: r.lots, eager: i < 6, check: false })).join('')}</div>
      <div class="x-under">${I.priceNote()}${I.arrows(['farms', 'Fincas'])}</div>`;
    },
    chips(DT, res, view) {
      const I = DT.idea; const cur = this._cur || I.sel();
      return res.map((r) => `<button type="button" class="x-chip${r.g.id === cur ? ' is-on' : ''}" data-i-farm="${DT.esc(r.g.id)}" data-x-chip${r.g.id === cur ? ' aria-current="true"' : ''}><span class="dt-photo">${I.photo(r.g, view, { sizes: '40px', sm: true })}</span>${DT.esc(I.face(r.g, view).name)}</button>`).join('');
    },
    list(DT, res, view) {
      const I = DT.idea; const T = I.T; if (!res.length) return '';
      const pg = I.F.page(res, this.pageSize);
      return `${pg.items.map((r, i) => this.farm(DT, r, view, i)).join('')}
      ${I.F.moreBtn(pg, view)}
      <p class="x-top"><a href="#x-farms" class="dt-link">${DT.icon('up')}${DT.esc(T('Back to the top', 'Volver arriba'))}</a></p>`;
    },
    render(DT) {
      const I = DT.idea; const T = I.T; const view = I.view(this); const res = I.F.res();
      return `
    <section class="dt-sec x-pick" id="x-farms"><div class="dt-wrap--wide">
      ${I.head(this, T('Each farm lists the coffee it has today, with its price and kilos in plain view. They are all below: search, or tap a portrait to jump to one.', 'Cada finca publica el café que tiene hoy, con su precio y sus kilos a la vista. Están todas aquí abajo: busca o toca un retrato para ir a una.'))}
      ${I.F.bar(this)}
      <div data-x-idx>${this.index(DT, res, view)}</div>
    </div></section>
    <section class="dt-sec x-all" id="x-all">
      <nav class="x-mini" aria-label="${DT.esc(T('Jump to a farm', 'Ir a una finca'))}" data-x-mini><div class="x-minin">
        <button type="button" class="x-find" data-x-find aria-label="${DT.esc(T('Search a farm or a coffee', 'Buscar una finca o un café'))}">${DT.icon('search')}</button>
        <div class="x-minirow" data-x-chips>${this.chips(DT, res, view)}</div>
        <span class="x-cnt" data-x-cnt aria-hidden="true"></span>
        <div class="x-barr" data-x-barr hidden><button type="button" class="dt-arr dt-arr--prev" data-x-bs="-1" aria-label="${DT.esc(T('Previous farms', 'Fincas anteriores'))}">${DT.icon('arrow')}</button><button type="button" class="dt-arr" data-x-bs="1" aria-label="${DT.esc(T('More farms', 'Más fincas'))}">${DT.icon('arrow')}</button></div>
      </div></nav>
      <div class="dt-wrap--wide" data-x-list>${this.list(DT, res, view)}</div>
    </section>
    <section class="dt-sec">${DT.howCard()}</section>`;
    },
    fill(root, DT) {
      const I = DT.idea; const view = I.view(this); const res = I.F.res();
      const set = (sel, html) => { const el = root.querySelector(sel); if (el) el.innerHTML = html; };
      set('[data-x-idx]', this.index(DT, res, view)); set('[data-x-chips]', this.chips(DT, res, view)); set('[data-x-list]', this.list(DT, res, view));
      this.after(root, DT);
    },
    item(root, i, kind) {
      if (kind === 'more') { const b = root.querySelectorAll('[data-x-block] .dt-title')[i]; if (b) return b; }
      return root.querySelector('.x-row .dt-tile') || root.querySelector('[data-f-q]');
    },
    /* where a jump leaves a farm: under the header and the strip (phones as v34; wider screens leave the cover just under the bar) */
    off(root) {
      const I = DT.idea; if (I.phone()) return 54;
      if (this._off == null) {
        const m = root && root.querySelector('[data-x-mini]'); const b = root && root.querySelector('[data-x-block]');
        const pad = b ? parseFloat(getComputedStyle(b).paddingTop) || 0 : 36;
        this._off = (m && m.offsetHeight ? m.offsetHeight : 53) + 16 - pad;
      }
      return this._off;
    },
    /* the bar's arrows show only when its names do not fit */
    barArrows(root) {
      const I = DT.idea; const row = root.querySelector('[data-x-chips]'); const box = root.querySelector('[data-x-barr]'); if (!row || !box) return;
      const over = !I.phone() && row.scrollWidth > row.clientWidth + 4;
      if (box.hidden === over) box.hidden = !over;
      const l = over && row.scrollLeft > 8; const r = over && row.scrollLeft + row.clientWidth < row.scrollWidth - 8;
      row.classList.toggle('is-l', l); row.classList.toggle('is-r', r);
      if (!over) return;
      const [prev, next] = box.querySelectorAll('button');
      prev.disabled = !l; next.disabled = !r;
    },
    /* which farm is being read: its name is marked and, on wider screens, a thin line under it fills as you read it;
       the strip shows only between the portraits and the end of the list */
    spy(root, DT) {
      const I = DT.idea; const mini = root.querySelector('[data-x-mini]'); if (!mini) return;
      const head = I.headH(); const idx = root.querySelector('[data-x-idx]'); const list = root.querySelector('[data-x-list]');
      const blocks = [...root.querySelectorAll('[data-x-block]')];
      /* on from the moment the first farm reaches the place a jump leaves it, so jumping to the first farm keeps the strip */
      const on = !!blocks.length && !!idx && blocks[0].getBoundingClientRect().top <= head + this.off(root) + 4 && list.getBoundingClientRect().bottom > head + 160;
      if (on !== mini.classList.contains('is-shown')) { mini.classList.toggle('is-shown', on); mini.setAttribute('aria-hidden', String(!on)); }
      if (!blocks.length) return;
      const line = head + 170; let cur = blocks[0]; let ci = 0;
      blocks.forEach((b, k) => { if (b.getBoundingClientRect().top <= line) { cur = b; ci = k; } });
      const id = cur.getAttribute('data-x-block');
      if (!I.phone()) {
        const cb = cur.getBoundingClientRect(); const p = Math.max(0, Math.min(1, (line - cb.top) / Math.max(1, cb.height)));
        const chip = root.querySelector(`[data-x-chip][data-i-farm="${CSS.escape(id)}"]`); if (chip) chip.style.setProperty('--p', p.toFixed(3));
        const cnt = root.querySelector('[data-x-cnt]'); const txt = `${pad(ci + 1)} / ${pad(root.querySelectorAll('[data-x-chip]').length)}`; if (cnt && cnt.textContent !== txt) cnt.textContent = txt;
      }
      if (id === this._cur) return; this._cur = id;
      root.querySelectorAll('[data-x-chip]').forEach((c) => {
        const is = c.getAttribute('data-i-farm') === id; c.classList.toggle('is-on', is);
        if (is) { c.setAttribute('aria-current', 'true'); const r = c.parentElement; const cb = c.getBoundingClientRect(); const rb = r.getBoundingClientRect(); if (cb.left < rb.left + 8 || cb.right > rb.right - 8) r.scrollTo({ left: r.scrollLeft + (cb.left - rb.left) - 16, behavior: I.reduced() ? 'auto' : 'smooth' }); } else { c.removeAttribute('aria-current'); c.style.removeProperty('--p'); }
      });
    },
    after(root, DT) {
      const I = DT.idea; this._row = I.row(root, '.x-row'); this._row.wire(); this._wide = null; this._off = null;
      const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`);
      this._cur = null; this.spy(root, DT); this.fold(root, DT); this.barArrows(root);
    },
    /* the story is folded on phones and always open on wider screens */
    fold(root, DT) { const wide = !DT.idea.phone(); if (wide === this._wide) return; this._wide = wide; root.querySelectorAll('.x-more').forEach((d) => { d.open = wide; }); },
    mount(root, DT) {
      const I = DT.idea; this.after(root, DT);
      const select = (id) => {
        const res = I.F.res(); const i = res.findIndex((r) => r.g.id === id); if (i < 0) return;
        DT.keep('sel', id);
        if (I.F.upTo(i, this.pageSize)) this.fill(root, DT);
        const b = root.querySelector(`#x-f-${CSS.escape(id)}`); if (!b) return;
        const y = b.getBoundingClientRect().top + window.scrollY - I.headH() - this.off(root);
        window.scrollTo({ top: Math.max(0, y), behavior: I.reduced() ? 'auto' : 'smooth' });
        I.focus(b.querySelector('.dt-title'));
      };
      I.wire(root, this, { select, row: { scroll: (d) => this._row.scroll(d) }, onResize: () => { this._off = null; if (this._row) this._row.arrows(); this.fold(root, DT); const mini = root.querySelector('[data-x-mini]'); if (mini) mini.style.setProperty('--i-head', `${I.headH() - 1}px`); this.spy(root, DT); this.barArrows(root); } });
      this._onClick = (e) => {
        const bs = e.target.closest('[data-x-bs]');
        if (bs) { const r = root.querySelector('[data-x-chips]'); if (r) r.scrollBy({ left: Number(bs.getAttribute('data-x-bs')) * Math.max(200, r.clientWidth * 0.7), behavior: I.reduced() ? 'auto' : 'smooth' }); return; }
        if (!e.target.closest('[data-x-find]')) return;
        const bar = root.querySelector('.dt-tools'); const inp = root.querySelector('[data-f-q]'); if (!bar) return;
        window.scrollTo({ top: Math.max(0, bar.getBoundingClientRect().top + window.scrollY - I.headH() - 16), behavior: I.reduced() ? 'auto' : 'smooth' });
        I.focus(inp);
      };
      root.addEventListener('click', this._onClick);
      /* the bar's own scroll (scroll does not bubble, so it is caught on the way down) */
      this._onRowScroll = (e) => { if (e.target && e.target.matches && e.target.matches('[data-x-chips]')) this.barArrows(root); };
      root.addEventListener('scroll', this._onRowScroll, true); this._root = root;
      let tick = 0;
      this._onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; if (root.isConnected) this.spy(root, DT); }); };
      window.addEventListener('scroll', this._onScroll, { passive: true });
    },
    unmount() {
      DT.idea.unwire(this); if (this._onScroll) window.removeEventListener('scroll', this._onScroll); this._onScroll = null;
      if (this._root) { if (this._onClick) this._root.removeEventListener('click', this._onClick); if (this._onRowScroll) this._root.removeEventListener('scroll', this._onRowScroll, true); }
      this._root = null; this._onClick = null; this._onRowScroll = null;
    }
  });
})();
