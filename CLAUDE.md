# trouvetavoie — consignes pour Claude

Site d'orientation pour lycéens : https://trouvetavoie.pages.dev
Dépôt public, déployé automatiquement par Cloudflare Pages depuis `main`.
Ce fichier est public lui aussi : n'y mets jamais de données personnelles, de mot de passe ni de code d'accès.

Le propriétaire écrit en français, souvent en langage oral (dictée). Réponds en français, simplement, sans jargon.

## Règles à toujours respecter

1. **Montrer avant de publier.** Toute modification du site se fait sur une branche, avec un aperçu (lien d'artifact et captures d'écran lisibles, format téléphone). On ne pousse sur `main` que quand le propriétaire dit « publie ».
2. **Anonymat.** Aucun nom du propriétaire sur le site, ni dans la page « Notre histoire ». Seules les mentions légales portent l'identité de l'éditeur, car c'est obligatoire.
3. **Jamais de faux chiffres ni de faux avis.** Pas de « +5000 étudiants », pas de témoignages inventés. On n'affiche que des compteurs réels (nombre de métiers, de chemins…).
4. **Jamais de mot de passe.** Ne jamais en demander ni en accepter. On ne peut pas publier sur TikTok à sa place : il programme lui-même dans TikTok Studio.
5. **Paiements.** Ne pas activer de vrais paiements tant que le médiateur de la consommation n'est pas indiqué dans les CGV (le SIRET est en place).

## Structure du site

- `index.html` : toute l'application, une seule page avec routes par `#` (`#accueil`, `#metiers`, `#metier-<cle>`, `#quiz`, `#ecoles`, `#plan`, `#comparer`, `#calendrier`, `#parents`, `#paiement`, `#a-propos`, `#mentions`, `#cgv`, `#confidentialite`…).
- Données dans `index.html` : `METIERS`, `EXTRA`, `PSUP`, `MATIERES` (matières étudiées par chemin, source `tools/matieres-data.mjs`, injectées avec `node tools/matieres.mjs`, qui écrit aussi `tiktok/matieres.json` pour les vidéos), `SALAIRES`, `UNIVERS`, `Q` (quiz), `OFFERS` (prix), `CAL` (dates Parcoursup 2027), `VIDEOS` (métiers qui ont une vidéo).
- `tools/pages-metiers.mjs` : génère les pages statiques `/metiers/<cle>/`, `/apres-bac/<bac>/`, `/calendrier-parcoursup-2027/`, `sitemap.xml`, `robots.txt`. À relancer après toute modification des données (`node tools/pages-metiers.mjs`).
- `tools/ajouter-video.mjs <cle> <video.mp4> <miniature.png>` : ajoute la vidéo d'un métier sur sa fiche (`videos/<cle>.mp4` + `.jpg`, met à jour `VIDEOS`).
- `functions/api/` : paiement (pas encore actif en vrai), `checkout.js` (POST : e-mail + mot de passe choisis à l'achat), `compte.js` (connexion sur un autre appareil : e-mail + mot de passe, empreinte PBKDF2 rangée dans les métadonnées du paiement Stripe, aucune base de données), `acces.js` (accès test du propriétaire : le code est dans la variable Cloudflare `ACCES_TEST`, jamais dans le site).
- `functions/api/admin.js` : liste privée (clé `ADMIN_CLE`) des nouveaux achats et des demandes de mot de passe, lue par la tâche programmée des e-mails. Modèles d'e-mails : `tools/mails.md`.
- Exemple de plan (profil fictif, `EX_QA`) affiché sur l'accueil, la page de paiement et la page parents.
- Tests : servir le dossier (`python3 -m http.server 8123`) et vérifier avec Playwright qu'il n'y a aucune erreur JS, en version gratuite et en version payante.

## Gratuit / payant

- **Gratuit** : quiz complet (résultats de base), fiches métiers (but, quotidien, qualités, salaire, chemin principal et ses matières étudiées), calendrier Parcoursup, favoris, page parents.
- **Essentiel (4,99 €)** : analyse complète du quiz, chemins 2 et 3 avec leurs matières étudiées, conseils et points de vigilance des fiches (coût, sélectivité), comparateur de métiers, métiers par bac.
- **Complet (9,99 €)** : tout l'Essentiel + plan Parcoursup personnalisé (8 parties : objectif, parcours année par année, 3 pistes comparées, vœux ambitieux / réalistes / plan B, points d'attention, projet motivé, où candidater, calendrier + to-do, export PDF) + 5 lettres de motivation.
- **Plan express (1 €, depuis le 06/12/2026)** : le plan Parcoursup pour 1 seul métier choisi (`#plan-express-<cle>`, bouton sur chaque fiche). 4 questions de profil si le quiz n'est pas fait ; la 1re partie du plan (l'objectif) est gratuite, le reste est flouté. Ensuite, « Passage au Complet » à 8,99 € (le 1 € est déduit ; vérifié côté serveur par l'e-mail d'achat). Prix fixés dans `functions/api/checkout.js` (pas de prix à créer dans Stripe). Le plan express ne débloque pas l'Essentiel.
- Paiement unique, pas d'abonnement. Le propriétaire trouvait qu'il y avait « trop de gratuit » : ne pas rendre gratuit ce qui est payant sans son accord.

