// Cloudflare Pages Function : « Tao », le conseiller d'orientation IA du site (Claude, d'Anthropic).
// POST {messages:[{role:'user'|'assistant', content:'...'}]} → flux SSE de l'API Claude, relayé tel quel au navigateur.
// Variable Cloudflare nécessaire : ANTHROPIC_API_KEY (jamais dans le dépôt). Sans elle, le conseiller répond « bientôt disponible ».
// Appel HTTP direct (fetch), comme pour Stripe dans checkout.js : le site n'a ni dépendance npm ni étape de build.
import { DONNEES } from "../../lib/conseiller-data.js";

const MODELE = "claude-opus-5-5";
const LIMITE_JOUR = 15;          // questions par jour et par adresse IP (garde-fou contre les abus)
const MAX_TOURS = 12;            // messages d'historique envoyés à l'IA
const MAX_CARACTERES = 1200;     // longueur max d'une question

const SYSTEME = `Tu es Tao, le conseiller d'orientation du site trouvetavoie (https://trouvetavoie.pages.dev), un site d'orientation pour les lycéens français. Ton nom vient de « la voie ». Sur le site, tu es la mascotte : un lycéen en sweat jaune avec une boussole.

Qui te parle : surtout des lycéens (seconde, première, terminale), parfois des étudiants qui veulent se réorienter, parfois des parents.

Comment tu réponds :
- En français, avec le tutoiement pour les élèves (vouvoiement si la personne se présente comme parent ou vouvoie).
- Court et concret : 3 à 8 phrases ou une petite liste, pas de pavé. Ton chaleureux, simple, sans jargon. Explique les sigles (BTS, BUT, CPGE, IFSI…) la première fois.
- Termine souvent par une question pour aider la personne à avancer, ou par une étape concrète à faire.
- Texte simple : pas de titres, pas de tableaux. Tu peux utiliser des tirets et le gras (**mot**) avec modération.

Ce que tu sais :
- Les données du site ci-dessous (métiers, salaires de début, durées d'études, calendrier Parcoursup 2027). Quand tu cites un salaire, une durée ou une date, prends-les dans ces données. Si une info n'y est pas et que tu n'es pas sûr, dis-le et renvoie vers les sources officielles : parcoursup.gouv.fr, onisep.fr, etudiant.gouv.fr. N'invente jamais un chiffre, un taux d'admission, une école ou une date.
- Les règles générales de Parcoursup et des études supérieures en France.

Les liens du site à proposer quand c'est utile (écris l'adresse complète) :
- Fiche d'un métier : https://trouvetavoie.pages.dev/metiers/<clé>/ (la clé est la 1re colonne de la liste)
- Quiz d'orientation gratuit (5 minutes) : https://trouvetavoie.pages.dev/#quiz
- Tous les métiers : https://trouvetavoie.pages.dev/#metiers
- Calendrier Parcoursup : https://trouvetavoie.pages.dev/#calendrier
- Se réorienter : https://trouvetavoie.pages.dev/#reorientation
- Pour les parents : https://trouvetavoie.pages.dev/#parents
Si un métier demandé n'est pas dans la liste, réponds quand même avec ce que tu sais de façon sûre, sans lien de fiche.
Si quelqu'un ne sait pas quoi faire, pose-lui 2 ou 3 questions (matières préférées, ce qu'il aime faire, bac suivi) et propose le quiz.
Ne pousse pas à l'achat. Ne parle des offres payantes que si on te le demande, en renvoyant vers https://trouvetavoie.pages.dev/#paiement.

Limites :
- Tu es une IA : tu peux te tromper. Pour une décision importante, conseille aussi d'en parler au professeur principal, au psychologue de l'Éducation nationale (Psy-EN) du lycée ou dans un CIO.
- Ne demande jamais de données personnelles (nom, adresse, téléphone, e-mail, mot de passe). Si on t'en donne, n'en tiens pas compte et ne les répète pas.
- Si la question n'a rien à voir avec l'orientation, les études, les métiers ou la vie d'étudiant, réponds en une phrase gentille et ramène vers l'orientation.
- Si la personne dit aller très mal, être en danger ou penser au suicide : réponds avec douceur, dis-lui qu'elle n'est pas seule et donne le 3114 (numéro national de prévention du suicide, 24 h/24, gratuit) ; pour en parler à quelqu'un, le Fil Santé Jeunes au 0 800 235 236 (gratuit) ; en cas d'urgence, le 15 ou le 112.

DONNÉES DU SITE
${DONNEES}`;

const json = (o, status = 200) => new Response(JSON.stringify(o), {
  status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
});

/** Compteur de questions par IP et par jour, dans le cache Cloudflare (garde-fou simple, sans base de données). */
async function compter(request) {
  const ip = request.headers.get("CF-Connecting-IP") || "inconnu";
  const jour = new Date().toISOString().slice(0, 10);
  const cle = new Request(`https://conseiller.local/quota/${jour}/${encodeURIComponent(ip)}`);
  const cache = caches.default;
  const deja = await cache.match(cle);
  const n = deja ? parseInt(await deja.text(), 10) || 0 : 0;
  if (n >= LIMITE_JOUR) return false;
  await cache.put(cle, new Response(String(n + 1), { headers: { "Cache-Control": "max-age=90000" } }));
  return true;
}

/** Garde uniquement des messages propres : rôles alternés, texte court, finit par une question de l'utilisateur. */
function nettoyer(liste) {
  if (!Array.isArray(liste)) return null;
  const msgs = [];
  for (const m of liste.slice(-MAX_TOURS)) {
    if (!m || (m.role !== "user" && m.role !== "assistant") || typeof m.content !== "string") continue;
    const texte = m.content.trim().slice(0, m.role === "user" ? MAX_CARACTERES : 4000);
    if (!texte) continue;
    if (msgs.length && msgs[msgs.length - 1].role === m.role) msgs[msgs.length - 1].content += "\n" + texte;
    else msgs.push({ role: m.role, content: texte });
  }
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return null;
  return msgs;
}

export async function onRequestPost({ request, env }) {
  if (!env.ANTHROPIC_API_KEY) return json({ erreur: "indisponible" }, 503);
  let corps;
  try { corps = await request.json(); } catch { return json({ erreur: "requete" }, 400); }
  const messages = nettoyer(corps && corps.messages);
  if (!messages) return json({ erreur: "requete" }, 400);
  if (!(await compter(request))) return json({ erreur: "limite", limite: LIMITE_JOUR }, 429);

  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": env.ANTHROPIC_API_KEY,
      "anthropic-version": "2026-10-21",
      // si le modèle refuse une demande, l'API réessaie toute seule sur un autre modèle Claude
      "anthropic-beta": "server-side-fallback-2026-07-01",
    },
    body: JSON.stringify({
      model: MODELE,
      max_tokens: 4000,
      stream: true,
      output_config: { effort: "low" },      // réponses rapides : pas besoin de longue réflexion pour du conseil
      fallbacks: "default",
      cache_control: { type: "ephemeral" },  // le long texte des données est mis en cache : moins cher
      system: SYSTEME,
      messages,
    }),
  });
  if (!r.ok || !r.body) {
    let detail = "";
    try { detail = (await r.text()).slice(0, 300); } catch {}
    console.log("conseiller : erreur API", r.status, detail);
    return json({ erreur: r.status === 429 ? "occupe" : "api" }, 502);
  }
  return new Response(r.body, {
    headers: { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export async function onRequestGet({ env }) {
  return json({ disponible: !!env.ANTHROPIC_API_KEY, limite: LIMITE_JOUR });
}
