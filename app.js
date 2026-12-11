"use strict";
const $ = (sel) => document.querySelector(sel);
const state = {data:null,screen:"summary",search:"",payer:"all",kind:"all",category:"all",openedList:0,month:"2026-12",day:"2026-12-08"};
const fmt = new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const euros = (value) => typeof value==="number" && Number.isFinite(value) ? (value<0 ? "−" : "")+"$"+fmt.format(Math.abs(value)) : "—";
const plain = value => typeof value==="number" && Number.isFinite(value) ? fmt.format(value) : "—";
const toCents = x => Math.round(Number(x||0)*100);
const sum = rows => rows.reduce((total,item)=>total+toCents(item.amount),0);
const escapeText = value => String(value??"").replace(/[&<>"']/g, ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const norm = x => String(x??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const listNum = list => Number(String(list?.label||"").match(/\d+/)?.[0]||0);
const pad = n => String(n).padStart(2,"0");
const CYCLES = [
 {id:1,start:"2026-09-17",end:"2026-09-30"},
 {id:2,start:"2026-10-01",end:"2026-10-14"},
 {id:3,start:"2026-10-15",end:"2026-10-28"},
 {id:4,start:"2026-10-29",end:"2026-11-11"},
 {id:5,start:"2026-11-12",end:"2026-11-25"},
 {id:6,start:"2026-11-26",end:"2026-12-08"},
 {id:7,start:"2026-12-09",end:"2026-12-22"}
];
const MONTHS = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const MP = {ene:1,enero:1,feb:2,febrero:2,mar:3,marzo:3,abr:4,abril:4,may:5,mayo:5,jun:6,junio:6,jul:7,julio:7,ago:8,agosto:8,sep:9,sept:9,septiembre:9,oct:10,octubre:10,nov:11,noviembre:11,dic:12,diciembre:12};
const iso = (y,m,d)=>[String(y),pad(m),pad(d)].join("-");
function validDate(y,m,d){
  const day=new Date(y,m-1,d);
  return day.getFullYear()===y && day.getMonth()===m-1 && day.getDate()===d?iso(y,m,d):null;
}
function dateOf(input){
  const raw=String(input||"").trim();
  if(!raw)return null;
  let match=raw.match(/^(20\d{2})-(\d{1,2})-(\d{1,2})(?:T.*)?$/);
  if(match)return validDate(+match[1],+match[2],+match[3]);
  match=raw.match(/^(\d{1,2})[\/.\-](\d{1,2})(?:[\/.\-](\d{2,4}))?$/);
  if(match){let y=+(match[3]||"2026");if(y<100)y+=2000;return validDate(y,+match[2],+match[1]);}
  match=norm(raw).match(/^(\d{1,2})\s+(?:de\s+)?([a-z]+)(?:\s+(?:de\s+)?(\d{2,4}))?$/);
  if(match){let y=+(match[3]||"2026");if(y<100)y+=2000;return MP[match[2]]?validDate(y,MP[match[2]],+match[1]):null;}
  return null;
}
function dayLabel(day){
  const parts=day.split("-").map(Number);
  return parts[2]+" de "+MONTHS[parts[1]-1]+" de "+parts[0];
}
function cycleOf(day){return CYCLES.find(c=>day>=c.start && day<=c.end)||null;}
function getList(n){return state.data?.lists?.find(list=>listNum(list)===n);}
function currentAmount(){
  if(state.data?.currentCycle) return state.data.currentCycle.fixedTotal;
  return (toCents(getList(6)?.total)+toCents(getList(5)?.approvedAdjustment))/100;
}
function originalRows(list){
  if(!list)return [];
  if(listNum(list)===5 && list.adjustmentAudit)
    return (list.rows||[]).filter(row=>!row.adjustmentApproved && row.included!==false);
  return list.rows||[];
}
function allRowsFor(list){
  const original=originalRows(list);
  if(listNum(list)!==5 || !list.adjustmentAudit)return original;
  return original.concat(list.adjustmentAudit.rows.map(row=>({...row,auditRow:true,included:true})));
}
const CATEGORY_OPTIONS = [
 "Delivery","Mercado y tiendas","Restaurantes","Compras online","Cuotas Klarna",
 "Gasolina y auto","Vivienda","Servicios","Visa","Retiros / ATM",
 "Ropa y belleza","Mascotas","Máquinas expendedoras","Transferencias / recargas","Entretenimiento","Otros"
];
function expenseCategory(row){
 const name=norm(row.name),cat=norm(row.category);
 if(/doordash|double\s?dash|ubereats|uber eats|grubhub|caviar|instacart|gopuff|delivery|deliveroo/.test(name))return "Delivery";
 if(/\batm\b|retiro|cash withdrawal|cash advance/.test(name))return "Retiros / ATM";
 if(/majority|cash\s?app|venmo|zelle|transferencia/.test(name))return "Transferencias / recargas";
 if(/nayax|vending/.test(name)||/maquinas expendedoras/.test(cat))return "Máquinas expendedoras";
 if(/klarna|cuota\s*[0-9]|pay in 4/.test(name)||/klarna|cuotas/.test(cat))return "Cuotas Klarna";
 if(/serenity pet spa|pet\s?spa|veterin|mascota|pet store/.test(name))return "Mascotas";
 if(row.payer==="Visa UW"||/pago visa|visa uw|visa signature|primera mitad visa/.test(name)||cat==="visa")return "Visa";
 if(/renta|alquiler|rent|zapata coop/.test(name)||/vivienda/.test(cat))return "Vivienda";
 if(/gasolina|kwik trip|mobil\b|shell|toyota|parkmobile|parking|spothero|root insurance|auto\s|vehicle loan/.test(name)||/transporte|gasolina/.test(cat))return "Gasolina y auto";
 if(/at&t|\blineas?\b|amazon prime|dashpass|apple services|icloud|connected service|internet|spectrum|openai|chatgpt/.test(name)||/servicios digitales/.test(cat))return "Servicios";
 if(/pizza|chick.fil|taco bell|mcdonald|starbucks|culver|ramen|burger|pel.meni|pollera|restaurant|restaurante|taqueria|t[aá]queria|olive garden|shake shack|subway|wingstop|topgolf cafe|crumbl|candy cloud|glass nickel|baked wings|mooyah|teamoji|in ka|mixteco|la rosa|the mason/.test(name)||/restaurantes|comidas/.test(cat))return "Restaurantes";
 if(/amazon|shein|temu|sharkninja|tiktok shop/.test(name)||/compras en linea/.test(cat))return "Compras online";
 if(/bath.?body|ulta|eylibeauty|glossgenius|noah|marshalls|burlington|famous footwear|charlotte russe|hobby lobby|h&m|saks|beauty|peluqueria/.test(name)||/belleza|ropa|tiendas y hogar/.test(cat))return "Ropa y belleza";
 if(/ticketmaster|excellent adventures|jacks pumpkin|jack.s pumpkin|jackpocket|concierto|entradas/.test(name)||/entretenimiento/.test(cat))return "Entretenimiento";
 if(/walmart|woodman|costco|los perez|los p[eé]rez|global market|willy street|whole foods|supermarket|supermercado|target|mercado|alkosto/.test(name)||/supermercado|grocer|mercado/.test(cat))return "Mercado y tiendas";
 return "Otros";
}
function expenseKind(row){
 if(row.classification==="Por revisar")return "Por revisar";
 if(row.classification==="Solo consulta")return "Solo consulta";
 const terms=norm([row.classification,row.category,row.status,row.note].join(" "));
 if(/personal\s+(?:de\s+)?(?:mimi|luisa)|(?:mimi|luisa)\s+personal|solo\s+(?:mimi|luisa)|gasto\s+(?:de\s+)?(?:mimi|luisa)/.test(terms))return "Personal de Mimi";
 if(/personal\s+(?:de\s+)?juan|juan\s+personal|solo\s+juan|gasto\s+(?:de\s+)?juan|compra\s+(?:de\s+)?juan/.test(terms))return "Personal de Juan";
 if(row.classification==="Compartido 50/50"||/compartid|50\/50|mitad/.test(terms))return "Compartido";
 const val=toCents(row.impact),full=typeof row.full==="number"?toCents(row.full):null;
 if(row.included===false||val===0)return "Solo consulta";
 if(full!==null && full!==0 && Math.abs(Math.abs(val)*2-Math.abs(full))<=2)return "Compartido";
 return "Por revisar";
}
function ownText(row){return [row.name,row.date,row.payer,row.category,row.classification,row.note,expenseCategory(row),expenseKind(row)].map(norm).join(" ");}
function selected(row){
 const paid=state.payer==="all"||row.payer===state.payer||(state.payer==="Juan"&&row.payer==="Visa UW");
 const kind=state.kind==="all"||expenseKind(row)===state.kind;
 const category=state.category==="all"||expenseCategory(row)===state.category;
 return paid&&kind&&category&&(!state.search||ownText(row).includes(state.search));
}
function renderPurchaseCategoryOptions(){
 const found=new Set();
 for(const list of state.data?.lists||[])for(const row of allRowsFor(list))found.add(expenseCategory(row));
 const options=CATEGORY_OPTIONS.filter(name=>found.has(name));
 const filter=$("#purchaseCategory");
 filter.innerHTML='<option value="all">Todas las categorías</option>'+options.map(name=>
   '<option value="'+escapeText(name)+'">'+escapeText(name)+'</option>').join("");
 filter.value=state.category;
}
function pending(row){return /apartado|presupuest|falta pago|no pagado|sin pagar/i.test(String(row.status||""));}
function impacted(row){return row.included!==false&&!row.auditApprovedDuplicate;}
function itemHtml(row,extra){
  const impact=typeof row.impact==="number"?row.impact:0;
  const desc=[];
  if(row.date)desc.push(row.date);
  if(row.payer)desc.push((pending(row)?"Asignado a ":"Pagó ")+row.payer);
  if(typeof row.full==="number")desc.push("Compra "+euros(row.full));
  if(row.classification&&row.classification!=="Por revisar"&&row.classification!=="Solo consulta")desc.push(row.classification==="Compartido 50/50"?"Mitad":"Personal");
  if(row.status&&pending(row))desc.push("Pendiente de confirmar");
  const detail=(row.note&&!extra?row.note:"");
  if(detail&&(row.included===false||row.planned||/no se duplica|no suma|pendiente|pago/.test(norm(detail))))desc.push(detail);
  const kind=expenseKind(row),category=expenseCategory(row);
  const className=impact<0?"neg":impact===0?"zero":pending(row)?"provisional":"";
  return '<div class="item"><div class="item-main"><strong>'+escapeText(row.name)+
  '</strong><small>'+escapeText(desc.join(" · "))+'</small><div class="item-badges">'+
  '<span class="item-chip">'+escapeText(category)+'</span>'+
  '<span class="item-chip '+(kind==="Por revisar"?"chip-review":"")+'">'+escapeText(kind)+'</span>'+
  '</div></div><div class="item-val '+className+'">'+
  (impact>0?"+":"")+euros(impact)+(impact===0?'<small>'+(kind==="Por revisar"?"Por revisar":"No suma")+'</small>':"")+'</div></div>';
}
function groupRows(rows,title,desc){
  if(!rows.length)return "";
  const cents=rows.reduce((s,r)=>s+toCents(r.impact),0);
  return '<details class="group-fold"><summary><strong>'+escapeText(title)+' · '+rows.length+
    '</strong><span>'+euros(cents/100)+' · Abrir</span></summary><div class="group-items">'+
    (desc?'<p class="tiny-text">'+escapeText(desc)+'</p>':"")+
    rows.map(row=>itemHtml(row)).join("")+'</div></details>';
}
function groupedCategories(rows,title){
 if(!rows.length)return "";
 const net=rows.reduce((sum,row)=>sum+toCents(row.impact),0);
 const categories=CATEGORY_OPTIONS.filter(name=>rows.some(row=>expenseCategory(row)===name));
 return '<div class="section-mini"><strong>'+escapeText(title)+'</strong><span>'+euros(net/100)+'</span></div>'+
   categories.map(name=>groupRows(rows.filter(row=>expenseCategory(row)===name),name)).join("");
}
async function copyText(text,button,feedback){
  try{
    if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(text);
    else{
      const area=document.createElement("textarea");area.value=text;area.style.position="fixed";area.style.opacity="0";
      document.body.appendChild(area);area.select();
      const ok=document.execCommand("copy");area.remove();
      if(!ok)throw Error("clipboard unavailable");
    }
    if(feedback)$(feedback).textContent="Copiado. Pégalo en WhatsApp.";
    const old=button.textContent;button.textContent="Copiado ✓";
    setTimeout(()=>{button.textContent=old},1700);
  }catch{
    if(feedback)$(feedback).textContent="No se pudo copiar. Ábrelo en Safari y vuelve a intentarlo.";
  }
}
function message(){
  const cycle=state.data?.currentCycle;
  if(!cycle)return historicalMessage();
  const fixed=cycle.fixed||[],c=cycle.closing;
  return ["*Lista 7 · "+cycle.period.label+"*","",
    "*Fijos previstos (parte de Mimi)*",
    ...fixed.map(r=>plain(r.impact)+" "+r.name),
    "——————————","*"+euros(cycle.fixedTotal)+" provisionales*","",
    "Compras del corte guardadas para revisar antes del cierre. No están sumadas todavía.",
    "Saldo a favor de Mimi: "+euros(c.credit)+".",
    "El corte anterior quedó cubierto: abono "+euros(c.payment)+".",
    "Aspiradora: parte de Mimi "+euros(c.vacuumPayment)+" recibida, aparte.","",
    "*Para enero:* "+euros(state.data.summary.previousListsPending)].join("\n");
}
function historicalMessage(){
  const cut=state.data.currentCut, list5=getList(5), list6=getList(6);
  const prev=state.data.summary?.previousListsPending;
  if(!cut||!list5||!list6||typeof prev!=="number")return "Falta el detalle del corte. Revisa la página desde tu Wi-Fi de casa.";
  const add=toCents(list5.approvedAdjustment),charges=sum(cut.charges),discounts=sum(cut.discounts);
  if(charges-discounts!==toCents(list6.total))return "El detalle necesita una revisión de importes antes de compartirlo.";
  const lines=[
    "*Cuentas 26/11/26 → 08/12/26*","",
    ...cut.charges.map(x=>plain(x.amount)+" "+x.name),
    plain(add/100)+" Ajuste pendiente Lista 5","",
    "——————————",
    "*"+plain((charges+add)/100)+"*","",
    "*Descuento por*","",
    ...cut.discounts.map(x=>plain(x.amount)+" "+x.name),"",
    "——————————",
    "*"+plain(discounts/100)+"*","",
    "_-_-_-_-_-_-_-_-_-_","",
    "*TOTAL "+euros((charges+add-discounts)/100)+" (provisional)*","",
    "08/12/26","",
    "*Nota:* Renta, línea y Visa ya están incluidos, pero pendientes de confirmar.","",
    "——————————","",
    "*Pendiente de listas anteriores: "+euros(prev)+"*",
    "Para enero"
  ];
  return lines.join("\n");
}

function auditRows(group){
  const audit=getList(5)?.adjustmentAudit;
  if(!audit)return [];
  return audit.rows.filter(r=>{
    const shared=r.classification==="Compartido 50/50";
    if(group===0)return r.payer==="Juan"&&shared;
    if(group===1)return r.payer==="Juan"&&!shared;
    if(group===2)return r.payer==="Mimi"&&shared;
    return r.payer==="Mimi"&&!shared;
  });
}
const AUDIT_NAMES=[
 "Compras compartidas que pagó Juan","Gastos personales de Mimi que pagó Juan",
 "Descuento por compras que pagó Mimi","Personales de Mimi, fuera de la cuenta"
];
function auditCategoryHtml(rows){
  const names=[...new Set(rows.map(r=>r.category||"Otros"))];
  return names.map(name=>{
    const subset=rows.filter(r=>(r.category||"Otros")===name);
    return groupRows(subset,name,"Compra original y parte de Mimi, según la clasificación.");
  }).join("");
}
function auditFullHtml(){
  const audit=getList(5)?.adjustmentAudit;
  if(!audit)return '<p class="empty">El detalle de conciliación no está disponible.</p>';
  const sumAudit=audit.rows.reduce((s,r)=>s+toCents(r.impact),0);
  if(sumAudit!==toCents(getList(5).approvedAdjustment))return '<p class="empty">El desglose necesita verificación antes de mostrarse.</p>';
  let html='<div class="note">La Lista 5 original ('+euros(getList(5).originalCoveredTotal)+
    ') ya estaba cubierta. <strong>Ajuste de '+euros(getList(5).approvedAdjustment)+
    (getList(5).currentOutstanding===0?' cubierto con el último abono.':' pendiente.')+
    '</strong> Las compras personales pagadas por Mimi no se le cobran.</div>';
  for(let i=0;i<4;i++){
    const rows=auditRows(i).filter(selected), subtotal=rows.reduce((s,r)=>s+toCents(r.impact),0);
    html+='<div class="audit-subgroup"><h4><span>'+escapeText(AUDIT_NAMES[i])+' · '+rows.length+
      '</span><strong>'+euros(subtotal/100)+'</strong></h4><p>'+
      (i===0?"La mitad de estas compras se suma al ajuste.":i===1?"Juan pagó estos gastos personales de Mimi.":i===2?"Se descuenta la mitad de lo que pagó Mimi.":"No alteran el saldo.")+
      '</p>'+auditCategoryHtml(rows)+'</div>';
  }
  html+='<div class="note">Desglose total aprobado: <strong>'+euros(audit.subtotals?.approvedNet)+
    '</strong>. Los movimientos se muestran solo una vez.</div>';
  return html;
}
function messageAudit(){
  const audit=getList(5)?.adjustmentAudit;if(!audit)return "Detalle no disponible.";
  const out=["*AJUSTE DE LISTA 5 · 12/11 → 25/11*",""];
  for(let i=0;i<4;i++){
    const rows=auditRows(i);
    out.push("*"+AUDIT_NAMES[i]+"*");
    for(const row of rows)out.push((row.impact>0?"+":"")+euros(row.impact)+" "+row.name+" ("+row.date+", compra "+euros(row.full)+")");
    out.push("");
  }
  out.push("——————————","*AJUSTE "+(getList(5).currentOutstanding===0?"CUBIERTO ":"PENDIENTE ")+euros(getList(5).approvedAdjustment)+"*",
    "Original de "+euros(getList(5).originalCoveredTotal)+" ya cubierto. No cobrarlo otra vez.");
  return out.join("\n");
}
function summaryLine(x,sign){
  return '<div class="line-row '+(sign==="minus"?"minus":"")+'"><span>'+escapeText(x.name)+
    (x.provisional?'<small>Por confirmar</small>':"")+'</span><strong>'+
    (sign==="minus"?"−":"")+euros(x.amount)+'</strong></div>';
}
function renderSummary(){
  const cycle=state.data.currentCycle;
  if(!cycle){
    $("#cutLabel").textContent="ÚLTIMO CORTE · 26 NOV – 08 DIC";
    $("#heroLabel").textContent="Importe provisional";
    $("#cutNote").textContent="Incluye apartados pendientes de confirmar.";
    $("#chargeTitle").textContent="Gastos y apartados";
    $("#chargeSubtitle").textContent="Parte de Mimi";
    $("#discountTitle").textContent="Descuento por";
    $("#discountSubtitle").textContent="Compras que pagó Mimi";
    $("#adjustmentTitle").textContent="Ajuste Lista 5";
    $("#adjustmentSubtitle").textContent="Ver desglose";
    return renderHistoricalSummary();
  }
  const summary=state.data.summary,close=cycle.closing;
  $("#cutLabel").textContent="LISTA 7 · "+cycle.period.label;
  $("#heroLabel").textContent="Fijos previstos de Mimi";
  $("#amountNow").textContent=euros(cycle.fixedTotal);
  $("#amountLater").textContent=euros(summary.previousListsPending);
  $("#currentPieces").innerHTML=
    '<div class="split-line"><span>Compras nuevas por conciliar</span><strong>'+cycle.rows.length+' movimientos</strong></div>'+
    '<div class="split-line"><span>Saldo a favor de Mimi</span><strong>'+euros(close.credit)+'</strong></div>';
  $("#cutNote").textContent="Todavía no es un cobro. Ajustaremos las compras antes del siguiente corte.";
  $("#chargeAmount").textContent=euros(cycle.fixedTotal);
  $("#chargeRows").innerHTML=cycle.fixed.map(r=>summaryLine({name:r.name,amount:r.impact,provisional:true})).join("")+
    '<p class="tiny-text">Son apartados previstos, no pagos realizados. Visa es la última parte del plan anterior, no una liquidación de toda la tarjeta.</p>';
  $("#discountAmount").textContent=String(cycle.rows.length);
  $("#discountRows").innerHTML=cycle.rows.map(r=>itemHtml(r)).join("")+
    '<p class="tiny-text">Aún no se suman ni se descuentan estas compras. Reparto y posibles duplicados se verifican antes del cierre.</p>'+
    '<button type="button" class="small-button" data-open-list="7">Abrir Lista 7</button>';
  $("#adjustmentAmount").textContent="Cubierto";
  $("#adjustmentPreview").innerHTML=
    '<div class="audit-math-rows">'+summaryLine({name:"Lista 6",amount:close.list6Total})+
    summaryLine({name:"Ajuste Lista 5",amount:close.list5Adjustment})+
    summaryLine({name:"Total del corte",amount:close.previousTotal})+
    summaryLine({name:"Zelle recibido · "+close.date,amount:close.payment},"minus")+
    summaryLine({name:"Crédito a favor de Mimi",amount:close.credit})+'</div>'+
    '<p class="note">Aspiradora: '+euros(close.vacuumPayment)+' recibidos por separado. No se abona otra vez a la Lista 7; falta vincular el recibo exacto.</p>'+
    '<p class="tiny-text">El cierre se refiere a lo que debía aportar Mimi. Renta y AT&T tienen pagos registrados; Visa aún requiere conciliarse.</p>'+
    '<div class="list-btn"><button type="button" class="small-button" data-open-list="6">Ver Lista 6</button>'+
    '<button type="button" class="small-button" data-open-list="5">Ver ajuste de Lista 5</button></div>';
}
function renderHistoricalSummary(){
  const cut=state.data.currentCut,summary=state.data.summary||{};
  const list5=getList(5),list6=getList(6);
  $("#amountNow").textContent=euros(currentAmount());
  $("#amountLater").textContent=euros(summary.previousListsPending);
  $("#currentPieces").innerHTML=
    '<div class="split-line"><span>Lista 6 · último corte</span><strong>'+euros(list6?.total)+'</strong></div>'+
    '<div class="split-line"><span>Ajuste de Lista 5 · pendiente</span><strong>'+euros(list5?.approvedAdjustment)+'</strong></div>';
  $("#adjustmentAmount").textContent=euros(list5?.approvedAdjustment);
  if(cut&&Array.isArray(cut.charges)&&Array.isArray(cut.discounts)){
    $("#chargeAmount").textContent=euros(sum(cut.charges)/100);
    $("#discountAmount").textContent="−"+euros(sum(cut.discounts)/100);
    $("#chargeRows").innerHTML=cut.charges.map(item=>summaryLine(item)).join("")+
      '<div class="fold-subtotal"><span>Total de gastos</span><strong>'+euros(sum(cut.charges)/100)+'</strong></div>';
    $("#discountRows").innerHTML=cut.discounts.map(item=>summaryLine(item,"minus")).join("")+
      '<div class="fold-subtotal"><span>Total de descuentos</span><strong>−'+euros(sum(cut.discounts)/100)+'</strong></div>';
  }else{
    $("#chargeAmount").textContent="—";$("#discountAmount").textContent="—";
    $("#chargeRows").innerHTML='<p class="empty">El detalle del corte no está disponible.</p>';
    $("#discountRows").innerHTML='';
  }
  const a=list5?.adjustmentAudit?.subtotals;
  $("#adjustmentPreview").innerHTML=a?(
    '<div class="audit-math-rows">'+
    summaryLine({name:"Mitades que pagó Juan",amount:a.juanShared})+
    summaryLine({name:"Gastos personales de Mimi pagados por Juan",amount:a.juanPaidMimiPersonal})+
    '<div class="line-row minus"><span>Menos compras compartidas de Mimi</span><strong>'+euros(a.mimiSharedDiscount)+'</strong></div>'+
    '<div class="line-row"><span><strong>Ajuste aprobado pendiente</strong></span><strong>'+euros(a.approvedNet)+'</strong></div>'+
    '</div><p class="tiny-text">El importe original de la Lista 5 ya estaba cubierto. No se cobra otra vez.</p>'+
    '<button type="button" class="small-button" data-open-list="5">Ver las 41 compras del ajuste</button>'
  ):'<p class="empty">No se encontró el desglose.</p>';
}

function selectedRowsFor(list){
  return originalRows(list).filter(selected);
}
function renderOneList(list){
  const n=listNum(list),audit=list.adjustmentAudit;
  const shown=selectedRowsFor(list),filtered=state.search||state.payer!=="all"||state.kind!=="all"||state.category!=="all";
  if(filtered&&!shown.length&&!(n===5&&audit?.rows.some(selected)))return "";
  const closed=list.currentOutstanding===0;
  const baseState=n===7?"Abierta · preparando corte":n===6?(closed?"Cubierta por Mimi":"Corte provisional"):n===5?(closed?"Original y ajuste cubiertos":"Original cubierto · ajuste pendiente"):"Archivo histórico";
  const amount=n===5&&typeof list.approvedAdjustment==="number"&&!closed?list.approvedAdjustment:list.total;
  const amountLabel=n===7?"Fijos previstos":n===5?(closed?"Total corregido · cubierto":"Solo ajuste pendiente"):n===6?(closed?"Importe cubierto":"Lista provisional"):"Importe registrado";
  const opened=state.openedList===n;
  let body="";
  if(n===5&&audit){
    body='<p>Importe original '+euros(list.originalCoveredTotal)+
      ' (ya cubierto) + ajuste '+euros(list.approvedAdjustment)+
      ' = total corregido '+euros(list.total)+'. <strong>'+(closed?'Ajuste cubierto, no se vuelve a cobrar.':'Solo se paga el ajuste.')+'</strong></p>'+
      '<div class="section-mini"><strong>De dónde viene el ajuste</strong><span>'+euros(list.approvedAdjustment)+'</span></div>'+
      auditFullHtml()+
      '<div class="list-btn"><button type="button" class="small-button" data-copy-audit="yes">Copiar desglose de Lista 5</button></div>'+
      '<details class="group-fold"><summary><strong>Ver compras del importe original cubierto</strong><span>'+shown.length+' · Abrir</span></summary><div class="group-items">'+
      shown.map(row=>itemHtml(row)).join("")+'</div></details>';
  } else {
    body=n===7?'<div class="note warning">Solo los fijos están presupuestados. Las compras nuevas se revisarán antes del cierre.</div>':
      n===6?(closed?'<div class="note">El aporte de Mimi quedó cubierto. El estado de sus pagos a la tarjeta se concilia por separado.</div>':'<div class="note warning">Hay apartados por confirmar. Las compras de Visa no se suman dos veces.</div>'):
      '<p>Listado histórico. El importe de arriba es el de su cierre original; no significa que deba pagarse de nuevo.</p>';
    const plus=shown.filter(r=>r.included!==false&&toCents(r.impact)>0);
    const minus=shown.filter(r=>r.included!==false&&toCents(r.impact)<0);
    const neutral=shown.filter(r=>r.included===false||toCents(r.impact)===0);
    body+=groupedCategories(plus,n===7?"Fijos previstos":"Gastos y apartados")+
      groupedCategories(minus,"Descuento por")+
      groupedCategories(neutral,n===7?"Compras por revisar · no sumadas":"Solo consulta · no se suma");
    if(!shown.length)body+='<p class="empty">No hay movimientos visibles con este filtro.</p>';
  }
  const period=list.period||CYCLES.find(c=>c.id===n)?.start||"";
  return '<details class="list-card" data-list="'+n+'" '+(opened?'open':'')+'><summary>'+
    '<span class="lc-main"><strong>Lista '+n+'</strong><small>'+escapeText(period)+' · '+escapeText(baseState)+'</small></span>'+
    '<span class="lc-money"><strong>'+euros(amount)+'</strong><small>'+escapeText(amountLabel)+'</small></span></summary>'+
    '<div class="list-detail">'+body+'</div></details>';
}
function renderLists(){
  const lists=[...state.data.lists].sort((a,b)=>listNum(b)-listNum(a));
  const pieces=lists.map(renderOneList).filter(Boolean);
  $("#listCount").textContent=pieces.length+" listas visibles · el total de una lista no cambia con el filtro";
  $("#listCards").innerHTML=pieces.join("")||'<p class="empty">No se encontraron compras para ese filtro.</p>';
}
function showScreen(view,listNumber=0){
  if(!state.data)return;
  state.screen=view;
  if(listNumber)state.openedList=listNumber;
  $("#summaryView").hidden=view!=="summary";
  $("#listsView").hidden=view!=="lists";
  $("#calendarView").hidden=view!=="calendar";
  $("#nav").querySelectorAll("button[data-view]").forEach(button=>{
    const active=button.dataset.view===view;
    button.classList.toggle("active",active);
    button.setAttribute("aria-pressed",String(active));
  });
  if(view==="lists")renderLists();
  if(view==="calendar")renderCalendar();
  window.scrollTo({top:0,behavior:"smooth"});
}
function calendarRows(day){
  const rows=[];
  state.data.lists.forEach(list=>{
    for(const r of allRowsFor(list))if(dateOf(r.date)===day)rows.push({...r,listNum:listNum(list)});
  });
  return rows;
}
function renderDay(){
  const node=$("#dayDetail"),day=state.day;
  const rows=calendarRows(day),cycle=cycleOf(day);
  const listNumbers=[...new Set(rows.map(r=>r.listNum))];
  const place=cycle?"Lista "+cycle.id:listNumbers.length?"Movimiento previo de Lista "+listNumbers.join(", "):"Sin lista registrada";
  let html='<h3>'+escapeText(dayLabel(day))+'</h3><p>'+escapeText(place)+
    ' · '+rows.length+' movimientos registrados</p>';
  const plus=rows.filter(r=>r.included!==false&&toCents(r.impact)>0);
  const minus=rows.filter(r=>r.included!==false&&toCents(r.impact)<0);
  const zero=rows.filter(r=>r.included===false||toCents(r.impact)===0);
  if(rows.some(pending))html+='<div class="note warning">Algunos importes son apartados previstos, no pagos confirmados.</div>';
  if(plus.length)html+='<div class="day-sub">'+(plus.some(r=>r.planned)?"Apartados previstos":"Gastos de este día")+'</div>'+plus.map(r=>itemHtml(r)).join("");
  if(minus.length)html+='<div class="day-sub">Descuento por</div>'+minus.map(r=>itemHtml(r)).join("");
  if(zero.length)html+='<div class="day-sub">Solo consulta · sin efecto en el total</div>'+zero.map(r=>itemHtml(r)).join("");
  if(!rows.length)html+='<p class="empty">No hay movimientos registrados con esta fecha.</p>';
  node.innerHTML=html;
}
function renderUndated(){
  const undated=[];
  const month=state.month;
  const m=month.split("-").map(Number);
  const last=iso(m[0],m[1],new Date(m[0],m[1],0).getDate());
  for(const list of state.data.lists){
    const c=CYCLES.find(x=>x.id===listNum(list));
    if(!c||c.start>last||c.end<month+"-01")continue;
    for(const row of allRowsFor(list))if(!dateOf(row.date))undated.push({...row,listNum:listNum(list)});
  }
  if(!undated.length){$("#undated").innerHTML="";return;}
  $("#undated").innerHTML='<details><summary>'+undated.length+
    ' movimientos sin día exacto · Abrir</summary><div class="undated-body"><p class="tiny-text">El registro original no contiene una fecha exacta para estos movimientos. No se inventó una.</p>'+
    undated.map(row=>itemHtml(row)).join("")+'</div></details>';
}
function renderCalendar(){
  const match=state.month.match(/^(\d{4})-(\d{2})$/);
  const y=+match[1],m=+match[2],n=new Date(y,m,0).getDate();
  $("#calMonth").textContent=MONTHS[m-1][0].toUpperCase()+MONTHS[m-1].slice(1)+" "+y;
  $("#calPrev").disabled=state.month<="2026-08";
  $("#calNext").disabled=state.month>="2026-12";
  const pads=(new Date(y,m-1,1).getDay()+6)%7;
  const cells=Array.from({length:pads},()=>'<span class="pad" aria-hidden="true"></span>');
  for(let d=1;d<=n;d++){
    const date=iso(y,m,d),r=calendarRows(date),cy=cycleOf(date);
    const cut=cy&&date===cy.end;
    const tag=cut?"Corte L"+cy.id:cy?"L"+cy.id:r.length?"Ajuste":"";
    const pressed=date===state.day;
    cells.push('<button type="button" data-day="'+date+'" class="'+(pressed?'selected ':'')+
      (!cy&&!r.length?'no-cycle':'')+'" aria-label="'+escapeText(dayLabel(date)+", "+r.length+
      " movimientos"+(cut?", fin de corte":""))+'" aria-pressed="'+pressed+'">'+
      '<span class="day-num">'+d+'</span><span class="day-tag '+(cut?'cut':'')+'">'+escapeText(tag)+
      (r.length?' · '+r.length:'')+'</span></button>');
  }
  $("#dayGrid").innerHTML=cells.join("");
  renderDay();renderUndated();
}
function moveMonth(change){
  const [y,m]=state.month.split("-").map(Number);
  const target=new Date(y,m-1+change,1);
  const isoMonth=iso(target.getFullYear(),target.getMonth()+1,1).slice(0,7);
  if(isoMonth<"2026-08"||isoMonth>"2026-12")return;
  state.month=isoMonth;
  const day=iso(target.getFullYear(),target.getMonth()+1,Math.min(new Date(target.getFullYear(),target.getMonth()+1,0).getDate(),8));
  state.day=day;
  renderCalendar();
}
function activate(data){
  if(!data||!Array.isArray(data.lists))throw Error("Archivo inválido");
  state.data=data;state.screen="summary";state.search="";state.payer="all";state.kind="all";state.category="all";state.openedList=0;
  state.month="2026-12";state.day=data.currentCycle?.period?.asOf||"2026-12-08";
  $("#gate").hidden=true;$("#app").hidden=false;
  $("#listSearch").value="";$("#whoPaid").value="all";$("#expenseType").value="all";renderPurchaseCategoryOptions();
  renderSummary();showScreen("summary");
}
async function unlock(){
  const btn=$("#unlock");btn.disabled=true;
  $("#gateStatus").textContent="Comprobando la red autorizada…";
  $("#gateStatus").classList.remove("error");
  try{
    const req=await fetch("/api/ledger",{method:"GET",cache:"no-store",credentials:"same-origin"});
    const data=await req.json();
    if(!req.ok)throw Error(data.error||"No se pudo abrir el archivo.");
    activate(data);
  }catch(error){
    $("#gateStatus").textContent=error.message||"Acceso no disponible.";
    $("#gateStatus").classList.add("error");
  }finally{btn.disabled=false;}
}
$("#unlock").addEventListener("click",unlock);
$("#showIP").addEventListener("click",async()=>{
  try{
    const request=await fetch("/api/my-ip",{cache:"no-store"});
    const r=await request.json();
    $("#gateStatus").textContent="IP pública de esta red: "+(r.ip||"no disponible")+".";
  }catch{$("#gateStatus").textContent="No se pudo consultar la IP de esta red.";}
});
$("#closeApp").addEventListener("click",()=>{
  state.data=null;$("#app").hidden=true;$("#gate").hidden=false;
  $("#gateStatus").textContent="Archivo cerrado.";window.scrollTo({top:0,behavior:"smooth"});
});
$("#nav").addEventListener("click",event=>{
  const btn=event.target.closest("button[data-view]");if(btn)showScreen(btn.dataset.view);
});
$("#copySummary").addEventListener("click",e=>copyText(message(),e.currentTarget,"#summaryCopyStatus"));
$("#openLists").addEventListener("click",()=>showScreen("lists",state.data?.currentCycle?7:6));
$("#summaryView").addEventListener("click",e=>{
  const btn=e.target.closest("button[data-open-list]");
  if(btn)showScreen("lists",Number(btn.dataset.openList));
});
$("#listSearch").addEventListener("input",e=>{state.search=norm(e.target.value.trim());renderLists();});
$("#whoPaid").addEventListener("change",e=>{state.payer=e.target.value;renderLists();});
$("#expenseType").addEventListener("change",e=>{state.kind=e.target.value;renderLists();});
$("#purchaseCategory").addEventListener("change",e=>{state.category=e.target.value;renderLists();});
$("#listCards").addEventListener("click",e=>{
  const btn=e.target.closest("button[data-copy-audit]");
  if(btn)copyText(messageAudit(),btn);
});
$("#listCards").addEventListener("toggle",e=>{
  if(e.target?.matches?.("details[data-list]")&&e.target.open)state.openedList=Number(e.target.dataset.list);
},true);
$("#calPrev").addEventListener("click",()=>moveMonth(-1));
$("#calNext").addEventListener("click",()=>moveMonth(1));
$("#dayGrid").addEventListener("click",e=>{
  const btn=e.target.closest("button[data-day]");if(!btn)return;
  state.day=btn.dataset.day;renderCalendar();
});
void unlock();