## Conseiller IA « Tao » (21/12/2026, branche `claude/conseiller-tao`)

- Page `#conseiller` + bouton flottant « Demande à Tao » (la mascotte) sur toutes les pages. Serveur : `functions/api/conseiller.js` (réponse en flux).
- Moteur GRATUIT par défaut (demandé le 21/12/2026 : « fais-moi un truc qualitatif gratuit ») : Workers AI de Cloudflare, modèle Llama 3.3 70B (modifiable avec la variable `CONSEILLER_MODELE`). À activer par le propriétaire : liaison Workers AI nommée `AI` dans les réglages du projet Cloudflare. Quota gratuit quotidien de Cloudflare ; au-delà, Tao dit de revenir plus tard.
- Option payante (non utilisée) : si la variable `ANTHROPIC_API_KEY` existe, Tao passe sur Claude. Jamais de clé dans le dépôt ni dans le chat.
- Garde-fous : 10 questions par jour et par adresse IP, questions de 1 200 caractères max, 12 messages d'historique. Seules les fiches des métiers cités dans la question sont envoyées à l'IA (message court = plus de questions gratuites).
- Données connues de Tao : `lib/conseiller-data.js`, généré par `node tools/conseiller-data.mjs` (à relancer après toute modification des métiers, du calendrier ou des prix).

## E-mails (boîte du site : trouvetavoie2027@gmail.com, connectée à Claude)

- Automatiques : bienvenue après un achat, lien « nouveau mot de passe ». Modèles dans `tools/mails.md`.
- Messages reçus : Claude prépare seulement des **brouillons** ; le propriétaire relit et envoie lui-même.
- Pour que ça marche : variable Cloudflare `ADMIN_CLE` + la même valeur enregistrée comme clé réseau de l'environnement Claude pour `trouvetavoie.pages.dev` (jamais écrite dans le dépôt ni dans le chat).

## Vidéos TikTok (« métier du jour »)

