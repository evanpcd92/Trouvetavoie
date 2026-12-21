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

const metiers = Object.entries(METIERS).map(([cle, m]) => {
  const sal = (SALAIRES[cle] || [])[0]?.[0] || "";
  const chemins = (m.chemins || []).map((c) => c.nom).join(" / ");
  return [cle, m.nom, info(m, "Durée après le bac") || info(m, "Durée"), sal, chemins].join(" | ");
}).join("\n");

const calendrier = CAL.map((c) => `${c[1]} : ${c[2]}`).join("\n");
const offres = Object.values(OFFERS).map((o) => `${o.nom} (${String(o.prix).replace(".", ",")} €) : ${o.items.join(" ; ")}`).join("\n");

const texte = `MÉTIERS DU SITE (${Object.keys(METIERS).length}) — format : clé | nom | durée d'études après le bac | salaire de début | chemins d'études
${metiers}

CALENDRIER PARCOURSUP 2027
${calendrier}

OFFRES PAYANTES DU SITE (paiement unique)
${offres}`;

const out = `// Fichier généré par tools/conseiller-data.mjs à partir de index.html : ne pas modifier à la main.
export const DONNEES = ${JSON.stringify(texte)};
`;
fs.mkdirSync(path.join(ROOT, "lib"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "lib/conseiller-data.js"), out);
console.log(`lib/conseiller-data.js : ${Object.keys(METIERS).length} métiers, ${texte.length} caractères`);
