// Arma gustos/lista.js con todas las imágenes y gifs de la carpeta gustos/.
// Uso: node gustos.js   (el commit y la publicación en GitHub lo corren solos)
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "gustos");
const ext = /\.(jpe?g|png|gif|webp|avif|svg)$/i;

const archivos = fs.readdirSync(dir)
  .filter(f => ext.test(f) && !f.startsWith("."))
  .sort((a, b) => a.localeCompare(b, "es", { numeric: true }))
  .map(f => "gustos/" + encodeURI(f));

const salida = "// Generado por gustos.js — no lo edites a mano.\nwindow.GUSTOS = " + JSON.stringify(archivos, null, 1) + ";\n";
fs.writeFileSync(path.join(dir, "lista.js"), salida);
console.log(archivos.length + " gustos en gustos/lista.js");