- Projet Remotion dans `tiktok/remotion` (`node render.mjs` choisit le métier du jour et produit mp4, miniature, description).
- Format : 30–40 s, verticale, pro et animée, avec la mascotte (un élève) et des effets sonores.
- Contenu (depuis le 04/12/2026) : but, quotidien, qualités, **3 matières étudiées** (formation du chemin 1, scène `Etudes`), salaire. Pas le détail du parcours d'études (il reste sur le site).
- Voix (choisie le 26/11/2026, « E3 énergique ») : Chatterbox multilingue (licence MIT) dans `~/.cache/trouvetavoie/cbx`, script `scripts/make_voice_cbx.py`, référence `voix/reference.wav`. Plusieurs prises par scène, vérifiées par reconnaissance vocale (faster-whisper), son nettoyé, calage mot à mot. Si Chatterbox ne s'installe pas, `render.mjs` repasse sur l'ancienne voix Kokoro. Le propriétaire veut une voix de femme naturelle, **pas de « Yo »**, il parle « comme un humain lambda ».
- Montage (26/11/2026) : style motion design (carte mystère, karaoké, compteurs à rouleaux, transitions 3D), fichiers `src/scenes.tsx` et `src/fx.tsx`. Vidéo de présentation du site : composition `Presentation`.
- Réseau nécessaire pour la voix : huggingface.co et ses serveurs de fichiers (autorisés sur l'environnement « Trouvetavoie »).
- Rappel quotidien vers 17 h pour poster le TikTok (tâche programmée « Rappel TikTok »).
- Une tâche programmée envoie chaque matin (7 h 39, heure de Paris) la vidéo, la miniature et la description, l'ajoute à la galerie et sur la fiche du métier.
- Exception à la règle 1 (accord du propriétaire, 16/12/2026 : « tu n'as pas besoin de me demander de poster la vidéo sur le site, fais-le automatiquement ») : la vidéo du jour est publiée directement sur `main` (commit « Vidéo du métier : … », seulement `index.html` + `videos/<cle>.mp4|.jpg` via `tools/ajouter-video.mjs`), sans attendre « publie ».
- TikTok : @trouvetavoie.com

## Où on en est (à mettre à jour)

- 25/11/2026 : publication du plan Parcoursup détaillé, de l'analyse payante, du comparateur, des pages par bac, du calendrier, des favoris et de la page parents.
- 26/11/2026 : publication de « Mon accès » (e-mail + mot de passe choisis à l'achat, mot de passe oublié), du bloc plan Parcoursup sur l'accueil, de l'exemple de plan, de « Offrir le plan à mon enfant », de la page de paiement raccourcie et de l'adresse de contact. Variables Cloudflare `ADMIN_CLE` et `ACCES_TEST` créées par le propriétaire.
- 26/11/2026 : 15 nouveaux métiers (69 → 84) : magistrat, juriste d’entreprise, pédicure-podologue, orthoptiste, accompagnant éducatif et social, professeur de collège et lycée, animateur socioculturel, architecte d’intérieur, chargé de communication, animateur 2D/3D, administrateur réseaux, technicien de maintenance industrielle, mécanicien d’avion, responsable logistique, styliste. Salaires : fiches Onisep. Entrée « réorientation » sur l’accueil (`#reorientation`).
- 12/12/2026 (publié) : 59 nouveaux métiers (84 → 143), ajoutés par lots avec `node tools/ajouter-metiers.mjs tools/lots/lotN.mjs` (variable `TWEMOJI` = dossier des icônes Twemoji 15). Salaires : fiches Onisep. Les vidéos déjà faites disent encore « 84 métiers » (voix enregistrée) ; les nouvelles vidéos doivent dire 143.
- 12/12/2026 (publié) : vérification complète des 143 métiers. Recherche d’écoles : option `lib` dans `PSQ` (filtre sur l’intitulé de la formation, pas le nom de l’établissement) ; carrossier et préparateur en pharmacie dans `PS_NONE`. Lettres : `LFORM` donne la formation par défaut quand la 1re étape d’un chemin n’en est pas une.
- Micro-entreprise : affiliée le 01/12/2026, activité « exploitation de portails Internet ». SIRET reçu le 09/12/2026 et ajouté aux mentions légales (09/12/2026). Lien vers la plateforme européenne de litiges retiré (fermée en 2025).

## Réorientation (30/11/2026)

- Page `#reorientation` (4 solutions, FAQ, plan en 5 étapes, sources officielles) ; le quiz réorientation est `#quiz-reorientation`. Le plan payant ajoute un bloc « Spécial réorientation » quand l'élève a choisi « je me réoriente ».
- Vidéo « Réorientation » v2 : composition `Reorientation2`.
- Série TikTok « La question réorientation » : `src/reo-episodes.ts` (5 épisodes vérifiés) et `node render-reo.mjs` (un épisode chaque lundi, mercredi et vendredi à 9 h 40, posté vers 17 h ; voix réutilisée). La série ne s'arrête pas : le propriétaire demande les nouveaux épisodes (6e, 7e…) au fur et à mesure ; à les ajouter à la suite dans `EPISODES`. Plus tard, il demandera de reposter les premiers quand le compte aura percé. Pour ajouter des épisodes : vérifier les faits sur parcoursup.gouv.fr, onisep.fr, etudiant.gouv.fr.

## À faire

- Médiateur de la consommation : le propriétaire doit adhérer à un médiateur, puis renseigner `ED.mediateur` dans `index.html`. Ensuite seulement, activer les vrais paiements.
- Nouveau style de vidéo : le propriétaire doit envoyer un lien de vidéo modèle.
- Corriger les phrases « quotidien » mal découpées de certains nouveaux métiers (ex. contrôleur aérien).
