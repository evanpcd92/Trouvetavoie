// Ajoute un lot de nouveaux métiers dans tout le site : node tools/ajouter-metiers.mjs tools/lots/lot1.mjs
// Un fichier de lot exporte `LOT` : une liste d'objets (voir tools/lots/README.md pour le format).
// Remplit : METIERS, EXTRA, PSUP, SALAIRES, ALIAS, DOM_BASE, quiz (SPE, FOLLOW, Q), MIN_ANS, PSQ / PS_NONE, LMET,
// alertes, matieres-data.mjs, icônes (site + vidéos), tiktok/metiers.json, ordre des vidéos.
// Ensuite : node tools/matieres.mjs && node tools/pages-metiers.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = new URL("..", import.meta.url).pathname;
const F = path.join(ROOT, "index.html");
const lotPath = path.resolve(process.argv[2]);
const { LOT } = await import(lotPath);
let h = fs.readFileSync(F, "utf8");

const fail = (m) => { console.error("ERREUR : " + m); process.exit(1); };
const J = (x) => JSON.stringify(x);
const sq = (s) => "'" + String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'";
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/** insère `txt` juste avant la fermeture `\n};` du bloc qui commence par `start` */
function beforeClose(start, txt) {
  const i = h.indexOf(start);
  if (i < 0) fail("bloc introuvable : " + start);
  const j = h.indexOf("\n};", i);
  h = h.slice(0, j) + "\n" + txt + h.slice(j);
}
/** remplace la fin `};` d'une ligne `const X = {...};` (une seule ligne) */
function appendOneLine(name, txt) {
  const re = new RegExp("^(const " + name + " = \\{.*)\\};$", "m");
  if (!re.test(h)) fail("ligne introuvable : " + name);
  h = h.replace(re, (_, a) => a + txt + "};");
}
/** ajoute k:w dans chaque option du quiz dont le libellé est exactement `label` */
function weight(label, k, w) {
  const pat = "['" + label + "',{";
  let n = 0, i = h.indexOf(pat);
  while (i >= 0) { const at = i + pat.length; h = h.slice(0, at) + k + ":" + w + "," + h.slice(at); n++; i = h.indexOf(pat, at); }
  if (!n) fail(`option du quiz introuvable : « ${label} » (${k})`);
}

