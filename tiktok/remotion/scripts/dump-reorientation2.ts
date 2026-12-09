// Écrit le texte de la voix de la vidéo « Réorientation » v2 : npx tsx scripts/dump-reorientation2.ts <sortie.json>
import fs from "node:fs";
import { REORIENTATION2 } from "../src/reorientation2-texte";

fs.writeFileSync(process.argv[2], JSON.stringify({ key: "reorientation2", scenes: REORIENTATION2.map((t, i) => [{ id: `r${i}`, text: t }]) }, null, 1));
