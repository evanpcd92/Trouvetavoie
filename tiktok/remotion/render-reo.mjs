// Rend un épisode de la série « La question réorientation ».
// Usage : node render-reo.mjs --question -> la question orientation du jour (série quotidienne, src/questions.ts)
//         node render-reo.mjs            -> l'épisode du jour (lundi, mercredi, vendredi à partir de START, jusqu'au dernier)
//         node render-reo.mjs <id>       -> un épisode précis (ex. bourse)
// Sortie : out/reo_<id>.mp4, _miniature.png, _description.txt, _web.mp4, .jpg, _galerie.json
// S'il n'y a plus d'épisode à publier, affiche « FIN DE SERIE » et s'arrête sans erreur.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const run = (cmd, a, opts = {}) => execFileSync(cmd, a, { cwd: HERE, stdio: "inherit", ...opts });
const outDir = path.join(HERE, "out");
fs.mkdirSync(outDir, { recursive: true });

// liste des épisodes (id, texte lu, description) lue depuis src/reo-episodes.ts
const infoPath = path.join(outDir, "reo_episodes.json");
run("npx", ["tsx", "-e", `import { EPISODES, SPECIAUX, START, voixEpisode, description, facebook } from "./src/reo-episodes"; import { QUESTIONS, Q_START } from "./src/questions"; import fs from "node:fs"; const f = (e) => ({ id: e.id, question: e.question, voix: voixEpisode(e), description: description(e), facebook: facebook(e) }); fs.writeFileSync(${JSON.stringify(infoPath)}, JSON.stringify({ start: START, eps: EPISODES.map(f), speciaux: SPECIAUX.map(f), qstart: Q_START, questions: QUESTIONS.map(f) }));`]);
const { start, eps, speciaux, qstart, questions } = JSON.parse(fs.readFileSync(infoPath, "utf8"));

const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date());
const explicit = process.argv.slice(2).find((a) => !a.startsWith("--"));
let ep;
if (process.argv.includes("--question")) {
  // série « La question orientation » : une question par jour à partir de Q_START
  const n = Math.round((Date.parse(today) - Date.parse(qstart)) / 86400000);
  ep = n >= 0 ? questions[n] : undefined;
  if (!ep) { console.log("FIN DE SERIE QUESTIONS : plus de question prête (en ajouter dans src/questions.ts)."); process.exit(0); }
} else if (explicit) ep = [...eps, ...speciaux, ...questions].find((e) => e.id === explicit);
else {
  // un épisode chaque lundi, mercredi et vendredi depuis START ; la série s'arrête après le dernier épisode
  // (les rediffusions et les nouveaux épisodes se font plus tard, à la demande du propriétaire)
  let n = 0;
  for (let t = Date.parse(start); t <= Date.parse(today); t += 86400000) if ([1, 3, 5].includes(new Date(t).getUTCDay())) n++;
  ep = n > 0 && n <= eps.length ? eps[n - 1] : undefined;
}
if (!ep) {
  console.log(explicit ? `Épisode inconnu : ${explicit}` : "FIN DE SERIE : tous les épisodes ont été publiés (ou la série n'a pas commencé).");
  process.exit(0);
}
console.log(`Épisode : ${ep.question} (${ep.id})`);
const base = path.join(outDir, `reo_${ep.id}`);

// 1. Voix E3
const texte = `${base}_texte.json`;
fs.writeFileSync(texte, JSON.stringify({ key: `reo-${ep.id}`, scenes: ep.voix.map((t, i) => [{ id: `q${i}`, text: t }]) }, null, 1));
const PY = path.join(process.env.HOME || "/root", ".cache/trouvetavoie/cbx/bin/python");
// la voix d'un épisode déjà fait est réutilisée quand la série recommence (même texte)
if (process.argv.includes("--nouvelle-voix") || !fs.existsSync(path.join(HERE, `public/voice-reo-${ep.id}/voice.json`)))
  run(PY, ["scripts/make_voice_cbx.py", texte, path.join(HERE, `public/voice-reo-${ep.id}`)], { env: { ...process.env, HF_HUB_DISABLE_XET: "1", TRANSFORMERS_VERBOSITY: "error" } });
else console.log("Voix déjà prête, réutilisée.");

// 2. Vidéo, mixage, miniature, description
const props = JSON.stringify({ id: ep.id });
run("npx", ["remotion", "render", "src/index.ts", "ReoQuestion", `${base}.mp4`, `--props=${props}`, "--codec=h264", "--crf=18", "--log=error"]);
run("npx", ["remotion", "ffmpeg", "-y", "-loglevel", "error", "-i", `${base}.mp4`, "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1.5:LRA=9", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", `${base}_mix.mp4`]);
fs.renameSync(`${base}_mix.mp4`, `${base}.mp4`);
run("npx", ["remotion", "still", "src/index.ts", "MiniReoQuestion", `${base}_miniature.png`, `--props=${props}`, "--log=error"]);
fs.writeFileSync(`${base}_description.txt`, ep.description + "\n");
fs.writeFileSync(`${base}_facebook.txt`, ep.facebook + "\n");

// 3. Version légère et image pour la page des vidéos
run("npx", ["remotion", "ffmpeg", "-y", "-loglevel", "error", "-i", `${base}.mp4`, "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-maxrate", "2000k", "-bufsize", "4000k", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", `${base}_web.mp4`]);
run("npx", ["remotion", "ffmpeg", "-y", "-loglevel", "error", "-ss", "2.0", "-i", `${base}.mp4`, "-frames:v", "1", "-vf", "scale=360:-1", "-q:v", "4", `${base}.jpg`]);
fs.writeFileSync(`${base}_galerie.json`, JSON.stringify({ id: `reo-${ep.id}`, date: today, special: ep.id.startsWith("q-") ? "Orientation · question" : "Réorientation · question", nom: ep.question, video: `videos/reo_${ep.id}.mp4`, poster: `videos/reo_${ep.id}.jpg`, description: ep.description }, null, 1));
console.log(`${base}.mp4`);
