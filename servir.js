// Muestra la página en tu compu y la mantiene al día mientras agregás cosas a gustos/.
// Uso: node servir.js   y abrí http://localhost:8080 en el navegador.
// Cada vez que recargás la página, vuelve a armar la lista de gustos (no hace falta correr gustos.js).
const http = require("http");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const raiz = __dirname;
const puerto = Number(process.argv[2]) || 8080;
const tipos = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json", ".md": "text/plain; charset=utf-8", ".svg": "image/svg+xml",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".jfif": "image/jpeg", ".png": "image/png", ".gif": "image/gif",
  ".webp": "image/webp", ".avif": "image/avif", ".mp4": "video/mp4", ".webm": "video/webm",
  ".mp3": "audio/mpeg", ".ogg": "audio/ogg", ".wav": "audio/wav", ".m4a": "audio/mp4"
};

const servidor = http.createServer((req, res) => {
  let ruta;
  try { ruta = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { res.writeHead(400).end(); return; }
  if (ruta === "/") ruta = "/index.html";
  const archivo = path.join(raiz, path.normalize(ruta));
  // nada fuera de la carpeta ni ocultos (.git, .github...)
  if (!archivo.startsWith(raiz + path.sep) || path.relative(raiz, archivo).split(path.sep).some(p => p.startsWith("."))) { res.writeHead(403).end(); return; }

  if (ruta === "/gustos/lista.js") {
    try { execFileSync(process.execPath, [path.join(raiz, "gustos.js")], { stdio: "ignore" }); } catch (e) { console.error("No pude armar la lista de gustos:", e.message); }
  }

  fs.stat(archivo, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("No existe: " + ruta); return; }
    res.writeHead(200, { "Content-Type": tipos[path.extname(archivo).toLowerCase()] || "application/octet-stream", "Content-Length": st.size, "Cache-Control": "no-store" });
    fs.createReadStream(archivo).pipe(res);
  });
});

// si el puerto está ocupado (por ejemplo, ya la tenés abierta en otra ventana), prueba con el siguiente
let intento = puerto;
servidor.on("error", e => {
  if (e.code === "EADDRINUSE" && intento < puerto + 10) {
    console.log(`El puerto ${intento} está ocupado (¿ya está corriendo en otra ventana? Entonces http://localhost:${intento} ya anda). Pruebo con ${intento + 1}...`);
    servidor.listen(++intento, "127.0.0.1");
  } else { console.error("No pude arrancar:", e.message); process.exit(1); }
});
servidor.on("listening", () => {
  console.log(`Página en http://localhost:${intento}  (muro simulado: http://localhost:${intento}/?simular)`);
  console.log("Dejá esta ventana abierta. Para cortar: Ctrl+C");
});
servidor.listen(intento, "127.0.0.1");
