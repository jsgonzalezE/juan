const $=s=>document.querySelector(s);
const state={data:null,tab:"lists"};
const text=s=>String(s??"");
const escapeHTML=s=>text(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>typeof n==="number"?(n<0?"−":"")+"$"+Math.abs(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}):"—";
const tag=(s)=>{const low=text(s).toLowerCase();const pending=/pendiente|provisional|revisi|sin aprobar|estimad|falta/.test(low);const ok=/confirmad|cubiert|pagad|incluid/.test(low);return '<span class="tag '+(pending?'pending':ok?'ok':'')+'">'+escapeHTML(s||"Por revisar")+'</span>';};
function rowsHTML(rows){
 if(!rows?.length)return '<p class="empty">No hay movimientos documentados en esta sección.</p>';
 return '<div class="table-wrap"><table class="ledger"><thead><tr><th>Fecha</th><th>Compra / detalle</th><th>Pagó</th><th>Importe</th><th>Parte de Mimi</th></tr></thead><tbody>'+rows.map(r=>'<tr><td>'+escapeHTML(r.date||"—")+'</td><td><b>'+escapeHTML(r.name)+'</b><br><small>'+tag(r.status||"Clasificado")+' '+escapeHTML(r.note||"")+'</small></td><td>'+escapeHTML(r.payer||"—")+'</td><td class="money">'+fmt(r.full)+'</td><td class="money '+(r.impact<0?'negative':'')+'">'+fmt(r.impact)+'</td></tr>').join('')+'</tbody></table></div>';
}
function panel(title,sub,amount,rows,note,isOpen){
return '<details class="panel" '+(isOpen?'open':'')+'><summary><div class="panel-header"><strong>'+escapeHTML(title)+'</strong><span>'+escapeHTML(sub||"")+'</span></div><div class="panel-amt">'+fmt(amount)+'<small>efecto en saldo de Mimi</small></div></summary><div class="panel-body">'+(note?'<div class="callout '+(/revisi|provisional|sin aprobar/i.test(note)?'warn':'')+'">'+escapeHTML(note)+'</div>':'')+rowsHTML(rows)+'</div></details>';
}
function listView(query){
 const lists=state.data.lists||[];
 return lists.map((l,i)=>{
 const items=[...(l.rows||[])];
 const matching=query?items.filter(r=>[r.name,r.date,r.payer,r.category,r.note,r.status].some(x=>text(x).toLowerCase().includes(query))):items;
 if(query&&!matching.length&&!text(l.label).toLowerCase().includes(query))return "";
 let note=(l.note||"")+(l.adjustmentNote?" | Ajuste separado: "+l.adjustmentNote:"");
 return panel(l.label,l.period+" · "+(l.state||""),l.total,matching,note,!query&&i===lists.length-1||Boolean(query))+'<div class="copy-row"><button class="subtle" type="button" data-copy-list="'+i+'">Copiar '+escapeHTML(l.label)+' completa para WhatsApp</button></div>';
 }).join('')||'<p class="empty">No encontré compras con ese texto.</p>';
}
function memberView(member,query){
 const lists=state.data.lists||[];
 let count=0;
 let out='<h2>Pagó '+escapeHTML(member)+'</h2><p class="member-note">Cada renglón muestra el importe original y el efecto en el saldo de Mimi. Las compras personales no generan deuda compartida.</p>';
 for(const l of lists){
 const relevant=(l.rows||[]).filter(r=>r.payer===member&&(!query||[r.name,r.date,r.category,r.note,r.status].some(x=>text(x).toLowerCase().includes(query))));
 if(!relevant.length)continue;
 count+=relevant.length;
 let sum=relevant.filter(r=>r.included!==false).reduce((a,r)=>a+(typeof r.impact==="number"?r.impact:0),0);
 out+=panel(l.label+" · "+member,relevant.length+" movimientos",Number(sum.toFixed(2)),relevant,l.state||"",Boolean(query));
 }
 $("#viewInfo").textContent=count+" movimientos";
 return count?out:'<p class="empty">No encontré movimientos con ese filtro.</p>';
}
function render(){
 const d=state.data;if(!d)return;
 const q=$("#search").value.trim().toLowerCase();
 $(".tabs").querySelectorAll("button").forEach(b=>{b.classList.toggle("active",b.dataset.tab===state.tab);});
 $("#content").innerHTML=state.tab==="lists"?listView(q):memberView(state.tab==="mimi"?"Mimi":"Juan",q);
 if(state.tab==="lists")$("#viewInfo").textContent=d.lists.length+" listas";
}
function whatsAppText(){const d=state.data,s=d.summary||{};const lines=["*CUENTAS DE JUAN Y MIMI*","Resumen privado del corte 8 de diciembre de 2026","","Deuda anterior tras Zelle recibido: "+fmt(s.oldDue),"Lista 6 provisional: "+fmt(s.list6),"Total provisional, sin ajuste Lista 5: "+fmt(s.combined),"","*ESTADO DE LISTAS*"];for(const l of d.lists){lines.push(l.label+": "+fmt(l.total)+" — "+l.state);}lines.push("","Lista 5: importe original cubierto. Ajuste privado +$199.87 pendiente de aprobación.","Renta, línea y Visa de Lista 6 siguen provisionales.","","Este mensaje es un resumen, no una solicitud de pago. Los detalles están dentro del archivo privado.");return lines.join("\n");}
function metric(label,value,note){return '<article class="metric"><small>'+escapeHTML(label)+'</small><strong>'+fmt(value)+'</strong><em>'+escapeHTML(note||"")+'</em></article>';}
function openVault(d){
 state.data=d;
 $("#login").hidden=true;$("#vault").hidden=false;
 const s=d.summary||{};
 $("#metrics").innerHTML=metric("Pendiente anterior",s.oldDue,"Tras el Zelle ya recibido")+metric("Lista 6",s.list6,"Todavía provisional")+metric("Total sin ajustes sin aprobar",s.combined,"No es un aviso de cobro");
 render();
}
async function openArchive() {
  const button = $("#openArchive");
  if (button) button.disabled = true;
  $("#msg").classList.remove("error");
  $("#msg").textContent = "Comprobando que estés en el Wi-Fi de casa…";
  try {
    const response = await fetch("/api/ledger", {
      method: "GET",
      cache: "no-store",
      credentials: "same-origin"
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Acceso no permitido.");
    openVault(result);
  } catch (error) {
    $("#msg").classList.add("error");
    $("#msg").textContent = error.message || "No se pudo abrir la lista.";
  } finally {
    if (button) button.disabled = false;
  }
}

$("#openArchive").addEventListener("click", openArchive);
void openArchive();
$("#myIP").addEventListener("click",async()=>{try{const r=await fetch("/api/my-ip",{cache:"no-store"});const d=await r.json();$("#msg").textContent="La IP pública de esta red es: "+(d.ip||"no disponible")+". Debe estar autorizada en el servidor."; }catch{$("#msg").textContent="No se pudo consultar la IP.";}});
$("#lock").addEventListener("click",()=>{state.data=null;$("#content").replaceChildren();$("#metrics").replaceChildren();$("#vault").hidden=true;$("#login").hidden=false;$("#search").value="";$("#msg").textContent="Archivo cerrado. Puedes abrirlo otra vez desde la red autorizada.";window.scrollTo({top:0,behavior:"smooth"});});
$(".tabs").addEventListener("click",e=>{const b=e.target.closest("button[data-tab]");if(b){state.tab=b.dataset.tab;render();}});
$("#search").addEventListener("input",render);

$("#copyWhats").addEventListener("click",async()=>{const s=whatsAppText();try{await navigator.clipboard.writeText(s);$("#copyWhats").textContent="Resumen copiado";}catch{$("#copyWhats").textContent="No se pudo copiar";}});

function listMessage(l){
  const out=["*"+l.label+"*","Período: "+l.period,"Estado: "+l.state,"Saldo de esta lista: "+fmt(l.total),"","*Movimientos incluidos*"];
  for(const r of l.rows.filter(x=>x.included!==false)){
    out.push((r.date||"Sin fecha")+" · Pagó "+r.payer+" · "+r.name+" · "+fmt(r.impact)+" para Mimi"+(typeof r.full==="number"?" (compra "+fmt(r.full)+")":""));
  }
  const pending=l.rows.filter(x=>x.included===false);
  if(pending.length){
    out.push("","*AJUSTES SIN APROBAR · NO INCLUIDOS EN LA DEUDA*");
    for(const r of pending)out.push((r.date||"")+". "+r.name+" · "+fmt(r.impact)+" · "+r.status);
  }
  out.push("","Documento de revisión, no una solicitud de pago.");
  return out.join("\n");
}
$("#content").addEventListener("click",async e=>{
  const b=e.target.closest("button[data-copy-list]");
  if(!b)return;
  const index=Number(b.dataset.copyList);
  const l=state.data?.lists?.[index];
  if(!l)return;
  try{await navigator.clipboard.writeText(listMessage(l));b.textContent="Lista copiada para WhatsApp";}catch{b.textContent="No se pudo copiar";}
});
