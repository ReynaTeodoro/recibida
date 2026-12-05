// Arma gustos/lista.js con todas las imágenes, gifs, videos y audios de la carpeta gustos/
// (y de sus subcarpetas, por ejemplo gustos/Raffer/).
// Uso: node gustos.js   (el commit y la publicación en GitHub lo corren solos)
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "gustos");
const ext = /\.(jpe?g|jfif|png|gif|webp|avif|svg|mp4|webm|mp3|ogg|wav|m4a)$/i;
const orden = (a, b) => a.localeCompare(b, "es", { numeric: true });
const visible = f => !f.startsWith(".");

const archivos = [];
for (const f of fs.readdirSync(dir).filter(visible).sort(orden)) {
  const p = path.join(dir, f);
  if (fs.statSync(p).isDirectory()) {
    for (const g of fs.readdirSync(p).filter(visible).sort(orden)) {
      if (ext.test(g) && fs.statSync(path.join(p, g)).isFile()) archivos.push("gustos/" + encodeURI(f) + "/" + encodeURI(g));
    }
  } else if (ext.test(f)) {
    archivos.push("gustos/" + encodeURI(f));
  }
}

const salida = "// Generado por gustos.js — no lo edites a mano.\nwindow.GUSTOS = " + JSON.stringify(archivos, null, 1) + ";\n";
fs.writeFileSync(path.join(dir, "lista.js"), salida);
console.log(archivos.length + " gustos en gustos/lista.js");
