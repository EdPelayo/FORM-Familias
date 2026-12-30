// Compara cada familia (Categoria/Familia.rfa) con catalogo.json y sube la versión de las que han cambiado.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const repository = process.env.GITHUB_REPOSITORY || "EdPelayo/FORM-Familias";
const catalogPath = "catalogo.json";
const families = JSON.parse(fs.readFileSync(catalogPath, "utf8").replace(/^\uFEFF/, "")).families;
const errors = [];
const changes = [];

for (const file of git("-c", "core.quotePath=false", "ls-files", "-z").split("\0")) {
  if (!/\.rfa$/i.test(file) || /\.\d{4}\.rfa$/i.test(file)) continue; // .0001.rfa: copias de seguridad de Revit
  const match = /^([\w-]+)\/([\w-]+)\.rfa$/.exec(file);
  if (!match) {
    errors.push(`${file}: debe estar en una carpeta de categoría y su nombre no puede llevar espacios ni paréntesis.`);
    continue;
  }
  const content = fs.readFileSync(file);
  if (content.subarray(0, 4).toString("hex") !== "d0cf11e0") {
    errors.push(`${file}: no parece un archivo de Revit.`);
    continue;
  }
  const [, category, name] = match;
  const sha256 = crypto.createHash("sha256").update(content).digest("hex");
  const entry = families.find((f) => f.name.toLowerCase() === name.toLowerCase());
  if (entry && entry.sha256 === sha256) continue;

  const [major, minor] = entry ? entry.version.split(".").map(Number) : [0, 0];
  const updated = {
    name, category,
    version: `${major}.${(minor || 0) + 1}.0`,
    // Con el commit en la dirección, el archivo y su huella coinciden siempre.
    file: `https://raw.githubusercontent.com/${repository}/${git("rev-parse", "HEAD")}/${file}`,
    sha256,
  };
  if (entry) Object.assign(entry, updated);
  else families.push(updated);
  changes.push(`${name} ${updated.version}`);
}

if (errors.length) {
  errors.forEach((e) => console.log(`::error::${e}`));
  process.exit(1); // No se publica nada hasta corregirlo.
}
if (changes.length) fs.writeFileSync(catalogPath, JSON.stringify({ families }, null, 2) + "\n");
console.log(changes.length ? `Publicado: ${changes.join(", ")}` : "Ninguna familia ha cambiado.");
