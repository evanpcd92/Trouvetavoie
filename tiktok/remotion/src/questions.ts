// Série quotidienne « La question orientation » (demandée le 27/12/2026) : une question de parent ou d'élève par jour,
// en plus de la vidéo métier. Même format que la série réorientation (composition ReoQuestion).
// Faits : calendrier Parcoursup 2027 du site + règles officielles (parcoursup.gouv.fr, onisep.fr, etudiant.gouv.fr).
// Pour ajouter des questions : les mettre à la suite (une par jour à partir de Q_START). Ne rien écrire qu'on n'a pas vérifié.
import type { Episode } from "./reo-episodes";

export const Q_START = "2026-12-28"; // 1re question ; ensuite une par jour
const B: [string, string] = ["ORIENTATION", "TES QUESTIONS"];
const OUT = "Toutes les réponses et un quiz d'orientation gratuit sont sur trouve ta voie. Le lien est dans la bio !";
const FIN = "Toutes les réponses + quiz d'orientation gratuit : trouvetavoie.pages.dev\nAbonne-toi : une question orientation chaque jour 🔔";
const TAGS = "#orientation #parcoursup #parcoursup2027 #lycee #terminale #etudes #trouvetavoie #pourtoi";
const q = (e: Omit<Episode, "badge" | "outro" | "fin" | "hashtags"> & { tags: string }): Episode =>
  ({ ...e, badge: B, outro: OUT, fin: FIN, titreFin: "Toutes les réponses et un quiz gratuit", hlFin: ["réponses"], hashtags: `${e.tags} ${TAGS}` });

