const $ = selector => document.querySelector(selector);
const state = { data: null, tab: "lists", period: "all", category: "Todas", query: "" };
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
function flagOf(list) {
  if (list.label === "Lista 6") return ["Provisional", "warn"];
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
  return selectedLists().flatMap(list => list.rows.filter(row => {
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
  const impactClass = review ? "unapproved" : (impact < 0 ? "discount" : impact === 0 ? "zero" : "");
  const impactType = review ? "Sin aprobar" : impact < 0 ? "Descuento" : impact === 0 ? "No modifica el saldo" : "Parte de Mimi";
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
        '<div><small>Pagó</small><strong>' + escapeHTML(row.payer || "Sin dato") + '</strong></div>' +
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
  const rows = list.rows.filter(matches);
  const includedRows = rows.filter(row => !isReview(row));
  const reviewRows = rows.filter(isReview);
  if (!rows.length && (state.query || state.category !== "Todas")) return "";
  const entries = includedRows.map(row => ({ row, list }));
  const adjustmentEntries = reviewRows.map(row => ({ row, list }));
  const status = flagOf(list);
  const expanded = (state.query || state.category !== "Todas" || (list.label === "Lista 6" && state.period === "all"));
  let body = '<div class="list-body">';
  if (list.note) body += '<p class="caption-note">' + escapeHTML(list.note) + '</p>';
  if (entries.length) body += renderGroups(entries);
  if (reviewRows.length) {
    const reviewAmount = totalFor(reviewRows, true);
    body += '<div class="subgroup-title">Ajuste privado de la Lista 5 <span>' + money(reviewAmount / 100) + ' sin aprobar</span></div>';
    body += '<p class="review-note">Estas compras ya fueron clasificadas, pero su ajuste aún no fue aprobado. No se agregan a los $679.79 cubiertos ni al saldo anterior.</p>';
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
  const content = lists.map((list, index) => {
    if (state.period !== "all" && String(index + 1) !== state.period) return "";
    const html = renderList(list, index);
    if (html) visible++;
    return html;
  }).join("");
  $("#viewInfo").textContent = visible + (visible === 1 ? " lista" : " listas");
  return content || '<p class="empty">No hay listas que coincidan con la búsqueda.</p>';
}
function renderMemberView(member) {
  const entries = [];
  for (const list of selectedLists()) {
    for (const row of list.rows) {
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
  $("#login").hidden = true;
  $("#vault").hidden = false;
  $("#search").value = "";
  $("#period").innerHTML = '<option value="all">Todas las listas</option>' +
    data.lists.map((list, index) => '<option value="' + (index + 1) + '">' + escapeHTML(list.label) + ' · ' + escapeHTML(list.period) + '</option>').join("");
  const summary = data.summary || {};
  const last = data.lists.find(list => list.label === "Lista 6");
  $("#lastTotal").textContent = money(last ? last.total : summary.list6);
  $("#metrics").innerHTML =
    metric("Pendiente anterior", summary.oldDue, "Saldo tras el Zelle de noviembre") +
    metric("Total provisional", summary.combined, "Anterior + Lista 6, sin ajuste Lista 5") +
    metric("Ajuste sin aprobar", summary.list5PossibleAdjustment, "Revisión separada de Lista 5");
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
function shortMessage() {
  const summary = state.data.summary || {};
  const list6 = state.data.lists.find(list => list.label === "Lista 6");
  const rows = list6?.rows || [];
  const rent = rows.find(row => normalize(row.name).includes("renta diciembre") && row.payer === "Juan");
  const phone = rows.find(row => normalize(row.name).includes("lineas") || normalize(row.name).includes("at&t"));
  const card = rows.find(row => row.payer === "Juan" && normalize(row.name).includes("visa") && cents(row.impact) > 0);
  return [
    "*LISTA 6 · CUENTAS DE JUAN Y MIMI*",
    "Del 26 de noviembre al 8 de diciembre de 2026",
    "",
    "*Total provisional del corte: " + money(summary.list6) + "*",
    "",
    "Este importe ya descuenta las compras compartidas que pagó Mimi.",
    "Incluye apartados por confirmar:",
    "• Renta diciembre, parte Mimi: " + money(rent?.impact),
    "• Líneas de diciembre, parte Mimi: " + money(phone?.impact),
    "• Primer pago presupuestado de Visa, parte Mimi: " + money(card?.impact),
    "",
    "La deuda anterior de " + money(summary.oldDue) + " se lleva aparte.",
    "El posible ajuste de Lista 5 de " + money(summary.list5PossibleAdjustment) + " sigue SIN aprobar y no está incluido.",
    "",
    "Por favor revisemos los apartados antes de tratar el total como definitivo.",
    "Detalle por categoría en: https://cuentas-de-casa-psi.vercel.app",
    "(El enlace requiere el Wi-Fi de casa.)"
  ].join("\n");
}
function fullMessage(list) {
  const lines = [
    "*" + list.label.toUpperCase() + " · CUENTAS DE JUAN Y MIMI*",
    list.period,
    "Estado: " + list.state,
    "*Importe de la lista: " + money(list.total) + "*",
    "",
    "Detalle por categoría (parte de Mimi; signo negativo = descuento):"
  ];
  const included = list.rows.filter(row => !isReview(row));
  for (const category of categoryOrder) {
    const rows = included.filter(row => categoryOf(row) === category);
    if (!rows.length) continue;
    lines.push("", "*" + category + "*");
    for (const row of rows) {
      lines.push((row.date || "Sin fecha") + " · " + row.name + " · pagó " + row.payer +
        " · total " + money(row.full) + " · parte Mimi " + money(row.impact) +
        (row.status && /apartado|presupuesto|sin confirmar|falta/i.test(row.status) ? " · " + row.status : ""));
    }
  }
  const adjustments = list.rows.filter(isReview);
  if (adjustments.length) {
    lines.push("", "*AJUSTES SIN APROBAR · NO SUMADOS*");
    for (const row of adjustments) {
      lines.push((row.date || "") + " · " + row.name + " · " + money(row.impact));
    }
  }
  if (list.note) lines.push("", "Nota: " + list.note);
  lines.push("", "Archivo de consulta; los conceptos provisionales deben confirmarse antes del cobro.");
  return lines.join("\n");
}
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
