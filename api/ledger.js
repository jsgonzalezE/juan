import { createHash, timingSafeEqual } from "node:crypto";
import { gunzipSync, brotliDecompressSync } from "node:zlib";
function clientIP(req){
 const v = req.headers["x-forwarded-for"];
 return (Array.isArray(v) ? v[0] : (v || "")).split(",")[0].trim();
}
function safeEqual(a,b){
 if(a.length!==b.length)return false;
 return timingSafeEqual(Buffer.from(a,"utf8"),Buffer.from(b,"utf8"));
}
export default async function handler(req,res){
 res.setHeader("Cache-Control","private, no-store, max-age=0");
 res.setHeader("X-Content-Type-Options","nosniff");
 res.setHeader("Content-Security-Policy","default-src 'none'");
 res.setHeader("Vary","*");
 if(req.url?.startsWith("/api/my-ip")){
   if(req.method!=="GET") return res.status(405).json({error:"Método no permitido"});
   return res.status(200).json({ip:clientIP(req),note:"IP pública vista por Vercel. No se guardan datos aquí."});
 }
 if(req.method!=="POST")return res.status(405).json({error:"Método no permitido"});
 const home=(process.env.HOME_IP||"").trim();
 const hash=(process.env.ACCESS_HASH||"").trim().toLowerCase();
 const dataAvailable=!!(process.env.LEDGER_DATA_BR||process.env.LEDGER_DATA_GZ||process.env.LEDGER_DATA);
 if(!home||!hash||!dataAvailable){
   return res.status(503).json({error:"El archivo privado todavía no está habilitado. Falta configurar la IP de casa o los datos."});
 }
 if(clientIP(req)!==home){
   return res.status(403).json({error:"Acceso disponible solamente desde la red Wi-Fi autorizada de casa."});
 }
 const body=typeof req.body==="object"&&req.body!==null?req.body:{};
 const code=typeof body.code==="string"?body.code:"";
 if(!code||code.length>256) return res.status(401).json({error:"Código de acceso no válido."});
 const received=createHash("sha256").update(code,"utf8").digest("hex");
 if(!safeEqual(received,hash))return res.status(401).json({error:"Código de acceso no válido."});
 try {
   const data=process.env.LEDGER_DATA_BR?brotliDecompressSync(Buffer.from(process.env.LEDGER_DATA_BR,"base64")).toString("utf8"):(process.env.LEDGER_DATA_GZ?gunzipSync(Buffer.from(process.env.LEDGER_DATA_GZ,"base64")).toString("utf8"):(process.env.LEDGER_DATA||""));
   const parsed=JSON.parse(data);
   if(!parsed||!Array.isArray(parsed.lists))throw Error("data");
   for(const list of parsed.lists){if(!Array.isArray(list.rows))throw Error("rows");list.rows=list.rows.map(r=>Array.isArray(r)?{date:r[0],name:r[1],payer:r[2],full:r[3],impact:r[4],status:r[5],category:r[6],note:r[7],included:r[8]}:r);}
   return res.status(200).json(parsed);
 }catch{
   return res.status(500).json({error:"No se pudieron abrir las cuentas privadas."});
 }
}
