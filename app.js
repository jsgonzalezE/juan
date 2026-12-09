const $ = selector => document.querySelector(selector);
const state = { data: null, tab: "lists", period: "all", category: "Todas", query: "", calendarMonth: "2026-12", selectedDay: "2026-12-08" };
const categoryOrder = [
  "Vivienda", "Servicios", "Auto y transporte", "Mercado", "Comidas", "Salud y bienestar",
  "Compras", "Klarna", "Visa", "Entretenimiento", "Personales", "Empresa", "Otros"
];
const money = value => typeof value === "number"
  ? (value < 0 ? "−" : "") + "$" + Math.abs(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  : "—";
const cents = value => Math.round((Number(value) || 0) * 100);
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));
const normalize = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const has = (text, keywords) => keywords.some(keyword => text.includes(keyword));
const isReview = row => row.included === false;

function categoryOf(row) {
  const category = normalize(row.category);
  const name = normalize(row.name);
  const payer = normalize(row.payer);
  if (row.auditOnly) {
    if (row.impact === 0) return "Personales";
    if (category.includes("supermercado")) return "Mercado";
    if (category.includes("gasolina") || category.includes("transporte")) return "Auto y transporte";
    if (category.includes("restaurante")) return "Comidas";
    if (category.includes("tecnolog") || category.includes("compras en linea") || category.includes("ropa")) return "Compras";
    if (category.includes("belleza") || category.includes("maquina")) return "Personales";
    if (category.includes("cuotas klarna")) return "Klarna";
    if (category.includes("servicios digitales")) return "Servicios";
    if (category.includes("entretenimiento")) return "Entretenimiento";
    if (category.includes("movimientos personales")) return "Personales";
  }
  if (payer.includes("visa") || category === "visa" || name.includes("pago visa") || name.includes("visa uw")) return "Visa";
  if (category.includes("empresa")) return "Empresa";
  if (category.includes("personal")) return "Personales";
  if (category.includes("vivienda") || has(name, ["renta", "rent ", "zapata coop"])) return "Vivienda";
  if (category === "servicios" || has(name, ["linea octubre", "linea noviembre", "lineas", "at&t", "amazon prime", "dashpass", "apple services", "icloud", "toyota connected service"])){
    if (has(name, ["toyota connected service"])) return "Auto y transporte";
    return "Servicios";
  }
  if (category.includes("klarna") || name.includes("klarna")) return "Klarna";
  if (has(name, ["ticketmaster", "excellent adventures", "jack's pumpkin", "jacks pumpkin", "jackpocket", "topgolf", "concierto", "entrada"])) return "Entretenimiento";
  if (has(name, ["gym crunch", "crunch fitness", "gym", "centro de salud"])) return "Salud y bienestar";
  if (has(category, ["transporte", "auto", "seguro"]) || has(name, ["kwik trip", "mobil", "shell", "toyota", "parking", "parkmobile", "spothero", "root insurance", "auto ", "gasolina", "vehicle loan"])) return "Auto y transporte";
  if (has(category, ["mercado", "groceries"]) || has(name, ["walmart", "woodman", "whole foods", "los perez", "los pérez", "costco", "gopuff", "global market", "supermarket", "supermercado", "al costo", "alkosto"])) return "Mercado";
  if (has(category, ["comidas", "dining"]) || has(name, ["doordash", "la pollera", "taco bell", "chick-fil", "mcdonald", "starbucks", "culver", "pizza", "ramen", "wingstop", "burger king", "pelmeni", "pollo rumbero", "mixteco", "mooyah", "crumbl", "baked wings", "shake shack", "restaurant", "taqueria", "taquería", "candy cloud", "teamoji", "subway", "in ka", "estacion inka", "glass nickel", "nayax vending", "la rosa", "olive garden", "milin", "la salle", "the mason", "la pollera", "zafferano"])) return "Comidas";
  if (has(category, ["compras", "tiendas", "shopping"]) || has(name, ["amazon", "marshalls", "target", "shein", "temu", "best buy", "hobby lobby", "burlington", "h&m", "ulta", "charlotte russe", "bath & body", "famous footwear", "tiktok", "sharkninja", "new look", "eylibeauty", "spritecook"])) return "Compras";
  return "Otros";
}
function totalFor(rows, includeReview = false) {
  return rows.reduce((sum, row) => sum + ((includeReview || !isReview(row)) ? cents(row.impact) : 0), 0);
}

/* Originales de Lista 5 y auditoría aprobada se muestran por separado para no
   duplicar filas ni esconder la conciliación de las 41 compras. */
function baseRowsForList(list) {
  if (list?.label === "Lista 5" && list.adjustmentAudit) {
    return list.rows.filter(row => !row.adjustmentApproved && row.included !== false);
  }
  return list.rows || [];
}
function displayRowsForList(list) {
  const original = baseRowsForList(list);
  if (list?.label !== "Lista 5" || !list.adjustmentAudit) return original;
  return original.concat(list.adjustmentAudit.rows.map(row => ({
    ...row,
    included: true,
    auditOnly: true,
    status: row.classification === "Compartido 50/50"
      ? "Compra compartida · ajuste aprobado"
      : row.impact === 0
        ? "Personal de Mimi · fuera del cobro"
        : "Personal de Mimi pagado por Juan · ajuste aprobado",
    note: row.impact === 0
      ? "Mimi pagó este gasto personal: no suma ni descuenta."
      : "Movimiento incluido una sola vez en el ajuste aprobado de Lista 5."
  })));
}


/* Desglose detallado del ajuste aprobado. Sin montos ni compras hardcodeadas
   en esta aplicación pública: todos vienen del endpoint restringido. */
