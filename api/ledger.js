import { gunzipSync, brotliDecompressSync } from "node:zlib";

function clientIP(req) {
  const header = req.headers["x-forwarded-for"];
  return (Array.isArray(header) ? header[0] : (header || "")).split(",")[0].trim();
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Content-Security-Policy", "default-src 'none'");
  res.setHeader("Vary", "*");

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Método no permitido." });
  }

  const homeIP = (process.env.HOME_IP || "").trim();
  const dataAvailable = Boolean(
    process.env.LEDGER_DATA_BR || process.env.LEDGER_DATA_GZ || process.env.LEDGER_DATA
  );

  // Cerrado por defecto: jamás entregar el archivo si falta la IP autorizada.
  if (!homeIP || !dataAvailable) {
    return res.status(503).json({
      error: "El archivo está cerrado hasta autorizar la IP pública del Wi-Fi de casa."
    });
  }

  if (clientIP(req) !== homeIP) {
    return res.status(403).json({
      error: "Solo se puede consultar desde el Wi-Fi de casa autorizado."
    });
  }

  try {
    const data = process.env.LEDGER_DATA_BR
      ? brotliDecompressSync(Buffer.from(process.env.LEDGER_DATA_BR, "base64")).toString("utf8")
      : process.env.LEDGER_DATA_GZ
        ? gunzipSync(Buffer.from(process.env.LEDGER_DATA_GZ, "base64")).toString("utf8")
        : process.env.LEDGER_DATA || "";

    const parsed = JSON.parse(data);
    if (!parsed || !Array.isArray(parsed.lists)) throw new Error("Datos inválidos");

    for (const list of parsed.lists) {
      if (!Array.isArray(list.rows)) throw new Error("Lista inválida");
      list.rows = list.rows.map(row => Array.isArray(row) ? {
        date: row[0],
        name: row[1],
        payer: row[2],
        full: row[3],
        impact: row[4],
        status: row[5],
        category: row[6],
        note: row[7],
        included: row[8]
      } : row);
    }

    // La corrección aprobada está en una variable cifrada de Vercel,
    // no en el repositorio público ni en las compras originales.
    const adjustmentText = process.env.LIST5_ADJUSTMENT_APPROVED;
    if (adjustmentText) {
      const adjustment = Number(adjustmentText);
      const toCents = amount => Math.round(Number(amount || 0) * 100);
      if (!Number.isFinite(adjustment) || adjustment <= 0) {
        throw new Error("Ajuste aprobado inválido");
      }
      const adjustmentCents = toCents(adjustment);
      const list5 = parsed.lists.find(list => list.label === "Lista 5");
      const summary = parsed.summary;
      if (!list5 || !summary || !Number.isFinite(summary.oldDue) || !Number.isFinite(summary.combined)) {
        throw new Error("Faltan importes de conciliación");
      }
      const originalTotalCents = toCents(list5.total);
      const previousDueCents = toCents(summary.oldDue);
      const combinedCents = toCents(summary.combined);
      const adjustmentRows = list5.rows.filter(row => row.included === false);
      const classifiedCents = adjustmentRows.reduce((sum,row) => sum + toCents(row.impact),0);

      // Si las filas coinciden con el ajuste aprobado, incorporarlas una a una.
      // Si no, conservar las clasificaciones y registrar el ajuste consolidado
      // sin modificar arbitrariamente el importe de ninguna compra.
      if (adjustmentRows.length > 0 && classifiedCents === adjustmentCents) {
        for (const row of adjustmentRows) {
          row.included = true;
          row.adjustmentApproved = true;
          if (/sin aprobar|por aprobar|pendiente de aprobaci[oó]n/i.test(row.status || "")) {
            row.status = "Ajuste incorporado; pendiente de pago";
          }
        }
        list5.adjustmentReconciled = true;
      } else {
        list5.rows.push({
          date: "25/11/26",
          name: "Ajuste aprobado de compras de la Lista 5",
          payer: "Juan y Mimi",
          full: null,
          impact: adjustmentCents / 100,
          category: "Ajuste de conciliación",
          status: "Incorporado; pendiente de pago",
          note: "El detalle de compras originales permanece separado para comprobación.",
          included: true,
          adjustmentApproved: true
        });
        list5.adjustmentReconciled = false;
      }

      list5.originalCoveredTotal = originalTotalCents / 100;
      list5.approvedAdjustment = adjustmentCents / 100;
      list5.currentOutstanding = adjustmentCents / 100;
      list5.total = (originalTotalCents + adjustmentCents) / 100;
      list5.state = "Lista corregida · original cubierto · ajuste pendiente";
      list5.note = "El importe original ya quedó cubierto; únicamente el ajuste aprobado sigue pendiente de pago.";
      list5.adjustmentNote = "";

      summary.previousListsPending = previousDueCents / 100;
      summary.oldDue = (previousDueCents + adjustmentCents) / 100;
      summary.combined = (combinedCents + adjustmentCents) / 100;
      summary.list5PossibleAdjustment = 0;
      summary.list5ApprovedAdjustment = adjustmentCents / 100;
      summary.lastReconciliation = "Ajuste Lista 5 aprobado; Lista 6 sigue provisional";

      // Desglose detallado privado: no aparece en el repositorio público.
      // Nunca supone otro cargo adicional sobre el ajuste ya incorporado.
      if (process.env.LIST5_AUDIT_DETAIL) {
        const audit = JSON.parse(process.env.LIST5_AUDIT_DETAIL);
        if (audit.version !== 1 || !Array.isArray(audit.rows) || audit.rows.length !== 41) {
          throw new Error("La conciliación no tiene los 41 movimientos");
        }
        const values = audit.rows.map(row => {
          if (!row || !["Juan", "Mimi"].includes(row.payer) ||
              typeof row.name !== "string" || typeof row.category !== "string" ||
              typeof row.full !== "number" || typeof row.impact !== "number" ||
              typeof row.classification !== "string") {
            throw new Error("Movimiento de conciliación inválido");
          }
          return {...row};
        });
        const groupSum = predicate => values.filter(predicate)
          .reduce((total,row) => total + toCents(row.impact),0);
        const juanCompartido = groupSum(row => row.payer === "Juan" && row.classification === "Compartido 50/50");
        const juanPersonalMimi = groupSum(row => row.payer === "Juan" && row.classification !== "Compartido 50/50");
        const descuentoMimi = groupSum(row => row.payer === "Mimi" && row.classification === "Compartido 50/50");
        const personalMimi = groupSum(row => row.payer === "Mimi" && row.classification !== "Compartido 50/50");
        const sum = juanCompartido + juanPersonalMimi + descuentoMimi + personalMimi;
        if (sum !== adjustmentCents || juanCompartido <= 0 || juanPersonalMimi <= 0 ||
            descuentoMimi >= 0 || personalMimi !== 0) {
          throw new Error("El detalle no coincide con el ajuste aprobado");
        }
        list5.adjustmentAudit = {
          source: audit.source,
          period: audit.period,
          rows: values,
          subtotals: {
            juanShared: juanCompartido / 100,
            juanPaidMimiPersonal: juanPersonalMimi / 100,
            mimiSharedDiscount: descuentoMimi / 100,
            mimiPersonalExcluded: 0,
            approvedNet: sum / 100
          }
        };
      }
    }
    // Presentación corta del corte, almacenada solo en variables cifradas de Vercel.
    // El navegador recibe estos importes únicamente tras pasar la comprobación de IP.
    if (process.env.CURRENT_CUT_VIEW) {
      const view = JSON.parse(process.env.CURRENT_CUT_VIEW);
      if (view.version !== 1 || !Array.isArray(view.charges) || !Array.isArray(view.discounts) ||
          view.charges.length === 0 || view.discounts.length === 0) {
        throw new Error("Presentación de corte inválida");
      }
      const validateRows = rows => {
        for (const row of rows) {
          if (!row || typeof row.name !== "string" || !Number.isFinite(row.amount) ||
              row.amount < 0 || row.name.length === 0) throw new Error("Categoría inválida");
        }
        return rows.reduce((sum,row) => sum + Math.round(row.amount*100),0);
      };
      const charges = validateRows(view.charges);
      const discounts = validateRows(view.discounts);
      const recentList = parsed.lists.find(list=>list.label==="Lista 6");
      if (!recentList || charges-discounts !== Math.round(recentList.total*100)) {
        throw new Error("Los totales del corte no coinciden");
      }
      parsed.currentCut = view;
    }

    // Estado del nuevo corte: información privada y separada del archivo histórico.
    if (process.env.LIST7_STATE) {
      const next=JSON.parse(process.env.LIST7_STATE);
      const l5=parsed.lists.find(l=>l.label==="Lista 5");
      const l6=parsed.lists.find(l=>l.label==="Lista 6");
      const summary=parsed.summary;
      const cent=n=>Math.round(n*100);
      if(next.version!==1 || !l5 || !l6 || !summary ||
          !Array.isArray(next.fixed) || !Array.isArray(next.rows) || !next.closing ||
          !Number.isFinite(l5.approvedAdjustment) || !Number.isFinite(summary.previousListsPending) ||
          !next.period || typeof next.period.label!=="string" || parsed.lists.some(l=>l.label==="Lista 7")) {
        throw Error("Estado de corte inválido");
      }
      const validRow=row=>row && typeof row.name==="string" && typeof row.date==="string" &&
        typeof row.payer==="string" && Number.isFinite(row.full) && Number.isFinite(row.impact);
      if(![...next.fixed,...next.rows].every(validRow) ||
         !next.fixed.every(r=>r.planned===true && r.included===true && r.impact>=0) ||
         !next.rows.every(r=>r.included===false && r.impact===0)) throw Error("Movimientos inválidos");
      const previousTotal=cent(l6.total)+cent(l5.approvedAdjustment);
      const payment=cent(next.closing.payment),credit=cent(next.closing.credit);
      if(!Number.isFinite(payment)||!Number.isFinite(credit)||payment-previousTotal!==credit||
         credit<0||!Number.isFinite(next.closing.vacuumPayment)||next.closing.vacuumPayment<0) {
        throw Error("El cierre no coincide con el abono");
      }
      const fixedTotal=next.fixed.reduce((n,r)=>n+cent(r.impact),0)/100;
      const closure={...next.closing,previousTotal:previousTotal/100,list6Total:l6.total,list5Adjustment:l5.approvedAdjustment};
      l5.currentOutstanding=0;
      l5.state="Cerrada · ajuste cubierto";
      l5.note="El ajuste aprobado quedó cubierto por el abono del corte siguiente. No se cobra otra vez.";
      l6.currentOutstanding=0;
      l6.state="Cerrada para Mimi · parte recibida";
      l6.note="El importe del corte quedó cubierto con la transferencia recibida. Esto no significa que la tarjeta se haya liquidado.";
      l6.rows=l6.rows.map(row=>{
        const name=String(row.name||"").toLowerCase();
        if(/renta.*diciembre|diciembre.*renta/.test(name) && row.impact>0){
          return {...row,full:next.closing.rentPaid,status:"Pago de renta confirmado; parte de Mimi cubierta",note:"Pago bancario registrado "+next.closing.rentDate+"; ya incluido en el corte."};
        }
        if(/at&t|l[ií]neas.*diciembre/.test(name) && row.impact>0){
          return {...row,full:next.closing.attPaid,status:"Pago de línea registrado; parte de Mimi cubierta",note:"Cargo registrado "+next.closing.attDate+"; se conserva el reparto acordado, sin cobrar dos veces."};
        }
        if(/visa/.test(name)&&row.impact>0&&/presupuest|apartado|primer/.test(name+" "+String(row.status||"").toLowerCase())){
          return {...row,status:"Apartado cubierto por Mimi; pago de tarjeta por conciliar",note:"La parte de Mimi se recibió; no demuestra que la tarjeta esté pagada."};
        }
        return row;
      });
      summary.closedCut=closure;
      summary.historicalCombinedBeforePayment=summary.combined;
      summary.oldDue=summary.previousListsPending;
      summary.creditForMimi=credit/100;
      summary.projectedCurrentFixed=fixedTotal;
      summary.combined=(cent(summary.previousListsPending)+cent(fixedTotal)-credit)/100;
      summary.combinedIsProjection=true;
      parsed.currentCycle={period:next.period,closing:closure,fixed:next.fixed,rows:next.rows,fixedTotal,exclusions:next.exclusions};
      parsed.lists.push({label:"Lista 7",period:next.period.label,state:"Abierta · fijos previstos y compras por revisar",total:fixedTotal,rows:[...next.fixed,...next.rows],note:"Fijos presupuestados; compras nuevas aún sin reparto. No es un cobro definitivo."});
    }
    return res.status(200).json(parsed);
  } catch {
    return res.status(500).json({ error: "No se pudieron abrir las cuentas privadas." });
  }
}
