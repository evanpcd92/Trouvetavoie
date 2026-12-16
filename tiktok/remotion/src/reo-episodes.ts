// Série TikTok « La question réorientation » : 3 vidéos par semaine (lundi, mercredi, vendredi), envoyées à 9 h 40 et postées vers 17 h. La série continue : ajouter les nouveaux épisodes à la suite de la liste ; rediffusions plus tard, à la demande.
// Réponses vérifiées sur parcoursup.gouv.fr, onisep.fr et etudiant.gouv.fr (novembre 2026).
// `ecran` = texte affiché ; `voix` = texte lu (écrit pour être prononcé).
export type Point = { icone: string; titre: string; ecran: string; voix: string };
export type Episode = { id: string; question: string; questionVoix: string; verdict: string; verdictVoix: string; couleur: "pink" | "mint" | "gold" | "blue"; points: [Point, Point, Point]; hashtags: string };

export const START = "2026-11-30"; // lundi de l'épisode 1 ; ensuite un épisode chaque lundi, mercredi et vendredi
export const OUTRO = "Toutes les solutions pour te réorienter sont sur trouve ta voie. Le lien est dans la bio !";

export const EPISODES: Episode[] = [
  {
    id: "premiere-annee",
    question: "J’ai raté ma première année. C’est foutu ?",
    questionVoix: "J'ai raté ma première année. C'est foutu ?",
    verdict: "NON",
    verdictVoix: "Non, pas du tout.",
    couleur: "mint",
    points: [
      { icone: "🔁", titre: "Tu peux redoubler", ecran: "En licence, redoubler est un droit : il suffit de te réinscrire.", voix: "En licence, redoubler est un droit : il suffit de te réinscrire." },
      { icone: "🧭", titre: "Ou changer de voie", ecran: "Pour une autre formation : Parcoursup, du 18 janvier au 11 mars 2027.", voix: "Ou tu changes de voie sur Parcoursup, du dix-huit janvier au onze mars." },
      { icone: "💪", titre: "Ton année n’est pas perdue", ecran: "Les crédits validés et ce que tu as appris comptent dans ton dossier.", voix: "Et ton année n'est pas perdue : ce que tu as appris compte dans ton dossier." },
    ],
    hashtags: "#reorientation #premiereannee #fac #licence #parcoursup #parcoursup2027 #etudiant #orientation #trouvetavoie #pourtoi",
  },
  {
    id: "milieu-annee",
    question: "Changer de formation en plein milieu de l’année ?",
    questionVoix: "Je peux changer de formation en plein milieu de l'année ?",
    verdict: "ÇA DÉPEND",
    verdictVoix: "Ça dépend des établissements, mais c'est souvent possible.",
    couleur: "gold",
    points: [
      { icone: "🔄", titre: "Changer de licence au 2e semestre", ecran: "Possible dans certaines universités : la demande se fait souvent avant le 1er décembre.", voix: "Certaines universités permettent de changer de licence au deuxième semestre." },
      { icone: "📘", titre: "Les rentrées décalées", ecran: "Des BTS en 18 mois et certaines formations démarrent en janvier ou février.", voix: "Des BTS en dix-huit mois et certaines formations démarrent en janvier ou en février." },
      { icone: "🗣️", titre: "Va voir le service d’orientation", ecran: "Le SCUIO de ton université connaît les possibilités de ton établissement.", voix: "Le mieux : va vite voir le service d'orientation de ta fac." },
    ],
    hashtags: "#reorientation #etudiant #fac #bts #semestre #parcoursup #orientation #etudes #trouvetavoie #pourtoi",
  },
  {
    id: "bourse",
    question: "Je suis boursier. Je perds ma bourse si je me réoriente ?",
    questionVoix: "Je suis boursier. Je perds ma bourse si je me réoriente ?",
    verdict: "PAS FORCÉMENT",
    verdictVoix: "Pas forcément.",
    couleur: "blue",
    points: [
      { icone: "🎓", titre: "Jusqu’à 7 droits à bourse", ecran: "Sur toutes tes études, avec des conditions de progression à partir du 4e droit.", voix: "Tu as jusqu'à sept droits à bourse sur l'ensemble de tes études." },
      { icone: "⚠️", titre: "Vérifie la nouvelle formation", ecran: "Elle doit être habilitée à recevoir des boursiers, sinon le versement s’arrête.", voix: "Mais vérifie que ta nouvelle formation est habilitée à recevoir des boursiers." },
      { icone: "📝", titre: "Refais ton dossier social", ecran: "Entre le 1er mars et le 31 mai, sur etudiant.gouv.fr.", voix: "Et refais ton dossier social étudiant entre le premier mars et le trente et un mai." },
    ],
    hashtags: "#bourse #crous #boursier #reorientation #etudiant #parcoursup #aidesetudiantes #orientation #trouvetavoie #pourtoi",
  },
  {
    id: "deuxieme-annee",
    question: "Je peux entrer directement en 2e année ?",
    questionVoix: "Je peux entrer directement en deuxième année ?",
    verdict: "PARFOIS, OUI",
    verdictVoix: "Parfois, oui.",
    couleur: "pink",
    points: [
      { icone: "🚪", titre: "Les admissions parallèles", ecran: "Certaines licences, écoles de commerce et d’ingénieurs recrutent en 2e ou 3e année.", voix: "Certaines licences et écoles recrutent directement en deuxième ou troisième année." },
      { icone: "📮", titre: "Souvent hors Parcoursup", ecran: "Tu candidates directement auprès de l’école, avec son propre calendrier.", voix: "La candidature se fait souvent directement auprès de l'école, hors Parcoursup." },
      { icone: "📄", titre: "Garde tes relevés de notes", ecran: "Les crédits que tu as validés comptent dans ton dossier.", voix: "Garde bien tes relevés de notes : tes crédits validés comptent." },
    ],
    hashtags: "#reorientation #passerelle #admissionparallele #ecoledecommerce #ecoledingenieur #etudiant #orientation #trouvetavoie #pourtoi",
  },
  {
    id: "cesure",
    question: "C’est quoi une année de césure ?",
    questionVoix: "C'est quoi, une année de césure ?",
    verdict: "UNE PAUSE",
    verdictVoix: "C'est une pause dans tes études.",
    couleur: "mint",
    points: [
      { icone: "⏸️", titre: "Un semestre ou un an", ecran: "Pour un stage, un emploi, un voyage ou un engagement.", voix: "Un semestre ou un an pour faire un stage, travailler ou t'engager." },
      { icone: "🔙", titre: "Tu gardes ta place", ecran: "À la fin, tu as le droit de reprendre ta formation.", voix: "Et à la fin, tu as le droit de reprendre ta formation." },
      { icone: "✍️", titre: "Elle se demande à ton établissement", ecran: "Avec un projet expliqué : ce que tu vas faire et pourquoi.", voix: "Elle se demande à ton établissement, avec un vrai projet." },
    ],
    hashtags: "#anneedecesure #cesure #reorientation #etudiant #pause #orientation #etudes #trouvetavoie #pourtoi",
  },
  {
    id: "refaire-parcoursup",
    question: "Je suis déjà dans le supérieur. Je dois repasser par Parcoursup ?",
    questionVoix: "Je suis déjà dans le supérieur. Je dois repasser par Parcoursup ?",
    verdict: "OUI",
    verdictVoix: "Oui, pour entrer en première année d'une autre formation.",
    couleur: "blue",
    points: [
      { icone: "📅", titre: "Mêmes dates que les lycéens", ecran: "Inscription et vœux du 18 janvier au 11 mars 2027.", voix: "Tu t'inscris en même temps que les élèves de terminale, du dix-huit janvier au onze mars." },
      { icone: "🛟", titre: "Tu continues ta formation", ecran: "Tu restes inscrit dans ta formation actuelle pendant toute la procédure.", voix: "Pendant ce temps, tu continues ta formation actuelle." },
      { icone: "✍️", titre: "Explique ton changement", ecran: "Dans tes projets motivés : ce que tu as appris et pourquoi tu changes.", voix: "Et dans tes projets motivés, explique ce que tu as appris et pourquoi tu changes." },
    ],
    hashtags: "#reorientation #parcoursup #parcoursup2027 #etudiant #fac #orientation #voeux #trouvetavoie #pourtoi",
  },
];

/** texte lu, par scène : question, verdict, 3 points, fin */
export const voixEpisode = (e: Episode) => [e.questionVoix, e.verdictVoix, ...e.points.map((p) => p.voix), OUTRO];

export const description = (e: Episode) =>
  `${e.question} 🤔\n\nLa réponse courte : ${e.verdict.toLowerCase()}.\n${e.points.map((p) => `${p.icone} ${p.titre} : ${p.ecran}`).join("\n")}\n\nToutes les solutions pour te réorienter + quiz gratuit : lien en bio 👆\nAbonne-toi : une question réorientation plusieurs fois par semaine 🔔\n\n${e.hashtags}`;