const AUDIT_CATEGORIES = [
  "Supermercados y mercado","Gasolina y transporte","Tecnología y electrónica",
  "Ropa, tiendas y hogar","Belleza y cuidado personal","Cuotas Klarna",
  "Máquinas expendedoras","Servicios digitales","Restaurantes y domicilios",
  "Compras en línea","Entretenimiento y entradas","Movimientos personales excluidos","Otros"
];
const AUDIT_GROUPS = [
  {key:"juanShared", label:"1. Compras compartidas pagadas por Juan",
   desc:"Mimi debe su mitad de estas compras.", className:""},
  {key:"juanPersonal", label:"2. Gastos personales de Mimi pagados por Juan",
   desc:"Se agrega el importe completo porque Juan los pagó.", className:""},
  {key:"mimiShared", label:"3. Descuento por compras compartidas pagadas por Mimi",
   desc:"Se resta la mitad que corresponde a Juan.", className:"discount"},
  {key:"mimiExcluded", label:"4. Gastos personales pagados por Mimi",
   desc:"Se muestran para transparencia. No cambian la deuda.", className:"excluded"}
];
function auditGroupOf(row) {
  if (row.payer === "Juan") return row.classification === "Compartido 50/50" ? "juanShared" : "juanPersonal";
  return row.classification === "Compartido 50/50" ? "mimiShared" : "mimiExcluded";
}
function auditRowsByGroup(audit, key) {
  return (audit.rows || []).filter(row => auditGroupOf(row) === key);
}
function auditSum(rows) {
  return rows.reduce((acc,row) => acc + cents(row.impact), 0) / 100;
}
function auditCategorySort(categories) {
  return [...categories].sort((a,b) => {
    const ia=AUDIT_CATEGORIES.indexOf(a), ib=AUDIT_CATEGORIES.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b,"es");
  });
}
function auditSingleRow(row) {
  const value = Number(row.impact) || 0;
  const portion = row.classification === "Compartido 50/50"
    ? "50% de la compra"
    : value === 0 ? "Personal, excluido del reparto" : "Importe completo";
  return '<div class="audit-purchase">' +
    '<div class="audit-purchase-main"><strong>' + escapeHTML(row.name) +
    '</strong><small>' + escapeHTML(row.date) + ' · compra original ' + money(row.full) +
    ' · ' + escapeHTML(portion) + '</small></div>' +
    '<strong class="audit-purchase-value ' + (value < 0 ? "discount" : value === 0 ? "excluded" : "") +
    '">' + (value > 0 ? "+" : "") + money(value) + '</strong></div>';
}
function auditGroupHtml(audit, group) {
  const rows = auditRowsByGroup(audit,group.key);
  if (!rows.length) return "";
  const buckets = [...new Set(rows.map(row => row.category))];
  const categories = auditCategorySort(buckets).map(category => {
    const items = rows.filter(row => row.category === category);
    return '<section class="audit-category"><div class="audit-category-heading"><h4>' +
      escapeHTML(category) + ' · ' + items.length +
      '</h4><span>' + money(auditSum(items)) + '</span></div>' +
      items.map(auditSingleRow).join("") + '</section>';
  }).join("");
  const subtotal = auditSum(rows);
  return '<section class="audit-group"><div class="audit-grouphead"><h3>' +
    escapeHTML(group.label) + ' · ' + rows.length + ' movimientos</h3>' +
    '<strong class="' + escapeHTML(group.className) + '">' + (subtotal > 0 ? "+" : "") +
    money(subtotal) + '</strong></div><p>' + escapeHTML(group.desc) +
    '</p>' + categories + '</section>';
}
function renderAuditPanel() {
  const list = state.data?.lists?.find(item => item.label === "Lista 5");
  const audit = list?.adjustmentAudit;
  const panel = $("#auditSection");
  if (!audit || !Array.isArray(audit.rows)) {panel.hidden = true;return;}
  panel.hidden = false;
  $("#auditTitle").textContent = "¿De dónde salieron los " + money(list.approvedAdjustment) + "?";
  const v = audit.subtotals || {};
  const small = (title,value,style="") =>
    '<div class="audit-number ' + style + '"><small>' + escapeHTML(title) +
    '</small><strong>' + (value>0?"+":"") + money(value) + '</strong></div>';
  $("#auditMath").innerHTML =
    small("Compras compartidas pagadas por Juan",v.juanShared) +
    small("Personales de Mimi pagados por Juan",v.juanPaidMimiPersonal) +
    small("Descuento por compras pagadas por Mimi",v.mimiSharedDiscount,"discount") +
    small("Ajuste aprobado",v.approvedNet,"total");
  $("#auditExplanation").textContent =
    "La Lista 5 original de " + money(list.originalCoveredTotal) +
    " ya estaba cubierta. El total corregido es " + money(list.total) +
    ", pero SOLO queda pendiente el ajuste aprobado de " + money(list.currentOutstanding) +
    ". Las compras de Mimi para ella misma se muestran aparte con efecto $0.00.";
  $("#auditRows").innerHTML = AUDIT_GROUPS.map(group => auditGroupHtml(audit,group)).join("") +
    '<p class="audit-foot">Los 41 movimientos se clasificaron individualmente. Estas mismas compras no generan otro cargo adicional por mostrarse aquí.</p>';
}
function auditWhatsAppMessage() {
  const list = state.data?.lists?.find(item => item.label === "Lista 5");
  const audit = list?.adjustmentAudit;
  if (!audit) return "No está disponible el detalle de la Lista 5.";
  const lines = ["*AJUSTE LISTA 5 · 12/11/26 → 25/11/26*",
    "Detalle de las compras adicionales, por categoría.", ""];
  for (const group of AUDIT_GROUPS) {
    const rows = auditRowsByGroup(audit,group.key);
    if (!rows.length) continue;
    lines.push("*" + group.label + "*");
    for (const cat of auditCategorySort(new Set(rows.map(row => row.category)))) {
      lines.push("", cat);
      for (const row of rows.filter(item => item.category === cat)) {
        const amt=Number(row.impact)||0;
        const portion=row.classification === "Compartido 50/50" ? "mitad de " :
          amt===0 ? "personal, no suma; compra " : "importe completo de ";
        lines.push((amt > 0 ? "+" : "") + money(amt) + " " + row.name +
          " (" + portion + money(row.full) + ") · " + row.date);
      }
    }
    lines.push("Subtotal: " + money(auditSum(rows)), "");
  }
  lines.push("━━━━━━━━━━━━",
    "Pagado por Juan, parte compartida: " + money(audit.subtotals.juanShared),
    "Personal de Mimi pagado por Juan: " + money(audit.subtotals.juanPaidMimiPersonal),
    "Descuentos por compras de Mimi: " + money(audit.subtotals.mimiSharedDiscount),
    "*AJUSTE APROBADO PENDIENTE: " + money(list.currentOutstanding) + "*",
    "",
    "Lista 5 original cubierta: " + money(list.originalCoveredTotal),
    "Lista 5 total corregido: " + money(list.total),
    "NO pagar el original otra vez. Solo queda por pagar el ajuste.",
    "El saldo de listas anteriores y la Lista 6 se llevan aparte.",
    "https://cuentas-de-casa-psi.vercel.app (solo Wi-Fi de casa)");
  return lines.join("\n");
}
$("#auditCopy").addEventListener("click", async event => {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText(auditWhatsAppMessage());
    $("#auditCopyStatus").textContent = "Detalle del ajuste copiado. Puedes pegarlo en WhatsApp.";
    const before=button.textContent;
    button.textContent="Copiado ✓";
    setTimeout(()=>{button.textContent=before},1800);
  } catch {
    $("#auditCopyStatus").textContent = "No se pudo copiar. Inténtalo desde Safari.";
  }
});

