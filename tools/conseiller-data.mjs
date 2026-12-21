// Prépare les données du conseiller IA « Tao » à partir de index.html.
// Usage : node tools/conseiller-data.mjs   (à relancer après toute modification des métiers, du calendrier ou des prix)
// Sortie : lib/conseiller-data.js (importé par functions/api/conseiller.js)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

/** lit une constante JS de index.html (même méthode que pages-metiers.mjs) */
function read(name) {
  const start = src.indexOf(`const ${name} = `);
  if (start < 0) throw new Error(`constante introuvable : ${name}`);
  const from = start + `const ${name} = `.length;
  const line = src.slice(from, src.indexOf("\n", from)).trim();
  let body;
  if (line.endsWith(";")) body = line.slice(0, -1);
  else {
    const end = src.slice(from).search(/\n[}\]];/);
    body = src.slice(from, from + end + 2);
  }
  return Function(`return (${body});`)();
}

const METIERS = read("METIERS"), SALAIRES = read("SALAIRES"), CAL = read("CAL"), OFFERS = read("OFFERS");
const info = (m, k) => (m.infos || []).find((i) => i[0] === k)?.[1] || "";

const sans = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const FICHES = {};
for (const [cle, m] of Object.entries(METIERS)) {
  const sal = (SALAIRES[cle] || [])[0]?.[0] || "";
  const chemins = (m.chemins || []).map((c) => c.nom + (c.sous ? " (" + c.sous + ")" : "")).join(" / ");
  FICHES[cle] = [cle, m.nom, m.resume || "", "études : " + (info(m, "Durée après le bac") || info(m, "Durée") || "?"), "diplômes : " + (info(m, "Diplômes") || "?"), "salaire de début : " + (sal || "?"), "chemins : " + chemins].join(" | ");
}
// mots-clés de chaque métier (nom sans accents) pour retrouver les fiches citées dans une question
const MOTS = Object.fromEntries(Object.entries(METIERS).map(([cle, m]) => [cle, sans(m.nom).replace(/[’'()]/g, " ").split(/[\s,/-]+/).filter((w) => w.length > 3)]));
const LISTE = Object.entries(METIERS).map(([cle, m]) => cle + "=" + m.nom).join(" ; ");
const CALENDRIER = CAL.map((c) => `${c[1]} : ${c[2]}`).join("\n");
const OFFRES = Object.values(OFFERS).map((o) => `${o.nom} (${String(o.prix).replace(".", ",")} €)`).join(", ");

const out = `// Fichier généré par tools/conseiller-data.mjs à partir de index.html : ne pas modifier à la main.
export const NB = ${Object.keys(METIERS).length};
export const LISTE = ${JSON.stringify(LISTE)};
export const FICHES = ${JSON.stringify(FICHES)};
export const MOTS = ${JSON.stringify(MOTS)};
export const CALENDRIER = ${JSON.stringify(CALENDRIER)};
export const OFFRES = ${JSON.stringify(OFFRES)};
`;
fs.mkdirSync(path.join(ROOT, "lib"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "lib/conseiller-data.js"), out);
console.log(`lib/conseiller-data.js : ${Object.keys(METIERS).length} métiers, ${out.length} caractères`);
