export default function handler(req,res){
 res.setHeader("Cache-Control","no-store, max-age=0");
 res.setHeader("X-Content-Type-Options","nosniff");
 if(req.method!=="GET")return res.status(405).json({error:"Método no permitido"});
 const forwarded=req.headers["x-forwarded-for"];
 const ip=(Array.isArray(forwarded)?forwarded[0]:(forwarded||"")).split(",")[0].trim();
 return res.status(200).json({ip:ip||null});
}