function flagOf(list) {
  if (list.label === "Lista 6") return ["Provisional", "warn"];
  if (list.label === "Lista 5" && typeof list.approvedAdjustment === "number") return ["Ajuste incorporado · por pagar", "warn"];
  if (list.label === "Lista 5") return ["Original cubierto", "paid"];
  if (list.label === "Lista 4") return ["Con estimaciones", "review"];
  return ["Cierre anterior", "closed"];
}
function searchable(row) {
  return normalize([row.name, row.date, row.payer, row.category, row.note, row.status, categoryOf(row)].join(" "));
}
function matches(row) {
  if (state.category !== "Todas" && categoryOf(row) !== state.category) return false;
  if (state.query && !searchable(row).includes(state.query)) return false;
  return true;
}
function selectedLists() {
  return state.data.lists.filter((list, index) => state.period === "all" || String(index + 1) === state.period);
}
function candidateRows() {
  return selectedLists().flatMap(list => displayRowsForList(list).filter(row => {
    if (state.tab === "mimi") return row.payer === "Mimi";
    if (state.tab === "juan") return row.payer === "Juan" || row.payer === "Visa UW";
    return true;
  }));
}

function renderCategories() {
  const rows = candidateRows().filter(row => !state.query || searchable(row).includes(state.query));
  const counts = new Map();
  for (const row of rows) counts.set(categoryOf(row), (counts.get(categoryOf(row)) || 0) + 1);
  if (state.category !== "Todas" && !counts.has(state.category)) state.category = "Todas";
  const labels = ["Todas", ...categoryOrder.filter(category => counts.has(category))];
  $("#categories").innerHTML = labels.map(label => {
    const count = label === "Todas" ? rows.length : counts.get(label);
    return '<button type="button" data-category="' + escapeHTML(label) + '" class="' + (state.category === label ? 'active' : '') + '">' + escapeHTML(label) + " · " + count + "</button>";
  }).join("");
}
function renderRow(row, listLabel = "") {
  const impact = typeof row.impact === "number" ? row.impact : 0;
  const review = isReview(row);
  const pendingPayment = /apartado|presupuest|falta pago|no pagado|sin pagar/i.test(String(row.status || ""));
  const impactClass = review ? "unapproved" : (impact < 0 ? "discount" : impact === 0 ? "zero" : "");
  const impactType = review ? "Sin aprobar" : pendingPayment ? "Apartado por confirmar" : impact < 0 ? "Descuento" : impact === 0 ? "No modifica el saldo" : "Parte de Mimi";
  const dateAndPayer = [row.date || "Sin fecha", row.payer || "Sin pagador", listLabel].filter(Boolean).join(" · ");
  const type = categoryOf(row);
  return '<details class="entry">' +
    '<summary>' +
      '<div class="entry-main"><strong>' + escapeHTML(row.name) + '</strong><small>' + escapeHTML(dateAndPayer) + '</small></div>' +
      '<div class="entry-money ' + impactClass + '">' + money(impact) + '<small>' + escapeHTML(impactType) + '</small></div>' +
    '</summary>' +
    '<div class="entry-detail">' +
      '<div class="entry-meta">' +
        '<div><small>Importe completo</small><strong>' + money(row.full) + '</strong></div>' +
        '<div><small>Parte de Mimi</small><strong>' + money(impact) + '</strong></div>' +
        '<div><small>' + (pendingPayment ? "Responsable" : "Pagó") + '</small><strong>' + escapeHTML(row.payer || "Sin dato") + '</strong></div>' +
        '<div><small>Categoría</small><strong>' + escapeHTML(type) + '</strong></div>' +
        '<div><small>Estado</small><strong>' + escapeHTML(row.status || "Para consulta") + '</strong></div>' +
        '<div><small>En el total de la lista</small><strong>' + (review ? "No, ajuste aparte" : "Sí") + '</strong></div>' +
      '</div>' +
      (row.note ? '<p>' + escapeHTML(row.note) + '</p>' : '') +
    '</div></details>';
}
function renderGroups(entries, showListLabels = false, isUnapproved = false) {
  const output = [];
  for (const category of categoryOrder) {
    const subset = entries.filter(entry => categoryOf(entry.row) === category);
    if (!subset.length) continue;
    const sum = subset.reduce((acc, entry) => acc + cents(entry.row.impact), 0);
    const detailRows = subset.map(entry => renderRow(entry.row, showListLabels ? entry.list.label : "")).join("");
    output.push('<details class="category-group" ' + ((state.query || state.category !== "Todas") ? 'open' : '') + '>' +
      '<summary><strong class="category-name">' + escapeHTML(category) + '</strong>' +
      '<span class="category-count">' + subset.length + ' movimientos</span>' +
      '<span class="category-amount">' + money(sum / 100) + '</span>' +
      '<span class="category-arrow" aria-hidden="true">›</span></summary>' +
      '<div class="category-contents">' +
      (isUnapproved ? '<p class="section-note">Estos importes son para revisar; no están sumados al saldo oficial.</p>' : '') +
      detailRows + '</div></details>');
  }
  return output.join("") || '<p class="empty">No hay movimientos en esta categoría.</p>';
}

