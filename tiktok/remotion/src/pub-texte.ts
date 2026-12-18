// Pubs Facebook (1080×1350) : une pour les lycéens (tutoiement), une pour les parents (vouvoiement).
// Texte lu par la voix (écrit pour être prononcé) + sous-titres affichés (plus courts).
// Chiffres réels uniquement : 84 métiers (compteur du site), prix des offres (OFFERS / checkout.js).
export type Cible = "eleves" | "parents" | "tiktok" | "parents2";

export const PUB: Record<Cible, { lu: string[]; ecrit: string[]; hl: string[] }> = {
  eleves: {
    lu: [
      "Les vœux Parcoursup ouvrent le dix-huit janvier. Et toi, tu ne sais toujours pas quoi faire après le bac ?",
      "Fais le quiz de trouve ta voie : cinq minutes, gratuit, et il te propose des métiers qui te ressemblent.",
      "Pour chaque métier : le salaire, les études, les matières, et tous les chemins pour y arriver.",
      "Ensuite, ton plan Parcoursup perso : tes vœux, ton calendrier, et ton projet motivé déjà commencé.",
      "Le plan pour un métier ? Un euro. Seulement.",
      "Fais le quiz gratuit maintenant, sur trouve ta voie point pages point dev.",
    ],
    ecrit: [
      "Vœux Parcoursup le 18 janvier… et toi, tu sais quoi faire après le bac ?",
      "Le quiz : 5 minutes, gratuit.",
      "Salaire, études, tous les chemins.",
      "Ton plan Parcoursup perso.",
      "Le plan d’un métier : 1 €.",
      "Fais le quiz gratuit maintenant.",
    ],
    hl: ["Parcoursup", "18", "janvier…", "bac", "gratuit.", "5", "Salaire,", "chemins.", "plan", "perso.", "1", "€.", "maintenant."],
  },
  parents: {
    lu: [
      "Parents : les vœux Parcoursup ouvrent le dix-huit janvier. Votre enfant sait-il déjà quoi demander ?",
      "Licence, BTS, BUT, écoles privées… Entre les coûts et les chances d’admission, on s’y perd vite.",
      "Avec trouve ta voie, il fait un quiz gratuit, puis découvre quatre-vingt-quatre métiers expliqués simplement.",
      "Son plan Parcoursup personnalisé lui donne des vœux ambitieux, réalistes, un plan B, et un calendrier clair.",
      "Dès un euro pour un métier, ou neuf euros quatre-vingt-dix-neuf pour l’offre complète. Une seule fois, sans abonnement.",
      "Faites le quiz ensemble ce soir. C’est gratuit, sur trouve ta voie point pages point dev.",
    ],
    ecrit: [
      "Vœux Parcoursup le 18 janvier. Votre enfant sait-il quoi demander ?",
      "Licence, BTS, BUT, privé… on s’y perd vite.",
      "Un quiz gratuit + 84 métiers expliqués.",
      "Un plan Parcoursup clair et personnalisé.",
      "Dès 1 €. Une seule fois.",
      "Faites le quiz ensemble ce soir.",
    ],
    hl: ["Parcoursup", "18", "janvier.", "demander", "perd", "vite.", "gratuit", "84", "plan", "personnalisé.", "1", "€.", "fois.", "ensemble", "soir."],
  },
  tiktok: {
    lu: [
      "Tu ne sais pas quoi faire après le bac ? Alors reste avec moi.",
      "Je te présente trouve ta voie : le site qui t’aide à choisir ton métier, et à savoir comment y arriver.",
      "Commence par le quiz : cinq minutes, gratuit, et il te propose des métiers qui te ressemblent.",
      "Pour chacun des quatre-vingt-quatre métiers : le salaire, les études, les matières, et tous les chemins possibles.",
      "Et quand tu as choisi, ton plan Parcoursup perso : tes vœux, ton calendrier, et ton projet motivé déjà commencé. Dès un euro.",
      "Et ici, chaque jour, un nouveau métier expliqué. Abonne-toi, et fais le quiz : le lien est dans ma bio.",
    ],
    ecrit: [
      "Tu sais pas quoi faire après le bac ?",
      "Voici trouvetavoie.",
      "Le quiz : 5 min, gratuit.",
      "84 métiers expliqués.",
      "Ton plan Parcoursup perso.",
      "Un métier par jour, ici.",
    ],
    hl: ["bac", "trouvetavoie.", "5", "gratuit.", "84", "plan", "perso.", "jour,", "ici."],
  },
  // Pub parents v2 (18/12/2026), faite pour la pub payante Facebook : seulement ce qui est gratuit et réel (quiz, fiches),
  // « plus de 140 métiers » (143 sur le site), aucun prix, aucun genre pour l'enfant.
  parents2: {
    lu: [
      "Chers parents, les vœux Parcoursup ouvrent le dix-huit janvier. Et votre enfant ne sait toujours pas quoi faire après le bac ?",
      "La fac, les écoles, l’apprentissage, le public, le privé… Entre les coûts et les chances d’admission, on s’y perd vite.",
      "Sur trouve ta voie, commencez par le quiz d’orientation : cinq minutes, gratuit, et sans inscription.",
      "À la fin, les trois métiers qui lui ressemblent le plus, avec le salaire de début.",
      "Et plus de cent quarante métiers expliqués simplement : le quotidien, le salaire, et les études pour y arriver.",
      "Faites le quiz ensemble ce soir. C’est gratuit, sur trouve ta voie point pages point dev.",
    ],
    ecrit: [
      "Vœux Parcoursup le 18 janvier. Votre enfant ne sait pas quoi faire ?",
      "La fac, les écoles, le privé… on s’y perd vite.",
      "Le quiz d’orientation : 5 min, gratuit.",
      "Les 3 métiers qui lui ressemblent.",
      "Plus de 140 métiers expliqués.",
      "Faites le quiz ensemble ce soir.",
    ],
    hl: ["Parcoursup", "18", "janvier.", "faire", "perd", "vite.", "quiz", "5", "min,", "gratuit.", "3", "ressemblent.", "140", "expliqués.", "ensemble", "soir."],
  },
};
