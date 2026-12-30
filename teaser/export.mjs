// Exporta el teaser fotograma a fotograma.
//
//   node teaser/export.mjs             → out/juanito-noha.mp4 y out/poster.png
//   node teaser/export.mjs --poster    → solo el póster (rápido, para probar textos y colores)
//   node teaser/export.mjs --hilos=2   → navegadores en paralelo (por defecto 3)
//
// Necesita ffmpeg y Playwright con Chromium (npm i -g playwright && npx playwright install chromium).
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const FPS = 30;
const AQUI = fileURLToPath(new URL(".", import.meta.url));
const SALIDA = join(AQUI, "out");
const VIDEO = join(SALIDA, "juanito-noha.mp4");
const POSTER = join(SALIDA, "poster.png");
const args = process.argv.slice(2);
const soloPoster = args.includes("--poster");
const HILOS = Math.max(1, Number(args.find((a) => a.startsWith("--hilos="))?.split("=")[1]) || 3);

let chromium;
try { ({ chromium } = createRequire(import.meta.url)("playwright")); }
catch { console.error("Falta Playwright: npm i -g playwright && npx playwright install chromium"); process.exit(1); }

/* Servidor local mínimo: entrega la página y recibe los fotogramas en bruto */
const TIPOS = { ".html": "text/html; charset=utf-8", ".woff2": "font/woff2", ".png": "image/png" };
const recibidos = new Map();
const servidor = createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://x");
  if (req.method === "POST" && pathname.startsWith("/fotograma/")) {
    const trozos = []; for await (const t of req) trozos.push(t);
    recibidos.get(Number(pathname.split("/")[2]))?.(Buffer.concat(trozos));
    return res.writeHead(204).end();
  }
  const ruta = normalize(join(AQUI, decodeURIComponent(pathname)));
  if (!ruta.startsWith(AQUI.endsWith(sep) ? AQUI : AQUI + sep)) return res.writeHead(403).end();
  try { const datos = await readFile(ruta); res.writeHead(200, { "content-type": TIPOS[extname(ruta)] ?? "application/octet-stream" }).end(datos); }
  catch { res.writeHead(404).end(); }
});
servidor.listen(0, "127.0.0.1");
await once(servidor, "listening");
const URL_PAGINA = `http://127.0.0.1:${servidor.address().port}/index.html?export`;

async function abrir() {
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  pagina.on("pageerror", (e) => { console.error("Error en la página:", e.message); process.exitCode = 1; });
  await pagina.goto(URL_PAGINA);
  await pagina.waitForFunction(() => window.teaser || document.getElementById("aviso").style.display === "block", null, { timeout: 60000 });
  if (!(await pagina.evaluate(() => !!window.teaser))) throw new Error("La página no pudo iniciar WebGL2");
  return { navegador, pagina };
}

await mkdir(SALIDA, { recursive: true });
const inicio = Date.now();
const equipo = await Promise.all(Array.from({ length: soloPoster ? 1 : HILOS }, abrir));
const info = await equipo[0].pagina.evaluate(() => ({ T: teaser.T, W: teaser.W, H: teaser.H, poster: teaser.poster, fibras: teaser.fibras }));

const png = await equipo[0].pagina.evaluate((t) => { teaser.dibujar(t); return document.getElementById("lienzo").toDataURL("image/png"); }, Math.round(info.poster * FPS) / FPS);
await writeFile(POSTER, Buffer.from(png.split(",")[1], "base64"));
console.log(`Póster: ${POSTER} (${info.fibras} fibras)`);

if (!soloPoster) {
  const total = Math.round(info.T * FPS);
  const ff = spawn("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y",
    "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${info.W}x${info.H}`, "-r", String(FPS), "-i", "-",
    "-vf", "vflip,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
    "-c:v", "libx264", "-profile:v", "high", "-preset", "slow", "-crf", "26", "-g", "60",
    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
    "-movflags", "+faststart", "-an", VIDEO], { stdio: ["pipe", "inherit", "inherit"] });
  const fin = once(ff, "close");

  let siguiente = 0, escritos = 0;
  const listos = new Map(), avisos = [];
  const avisar = () => avisos.splice(0).forEach((f) => f());
  const obrero = async ({ pagina }) => {
    while (siguiente < total) {
      if (siguiente - escritos > 40) { await new Promise((f) => avisos.push(f)); continue; }   // no acumular en memoria
      const i = siguiente++;
      const llegada = new Promise((f) => recibidos.set(i, f));
      await pagina.evaluate(async ([i, t]) => { teaser.dibujar(t); await fetch(`/fotograma/${i}`, { method: "POST", body: teaser.leer() }); }, [i, i / FPS]);
      listos.set(i, await llegada); recibidos.delete(i); avisar();
    }
  };
  const escritor = async () => {
    while (escritos < total) {
      if (!listos.has(escritos)) { await new Promise((f) => avisos.push(f)); continue; }
      const b = listos.get(escritos); listos.delete(escritos++);
      if (!ff.stdin.write(b)) await once(ff.stdin, "drain");
      avisar();
      if (escritos % 50 === 0) console.log(`${escritos}/${total} fotogramas · ${((Date.now() - inicio) / 1000).toFixed(0)} s`);
    }
    ff.stdin.end();
  };
  await Promise.all([escritor(), ...equipo.map(obrero)]);
  const [codigo] = await fin;
  if (codigo) { console.error(`ffmpeg terminó con código ${codigo}`); process.exitCode = 1; }
  else console.log(`Video: ${VIDEO} (${total} fotogramas, ${(total / FPS).toFixed(2)} s) en ${((Date.now() - inicio) / 1000).toFixed(0)} s`);
}

await Promise.all(equipo.map((e) => e.navegador.close()));
servidor.close();