function renderList(list, index) {
  const rows = baseRowsForList(list).filter(matches);
  const includedRows = rows.filter(row => !isReview(row));
  const reviewRows = rows.filter(isReview);
  if (!rows.length && (state.query || state.category !== "Todas")) return "";
  const entries = includedRows.map(row => ({ row, list }));
  const adjustmentEntries = reviewRows.map(row => ({ row, list }));
  const status = flagOf(list);
  const expanded = Boolean(state.query || state.category !== "Todas" || (state.period !== "all" && state.period === String(index + 1)));
  let body = '<div class="list-body">';
  if (list.note) body += '<p class="caption-note">' + escapeHTML(list.note) + '</p>';
  if (list.label === "Lista 5" && typeof list.approvedAdjustment === "number") {
    body += '<p class="review-note">Importe corregido: ' + money(list.total) + '. Ya cubierto: ' + money(list.originalCoveredTotal) + '. <strong>Solo queda por pagar el ajuste de ' + money(list.currentOutstanding) + '.</strong> No se cobra otra vez el importe original.</p>';
  }
  const missingDates = baseRowsForList(list).filter(row => !rowDayISO(row.date)).length;
  if (missingDates) body += '<p class="review-note">' + missingDates +
    ' movimientos de esta lista no tienen día exacto en el registro original. No se colocaron en fechas inventadas.</p>';
  if (entries.length) body += renderGroups(entries);
  if (reviewRows.length) {
    const reviewAmount = totalFor(reviewRows, true);
    body += '<div class="subgroup-title">Ajuste privado de la Lista 5 <span>' + money(reviewAmount / 100) + ' sin aprobar</span></div>';
    body += '<p class="review-note">Estas compras ya fueron clasificadas, pero su ajuste aún no fue aprobado. No se agregan al importe original cubierto de ' + money(list.total) + ' ni al saldo anterior.</p>';
    body += renderGroups(adjustmentEntries, false, true);
  }
  if (!entries.length && !reviewRows.length) body += '<p class="empty">No hay compras para este filtro.</p>';
  body += '<div class="copy-row"><button type="button" class="link-button" data-copy-list="' + index + '">Copiar lista completa</button></div></div>';

  return '<details class="list-card" ' + (expanded ? 'open' : '') + '><summary>' +
    '<div class="list-text"><strong>' + escapeHTML(list.label) + '</strong><small>' + escapeHTML(list.period) +
    ' · ' + escapeHTML(status[0]) + '</small></div>' +
    '<div class="list-amount">' + money(list.total) + '<small>Importe de la lista</small></div>' +
    '</summary>' + body + '</details>';
}
function renderListView() {
  const lists = state.data.lists;
  let visible = 0;
  const content = lists.map((list, index) => ({list, index})).reverse().map(({list, index}) => {
    if (state.period !== "all" && String(index + 1) !== state.period) return "";
    const html = renderList(list, index);
    if (html) visible++;
    return html;
  }).join("");
  $("#viewInfo").textContent = visible + (visible === 1 ? " lista" : " listas");
  return content ? '<h3 class="list-section-heading">Abrir cada lista completa</h3>' + content : '<p class="empty">No hay listas que coincidan con la búsqueda.</p>';
}
function renderMemberView(member) {
  const entries = [];
  for (const list of selectedLists()) {
    for (const row of displayRowsForList(list)) {
      if (member === "Mimi" && row.payer !== "Mimi") continue;
      if (member === "Juan" && row.payer !== "Juan" && row.payer !== "Visa UW") continue;
      if (matches(row)) entries.push({ list, row });
    }
  }
  $("#viewInfo").textContent = entries.length + " movimientos";
  const included = entries.filter(entry => !isReview(entry.row));
  const excluded = entries.filter(entry => isReview(entry.row));
  const description = member === "Juan"
    ? "Aquí están las compras pagadas por Juan y las compras de su Visa. Las compras de Visa aparecen con parte $0 cuando ya están incluidas en el pago de la tarjeta."
    : "Aquí están las compras pagadas por Mimi. Cuando una compra es compartida, su mitad aparece como descuento de la deuda.";
  let html = '<p class="member-intro"><strong>Pagó ' + escapeHTML(member) + '.</strong> ' + escapeHTML(description) + '</p>';
  if (included.length) html += renderGroups(included, true);
  if (excluded.length) {
    html += '<div class="subgroup-title">Clasificaciones en revisión <span>No sumadas</span></div>';
    html += '<p class="review-note">Son movimientos revisados de la Lista 5. El posible ajuste de ' + money(state.data.summary?.list5PossibleAdjustment) + ' sigue separado y sin aprobar.</p>';
    html += renderGroups(excluded, true, true);
  }
  if (!entries.length) return '<p class="empty">No se encontraron movimientos para estos filtros.</p>';
  return html;
}
function render() {
  if (!state.data) return;
  $(".tabs").querySelectorAll("button").forEach(button => {
    const active = button.dataset.tab === state.tab;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  $("#calendarSection").hidden = state.tab !== "lists";
  if (state.tab === "lists") renderCalendar();
  renderCategories();
  $("#content").innerHTML = state.tab === "lists"
    ? renderListView()
    : renderMemberView(state.tab === "juan" ? "Juan" : "Mimi");
}
function metric(title, value, sub) {
  return '<article class="metric"><small>' + escapeHTML(title) + '</small><strong>' + money(value) + '</strong><em>' + escapeHTML(sub) + '</em></article>';
}
function openVault(data) {
  state.data = data;
  state.tab = "lists";
  state.period = "all";
  state.category = "Todas";
  state.query = "";
  state.calendarMonth = "2026-12";
  state.selectedDay = "2026-12-08";
  $("#login").hidden = true;
  $("#vault").hidden = false;
  $("#search").value = "";
  $("#period").innerHTML = '<option value="all">Todas las listas</option>' +
    data.lists.map((list, index) => '<option value="' + (index + 1) + '">' + escapeHTML(list.label) + ' · ' + escapeHTML(list.period) + '</option>').join("");
  const summary = data.summary || {};
  const last = data.lists.find(list => list.label === "Lista 6");
  $("#lastTotal").textContent = money(last ? last.total : summary.list6);
  $("#metrics").innerHTML =
    metric("Pendiente de listas anteriores", typeof summary.previousListsPending === "number" ? summary.previousListsPending : summary.oldDue, "Saldo anterior tras el Zelle") +
    metric("Ajuste Lista 5", typeof summary.list5ApprovedAdjustment === "number" ? summary.list5ApprovedAdjustment : summary.list5PossibleAdjustment,
      typeof summary.list5ApprovedAdjustment === "number" ? "Aprobado · pendiente de pago" : "Por revisar · no sumado");
  $("#balanceBox").innerHTML =
    '<summary>¿Cómo se calcula el total?</summary>' +
    '<div class="balance-detail-body">Pendiente de listas anteriores ' +
    money(typeof summary.previousListsPending === "number" ? summary.previousListsPending : summary.oldDue) +
    (typeof summary.list5ApprovedAdjustment === "number"
      ? ' + ajuste aprobado Lista 5 ' + money(summary.list5ApprovedAdjustment)
      : ' (sin incluir ajuste por revisar)') +
    ' + Lista 6 provisional ' + money(summary.list6) +
    ' = <strong>' + money(summary.combined) +
    '</strong>. El importe original cubierto de la Lista 5 no se suma otra vez.</div>';
  renderAuditPanel();
  render();
}
async function openArchive() {
  const button = $("#openArchive");
  button.disabled = true;
  $("#msg").classList.remove("error");
  $("#msg").textContent = "Comprobando la red de casa…";
  try {
    const response = await fetch("/api/ledger", { method: "GET", cache: "no-store", credentials: "same-origin" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Acceso no permitido.");
    openVault(data);
  } catch (error) {
    $("#msg").classList.add("error");
    $("#msg").textContent = error.message || "No se pudo abrir el archivo.";
  } finally {
    button.disabled = false;
  }
}
async function copy(value, button, message) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(value);
    } else {
      const area = document.createElement("textarea");
      area.value = value;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      if (!document.execCommand("copy")) throw new Error("copy");
      area.remove();
    }
    if (button) {
      const original = button.textContent;
      button.textContent = "Copiado ✓";
      setTimeout(() => { button.textContent = original; }, 1800);
    }
    if (message) $("#copyStatus").textContent = "Texto copiado. Puedes pegarlo en WhatsApp.";
  } catch {
    if (message) $("#copyStatus").textContent = "No se pudo copiar en este navegador. Intenta abrir la página en Safari.";
  }
}

function formatCycleDate(iso) {
  if (!iso) return "";
  const parts = iso.split("-");
  return parts[2] + "/" + parts[1] + "/" + parts[0].slice(2);
}
function messageCycle(list) {
  const cycle = CAL_CYCLES.find(item => "Lista " + item.number === list?.label);
  return cycle ? [formatCycleDate(cycle.start),formatCycleDate(cycle.end)] :
    [list?.period || "Fecha sin verificar", ""];
}
function describeCharge(row, discount = false) {
  const impact = Math.abs(Number(row.impact) || 0);
  const full = typeof row.full === "number" ? Math.abs(row.full) : null;
  let suffix = "";
  if (full !== null) {
    const rounded = value => Math.round(value * 100);
    if (Math.abs(rounded(impact * 2) - rounded(full)) <= 2)
      suffix = " (mitad de " + money(full) + ")";
    else if (Math.abs(rounded(impact) - rounded(full)) <= 2)
      suffix = " (completo)";
  }
  const state = normalize(row.status);
  if (/apartado|presupuest|falta pago|no pagado/.test(state)) suffix += " [pendiente de confirmar]";
  const date = row.date && rowDayISO(row.date) ? " · " + row.date : "";
  return impact.toFixed(2) + " " + (row.name || "Movimiento") + suffix + date;
}
function shortMessage() {
  const list = state.data?.lists?.find(item => item.label === "Lista 6");
  if (!list) return "No se pudo encontrar la Lista 6.";
  const [start,end] = messageCycle(list);
  return [
    "Cuentas " + start + " → " + end,
    "",
    "Gastos y apartados a tu cargo: " +
      money(list.rows.filter(r => !isReview(r) && cents(r.impact) > 0)
        .reduce((a,r)=>a + cents(r.impact),0)/100),
    "Descuento por lo que pagaste: " +
      money(list.rows.filter(r => !isReview(r) && cents(r.impact) < 0)
        .reduce((a,r)=>a + Math.abs(cents(r.impact)),0)/100),
    "——————————",
    "*" + money(list.total) + "* (provisional)",
    "",
    "Renta, líneas y Visa están apartadas y falta confirmarlas.",
    "La Lista 5 y el saldo anterior van por separado. El ajuste aprobado de Lista 5 no está incluido aquí.",
    "Cada compra se puede revisar en https://cuentas-de-casa-psi.vercel.app",
    "(Abrir desde el Wi-Fi de casa.)"
  ].join("\n");
}
function fullMessage(list) {
  if (list?.label === "Lista 5" && list.adjustmentAudit) return auditWhatsAppMessage();
  const [start,end] = messageCycle(list);
  const included = (list.rows || []).filter(r => !isReview(r));
  const charges = included.filter(r => cents(r.impact) > 0).sort((a,b) => cents(b.impact)-cents(a.impact));
  const discounts = included.filter(r => cents(r.impact) < 0).sort((a,b) => cents(a.impact)-cents(b.impact));
  const positive = charges.reduce((sum,row) => sum + cents(row.impact), 0);
  const negative = discounts.reduce((sum,row) => sum + Math.abs(cents(row.impact)), 0);
  const lines = [
    "Cuentas " + start + " → " + end,
    "",
    ...charges.map(r => describeCharge(r)),
    "——————————",
    (positive / 100).toFixed(2),
    "",
    "Descuento por",
    ...discounts.map(r => describeCharge(r, true)),
    "——————————",
    (negative / 100).toFixed(2),
    "_-_-_-_-_-_-_-_-_-_",
    "*" + money(list.total) + "*" + (/provisional/i.test(list.state) ? " (provisional)" : ""),
    end
  ];
  if (list.label === "Lista 5" && typeof list.approvedAdjustment === "number") {
    lines.push("", "IMPORTANTE: importe original " + money(list.originalCoveredTotal) + " YA CUBIERTO. Solo queda pendiente el ajuste de " + money(list.currentOutstanding) + ". No se paga el total corregido otra vez.");
  }
  const expected = Math.round(Number(list.total || 0) * 100);
  if (positive - negative !== expected) {
    lines.push("", "Nota: el detalle no coincide exactamente con el importe histórico de esta lista. Revisar antes de cobrar.");
  }
  if (charges.some(r => /apartado|presupuest|falta pago|no pagado/i.test(r.status || ""))) {
    lines.push("", "Incluye apartados todavía por confirmar: no implica que ya se hayan pagado.");
  }
  if ((list.rows || []).some(isReview)) {
    lines.push("", "Hay ajustes privados sin aprobar que NO están sumados aquí.");
  }
  lines.push("", "Detalle en https://cuentas-de-casa-psi.vercel.app (solo Wi-Fi de casa).");
  return lines.join("\n");
}

/* Calendario de compras. Los movimientos solo se reciben después de la comprobación de IP. */
const CAL_CYCLES = [
  { number: 1, start: "2026-09-17", end: "2026-09-30", short: "17–30 sep" },
  { number: 2, start: "2026-10-01", end: "2026-10-14", short: "1–14 oct" },
  { number: 3, start: "2026-10-15", end: "2026-10-28", short: "15–28 oct" },
  { number: 4, start: "2026-10-29", end: "2026-11-11", short: "29 oct–11 nov" },
  { number: 5, start: "2026-11-12", end: "2026-11-25", short: "12–25 nov" },
  { number: 6, start: "2026-11-26", end: "2026-12-08", short: "26 nov–8 dic" }
];
const MONTHS_ES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const MONTH_LOOKUP = {
  ene: 1, enero: 1, jan: 1, feb: 2, febrero: 2, mar: 3, marzo: 3,
  abr: 4, abril: 4, apr: 4, may: 5, mayo: 5, jun: 6, junio: 6,
  jul: 7, julio: 7, ago: 8, agosto: 8, aug: 8,
  sep: 9, sept: 9, septiembre: 9, september: 9,
  oct: 10, octubre: 10, october: 10,
  nov: 11, noviembre: 11, november: 11,
  dic: 12, diciembre: 12, dec: 12, december: 12
};
const dateISO = (year, month, day) =>
  String(year).padStart(4,"0") + "-" + String(month).padStart(2,"0") + "-" + String(day).padStart(2,"0");

function validISO(year, month, day) {
  const result = new Date(year, month - 1, day);
  return result.getFullYear() === year &&
    result.getMonth() === month - 1 && result.getDate() === day
    ? dateISO(year, month, day) : null;
}
function rowDayISO(input) {
  const raw = String(input || "").trim();
  if (!raw) return null;
  let m = raw.match(/^(20\d{2})-(\d{1,2})-(\d{1,2})(?:T.*)?$/);
  if (m) return validISO(Number(m[1]), Number(m[2]), Number(m[3]));
  m = raw.match(/^(\d{1,2})[\/.\\-](\d{1,2})(?:[\/.\\-](\d{2,4}))?$/);
  if (m) {
    let year = Number(m[3] || "2026");
    if (year < 100) year += 2000;
    return validISO(year, Number(m[2]), Number(m[1]));
  }
  m = normalize(raw).match(/^(\d{1,2})\s+(?:de\s+)?([a-z]+)(?:\s+(?:de\s+)?(\d{2,4}))?$/);
  if (m) {
    let year = Number(m[3] || "2026");
    if (year < 100) year += 2000;
    const month = MONTH_LOOKUP[m[2]];
    return month ? validISO(year, month, Number(m[1])) : null;
  }
  return null;
}
function displayDay(iso) {
  const match = iso && iso.match(/^(20\d{2})-(\d\d)-(\d\d)$/);
  if (!match) return "Día sin fecha";
  return Number(match[3]) + " de " + MONTHS_ES[Number(match[2]) - 1] + " de " + match[1];
}
function matchingCycle(iso) { return CAL_CYCLES.find(cycle => iso >= cycle.start && iso <= cycle.end) || null; }
function entriesForDay(iso) {
  if (!state.data) return [];
  const found = [];
  state.data.lists.forEach((list, index) => {
    if (state.period !== "all" && state.period !== String(index + 1)) return;
    for (const row of displayRowsForList(list)) {
      if (rowDayISO(row.date) === iso && matches(row)) found.push({ row, list, index });
    }
  });
  return found;
}
function moveCalendarMonth(delta) {
  const match = state.calendarMonth.match(/^(\d{4})-(\d\d)$/);
  const adjusted = new Date(Number(match[1]), Number(match[2]) - 1 + delta, 1);
  const result = dateISO(adjusted.getFullYear(), adjusted.getMonth() + 1, 1).slice(0, 7);
  if (result < "2026-08" || result > "2026-12") return;
  state.calendarMonth = result;
  state.selectedDay = null;
  renderCalendar();
}
function calendarRows(items, title, extraClass = "") {
  if (!items.length) return "";
  return '<section class="day-section">' +
    '<h5>' + escapeHTML(title) + '</h5>' +
    items.map(item => renderRow(item.row, item.list.label)).join("") +
    '</section>';
}
function renderCalendarDayDetails() {
  const el = $("#calDayDetails");
  const iso = state.selectedDay;
  if (!iso || iso.slice(0, 7) !== state.calendarMonth) {
    el.innerHTML = '<p class="day-empty">Toca un día del calendario para revisar sus compras.</p>';
    return;
  }
  const cycle = matchingCycle(iso);
  const entries = entriesForDay(iso);
  const posted = entries.filter(item => !isReview(item.row));
  const charges = posted.filter(item => cents(item.row.impact) > 0);
  const discounts = posted.filter(item => cents(item.row.impact) < 0);
  const neutral = posted.filter(item => cents(item.row.impact) === 0);
  const review = entries.filter(item => isReview(item.row));
  const sum = list => list.reduce((acc, item) => acc + cents(item.row.impact), 0);
  const chargeAmount = sum(charges) / 100;
  const discountAmount = -sum(discounts) / 100;
  const difference = Math.round((chargeAmount - discountAmount) * 100) / 100;
  const associatedListNumber = cycle ? cycle.number : (entries.length ? entries[0].index + 1 : null);
  const cycleTitle = cycle
    ? "Lista " + cycle.number + (iso === cycle.end ? " · Día de corte" : "")
    : associatedListNumber ? "Ajuste anterior registrado en Lista " + associatedListNumber
    : "Fuera de las seis listas";

  let html = '<div class="day-detail-header"><div>' +
    '<h4>' + escapeHTML(displayDay(iso)) + '</h4>' +
    '<p>' + escapeHTML(cycleTitle) + ' · ' + entries.length + ' movimientos visibles</p></div></div>';

  if (!cycle && !entries.length) {
    el.innerHTML = html + '<p class="day-empty">Este día no pertenece a ninguna de las seis listas cerradas.</p>';
    return;
  }
  html += '<div class="day-detail-summary">' +
    '<div class="day-summary-item"><small>A cargo de Mimi</small><strong>' + money(chargeAmount) + '</strong></div>' +
    '<div class="day-summary-item discount"><small>Descuentos</small><strong>' + money(discountAmount) + '</strong></div>' +
    '<div class="day-summary-item"><small>Neto asignado</small><strong>' + money(difference) + '</strong></div>' +
    '</div>';

  if (posted.some(item => /apartado|presupuest|falta pago|no pagado/i.test(String(item.row.status || "")))) {
    html += '<p class="calendar-cal-note">Este día incluye apartados o pagos previstos. La fecha sirve para organizar la lista, no confirma que se hayan pagado.</p>';
  }
  html += calendarRows(charges, "Cargos y apartados de Mimi");
  html += calendarRows(discounts, "Descuentos por compras de Mimi");
  html += calendarRows(neutral, "Solo para consultar · no suma a la deuda");
  if (review.length) {
    html += '<div class="review-note">Hay ' + review.length + ' movimientos clasificados pero SIN APROBAR. No están sumados.</div>' +
      calendarRows(review, "Ajustes pendientes · fuera del total");
  }
  if (!entries.length) {
    html += '<p class="day-empty">No hay compras con fecha registrada para este día y filtro. Puedes abrir la lista completa.</p>';
  }
  if (associatedListNumber) {
    html += '<div class="day-actions"><button class="link-button" type="button" data-open-cycle="' +
      associatedListNumber + '">Abrir Lista ' + associatedListNumber + ' completa</button>' +
      (entries.length ? '<button class="link-button" type="button" data-copy-day="' + iso + '">Copiar movimientos de este día</button>' : '') +
      '</div>';
  }
  el.innerHTML = html;
}
function renderCalendar() {
  if (!state.data) return;
  const parts = state.calendarMonth.match(/^(\d{4})-(\d\d)$/);
  const year = Number(parts[1]), month = Number(parts[2]);
  const daysCount = new Date(year, month, 0).getDate();
  const offsetMonday = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  $("#calMonth").textContent = MONTHS_ES[month - 1].replace(/^./, char => char.toUpperCase()) + " " + year;
  $("#calPrev").disabled = state.calendarMonth <= "2026-08";
  $("#calNext").disabled = state.calendarMonth >= "2026-12";
  const cells = [];
  for (let i = 0; i < offsetMonday; i++) cells.push('<span class="calendar-pad" aria-hidden="true"></span>');
  for (let day = 1; day <= daysCount; day++) {
    const iso = dateISO(year, month, day);
    const cycle = matchingCycle(iso);
    const entries = entriesForDay(iso);
    const hasJuan = entries.some(e => !isReview(e.row) && (e.row.payer === "Juan" || e.row.payer === "Visa UW"));
    const hasMimi = entries.some(e => !isReview(e.row) && e.row.payer === "Mimi");
    const hasReview = entries.some(e => isReview(e.row));
    const selected = iso === state.selectedDay;
    const belongsToPeriod = (cycle && String(cycle.number) === state.period) ||
      entries.some(entry => String(entry.index + 1) === state.period);
    const outsidePeriod = state.period !== "all" && !belongsToPeriod;
    const classes = [
      "calendar-day", entries.length ? "has-items" : "", selected ? "is-selected" : "",
      !cycle && !entries.length ? "no-list" : "", outsidePeriod ? "is-outside-list" : "",
      cycle && iso === cycle.end ? "is-cutoff" : ""
    ].filter(Boolean).join(" ");
    const legend = (hasJuan ? '<i class="legend-dot paid-juan"></i>' : '') +
      (hasMimi ? '<i class="legend-dot paid-mimi"></i>' : '') +
      (hasReview ? '<i class="legend-dot review"></i>' : '');
    const caption = cycle ? (iso === cycle.end ? "Corte L" + cycle.number : "L" + cycle.number) :
      entries.length ? "Ajuste L" + (entries[0].index + 1) : "—";
    const label = displayDay(iso) + (cycle ? ", lista " + cycle.number :
      entries.length ? ", ajuste de lista " + (entries[0].index + 1) : "") +
      (entries.length ? ", " + entries.length + " movimientos" : ", sin movimientos") +
      (cycle && iso === cycle.end ? ", día de corte" : "");
    cells.push('<button class="' + classes + '" type="button" data-cal-day="' + iso +
      '" aria-pressed="' + (selected ? "true" : "false") + '" aria-label="' + escapeHTML(label) +
      '"><span class="day-number">' + day + '</span><span class="day-list">' + caption +
      '</span><span class="day-meta">' + legend +
      (entries.length ? '<span class="day-count">' + entries.length + '</span>' : '') +
      '</span></button>');
  }
  $("#calGrid").innerHTML = cells.join("");
  const selectedCycle = matchingCycle(state.selectedDay || "");
  $("#calCycles").innerHTML = CAL_CYCLES.map(cycle => {
    const active = state.period === String(cycle.number) ||
      (state.period === "all" && selectedCycle && selectedCycle.number === cycle.number);
    const visible = state.data.lists[cycle.number - 1];
    return '<button type="button" class="cycle-button ' + (active ? 'active' : '') +
      '" data-cycle="' + cycle.number + '"><strong>Lista ' + cycle.number +
      '</strong><small>' + escapeHTML(cycle.short) + (visible && visible.label === "Lista 5" ? " · Revisada" : "") +
      '</small></button>';
  }).join("");
  renderUndatedCalendar();
  renderCalendarDayDetails();
}

function renderUndatedCalendar() {
  const month = state.calendarMonth;
  const monthStart = month + "-01";
  const p = month.split("-").map(Number);
  const monthEnd = dateISO(p[0], p[1], new Date(p[0], p[1], 0).getDate());
  const relevant = CAL_CYCLES.filter(cycle => cycle.start <= monthEnd && cycle.end >= monthStart &&
    (state.period === "all" || state.period === String(cycle.number)));
  const groups = [];
  for (const cycle of relevant) {
    const list = state.data.lists[cycle.number - 1];
    if (!list) continue;
    const rows = displayRowsForList(list).filter(row => !rowDayISO(row.date) && matches(row));
    if (rows.length) groups.push({cycle,rows});
  }
  const count = groups.reduce((sum,g) => sum + g.rows.length, 0);
  if (!count) {
    $("#calUndated").innerHTML = "";
    return;
  }
  $("#calUndated").innerHTML =
    '<details><summary>Sin fecha exacta · ' + count + ' movimientos <span aria-hidden="true">⌄</span></summary>' +
    '<div class="undated-body"><p>Estas compras están registradas en su lista, pero el documento original no indica el día. No hemos inventado fechas.</p>' +
    groups.map(g =>
      '<h4 class="undated-group-label">Lista ' + g.cycle.number + ' · ' + g.rows.length + ' movimientos</h4>' +
      g.rows.map(row => renderRow(row, "Lista " + g.cycle.number)).join("")
    ).join("") + '</div></details>';
}

function copyCalendarDay(iso) {
  const rows = entriesForDay(iso);
  const lines = ["*Compras " + displayDay(iso) + "*", matchingCycle(iso) ? "Lista " + matchingCycle(iso).number : "", ""];
  for (const { row } of rows.filter(e => !isReview(e.row))) {
    lines.push((row.name || "Movimiento") + " · Pagó " + row.payer +
      " · total " + money(row.full) + " · parte de Mimi " + money(row.impact));
  }
  if (rows.some(e => isReview(e.row))) lines.push("", "Hay ajustes sin aprobar, no incluidos en el total.");
  lines.push("", "Solo para revisar los gastos.");
  return lines.join("\n");
}
$("#calPrev").addEventListener("click", () => moveCalendarMonth(-1));
$("#calNext").addEventListener("click", () => moveCalendarMonth(1));
$("#calGrid").addEventListener("click", event => {
  const day = event.target.closest("button[data-cal-day]");
  if (!day) return;
  state.selectedDay = day.dataset.calDay;
  renderCalendar();
});
$("#calCycles").addEventListener("click", event => {
  const button = event.target.closest("button[data-cycle]");
  if (!button) return;
  const cycle = CAL_CYCLES[Number(button.dataset.cycle) - 1];
  state.calendarMonth = cycle.end.slice(0, 7);
  state.selectedDay = cycle.end;
  state.period = String(cycle.number);
  state.category = "Todas";
  state.query = "";
  $("#search").value = "";
  $("#period").value = state.period;
  render();
});
$("#calDayDetails").addEventListener("click", event => {
  const open = event.target.closest("button[data-open-cycle]");
  if (open) {
    state.period = open.dataset.openCycle;
    state.category = "Todas";
    state.query = "";
    $("#search").value = "";
    $("#period").value = state.period;
    render();
    $("#content").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const send = event.target.closest("button[data-copy-day]");
  if (send) copy(copyCalendarDay(send.dataset.copyDay), send, true);
});

$("#openArchive").addEventListener("click", openArchive);
$("#myIP").addEventListener("click", async () => {
  try {
    const response = await fetch("/api/my-ip", { cache: "no-store" });
    const json = await response.json();
    $("#msg").classList.remove("error");
    $("#msg").textContent = "IP pública de esta red: " + (json.ip || "no disponible") + ". El servidor debe tenerla autorizada.";
  } catch {
    $("#msg").classList.add("error");
    $("#msg").textContent = "No se pudo consultar la IP.";
  }
});
$("#lock").addEventListener("click", () => {
  state.data = null;
  $("#content").replaceChildren();
  $("#metrics").replaceChildren();
  $("#categories").replaceChildren();
  $("#vault").hidden = true;
  $("#login").hidden = false;
  $("#msg").textContent = "Archivo cerrado.";
  window.scrollTo({ top: 0, behavior: "smooth" });
});
$(".tabs").addEventListener("click", event => {
  const button = event.target.closest("button[data-tab]");
  if (!button) return;
  state.tab = button.dataset.tab;
  state.category = "Todas";
  render();
});
$("#search").addEventListener("input", event => {
  state.query = normalize(event.target.value.trim());
  render();
});
$("#period").addEventListener("change", event => {
  state.period = event.target.value;
  state.category = "Todas";
  if (state.period === "all") {
    state.calendarMonth = "2026-12";
    state.selectedDay = "2026-12-08";
  } else {
    const cycle = CAL_CYCLES[Number(state.period) - 1];
    if (cycle) {
      state.calendarMonth = cycle.end.slice(0, 7);
      state.selectedDay = cycle.end;
    }
  }
  render();
});
$("#categories").addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  render();
});
$("#copyShort").addEventListener("click", event => copy(shortMessage(), event.currentTarget, true));
$("#copyFull").addEventListener("click", event => {
  const list = state.data.lists.find(item => item.label === "Lista 6");
  if (list) copy(fullMessage(list), event.currentTarget, true);
});
$("#content").addEventListener("click", event => {
  const button = event.target.closest("button[data-copy-list]");
  if (!button) return;
  const list = state.data.lists[Number(button.dataset.copyList)];
  if (list) copy(fullMessage(list), button, true);
});
void openArchive();