export const QUESTIONS: Episode[] = [
  q({
    id: "q-classer-voeux", question: "Faut-il classer ses vœux sur Parcoursup ?", questionVoix: "Est-ce qu'il faut classer ses vœux sur Parcoursup ?",
    verdict: "NON", verdictVoix: "Non. Et c'est une bonne nouvelle.", couleur: "mint",
    points: [
      { icone: "🔀", titre: "Aucun ordre à donner", ecran: "Tes vœux ne sont pas classés : ils sont tous à égalité.", voix: "Tes vœux ne sont pas classés : ils sont tous à égalité." },
      { icone: "🙈", titre: "Les formations ne voient pas tes autres vœux", ecran: "Chaque formation étudie ton dossier sans savoir où tu as candidaté ailleurs.", voix: "Chaque formation étudie ton dossier sans savoir où tu as candidaté ailleurs." },
      { icone: "🤔", titre: "Tu choisis à la fin", ecran: "C’est quand tu reçois les propositions, à partir de juin, que tu fais ton choix.", voix: "Tu choisis seulement quand tu reçois les propositions, à partir de juin." },
    ], tags: "#voeux",
  }),
  q({
    id: "q-combien-voeux", question: "Combien de vœux on peut faire sur Parcoursup ?", questionVoix: "Combien de vœux on peut faire sur Parcoursup ?",
    verdict: "JUSQU’À 10", verdictVoix: "Jusqu'à dix vœux. Et même plus.", couleur: "gold",
    points: [
      { icone: "🔟", titre: "10 vœux", ecran: "Tu peux formuler jusqu’à 10 vœux, du 18 janvier au 11 mars 2027.", voix: "Tu peux faire jusqu'à dix vœux, du dix-huit janvier au onze mars." },
      { icone: "🧩", titre: "Et 20 sous-vœux", ecran: "Un vœu peut regrouper plusieurs établissements : ce sont les sous-vœux.", voix: "Un vœu peut regrouper plusieurs établissements : ce sont des sous-vœux, jusqu'à vingt." },
      { icone: "🛠️", titre: "Plus 10 vœux en apprentissage", ecran: "Les formations en apprentissage ont leurs propres vœux, en plus.", voix: "Et tu as dix vœux en plus pour les formations en apprentissage." },
    ], tags: "#voeux",
  }),
  q({
    id: "q-projet-motive", question: "C’est quoi le « projet de formation motivé » ?", questionVoix: "C'est quoi, le projet de formation motivé ?",
    verdict: "TA LETTRE", verdictVoix: "C'est ta lettre de motivation, pour chaque vœu.", couleur: "blue",
    points: [
      { icone: "✍️", titre: "Un texte par vœu", ecran: "Tu expliques pourquoi cette formation te correspond.", voix: "Pour chaque vœu, tu expliques pourquoi cette formation te correspond." },
      { icone: "📏", titre: "1 500 caractères maximum", ecran: "Environ 15 à 20 lignes : il faut aller à l’essentiel.", voix: "Mille cinq cents caractères maximum : il faut aller à l'essentiel." },
      { icone: "📅", titre: "Avant le 1er avril 2027", ecran: "Commence tôt : un texte copié-collé partout se repère vite.", voix: "Il doit être prêt avant le premier avril. Et évite le copier-coller !" },
    ], tags: "#lettredemotivation #projetmotive",
  }),
  q({
    id: "q-aucune-reponse", question: "Aucune réponse positive sur Parcoursup : que faire ?", questionVoix: "Aucune réponse positive sur Parcoursup : qu'est-ce qu'on fait ?",
    verdict: "PAS DE PANIQUE", verdictVoix: "Pas de panique, il reste des solutions.", couleur: "pink",
    points: [
      { icone: "🔁", titre: "La phase complémentaire", ecran: "En juin, de nouveaux vœux sont possibles dans les formations qui ont encore des places.", voix: "En juin, la phase complémentaire te permet de faire de nouveaux vœux là où il reste des places." },
      { icone: "🤝", titre: "La CAES t’accompagne", ecran: "Début juillet, une commission de ton académie t’aide à trouver une formation.", voix: "Début juillet, une commission de ton académie peut t'aider à trouver une formation." },
      { icone: "🧭", titre: "Hors Parcoursup aussi", ecran: "Certaines écoles et beaucoup de formations en alternance recrutent en direct.", voix: "Et certaines écoles ou formations en alternance recrutent en dehors de Parcoursup." },
    ], tags: "#phasecomplementaire",
  }),
  q({
    id: "q-bts", question: "Le BTS, c’est quoi exactement ?", questionVoix: "Le BTS, c'est quoi exactement ?",
    verdict: "UN BAC +2", verdictVoix: "C'est un diplôme bac plus deux, très concret.", couleur: "gold",
    points: [
      { icone: "⏳", titre: "2 ans après le bac", ecran: "Souvent en lycée, en petites classes, avec un suivi proche.", voix: "Deux ans après le bac, souvent au lycée, en petites classes." },
      { icone: "🏭", titre: "Des stages en entreprise", ecran: "Il prépare à un métier précis, et il existe aussi en alternance.", voix: "Avec des stages en entreprise, et il existe aussi en alternance." },
      { icone: "🚀", titre: "Travailler ou continuer", ecran: "Après, tu peux travailler ou poursuivre, par exemple en licence professionnelle.", voix: "Après, tu peux travailler tout de suite ou continuer tes études." },
    ], tags: "#bts #bac2",
  }),
  q({
    id: "q-licence-but", question: "Licence ou BUT : quelle différence ?", questionVoix: "Licence ou BUT : c'est quoi la différence ?",
    verdict: "3 ANS TOUS LES DEUX", verdictVoix: "Les deux durent trois ans, mais ils sont très différents.", couleur: "blue",
    points: [
      { icone: "🏛️", titre: "La licence, à l’université", ecran: "Plus théorique, elle prépare surtout à poursuivre en master.", voix: "La licence, à l'université, est plus théorique et mène souvent au master." },
      { icone: "🔧", titre: "Le BUT, en IUT", ecran: "Plus pratique, avec des projets et des stages, souvent en alternance possible.", voix: "Le BUT, en IUT, est plus pratique, avec des projets et des stages." },
      { icone: "🎯", titre: "Choisis selon ta façon d’apprendre", ecran: "Tu aimes la théorie et l’autonomie ? Ou le concret et l’encadrement ?", voix: "Le bon choix dépend surtout de ta façon d'apprendre." },
    ], tags: "#licence #but #iut #fac",
  }),
  q({
    id: "q-alternance-paye", question: "En alternance, on est payé ?", questionVoix: "En alternance, est-ce qu'on est payé ?",
    verdict: "OUI", verdictVoix: "Oui, tu as un vrai salaire.", couleur: "mint",
    points: [
      { icone: "💶", titre: "Un salaire chaque mois", ecran: "Un pourcentage du Smic, qui dépend de ton âge et de ton année.", voix: "Tu touches un salaire chaque mois, qui dépend de ton âge et de ton année." },
      { icone: "🎓", titre: "La formation est gratuite", ecran: "En apprentissage, tu ne paies pas tes études.", voix: "Et en apprentissage, tu ne paies pas ta formation." },
      { icone: "🏢", titre: "Il faut trouver une entreprise", ecran: "Commence à chercher tôt : c’est souvent l’étape la plus longue.", voix: "Mais il faut trouver une entreprise : commence à chercher tôt." },
    ], tags: "#alternance #apprentissage",
  }),
  q({
    id: "q-notes-comptent", question: "Quelles notes comptent pour Parcoursup ?", questionVoix: "Quelles notes comptent pour Parcoursup ?",
    verdict: "PREMIÈRE ET TERMINALE", verdictVoix: "Surtout tes notes de première et de terminale.", couleur: "gold",
    points: [
      { icone: "📊", titre: "Tes bulletins", ecran: "Ceux de première et ceux de terminale déjà connus quand tu confirmes tes vœux.", voix: "Tes bulletins de première, et ceux de terminale déjà connus." },
      { icone: "🗒️", titre: "La fiche Avenir", ecran: "L’avis de tes professeurs et du chef d’établissement sur chaque vœu.", voix: "La fiche Avenir, avec l'avis de tes profs sur chaque vœu." },
      { icone: "💬", titre: "Pas que les notes", ecran: "Ton projet motivé et tes activités comptent aussi.", voix: "Et pas que les notes : ta motivation et tes activités comptent aussi." },
    ], tags: "#notes #ficheavenir #bulletin",
  }),
  q({
    id: "q-bourse-quand", question: "Quand demander une bourse pour les études ?", questionVoix: "Quand est-ce qu'on demande une bourse pour les études ?",
    verdict: "DÈS LE 1ER MARS", verdictVoix: "Dès le premier mars, sans attendre tes résultats.", couleur: "blue",
    points: [
      { icone: "📝", titre: "Le dossier social étudiant", ecran: "Entre le 1er mars et le 31 mai, sur etudiant.gouv.fr.", voix: "Le dossier social étudiant se fait entre le premier mars et le trente et un mai." },
      { icone: "⏱️", titre: "Pas besoin d’attendre", ecran: "Tu le fais avant de savoir où tu seras pris.", voix: "Tu le fais avant même de savoir où tu seras pris." },
      { icone: "🏠", titre: "Bourse et logement", ecran: "Le même dossier sert aussi à demander un logement en résidence Crous.", voix: "Et le même dossier sert à demander un logement Crous." },
    ], tags: "#bourse #crous #aidesetudiantes",
  }),
  q({
    id: "q-changer-avis", question: "On peut changer d’avis après le 11 mars ?", questionVoix: "Est-ce qu'on peut changer d'avis après le onze mars ?",
    verdict: "UN PEU", verdictVoix: "Un peu, oui.", couleur: "pink",
    points: [
      { icone: "🚫", titre: "Plus de nouveau vœu", ecran: "Après le 11 mars, tu ne peux plus en ajouter en phase principale.", voix: "Après le onze mars, tu ne peux plus ajouter de vœu." },
      { icone: "✂️", titre: "Mais tu peux en retirer", ecran: "Tu peux supprimer un vœu, ou ne pas le confirmer avant le 1er avril.", voix: "Mais tu peux en retirer, ou ne pas le confirmer avant le premier avril." },
      { icone: "🔁", titre: "Et la phase complémentaire", ecran: "En juin, de nouveaux vœux sont possibles là où il reste des places.", voix: "Et en juin, la phase complémentaire permet de nouveaux vœux." },
    ], tags: "#voeux",
  }),
];
