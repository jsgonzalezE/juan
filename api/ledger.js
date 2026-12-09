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
    return res.status(200).json(parsed);
  } catch {
    return res.status(500).json({ error: "No se pudieron abrir las cuentas privadas." });
  }
}