const existing = new Set([...h.slice(h.indexOf("const METIERS = {"), h.indexOf("const EXTRA = {")).matchAll(/\n {2}([a-z0-9]+):\{"nom"/g)].map((m) => m[1]));
const aliasLine = h.match(/^const ALIAS = \{.*\};$/m)[0];
const psqKeys = new Set([...h.slice(h.indexOf("const PSQ = {"), h.indexOf("const PS_NONE")).matchAll(/\n\s+([a-z0-9]+):\[/g)].map((m) => m[1]));
const psNone = h.match(/^const PS_NONE = \{.*\};$/m)[0];

for (const m of LOT) {
  const k = m.k;
  if (!/^[a-z0-9]+$/.test(k)) fail("clé invalide " + k);
  if (existing.has(k)) fail("le métier existe déjà : " + k);
  for (const f of ["nom", "formation", "resume", "infos", "chemins", "m", "c", "psup", "sal", "alias", "dom", "follow", "w", "minAns", "lmet", "emoji", "mat", "lycee"]) if (m[f] === undefined) fail(`${k} : champ manquant ${f}`);
  if (m.chemins.length !== 3 || m.c.length !== 3 || m.sal.length !== 3 || m.mat.length !== 3 || m.lycee.length !== 3 || m.psup.length !== 3) fail(k + " : il faut 3 chemins partout");

  // fiche
  beforeClose("const METIERS = {", `  ${k}:${J({ nom: m.nom, formation: m.formation, resume: m.resume, infos: m.infos, sources: m.sources || "Onisep", chemins: m.chemins })},`);
  beforeClose("const EXTRA = {", `  ${k}:${J({ m: m.m, c: m.c })},`);
  appendOneLine("PSUP", `, ${J(k)}: ${J(m.psup)}`);
  appendOneLine("SALAIRES", `, ${J(k)}: ${J(m.sal)}`);
  // recherche
  const al = [...new Set([norm(m.nom), ...m.alias.map(norm)])].filter((a) => !aliasLine.includes("'" + a + "':"));
  appendOneLine("ALIAS", al.map((a) => `,${sq(a)}:${sq(k)}`).join(""));
  // univers
  for (const [d, w] of Object.entries(m.dom)) {
    const re = new RegExp("(^const DOM_BASE = \\{.*?\\b" + d + ":\\{)", "m");
    if (!re.test(h)) fail("univers inconnu " + d);
    h = h.replace(re, `$1${k}:${w},`);
  }
  // question de suivi de l'univers : nouvelle option qui pointe vers ce métier
  {
    const [d, label] = m.follow;
    const re = new RegExp("^(  " + d + ":\\{q:'.*)\\]\\}(,?)$", "m");
    if (!re.test(h)) fail("question de suivi introuvable " + d);
    h = h.replace(re, (_, a, c) => `${a},[${sq(label)},{${k}:5}]]}${c}`);
  }
  // poids dans les autres questions
  for (const [label, w] of Object.entries(m.w)) weight(label, k, w);
  h = h.replace(/^const MIN_ANS = \{/m, `const MIN_ANS = {${k}:${m.minAns},`);
  // Parcoursup : nouvelle formation
  if (m.psq && !psqKeys.has(m.formation)) { h = h.replace(/^const PSQ = \{\n/m, `const PSQ = {\n  ${m.formation}:${J(m.psq)},\n`); psqKeys.add(m.formation); }
  if (m.psnone && !psNone.includes(m.formation + ":")) h = h.replace(/^const PS_NONE = \{/m, `const PS_NONE = {${m.formation}:${sq(m.psnone)},`);
  // lettres de motivation
  h = h.replace(/^const LMET = \{\n/m, `const LMET = {\n  ${k}:${J(m.lmet)},\n`);
  // point d'attention
  if (m.alerte) h = h.replace(/^(function alertes\(k,c,a\)\{\n(?:.*\n)*?)(  if\(k===)/m, `$1  if(k===${sq(k)}) n.push(${sq(m.alerte)});\n$2`);
  // icône (Twemoji)
  const ico = path.join(process.env.TWEMOJI || path.join(ROOT, "tools/twemoji"), m.emoji + ".svg");
  if (!fs.existsSync(ico)) fail(`${k} : icône ${m.emoji}.svg introuvable (dossier TWEMOJI)`);
  fs.copyFileSync(ico, path.join(ROOT, "img/metiers", k + ".svg"));
  fs.copyFileSync(ico, path.join(ROOT, "tiktok/remotion/public/emoji", k + ".svg"));
  existing.add(k);
}
fs.writeFileSync(F, h);

// matières étudiées (source de vérité : tools/matieres-data.mjs)
const MD = path.join(ROOT, "tools/matieres-data.mjs");
let md = fs.readFileSync(MD, "utf8");
for (const m of LOT) {
  md = md.replace(/^(export const MATIERES = \{\n)/m, `$1  ${m.k}: ${J(m.mat)},\n`);
  md = md.replace(/^(export const LYCEE = \{\n)/m, `$1  ${m.k}: ${J(m.lycee)},\n`);
}
fs.writeFileSync(MD, md);

// données des vidéos (tiktok/metiers.json), relues depuis index.html
const grab = (name) => {
  const i = h.indexOf("const " + name + " = ");
  const eol = h.indexOf("\n", i);
  const end = h.slice(i, eol).trimEnd().endsWith("};") ? eol : h.indexOf("\n};", i) + 3;
  return vm.runInNewContext("(" + h.slice(i + ("const " + name + " = ").length, end).trim().replace(/;$/, "") + ")");
};
const METIERS = grab("METIERS"), EXTRA = grab("EXTRA"), SALAIRES = grab("SALAIRES");
const TJ = path.join(ROOT, "tiktok/metiers.json");
const tj = JSON.parse(fs.readFileSync(TJ, "utf8"));
for (const m of LOT) {
  tj.METIERS[m.k] = { nom: METIERS[m.k].nom, resume: METIERS[m.k].resume };
  tj.EXTRA[m.k] = { m: { quotidien: EXTRA[m.k].m.quotidien, qualites: EXTRA[m.k].m.qualites } };
  tj.SALAIRES[m.k] = SALAIRES[m.k].slice(0, 1);
}
fs.writeFileSync(TJ, JSON.stringify(tj, null, 1));
const OJ = path.join(ROOT, "tiktok/remotion/src/order.json");
const oj = JSON.parse(fs.readFileSync(OJ, "utf8"));
for (const m of LOT) if (!oj.order.includes(m.k)) oj.order.push(m.k);
fs.writeFileSync(OJ, JSON.stringify(oj, null, 1) + "\n");
console.log(`${LOT.length} métiers ajoutés (${Object.keys(METIERS).length} au total).`);
