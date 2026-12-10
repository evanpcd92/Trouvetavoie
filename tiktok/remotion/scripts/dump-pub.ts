// Écrit le texte de la voix d'une pub Facebook : npx tsx scripts/dump-pub.ts <eleves|parents> <sortie.json>
import fs from "node:fs";
import { Cible, PUB } from "../src/pub-texte";

const c = process.argv[2] as Cible;
fs.writeFileSync(process.argv[3], JSON.stringify({ key: `pub-${c}`, scenes: PUB[c].lu.map((t, i) => [{ id: `p${i}`, text: t }]) }, null, 1));
