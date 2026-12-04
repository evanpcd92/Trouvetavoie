// Injecte MATIERES (tools/matieres-data.mjs) dans index.html : node tools/matieres.mjs
import fs from "node:fs";
import { MATIERES } from "./matieres-data.mjs";
const f = new URL("../index.html", import.meta.url);
let h = fs.readFileSync(f, "utf8");
const line = "const MATIERES = " + JSON.stringify(MATIERES) + ";";
h = /^const MATIERES = .*;$/m.test(h) ? h.replace(/^const MATIERES = .*;$/m, line) : h.replace(/^(const PSUP = .*;)$/m, "$1\n" + line);
fs.writeFileSync(f, h);
fs.writeFileSync(new URL("../tiktok/matieres.json", import.meta.url), JSON.stringify(MATIERES));
console.log("MATIERES :", Object.keys(MATIERES).length, "métiers");
