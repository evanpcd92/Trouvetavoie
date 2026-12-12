// Matières étudiées dans la formation principale de chaque chemin (METIERS[cle].chemins[i]).
// Une entrée par chemin : [formation, [matières]]. Chemin 1 visible en gratuit, chemins 2 et 3 dans la version payante.
// Sources : programmes nationaux (BUT, BTS, DN MADE, diplômes d'État) et fiches Onisep ; listes simplifiées des grandes matières.
// Regénérer le site : node tools/matieres.mjs
const PASS = ["PASS", ["Biologie cellulaire", "Biochimie", "Anatomie", "Physiologie", "Chimie et physique", "Santé publique", "Une mineure hors santé (droit, sciences, lettres…)"]];
const LAS = ["L.AS", ["Les matières de ta licence (droit, sciences, psycho…)", "Une mineure santé : biologie, anatomie, physiologie", "Santé publique"]];
const DROIT = ["Licence de droit", ["Droit civil", "Droit constitutionnel", "Droit administratif", "Droit pénal", "Histoire du droit", "Droit des affaires", "Méthodologie (dissertation, commentaire d’arrêt)"]];
const MASTER_DROIT = ["Master de droit", ["Droit approfondi dans ta spécialité", "Procédure", "Rédaction d’actes et de consultations", "Anglais juridique", "Stage"]];
const IEP = ["Sciences Po (IEP)", ["Science politique", "Histoire", "Économie", "Droit public", "Sociologie", "Langues vivantes"]];
const PREPA_SCI = ["Prépa scientifique", ["Mathématiques", "Physique", "Chimie ou sciences de l’ingénieur", "Informatique", "Français-philosophie", "Anglais"]];
const ING = ["École d’ingénieurs", ["Mathématiques appliquées", "Physique", "Informatique", "Sciences de l’ingénieur de ta spécialité", "Gestion de projet", "Anglais", "Stages"]];
const BUT_INFO = ["BUT informatique", ["Programmation (Python, Java, C…)", "Développement web", "Bases de données", "Algorithmique", "Réseaux et systèmes", "Maths pour l’informatique", "Projets en équipe"]];
const BUT_RT = ["BUT réseaux et télécoms", ["Réseaux informatiques", "Télécommunications", "Cybersécurité", "Systèmes Linux et Windows", "Programmation", "Physique des transmissions", "Anglais"]];
const LIC_INFO = ["Licence d’informatique", ["Programmation", "Algorithmique", "Mathématiques", "Bases de données", "Systèmes d’exploitation", "Réseaux"]];
const BTS_SIO = ["BTS SIO", ["Programmation", "Bases de données", "Réseaux", "Cybersécurité", "Culture économique, juridique et managériale", "Maths pour l’informatique", "Anglais"]];
const BUT_TC = ["BUT TC", ["Marketing", "Vente et négociation", "Communication commerciale", "Études de marché", "Droit et économie", "Gestion et comptabilité", "Langues étrangères"]];
const BUT_GEA = ["BUT GEA", ["Comptabilité", "Gestion financière", "Ressources humaines", "Droit des affaires et droit du travail", "Économie", "Fiscalité", "Anglais"]];
const ECOLE_COM = ["École de commerce", ["Marketing", "Finance", "Comptabilité", "Management", "Stratégie", "Droit des affaires", "Langues", "Stages"]];
const LIC_ECOGESTION = ["Licence d’économie-gestion", ["Microéconomie et macroéconomie", "Comptabilité", "Statistiques", "Mathématiques", "Gestion des entreprises", "Droit"]];
const BTS_COM = ["BTS communication", ["Conseil et relation client", "Projets de communication", "Veille et culture de la communication", "Culture économique, juridique et managériale", "Culture générale", "Anglais"]];
const BUT_MMI = ["BUT MMI", ["Design graphique", "Développement web", "Audiovisuel et vidéo", "Communication et stratégie digitale", "UX design", "Anglais"]];
const BUT_INFOCOM = ["BUT information-communication", ["Communication des organisations", "Stratégie de communication", "Écriture et rédaction", "Médias et réseaux sociaux", "Culture numérique", "Anglais"]];
const LIC_INFOCOM = ["Licence information-communication", ["Théories de la communication", "Sociologie des médias", "Écriture et expression", "Communication numérique", "Culture générale", "Langues"]];
const DNMADE = (m, x) => ["DN MADE " + m, ["Arts appliqués et design " + x, "Dessin et pratiques plastiques", "Outils numériques", "Histoire de l’art et du design", "Projets et ateliers", "Anglais"]];
const STAPS = ["Licence STAPS", ["Anatomie et physiologie", "Biomécanique", "Psychologie et sociologie du sport", "Entraînement sportif", "Pratique de plusieurs sports", "Méthodes de recherche"]];
const BPJEPS = (x) => ["BPJEPS " + x, ["Encadrer un public en sécurité", "Préparer et animer des séances", "Techniques de ta spécialité", "Réglementation", "Stage en structure (alternance)"]];
const PREPA_PARAMED = ["Prépa paramédicale", ["Biologie", "Culture sanitaire et sociale", "Préparation au dossier et à l’oral", "Méthodologie"]];
const BUT_GB = (p) => ["BUT génie biologique" + (p ? ", " + p : ""), ["Biologie", "Biochimie", "Microbiologie", "Chimie", "Techniques de laboratoire", "Statistiques", "Anglais"]];
const BTS_AV = (o, l) => ["BTS métiers de l’audiovisuel, option " + o, [...l, "Physique et techniques du son et de l’image", "Culture audiovisuelle", "Anglais"]];
const LOUIS_LUMIERE = (s, l) => ["ENS Louis-Lumière, section " + s, [...l, "Sciences et techniques de l’image et du son", "Histoire et théorie du cinéma", "Projets et tournages"]];
const IFSI = ["IFSI", ["Sciences biologiques et médicales", "Soins infirmiers", "Pharmacologie", "Santé publique", "Psychologie et sociologie", "Stages à l’hôpital"]];
const CRPE_MASTER = ["Master enseignement et éducation", ["Français", "Mathématiques", "Sciences, histoire-géo et arts à enseigner", "Didactique (comment enseigner)", "Psychologie de l’enfant", "Stages en classe"]];
const ENV = ["École nationale vétérinaire", ["Anatomie et physiologie animales", "Biologie et biochimie", "Médecine et chirurgie des animaux", "Pharmacologie", "Élevage et santé publique", "Stages en clinique"]];
const POLICE = ["École de police", ["Droit pénal et procédure pénale", "Techniques d’intervention", "Tir et self-défense", "Déontologie", "Accueil et relation avec le public", "Sport"]];
const GENDARME = ["École de gendarmerie", ["Droit et procédure pénale", "Techniques d’intervention", "Tir", "Formation militaire", "Sécurité routière", "Sport"]];
const ODONTO = ["Études d’odontologie", ["Anatomie de la bouche et des dents", "Biomatériaux", "Soins dentaires et prothèses", "Pharmacologie", "Radiologie", "Stages en clinique dentaire"]];
const SF = ["École de sages-femmes", ["Obstétrique", "Gynécologie", "Pédiatrie du nouveau-né", "Pharmacologie", "Sciences humaines", "Stages en maternité"]];
const PHARMA = ["Études de pharmacie", ["Chimie et biochimie", "Pharmacologie", "Galénique (fabrication des médicaments)", "Toxicologie", "Microbiologie", "Stages en officine"]];
const KINE = ["IFMK (kinésithérapie)", ["Anatomie et physiologie", "Biomécanique", "Rééducation", "Massothérapie", "Pathologies", "Stages"]];
const ORTHO = ["Formation d’orthophoniste", ["Linguistique", "Neurologie", "Psychologie", "Troubles du langage et de la déglutition", "Phonétique", "Stages"]];
const IFAS = ["Formation d’aide-soignant (IFAS)", ["Soins d’hygiène et de confort", "Observation de l’état de santé", "Communication avec le patient", "Prévention des infections", "Ergonomie", "Stages"]];
const DEES = ["Diplôme d’État d’éducateur spécialisé", ["Accompagnement éducatif", "Psychologie et sociologie", "Droit et politiques sociales", "Communication", "Travail en équipe", "Stages"]];
const ENSA = ["École nationale d’architecture", ["Projet d’architecture", "Dessin et représentation", "Histoire de l’architecture", "Construction et matériaux", "Urbanisme", "Outils numériques (CAO)"]];
const ATPL = ["Formation ATPL", ["Navigation", "Météorologie", "Réglementation aérienne", "Mécanique du vol", "Communications radio en anglais", "Heures de vol et simulateur"]];
const JOURNALISME = ["École de journalisme", ["Écriture journalistique", "Techniques d’enquête et vérification", "Radio, télé et web", "Droit et déontologie des médias", "Actualité et culture générale", "Stages en rédaction"]];
const BTS_COMPTA = ["BTS CG", ["Comptabilité", "Fiscalité", "Gestion des obligations sociales", "Analyse financière", "Culture économique, juridique et managériale", "Mathématiques", "Anglais"]];
const DCG = ["DCG", ["Comptabilité", "Droit (des sociétés, social, fiscal)", "Contrôle de gestion", "Finance d’entreprise", "Économie", "Systèmes d’information", "Anglais des affaires"]];
const MASTER_INFO = (x) => ["Master " + x, ["Spécialité " + x, "Mathématiques et statistiques avancées", "Programmation", "Projets", "Stage"]];
const BTS_MV = ["BTS maintenance des véhicules", ["Diagnostic", "Moteurs et transmissions", "Électronique embarquée", "Organisation de l’atelier", "Mathématiques et physique", "Anglais"]];
const CAP_PAT = ["CAP pâtissier", ["Pâtes (feuilletée, sablée, choux…)", "Crèmes et garnitures", "Décoration", "Hygiène et sécurité alimentaire", "Sciences appliquées", "Matières générales (si pas de bac)"]];
const CAP_BOUL = ["CAP boulanger", ["Fabrication du pain", "Viennoiseries", "Technologie des farines et levains", "Hygiène et sécurité alimentaire", "Sciences appliquées", "Matières générales (si pas de bac)"]];
const BP_BOUL = ["Bac pro boulanger-pâtissier", ["Boulangerie", "Pâtisserie", "Technologie", "Gestion et commercialisation", "Français, maths, histoire-géo", "Stages en entreprise"]];
const CAP_COIF = ["CAP métiers de la coiffure", ["Coupe", "Coloration et mise en forme", "Soins capillaires", "Relation client", "Biologie et produits", "Matières générales (si pas de bac)"]];
const ESTH = (d) => [d + " esthétique", ["Soins du visage et du corps", "Maquillage", "Épilation et manucure", "Biologie et cosmétologie", "Vente et conseil", "Stages en institut"]];
const BTS_IMMO = ["BTS professions immobilières", ["Transaction immobilière", "Gestion locative", "Droit immobilier", "Architecture et techniques du bâtiment", "Communication professionnelle", "Anglais"]];
const BTS_BANQUE = ["BTS banque", ["Conseil et vente de produits bancaires", "Gestion de la relation client", "Droit et réglementation bancaire", "Culture économique et juridique", "Culture générale", "Anglais"]];
const DEUST_PREPA = ["DEUST préparateur-technicien en pharmacie", ["Pharmacologie", "Préparations de médicaments", "Chimie et biochimie", "Législation pharmaceutique", "Conseil au comptoir", "Alternance en pharmacie"]];
const DE_AMB = ["Diplôme d’État d’ambulancier", ["Gestes d’urgence", "Transport et installation du patient", "Hygiène", "Communication avec le patient", "Sécurité routière", "Stages"]];
const ENAC_ICNA = ["Formation ICNA à l’ENAC", ["Contrôle aérien et règles de l’air", "Navigation et météorologie", "Anglais aéronautique", "Radiocommunications", "Simulateur de contrôle", "Facteurs humains"]];
const DEASS = ["Diplôme d’État d’assistant de service social", ["Intervention sociale", "Droit de la famille et de la protection sociale", "Politiques sociales", "Psychologie et sociologie", "Communication", "Stages"]];
const DE_MANIP = ["Diplôme d’État de manipulateur radio", ["Anatomie", "Physique des rayonnements", "Imagerie (radio, scanner, IRM)", "Radiothérapie", "Radioprotection", "Stages à l’hôpital"]];
const DE_AP = ["Diplôme d’État d’auxiliaire de puériculture", ["Développement de l’enfant", "Soins d’hygiène et de confort", "Alimentation de l’enfant", "Accompagnement des parents", "Prévention des infections", "Stages"]];
const BTS_DIET = ["BTS diététique et nutrition", ["Nutrition et alimentation", "Physiopathologie", "Biochimie", "Techniques culinaires", "Économie et gestion", "Stages"]];
const BTS_OPT = ["BTS opticien-lunetier", ["Optique géométrique et physique", "Étude de la vision", "Montage et ajustage des lunettes", "Gestion et relation client", "Mathématiques", "Anglais"]];
const IFE = ["Institut de formation en ergothérapie", ["Anatomie et physiologie", "Pathologies", "Ergonomie", "Techniques de rééducation", "Psychologie", "Stages"]];
const IFP = ["Institut de formation en psychomotricité", ["Anatomie et physiologie", "Psychologie", "Neurologie", "Expression corporelle et relaxation", "Techniques psychomotrices", "Stages"]];
const BTS_ABM = ["BTS analyses de biologie médicale", ["Biochimie", "Hématologie", "Microbiologie", "Immunologie", "Techniques d’analyse", "Stages en laboratoire"]];
const DOUANES = ["École nationale des douanes", ["Réglementation douanière", "Fiscalité", "Contrôle des marchandises", "Techniques d’intervention", "Procédure", "Sport"]];
const BTSA_PA = ["BTSA productions animales", ["Zootechnie (élevage des animaux)", "Alimentation et santé animale", "Économie agricole", "Biologie", "Agronomie", "Stages"]];
const BAC_CGEA = ["Bac pro conduite et gestion de l’entreprise agricole", ["Productions animales ou végétales", "Agronomie", "Machinisme", "Gestion de l’exploitation", "Français, maths, histoire-géo", "Stages"]];
const BTS_BAT = ["BTS bâtiment", ["Construction et matériaux", "Lecture de plans et métré", "Organisation de chantier", "Mécanique des structures", "Économie de la construction", "Mathématiques et physique"]];
const BUT_GC = ["BUT génie civil - construction durable", ["Construction et structures", "Matériaux", "Topographie", "Énergie et thermique du bâtiment", "Gestion de chantier", "Dessin et maquette numérique"]];
const DEEJE = ["Diplôme d’État d’éducateur de jeunes enfants", ["Développement de l’enfant", "Pédagogie et activités d’éveil", "Accompagnement des familles", "Psychologie et sociologie", "Politiques de la petite enfance", "Stages"]];
const ENM = ["École nationale de la magistrature", ["Droit et procédure (civil, pénal)", "Rédaction de jugements", "Conduite d’audience", "Déontologie", "Stages en juridiction"]];
const PODO = ["Formation en pédicurie-podologie", ["Anatomie du pied", "Biomécanique", "Soins de pédicurie", "Orthèses et semelles", "Pathologies", "Stages"]];
const ORTHOPT = ["Certificat de capacité d’orthoptiste", ["Anatomie et physiologie de l’œil", "Optique", "Rééducation visuelle", "Examens de la vision", "Neurologie", "Stages"]];
const DEAES = ["DEAES", ["Accompagnement dans la vie quotidienne", "Soins d’hygiène et de confort", "Animation et vie sociale", "Communication", "Travail en équipe", "Stages"]];
const BAFA_BPJEPS = BPJEPS("animateur");
const BUT_CS = ["BUT carrières sociales, animation", ["Animation de groupes", "Sociologie et psychologie", "Politiques sociales", "Montage de projets", "Communication", "Stages"]];
const BTS_SN = ["BTS maintenance des systèmes", ["Mécanique", "Électricité et automatismes", "Diagnostic de pannes", "Organisation de la maintenance", "Mathématiques et physique", "Anglais"]];
const BTS_AERO = ["BTS aéronautique", ["Structures et matériaux d’avion", "Moteurs", "Systèmes électriques et avionique", "Réglementation aéronautique", "Mathématiques et physique", "Anglais technique"]];
const BTS_GTLA = ["BTS gestion des transports et logistique", ["Organisation des transports", "Gestion des stocks et entrepôts", "Réglementation", "Gestion et économie", "Communication", "Anglais"]];
const BUT_QLIO = ["BUT QLIO", ["Logistique", "Gestion de production", "Qualité", "Informatique de gestion", "Statistiques", "Anglais"]];
const MASTER_LOG = ["Master logistique", ["Supply chain", "Gestion des flux", "Achats", "Management", "Outils numériques", "Stage"]];
const MODE_PRIV = ["École de mode privée", ["Stylisme et dessin de mode", "Modélisme", "Couture", "Histoire de la mode", "Marketing de la mode", "Stages"]];
const BTS_MODE = ["BTS métiers de la mode – vêtement", ["Modélisme", "Couture et industrialisation", "Matériaux et textiles", "Culture design et mode", "Gestion de production", "Anglais"]];
const ANIM_PRIV = ["École d’animation", ["Dessin et storyboard", "Animation 2D", "Modélisation et animation 3D", "Logiciels (Maya, Blender…)", "Narration", "Film de fin d’études"]];
const BTS_SISR = ["BTS SIO option SISR", ["Réseaux", "Systèmes et serveurs", "Cybersécurité", "Support utilisateurs", "Culture économique, juridique et managériale", "Anglais"]];
const MASTER_COM = ["Master communication", ["Stratégie de communication", "Communication digitale", "Relations presse", "Gestion de projet", "Stage"]];
const BACPRO = (x, l) => ["Bac pro " + x, [...l, "Français, maths, histoire-géo", "Stages en entreprise"]];
const CAP = (x, l) => ["CAP " + x, [...l, "Hygiène et sécurité", "Matières générales (si pas de bac)"]];
const OSTEO = ["École d’ostéopathie agréée", ["Anatomie", "Physiologie", "Techniques ostéopathiques", "Biomécanique", "Pathologies", "Clinique (consultations encadrées)"]];
const PSY_LIC = ["Licence de psychologie", ["Psychologie du développement", "Psychologie sociale", "Psychologie clinique", "Neurosciences", "Statistiques", "Méthodes de recherche"]];
const PSY_MASTER = ["Master de psychologie", ["Spécialité (clinique, travail, neuropsy…)", "Psychopathologie", "Entretien et tests", "Recherche", "Stage professionnel"]];

export const MATIERES = {
  electronicien: [["BTS CIEL option électronique",["Électronique analogique et numérique","Réseaux","Programmation de microcontrôleurs","Mesures et tests","Physique","Stages"]],["BUT GEII",["Électronique","Électrotechnique","Automatismes","Informatique industrielle","Maths","Projets"]],["Bac pro CIEL",["Électronique","Réseaux","Cybersécurité","Maths et sciences","Stages"]]],
  peintrebat: [["CAP Peintre applicateur de revêtements",["Préparation des supports","Peinture et finitions","Pose de revêtements","Couleurs","Sécurité","Stages"]],["Bac pro Aménagement et finition du bâtiment",["Peinture","Plâtrerie et sols","Organisation de chantier","Métré","Stages"]],["BP Peintre",["Techniques décoratives","Gestion de chantier","Encadrement","Gestion d’entreprise"]]],
  insertion: [["BUT Carrières sociales",["Sociologie","Psychologie","Politiques sociales","Droit du travail","Conduite d’entretien","Stages"]],["Titre de conseiller en insertion professionnelle",["Accueil et diagnostic","Accompagnement de projet","Relations entreprises","Techniques de recherche d’emploi","Alternance"]],["Licence de psychologie",["Psychologie sociale","Psychologie du développement","Méthodologie","Statistiques"]]],
  boucher: [["CAP Boucher",["Découpe et désossage","Préparations bouchères","Hygiène et sécurité alimentaire","Vente et conseil","Technologie","Apprentissage en boucherie"]],["BP Boucher",["Préparations élaborées","Gestion de l’entreprise","Achats","Encadrement","Commercialisation"]],["Bac pro Boucher-charcutier-traiteur",["Boucherie","Charcuterie","Traiteur","Gestion","Stages"]]],
  bijoutier: [["CAP Bijouterie-joaillerie",["Façonnage du métal","Soudure et assemblage","Dessin d’art","Histoire de l’art","Polissage","Stages en atelier"]],["BMA Bijou",["Création","Sertissage","Fabrication de pièces complexes","Arts appliqués","Gestion d’atelier"]],["DN MADE mention objet",["Design","Dessin et volume","Matériaux","Culture artistique","Projets"]]],
  analystefin: [["École de commerce (finance)",["Finance d’entreprise","Marchés financiers","Comptabilité","Économie","Anglais des affaires","Stages"]],["Licence puis master de finance",["Économie","Statistiques","Finance de marché","Gestion de portefeuille","Analyse financière"]],["École d’ingénieurs (finance)",["Maths appliquées","Probabilités","Programmation","Finance quantitative"]]],
  actuaire: [["Prépa puis école de statistique",["Probabilités","Statistiques","Maths financières","Économétrie","Programmation","Droit des assurances"]],["Licence de maths puis master d’actuariat",["Analyse","Algèbre","Probabilités","Actuariat vie et non-vie","Python et R"]],["Double licence maths-économie",["Maths","Microéconomie","Macroéconomie","Statistiques"]]],
  chercheur: [["Licence, master, doctorat en biologie",["Biologie cellulaire et moléculaire","Génétique","Biochimie","Statistiques","Travaux pratiques","Stages en laboratoire"]],["Prépa BCPST puis ENS",["Biologie","Chimie","Physique","Maths","Recherche"]],["BUT Génie biologique",["Biochimie","Microbiologie","Techniques de laboratoire","Qualité","Stages"]]],
  meteorologue: [["Prépa puis École nationale de la météorologie",["Physique de l’atmosphère","Maths appliquées","Prévision numérique","Climatologie","Informatique","Stages en centre météo"]],["Formation de technicien (ENM)",["Observation","Prévision","Instruments de mesure","Météo aéronautique","Informatique"]],["Licence puis master atmosphère et climat",["Physique","Mécanique des fluides","Thermodynamique","Modélisation","Statistiques"]]],
  archeologue: [["Licence et master d’archéologie",["Histoire de l’Antiquité et du Moyen Âge","Méthodes de fouille","Histoire de l’art","Relevé et dessin archéologique","Langues anciennes","Chantiers de fouilles"]],["Doctorat",["Recherche","Analyse en laboratoire","Publications","Colloques"]],["Institut national du patrimoine",["Conservation","Droit du patrimoine","Gestion des collections","Stages"]]],
  urbaniste: [["Licence Géographie puis master Urbanisme",["Géographie urbaine","Aménagement du territoire","Droit de l’urbanisme","Cartographie (SIG)","Sociologie urbaine","Ateliers de projet"]],["Sciences Po (master urbanisme)",["Politiques publiques","Économie","Urbanisme","Droit public","Langues"]],["Architecture ou ingénierie puis urbanisme",["Projet urbain","Construction","Paysage","Mobilités"]]],
  forestier: [["BTSA Gestion forestière",["Sylviculture","Botanique et écologie forestière","Inventaire et mesures","Cartographie (SIG)","Économie du bois","Stages en forêt"]],["Formation ONF",["Gestion des forêts publiques","Réglementation","Accueil du public","Sécurité"]],["Bac pro Forêt",["Travaux forestiers","Bûcheronnage","Écologie","Machinisme","Stages"]]],
  viticulteur: [["Bac pro vitivinicole",["Viticulture","Vinification","Agronomie","Machinisme","Gestion d’exploitation","Stages en domaine"]],["BTSA Viticulture-œnologie",["Conduite du vignoble","Œnologie","Biologie de la vigne","Chimie","Économie","Stages"]],["Diplôme national d’œnologue",["Microbiologie","Chimie du vin","Dégustation","Réglementation","Stages"]]],
  agronome: [["Prépa BCPST puis école d’agronomie",["Biologie","Chimie","Maths","Géologie","Agronomie","Stages en exploitation"]],["École d’ingénieurs post-bac",["Productions végétales et animales","Économie agricole","Environnement","Management","Stages"]],["BTSA puis école",["Agronomie","Biologie","Économie","Techniques culturales","Stages"]]],
  techinfo: [["Bac pro CIEL",["Électronique","Réseaux","Cybersécurité","Installation de postes","Maths et sciences","Stages"]],["BTS SIO option SISR",["Systèmes et réseaux","Cybersécurité","Support utilisateurs","Programmation","Culture économique et juridique","Stages ou alternance"]],["BUT Réseaux et télécoms",["Réseaux","Télécoms","Cybersécurité","Cloud","Projets"]]],
  danseur: [["Conservatoire supérieur (DNSP danseur)",["Technique classique et contemporaine","Répertoire","Improvisation et composition","Analyse du mouvement","Anatomie","Scène"]],["École de danse ou comédie musicale",["Danse (jazz, hip-hop…)","Chant","Théâtre","Scène"]],["Diplôme d’État de professeur de danse",["Pédagogie","Anatomie-physiologie","Histoire de la danse","Formation musicale"]]],
  musicien: [["Conservatoire supérieur",["Instrument","Musique de chambre et orchestre","Formation musicale","Histoire de la musique","Analyse","Concerts"]],["Licence Musicologie",["Histoire de la musique","Écriture et harmonie","Analyse","Pratique collective","Ethnomusicologie"]],["Musiques actuelles",["Pratique en groupe","MAO (musique assistée par ordinateur)","Scène","Droits d’auteur"]]],
  realisateur: [["BTS Métiers de l’audiovisuel",["Prise de vue","Montage","Son","Technologie des équipements","Culture audiovisuelle","Stages"]],["Licence cinéma puis école",["Histoire du cinéma","Analyse de films","Écriture de scénario","Réalisation","Production"]],["Autodidacte",["Tournage","Montage","Écriture","Diffusion"]]],
  illustrateur: [["DN MADE Illustration",["Dessin et illustration","Narration et mise en page","Typographie","Outils numériques","Histoire de l’art","Projets et stages"]],["École supérieure d’art",["Dessin","BD et narration graphique","Couleur","Techniques d’impression","Culture artistique"]],["BUT MMI ou DN MADE graphisme",["Graphisme","Logiciels de création","Web","Communication","Projets"]]],
  libraire: [["BP Libraire",["Connaissance de l’édition","Conseil et vente","Gestion des stocks","Animation","Gestion commerciale","Alternance en librairie"]],["BUT Information-communication (métiers du livre)",["Histoire du livre","Édition","Gestion de librairie","Culture numérique","Communication","Stages"]],["Licence de lettres + licence pro",["Littérature","Langues","Métiers du livre","Gestion"]]],
  moniteurski: [["Diplôme d’État de ski",["Technique de ski","Pédagogie","Sécurité et secours en montagne","Connaissance du milieu montagnard","Réglementation","Stage en école de ski"]],["Lycée section ski",["Entraînement","Préparation physique","Compétition","Enseignements du lycée"]],["Métiers d’été",["Accompagnateur en montagne","VTT","Escalade"]]],
  prepaphys: [["Licence et master STAPS",["Physiologie de l’effort","Anatomie","Méthodologie de l’entraînement","Biomécanique","Pratique sportive","Stages en club"]],["BPJEPS Activités de la forme",["Musculation","Cours collectifs","Anatomie","Accueil du public","Alternance"]],["STAPS APAS",["Activité physique adaptée","Santé","Physiologie","Psychologie","Stages"]]],
  marin: [["ENSM (officier de la marine marchande)",["Navigation","Mécanique et machines","Maths et physique","Sécurité et sauvetage","Anglais maritime","Embarquements"]],["Bac pro maritime puis matelot",["Navigation","Matelotage","Mécanique","Sécurité en mer","Stages embarqués"]],["BTS Maritime",["Navigation","Électrotechnique","Pêche ou mécanique","Réglementation","Embarquements"]]],
  routier: [["CAP Conducteur livreur de marchandises",["Conduite poids lourd","Réglementation du transport","Sécurité routière","Livraison et relation client","Mécanique de base","Stages"]],["Bac pro Conducteur transport routier",["Conduite (permis C et CE)","Organisation des transports","Réglementation sociale","Logistique","Stages"]],["Titre professionnel",["Conduite","Réglementation","Sécurité","Arrimage"]]],
  conducteurtrain: [["Formation de conducteur de train",["Réglementation et signalisation","Fonctionnement de la locomotive","Sécurité ferroviaire","Conduite sur simulateur","Conduite accompagnée"]],["CAP ou bac pro technique",["Électricité","Mécanique","Maintenance","Sécurité","Stages"]],["Formations internes",["Conduite TGV","Formation de formateurs","Management"]]],
  agentescale: [["BTS Tourisme",["Relation client","Tourisme","Deux langues vivantes","Outils de réservation","Stages"]],["Formation d’agent d’escale",["Enregistrement et embarquement","Sûreté aéroportuaire","Réglementation","Anglais","Stages en aéroport"]],["Formations internes",["Opérations aériennes","Management","Sécurité"]]],
  agentvoyage: [["BTS Tourisme",["Tourisme et territoires","Gestion de la relation client","Élaboration d’une offre touristique","Deux langues vivantes","Informatique de réservation","Stages"]],["BUT Techniques de commercialisation",["Marketing","Vente","Gestion","Langues","Projets"]],["Licence pro Métiers du tourisme",["Tourisme d’affaires","Création de produits","Management","Langues"]]],
  managerrayon: [["BTS MCO",["Management de l’équipe","Gestion des stocks et des commandes","Animation commerciale","Gestion financière","Culture économique","Alternance"]],["BUT Techniques de commercialisation",["Marketing","Négociation","Gestion","Droit","Projets"]],["Formation interne",["Gestion de rayon","Management","Sécurité alimentaire"]]],
  vendeur: [["CAP Équipier polyvalent du commerce",["Accueil et conseil","Mise en rayon","Encaissement","Vente","Prévention","Stages en magasin"]],["Bac pro Métiers du commerce et de la vente",["Vente et conseil","Animation de l’espace commercial","Gestion","Langues","Stages"]],["BTS MCO",["Management d’équipe","Gestion commerciale","Animation de l’offre","Culture économique","Alternance"]]],
  serveur: [["CAP Commercialisation et services en HCR",["Service en salle","Bar et boissons","Accueil et vente","Hygiène","Anglais","Stages en restaurant"]],["Bac pro Commercialisation et services en restauration",["Service et commercialisation","Œnologie","Gestion","Langues","Stages"]],["BTS Management en hôtellerie-restauration",["Management de la salle","Gestion","Marketing","Langues","Stages"]]],
  receptionniste: [["Bac STHR puis BTS MHR",["Hébergement","Accueil et réception","Gestion hôtelière","Marketing","Deux langues vivantes","Stages en hôtel"]],["Bac pro + mention Accueil-réception",["Accueil","Logiciels de réservation","Langues","Vente","Alternance"]],["BTS MHR après un bac général",["Hébergement","Gestion","Langues","Stages"]]],
  assurance: [["BTS Assurance",["Techniques d’assurance (auto, habitation, santé)","Relation client et vente","Droit des assurances","Gestion des sinistres","Culture économique","Alternance"]],["BUT Carrières juridiques ou TC",["Droit","Assurance","Négociation","Marketing","Stages"]],["Formation d’agent général",["Gestion d’agence","Management","Produits financiers"]]],
  assistantdir: [["BTS Support à l’action managériale",["Organisation de l’activité","Gestion de projet","Ressources humaines","Culture économique et juridique","Deux langues vivantes","Stages"]],["BUT GEA",["Comptabilité","Ressources humaines","Droit","Bureautique","Projets"]],["Bac pro AGORA",["Gestion administrative","Relation client","Bureautique","Économie-droit","Stages"]]],
  acheteur: [["BUT Techniques de commercialisation",["Négociation","Marketing","Droit commercial","Gestion","Anglais","Stages ou alternance"]],["École de commerce, master achats",["Stratégie achats","Supply chain","Droit des contrats","Finance","Anglais des affaires"]],["BUT ou école d’ingénieurs",["Sciences de l’ingénieur","Production","Qualité","Achats industriels"]]],
  controleurgestion: [["École de commerce",["Comptabilité","Finance","Contrôle de gestion","Économie","Marketing","Stages"]],["Licence puis master",["Économie","Comptabilité","Statistiques","Droit des affaires","Contrôle de gestion"]],["BUT GEA",["Comptabilité","Gestion financière","Fiscalité","Tableurs","Stages ou alternance"]]],
  environnement: [["École d’ingénieurs environnement",["Écologie","Chimie de l’environnement","Hydrologie","Statistiques","Droit de l’environnement","Stages"]],["Licence SVT puis master environnement",["Biologie","Écologie","Géologie","Cartographie (SIG)","Sorties de terrain"]],["BUT Hygiène, sécurité, environnement",["Gestion des risques","Chimie","Droit","Traitement de l’eau et des déchets","Projets"]]],
  eolien: [["BTS Maintenance des systèmes (éolien)",["Mécanique","Électrotechnique","Hydraulique","Automatismes","Travail en hauteur et sécurité","Stages sur parc"]],["Bac pro puis titre de technicien éolien",["Électricité","Mécanique","Maintenance","Sécurité","Stages"]],["BUT Génie électrique",["Électronique","Énergie","Automatismes","Informatique industrielle","Projets"]]],
  frigoriste: [["CAP puis bac pro Froid et climatisation",["Thermodynamique","Électricité","Montage des installations","Manipulation des fluides","Sécurité","Stages"]],["BTS Fluides énergies domotique",["Génie frigorifique","Thermique","Électrotechnique","Régulation et automatismes","Maintenance","Stages"]],["Écoles d’ingénieurs en énergétique",["Thermodynamique","Mécanique des fluides","Énergies renouvelables","Gestion de projet"]]],
  charpentier: [["CAP Charpentier bois",["Technologie du bois","Lecture de plans et traçage","Taille et assemblage","Levage et pose","Sécurité en hauteur","Stages"]],["Bac pro Technicien constructeur bois",["Fabrication numérique","Construction ossature bois","Organisation de chantier","Maths et sciences","Stages"]],["BTS Systèmes constructifs bois et habitat",["Calcul des structures","Conception assistée par ordinateur","Thermique du bâtiment","Gestion de chantier"]]],
  macon: [["CAP Maçon",["Technologie du bâtiment","Lecture de plans","Maçonnerie et béton","Sécurité sur chantier","Maths","Stages en entreprise"]],["Bac pro Technicien du bâtiment",["Organisation de chantier","Gros œuvre","Dessin technique","Métré","Sciences","Stages"]],["BP Maçon",["Gestion de chantier","Techniques avancées","Encadrement","Gestion d’entreprise"]]],
  soudeur: [["CAP Chaudronnerie ou soudage",["Procédés de soudage","Lecture de plans","Découpe et formage du métal","Sécurité","Maths","Stages en entreprise"]],["Bac pro Chaudronnerie industrielle",["Soudage","Traçage","Fabrication","Contrôle qualité","Sciences","Stages"]],["BTS Chaudronnerie industrielle",["Conception assistée par ordinateur","Calcul des structures","Organisation de la production","Qualité"]]],
  carrossier: [["CAP Carrossier automobile",["Technologie de la carrosserie","Redressage et soudure","Préparation et peinture","Lecture de plans","Sécurité","Stages en garage"]],["Bac pro Carrossier peintre",["Diagnostic","Réparation des structures","Peinture","Relation client","Maths et sciences","Stages"]],["BTS Carrosserie",["Conception assistée par ordinateur","Matériaux","Organisation d’atelier","Gestion","Stages"]]],
  chimiste: [["BUT Chimie",["Chimie organique","Chimie analytique","Techniques de laboratoire","Maths et physique","Qualité et sécurité","Stages"]],["École d’ingénieurs chimistes",["Chimie organique et minérale","Génie des procédés","Physique","Maths","Management","Stages"]],["Licence de chimie",["Chimie générale","Thermodynamique","Spectroscopie","Maths","Travaux pratiques"]]],
  geometre: [["BTS Géomètre-topographe",["Topographie","Maths","Droit foncier","Dessin assisté par ordinateur","Modélisation 3D","Stages"]],["École d’ingénieurs géomètres",["Géodésie","Maths et physique","Droit de l’urbanisme","Aménagement","Photogrammétrie"]],["BUT Génie civil",["Mécanique des structures","Topographie","Matériaux","Dessin technique","Projets"]]],
  educcanin: [["Formation d’éducateur canin",["Comportement du chien","Méthodes d’éducation","Pédagogie avec les maîtres","Santé et bien-être animal","Réglementation","Stages"]],["Bac pro ou bac STAV",["Biologie animale","Élevage","Agronomie","Économie","Stages"]],["École de chiens guides",["Éducation du chien guide","Handicap visuel","Accompagnement des personnes"]]],
  toiletteur: [["Titre de toiletteur canin et félin",["Techniques de toilettage","Races de chiens et de chats","Anatomie et hygiène","Comportement animal","Accueil et vente","Stages en salon"]],["CAPa ou bac pro animalier",["Biologie animale","Soins aux animaux","Alimentation","Hygiène","Stages"]],["Création d’entreprise",["Gestion","Communication","Réglementation"]]],
  fleuriste: [["CAP Fleuriste",["Composition florale","Botanique","Vente et conseil","Arts appliqués","Hygiène et sécurité","Apprentissage en boutique"]],["BP Fleuriste",["Création florale","Gestion de la boutique","Achat et approvisionnement","Communication","Encadrement"]],["Brevet de maîtrise",["Gestion d’entreprise","Commercial","Formation d’apprentis","Création florale avancée"]]],
  comedien: [["Conservatoire et école supérieure",["Interprétation","Voix et diction","Corps et mouvement","Improvisation","Histoire du théâtre","Jeu face caméra"]],["Licence Arts du spectacle",["Histoire du théâtre et du cinéma","Analyse de spectacles","Pratique théâtrale","Dramaturgie","Langues"]],["Cours de théâtre",["Jeu","Diction","Improvisation","Préparation aux castings"]]],
  traducteur: [["Licence LEA puis master de traduction",["Traduction (thème et version)","Deux langues étrangères","Civilisation","Droit et économie","Outils de traduction assistée","Stage"]],["Licence LLCER puis interprétation",["Langue et littérature","Civilisation","Linguistique","Interprétation consécutive et simultanée","Prise de notes"]],["Traduction spécialisée",["Terminologie","Traduction technique ou juridique","Localisation de sites","Gestion de projet"]]],
  documentaliste: [["Licence (lettres, info-com…)",["Littérature","Culture numérique","Sciences de l’information","Méthodologie","Langues"]],["BUT Information-communication",["Gestion de l’information","Veille et recherche documentaire","Communication","Culture numérique","Projets et stages"]],["Préparation aux concours",["Culture générale","Bibliothéconomie","Droit de l’information","Note de synthèse"]]],
  cpe: [["Licence de sciences de l’éducation",["Psychologie de l’enfant et de l’adolescent","Sociologie de l’éducation","Histoire de l’école","Méthodologie","Stages"]],["Licence (avec expérience d’AED)",["Selon ta licence","Méthodologie","Stage en établissement scolaire"]],["Licence de psychologie",["Psychologie du développement","Psychologie sociale","Statistiques","Neurosciences","Méthodologie"]]],
  diplomate: [["Institut d’études politiques",["Histoire","Science politique","Économie","Droit public","Relations internationales","Langues"]],["Licence de science politique ou LEA",["Science politique","Droit","Histoire contemporaine","Deux langues étrangères","Économie"]],["Préparation au concours",["Culture générale","Questions internationales","Langues","Note de synthèse"]]],
  agentsecu: [["CQP Agent de prévention et de sécurité",["Cadre juridique","Prévention des risques","Secourisme","Gestion des conflits","Rondes et contrôle des accès"]],["Bac pro Métiers de la sécurité",["Sécurité incendie","Sûreté","Secours aux personnes","Droit","Sport","Stages"]],["BTS Management opérationnel de la sécurité",["Management d’équipe","Droit de la sécurité","Gestion des risques","Relation client","Stages ou alternance"]]],
  surveillant: [["École nationale d’administration pénitentiaire",["Droit pénal et pénitentiaire","Sécurité et fouilles","Gestes techniques d’intervention","Communication et gestion des conflits","Secourisme","Stages en prison"]],["Bac pro Métiers de la sécurité",["Sécurité incendie","Sûreté","Secours aux personnes","Droit","Sport","Stages"]],["Préparation aux concours internes",["Encadrement","Droit","Gestion d’équipe"]]],
  greffier: [["BUT Carrières juridiques",["Droit civil","Droit pénal","Procédure","Droit public","Expression et communication","Stages"]],["Licence de droit",["Droit civil","Droit constitutionnel","Droit pénal","Histoire du droit","Institutions juridictionnelles"]],["École nationale des greffes",["Procédure civile et pénale","Rédaction d’actes","Organisation judiciaire","Stages en juridiction"]]],
  prothesiste: [["Bac pro Technicien en prothèse dentaire",["Technologie de la prothèse","Anatomie dentaire","Matériaux","Atelier","Maths et sciences","Stages en laboratoire"]],["BTS Prothésiste dentaire",["Prothèse fixe et amovible","Orthodontie","Biomatériaux","CFAO (conception par ordinateur)","Gestion du laboratoire","Stages"]],["Spécialisations",["Céramique","Orthodontie","Implantologie","Impression 3D"]]],
  audioprothesiste: [["Diplôme d’État d’audioprothésiste",["Acoustique","Anatomie et physiologie de l’oreille","Audiologie","Électronique","Prothèse auditive","Stages"]],["Licence de sciences",["Physique","Biologie","Maths","Chimie","Méthodologie"]],["BTS Opticien-lunetier",["Optique","Étude de la vision","Montage des lunettes","Gestion","Stages"]]],
  secretairemed: [["Titre de secrétaire médical",["Terminologie médicale","Accueil et communication","Gestion des rendez-vous","Dossier patient et facturation","Bureautique","Stage"]],["BTS SP3S",["Institutions sanitaires et sociales","Publics et territoires","Techniques de gestion administrative","Droit","Communication","Stages"]],["Préparation au concours",["Culture générale","Organisation de l’hôpital","Rédaction","Bureautique"]]],
  assistantdentaire: [["Titre d’assistant dentaire",["Hygiène et stérilisation","Assistance au fauteuil","Radioprotection","Accueil et secrétariat","Gestion du cabinet","Stages en cabinet"]],["Bac pro ASSP",["Biologie et microbiologie","Soins et hygiène","Animation","Ergonomie","Économie-gestion","Stages"]],["Formations complémentaires",["Orthodontie","Chirurgie dentaire","Imagerie","Gestion administrative"]]],
  avocat: [DROIT, IEP, MASTER_DROIT],
  infirmier: [IFSI, IFAS, IFSI],
  electricien: [CAP("électricien", ["Installations électriques", "Lecture de schémas", "Normes et sécurité électrique"]), BACPRO("métiers de l’électricité", ["Électrotechnique", "Installations électriques et domotique", "Réseaux"]), ["BTS électrotechnique", ["Électrotechnique", "Automatismes", "Énergie", "Mathématiques et physique", "Gestion de chantier", "Anglais"]]],
  medecin: [PASS, LAS, ["Médecine dans l’UE", ["Anatomie", "Physiologie", "Biochimie", "Médecine clinique", "Stages à l’hôpital", "La langue du pays"]]],
  ingenieur: [PREPA_SCI, ["Cycle préparatoire intégré", ["Mathématiques", "Physique", "Chimie", "Informatique", "Sciences de l’ingénieur", "Anglais"]], ["BUT (puis école)", ["Matières techniques du BUT choisi", "Mathématiques", "Physique", "Projets", "Stages"]]],
  psychologue: [PSY_LIC, PSY_LIC, ["École de psychologie", ["Psychologie du développement", "Psychologie clinique", "Neurosciences", "Statistiques", "Stages"]]],
  sport: [BPJEPS("activités de la forme"), STAPS, STAPS],
  kine: [KINE, KINE, KINE],
  commercial: [["BTS NDRC ou MCO", ["Relation client et négociation", "Prospection", "Animation commerciale", "Digitalisation de la relation client", "Culture économique, juridique et managériale", "Anglais"]], BUT_TC, ECOLE_COM],
  comptable: [DCG, BTS_COMPTA, ["Licence de gestion puis master CCA", ["Comptabilité", "Contrôle de gestion", "Audit", "Fiscalité", "Droit des affaires", "Finance"]]],
  developpeur: [BTS_SIO, BUT_INFO, ["École 42", ["Programmation en C", "Algorithmique", "Systèmes Unix", "Développement web", "Projets en équipe, sans cours magistraux"]]],
  prof: [["Licence professorat des écoles", ["Français", "Mathématiques", "Sciences", "Histoire-géographie", "Arts et sport", "Stages en école"]], CRPE_MASTER, CRPE_MASTER],
  veterinaire: [ENV, ["Prépa BCPST", ["Biologie", "Géologie", "Mathématiques", "Physique-chimie", "Français-philosophie", "Anglais"]], ENV],
  policier: [["Formation de policier adjoint", ["Droit pénal", "Techniques d’intervention", "Accueil du public", "Sport"]], POLICE, GENDARME],
  communitymanager: [BTS_COM, BUT_MMI, LIC_INFOCOM],
  pharmacien: [PASS, LAS, PHARMA],
  sagefemme: [PASS, LAS, SF],
  dentiste: [PASS, LAS, ODONTO],
  orthophoniste: [ORTHO, ORTHO, ORTHO],
  aidesoignant: [IFAS, IFAS, BACPRO("ASSP", ["Soins d’hygiène et de confort", "Biologie et microbiologie", "Accompagnement des personnes"])],
  educateur: [DEES, ["Diplôme de moniteur-éducateur", ["Accompagnement éducatif", "Animation d’activités", "Psychologie", "Travail en équipe", "Stages"]], DEES],
  architecte: [ENSA, ENSA, BTS_BAT],
  pilote: [PREPA_SCI, ATPL, ["Formation de pilote militaire", ["Formation militaire", "Pilotage", "Navigation", "Anglais aéronautique", "Sport"]]],
  journaliste: [["BUT journalisme", ["Écriture journalistique", "Reportage et enquête", "Radio, télé et web", "Droit de la presse", "Culture générale et actualité", "Anglais"]], JOURNALISME, ["Bachelor journalisme", ["Écriture journalistique", "Vidéo et réseaux sociaux", "Radio et podcast", "Droit des médias", "Actualité", "Stages"]]],
  graphiste: [DNMADE("graphisme", "graphique"), ["DNA (école d’art)", ["Pratiques artistiques", "Dessin, photo, vidéo", "Histoire de l’art", "Projets personnels", "Anglais"]], BUT_MMI],
  cuisinier: [CAP("cuisine", ["Techniques culinaires", "Organisation du poste", "Sciences de l’alimentation"]), BACPRO("cuisine", ["Techniques culinaires", "Gestion des stocks", "Sciences de l’alimentation"]), ["BTS MHR", ["Production culinaire", "Gestion d’un restaurant", "Marketing", "Sciences de l’alimentation", "Droit et économie", "Deux langues vivantes"]]],
  mecanicien: [CAP("maintenance des véhicules", ["Entretien des véhicules", "Moteurs", "Électricité automobile"]), BACPRO("maintenance des véhicules", ["Diagnostic", "Moteurs et transmissions", "Électricité et électronique"]), BTS_MV],
  pompier: [["Formation de sapeur-pompier", ["Secours à personne", "Lutte contre l’incendie", "Sauvetage", "Sport", "Connaissance du matériel"]], ["Formation de pompier de Paris", ["Formation militaire", "Secours à personne", "Lutte contre l’incendie", "Sport"]], ["Études supérieures puis école d’officier", ["Matières de ta licence ou de ton bac+2", "Puis : management, gestion des crises, prévention"]]],
  militaire: [["Formation militaire initiale", ["Sport", "Tir", "Vie en collectivité", "Secourisme", "Règles militaires"]], ["Formation de sous-officier", ["Commandement d’une équipe", "Formation militaire", "Spécialité technique choisie", "Sport"]], ["École d’officiers", ["Commandement", "Stratégie et histoire militaire", "Sciences ou relations internationales", "Langues", "Sport"]]],
  marketing: [BUT_TC, ECOLE_COM, LIC_ECOGESTION],
  osteo: [OSTEO, KINE, OSTEO],
  dieteticien: [BTS_DIET, BUT_GB("parcours diététique et nutrition"), BTS_DIET],
  opticien: [BTS_OPT, BTS_OPT, BACPRO("optique-lunetterie", ["Optique", "Montage des lunettes", "Vente et conseil"])],
  manip: [DE_MANIP, ["DTS imagerie médicale", ["Anatomie", "Physique des rayonnements", "Imagerie (radio, scanner, IRM)", "Radiothérapie", "Radioprotection", "Stages à l’hôpital"]], DE_MANIP],
  puericulture: [DE_AP, DE_AP, ["CAP AEPE ou bac pro ASSP", ["Développement de l’enfant", "Soins et hygiène", "Activités d’éveil", "Matières générales", "Stages"]]],
  assistantsocial: [DEASS, DEASS, DEASS],
  datascientist: [["BUT science des données", ["Statistiques", "Programmation (Python, R)", "Bases de données", "Visualisation de données", "Mathématiques", "Anglais"]], PREPA_SCI, ["Licence de maths ou d’informatique", ["Mathématiques", "Probabilités et statistiques", "Programmation", "Algorithmique", "Bases de données"]]],
  cyber: [BUT_RT, PREPA_SCI, LIC_INFO],
  jeuxvideo: [BUT_INFO, ["École de jeu vidéo", ["Programmation (C++, C#)", "Moteurs de jeu (Unity, Unreal)", "Game design", "Maths pour la 3D", "Projets de jeux en équipe"]], LIC_INFO],
  notaire: [DROIT, MASTER_DROIT, ["BTS collaborateur juriste notarial", ["Droit de la famille", "Droit immobilier", "Rédaction d’actes", "Fiscalité", "Culture générale", "Stages en étude notariale"]]],
  banque: [BTS_BANQUE, BTS_BANQUE, LIC_ECOGESTION],
  immobilier: [BTS_IMMO, BTS_IMMO, BTS_IMMO],
  rh: [BUT_GEA, ["Licence (éco-gestion, droit ou psycho)", ["Matières de ta licence", "Droit du travail", "Gestion", "Psychologie sociale"]], ECOLE_COM],
  patissier: [CAP_PAT, BP_BOUL, CAP_PAT],
  coiffeur: [CAP_COIF, CAP_COIF, BACPRO("métiers de la coiffure", ["Coupe et coloration", "Biologie et produits", "Gestion d’un salon"])],
  estheticien: [ESTH("CAP"), ESTH("Bac pro"), ["BTS métiers de l’esthétique", ["Soins esthétiques", "Cosmétologie", "Biologie", "Management et marketing", "Physique-chimie", "Anglais"]]],
  plombier: [CAP("monteur en installations sanitaires ou thermiques", ["Installations sanitaires", "Chauffage", "Lecture de plans"]), BACPRO("installateur en chauffage et énergies renouvelables", ["Chauffage et climatisation", "Énergies renouvelables", "Électricité"]), ["BTS fluides, énergies, domotique", ["Thermique et fluides", "Domotique", "Électricité", "Études techniques", "Mathématiques et physique", "Anglais"]]],
  monteur: [BTS_AV("montage et postproduction", ["Montage vidéo", "Étalonnage et effets"]), BTS_AV("montage", ["Montage vidéo", "Postproduction"]), ["École de cinéma", ["Montage", "Écriture de scénario", "Réalisation", "Histoire du cinéma", "Tournages"]]],
  pnc: [["Formation au CCA", ["Sécurité et évacuation", "Secourisme", "Lutte contre le feu à bord", "Service à bord", "Anglais"]], ["Formation au CCA", ["Sécurité et évacuation", "Secourisme", "Service à bord", "Anglais"]], ["BTS tourisme", ["Tourisme et voyages", "Relation client", "Deux langues vivantes", "Géographie touristique", "Gestion"]]],
  asv: [["Titre d’ASV", ["Soins aux animaux", "Assistance au vétérinaire", "Accueil et vente", "Hygiène de la clinique", "Stages en clinique"]], ["Auxiliaire en structure vétérinaire", ["Accueil", "Soins de base", "Hygiène", "Stages"]], ["Bac STAV ou bac pro animalier", ["Biologie animale", "Soins aux animaux", "Matières générales"]]],
  ergo: [IFE, IFE, PREPA_PARAMED],
  psychomot: [IFP, IFP, PREPA_PARAMED],
  preparateur: [DEUST_PREPA, DEUST_PREPA, DEUST_PREPA],
  ambulancier: [DE_AMB, ["Formation d’auxiliaire ambulancier", ["Gestes d’urgence", "Hygiène", "Conduite"]], DE_AMB],
  techlabo: [BTS_ABM, BUT_GB("parcours biologie médicale"), ["DE de technicien de laboratoire médical", ["Biochimie", "Hématologie", "Microbiologie", "Immunologie", "Qualité", "Stages"]]],
  douanier: [DOUANES, DOUANES, ["Licence (droit, économie, langues…)", ["Matières de ta licence", "Préparation au concours : droit, économie, culture générale"]]],
  controleur: [PREPA_SCI, ["Formation militaire au contrôle aérien", ["Contrôle aérien", "Anglais aéronautique", "Formation militaire"]], ["Formation TSEEAC à l’ENAC", ["Techniques de l’aviation civile", "Météorologie et navigation", "Électronique et informatique", "Anglais aéronautique"]]],
  maitrenageur: [BPJEPS("activités aquatiques et de la natation"), BPJEPS("activités aquatiques"), BPJEPS("activités aquatiques et de la natation")],
  soigneur: [BAC_CGEA, ["Certificat de soigneur animalier", ["Biologie animale", "Alimentation des animaux", "Soins et hygiène", "Sécurité", "Stages en parc"]], BTSA_PA],
  agriculteur: [BAC_CGEA, ["BTSA ACSE", ["Gestion de l’exploitation", "Agronomie", "Productions animales et végétales", "Économie agricole", "Environnement", "Stages"]], ["Prépa BCPST", ["Biologie", "Géologie", "Mathématiques", "Physique-chimie", "Français-philosophie", "Anglais"]]],
  conducteur: [BTS_BAT, BUT_GC, ING],
  evenementiel: [["BTS tourisme ou communication", ["Organisation de projets", "Relation client", "Communication", "Langues vivantes", "Gestion"]], BUT_TC, ["Bachelor événementiel", ["Gestion de projet événementiel", "Marketing", "Logistique", "Budget", "Communication", "Stages"]]],
  uxdesigner: [BUT_MMI, DNMADE("numérique", "numérique"), ["École de design (UX)", ["Recherche utilisateur", "Prototypage", "Design d’interface (UI)", "Outils (Figma…)", "Projets"]]],
  photographe: [["BTS photographie", ["Prise de vue", "Lumière et éclairage", "Retouche et traitement", "Physique de l’image", "Culture artistique", "Anglais"]], CAP("photographe", ["Prise de vue", "Retouche", "Vente"]), LOUIS_LUMIERE("photographie", ["Photographie"])],
  ingeson: [BTS_AV("métiers du son", ["Prise de son", "Mixage"]), BTS_AV("son", ["Prise de son", "Mixage"]), LOUIS_LUMIERE("son", ["Prise de son et mixage", "Acoustique"])],
  menuisier: [CAP("menuisier", ["Fabrication de meubles et ouvrages", "Lecture de plans", "Machines à bois"]), BACPRO("technicien menuisier agenceur", ["Fabrication", "Agencement", "Dessin technique"]), ["BTS systèmes constructifs bois et habitat", ["Construction bois", "Conception et calcul", "Organisation de chantier", "Mathématiques et physique", "Anglais"]]],
  boulanger: [CAP_BOUL, CAP_BOUL, BP_BOUL],
  paysagiste: [["BTSA aménagements paysagers", ["Conception de jardins", "Botanique et connaissance des plantes", "Techniques de travaux", "Gestion de chantier", "Écologie", "Stages"]], ["CAPa jardinier paysagiste", ["Plantations et entretien", "Connaissance des végétaux", "Petits aménagements", "Matières générales"]], ["École de paysage", ["Projet de paysage", "Écologie", "Botanique", "Urbanisme", "Dessin et représentation"]]],
  eje: [DEEJE, DEEJE, DE_AP],
  magistrat: [DROIT, IEP, DROIT],
  juriste: [DROIT, ["Double licence droit", ["Matières de droit (civil, constitutionnel, affaires…)", "La 2e matière : langues, économie ou gestion"]], ["BUT carrières juridiques", ["Droit civil", "Droit des affaires", "Droit du travail", "Procédure", "Gestion", "Anglais"]]],
  podologue: [PODO, PODO, PREPA_PARAMED],
  orthoptiste: [ORTHOPT, ["Licence de sciences, PASS ou L.AS", ["Biologie", "Physique", "Chimie", "Mathématiques"]], PREPA_PARAMED],
  aes: [DEAES, DEAES, BACPRO("ASSP", ["Soins d’hygiène et de confort", "Accompagnement des personnes", "Biologie"])],
  profsecond: [["Licence dans ta matière", ["La matière que tu veux enseigner, en profondeur", "Méthodologie", "Option préparation au professorat"]], ["Master puis agrégation", ["Ta matière à très haut niveau", "Préparation des épreuves de l’agrégation"]], ["Formation CAPLP", ["Ta matière (générale ou professionnelle)", "Didactique", "Stages en lycée pro"]]],
  animateur: [BAFA_BPJEPS, BUT_CS, BAFA_BPJEPS],
  archiint: [DNMADE("espace", "d’espace"), ["École d’architecture intérieure", ["Projet d’aménagement", "Dessin et 3D", "Matériaux et lumière", "Histoire du design", "Stages"]], ["BTS étude et réalisation d’agencement", ["Conception d’agencement", "Matériaux", "Dessin technique et CAO", "Suivi de chantier", "Anglais"]]],
  chargecom: [BUT_INFOCOM, LIC_INFOCOM, BTS_COM],
  anim3d: [DNMADE("animation", "de l’animation"), ANIM_PRIV, BUT_MMI],
  reseaux: [BTS_SISR, BUT_RT, PREPA_SCI],
  maintenance: [BTS_SN, ["BUT génie industriel et maintenance", ["Mécanique", "Électricité et automatismes", "Maintenance", "Énergétique", "Qualité et sécurité", "Anglais"]], BACPRO("MSPC", ["Mécanique", "Électricité", "Automatismes"])],
  aeronautique: [BTS_AERO, BACPRO("aéronautique", ["Structures et moteurs d’avion", "Systèmes", "Réglementation"]), ["Formation de mécanicien aéronautique militaire", ["Mécanique aéronautique", "Systèmes d’avion", "Formation militaire"]]],
  logistique: [BTS_GTLA, BUT_QLIO, MASTER_LOG],
  styliste: [DNMADE("mode", "de mode"), BTS_MODE, MODE_PRIV],
};

// Matières où il vaut mieux être bon au lycée pour être pris dans la formation de chaque chemin (même ordre que MATIERES).
// D'après les « attendus » Parcoursup et les fiches Onisep, simplifiés.
const L = {
  sante: ["SVT", "Physique-chimie", "Maths", "Français (écrit)"],
  paramed: ["SVT", "Français (écrit et oral)", "Maths", "Physique-chimie"],
  droit: ["Français (écrit)", "Philosophie", "Histoire-géo", "Anglais"],
  sciences: ["Maths", "Physique-chimie", "Numérique (NSI) ou SI", "Anglais"],
  info: ["Maths", "NSI ou numérique", "Anglais", "Logique et autonomie"],
  reseau: ["Maths", "Physique", "NSI ou SI", "Anglais"],
  commerce: ["Français (oral)", "Anglais", "Maths", "SES ou management"],
  gestion: ["Maths", "Management, gestion ou SES", "Français", "Anglais"],
  com: ["Français (écrit)", "Anglais", "Culture générale", "Arts ou numérique"],
  journal: ["Français (écrit)", "Histoire-géo", "Culture générale et actualité", "Anglais"],
  art: ["Arts plastiques ou design", "Dessin", "Français", "Culture artistique"],
  sport: ["EPS", "SVT", "Français", "Maths"],
  social: ["Français (écrit et oral)", "SES ou ST2S", "Histoire-géo", "Sens du contact"],
  enseign: ["Français", "Maths", "La matière que tu veux enseigner", "Aisance à l’oral"],
  pro: ["Les matières pro de ton bac", "Maths", "Français", "Motivation et stages"],
  manuel: ["Travail manuel et pratique", "Maths", "Français", "Stages réussis"],
  techno: ["Maths", "Physique-chimie", "SI ou STI2D", "Anglais"],
  bio: ["SVT ou biotechnologies", "Physique-chimie", "Maths", "Anglais"],
  psy: ["SVT", "Maths (statistiques)", "Français", "Philosophie"],
  securite: ["Sport", "Français", "Histoire-géo (culture générale)", "Comportement exemplaire"],
  langues: ["Anglais", "Une 2e langue", "Français", "Aisance à l’oral"],
  aero: ["Maths", "Physique-chimie", "Anglais", "Sang-froid"],
  agri: ["SVT ou biologie-écologie", "Maths", "Physique-chimie", "Stages en exploitation"],
  archi: ["Arts plastiques", "Maths", "Physique", "Culture générale"],
  eco: ["Maths", "SES", "Français", "Anglais"],
};
export const LYCEE = {
  electronicien: [["Physique-chimie","Maths","Sciences de l’ingénieur"],["Maths","Physique-chimie","NSI"],["Sciences de l’ingénieur","Physique-chimie","Maths"]],
  peintrebat: [["Arts plastiques","Technologie","Maths"],["Technologie","Arts plastiques","Maths"],["Arts plastiques","Maths","Économie"]],
  insertion: [["SES","Français","Philosophie"],["Sciences et techniques sanitaires et sociales","Français","Économie"],["SES","SVT","Français"]],
  boucher: [["Technologie","SVT","Français"],["Prévention-santé-environnement","Économie-gestion","Français"],["SVT","Économie","Français"]],
  bijoutier: [["Arts plastiques","Technologie","Français"],["Arts plastiques","Physique-chimie","Français"],["Arts plastiques","Français","Philosophie"]],
  analystefin: [["Maths","SES","Anglais"],["Maths","SES","Anglais"],["Maths","Maths expertes","Physique-chimie"]],
  actuaire: [["Maths","Maths expertes","SES"],["Maths","Maths expertes","Physique-chimie"],["Maths","SES","Anglais"]],
  chercheur: [["SVT","Physique-chimie","Maths"],["SVT","Physique-chimie","Maths"],["Biotechnologies","Physique-chimie","Maths"]],
  meteorologue: [["Maths","Physique-chimie","SVT"],["Maths","Physique-chimie","Anglais"],["Maths","Physique-chimie","NSI"]],
  archeologue: [["HGGSP","Histoire-géo","Français"],["HGGSP","HLP","Langues anciennes"],["Histoire-géo","SVT","Français"]],
  urbaniste: [["HGGSP","SES","Maths"],["HGGSP","SES","Français"],["Maths","Physique-chimie","Arts"]],
  forestier: [["SVT","Maths","Histoire-géo"],["Biologie-écologie","SVT","Maths"],["SVT","Biologie-écologie","EPS"]],
  viticulteur: [["SVT","Physique-chimie","Économie"],["Biologie-écologie","SVT","Physique-chimie"],["Physique-chimie","SVT","Maths"]],
  agronome: [["SVT","Physique-chimie","Maths"],["Biologie-écologie","SVT","Maths"],["SVT","Maths","Physique-chimie"]],
  techinfo: [["NSI","Maths","Anglais"],["NSI","Maths","Physique-chimie"],["NSI","Sciences de l’ingénieur","Maths"]],
  danseur: [["Danse (option)","EPS","Français"],["EPS","Arts","Français"],["Danse (option)","SVT","Français"]],
  musicien: [["Musique (option)","Français","Langues"],["Musique (option)","HLP","Français"],["Musique (option)","Anglais","Français"]],
  realisateur: [["Cinéma-audiovisuel (option)","Français","Philosophie"],["Français","Arts","Histoire-géo"],["Arts","Français","Anglais"]],
  illustrateur: [["Arts plastiques","Français","Histoire de l’art"],["Arts plastiques","Français","Philosophie"],["Arts plastiques","Français","Anglais"]],
  libraire: [["Français","HLP","Histoire-géo"],["Français","Philosophie","Langues"],["Français","HLP","Langues"]],
  moniteurski: [["EPS","SVT","Langues"],["EPS","SVT","Histoire-géo"],["EPS","Langues","SVT"]],
  prepaphys: [["EPS","SVT","Physique-chimie"],["EPS","SVT","Maths"],["SVT","EPS","Physique-chimie"]],
  marin: [["Maths","Physique-chimie","Anglais"],["Maths","Technologie","EPS"],["Maths","Physique-chimie","Anglais"]],
  routier: [["Technologie","Maths","Français"],["Économie-gestion","Maths","Prévention-santé-environnement"],["Maths","Français","Anglais"]],
  conducteurtrain: [["Maths","Physique-chimie","Français"],["Technologie","Maths","Physique-chimie"],["Maths","Physique-chimie","Anglais"]],
  agentescale: [["Langues","Français","SES"],["Langues","Histoire-géo","Français"],["Langues","Français","Maths"]],
  agentvoyage: [["Langues","Histoire-géo","SES"],["Langues","SES","Maths"],["Langues","Histoire-géo","Français"]],
  managerrayon: [["SES","Maths","Français"],["Management","Droit et économie","Maths"],["Économie-gestion","Maths","Français"]],
  vendeur: [["Français","Langues","SES"],["Économie-gestion","Français","Langues"],["SES","Management","Langues"]],
  serveur: [["Langues","Français","EPS"],["Langues","Économie-gestion","Français"],["Langues","SES","Français"]],
  receptionniste: [["Langues","Français","SES"],["Langues","Économie-gestion","Français"],["Langues","SES","Français"]],
  assurance: [["SES","Français","Maths"],["Droit et économie","Management","Français"],["Économie-gestion","Français","Maths"]],
  assistantdir: [["Français","Langues","SES"],["Management","Droit et économie","Langues"],["Économie-gestion","Français","Anglais"]],
  acheteur: [["SES","Langues","Maths"],["SES","Maths","Anglais"],["Maths","Sciences de l’ingénieur","Anglais"]],
  controleurgestion: [["Maths","SES","Anglais"],["Maths","SES","Français"],["Droit et économie","Management","Maths"]],
  environnement: [["SVT","Physique-chimie","Maths"],["SVT","Histoire-géo","Maths"],["SVT","Physique-chimie","Biologie-écologie"]],
  eolien: [["Sciences de l’ingénieur","Maths","Physique-chimie"],["Physique-chimie","Technologie","EPS"],["Maths","Physique-chimie","Anglais"]],
  frigoriste: [["Physique-chimie","Maths","Technologie"],["Physique-chimie","Maths","Sciences de l’ingénieur"],["Maths","Physique-chimie","Sciences de l’ingénieur"]],
  charpentier: [["Technologie","Maths","EPS"],["Maths","Technologie","Physique-chimie"],["Sciences de l’ingénieur","Maths","Physique-chimie"]],
  macon: [["Technologie","Maths","EPS"],["Maths","Technologie","Physique-chimie"],["Maths","Technologie","Économie"]],
  soudeur: [["Technologie","Maths","Physique-chimie"],["Maths","Physique-chimie","Technologie"],["Sciences de l’ingénieur","Maths","Physique-chimie"]],
  carrossier: [["Technologie","Maths","Arts plastiques"],["Maths","Physique-chimie","Technologie"],["Sciences de l’ingénieur","Maths","Physique-chimie"]],
  chimiste: [["Physique-chimie","Maths","SVT"],["Physique-chimie","Maths","Anglais"],["Physique-chimie","Maths","SVT"]],
  geometre: [["Maths","Physique-chimie","Histoire-géo"],["Maths","Physique-chimie","Sciences de l’ingénieur"],["Maths","Sciences de l’ingénieur","Physique-chimie"]],
  educcanin: [["SVT","Français","EPS"],["Biologie-écologie","SVT","Français"],["SVT","Français","Anglais"]],
  toiletteur: [["SVT","Français","Arts plastiques"],["SVT","Biologie-écologie","Français"],["Économie","SVT","Français"]],
  fleuriste: [["Arts plastiques","SVT","Français"],["Arts plastiques","Économie","SVT"],["Économie","Arts plastiques","Français"]],
  comedien: [["Théâtre (option)","Français","HLP"],["Français","Philosophie","Arts"],["Français","Théâtre (option)","Anglais"]],
  traducteur: [["Langues","Français","Histoire-géo"],["Langues","HLP","Français"],["Langues","Maths","Français"]],
  documentaliste: [["Français","HLP","Histoire-géo"],["Français","Anglais","Histoire-géo"],["Français","Histoire-géo","Philosophie"]],
  cpe: [["Français","SES","Philosophie"],["Français","Histoire-géo","Philosophie"],["SES","SVT","Français"]],
  diplomate: [["HGGSP","Langues","Français (écrit)"],["Histoire-géo","Langues","Philosophie"],["Langues","Histoire-géo","Français"]],
  agentsecu: [["Français","EPS","Anglais"],["EPS","Français","Prévention-santé-environnement"],["Français","Économie-gestion","Anglais"]],
  surveillant: [["Français","EPS","Histoire-géo"],["EPS","Français","Prévention-santé-environnement"],["Français","Histoire-géo","EPS"]],
  greffier: [["Français (écrit)","Histoire-géo","Philosophie"],["Français (écrit)","Philosophie","Histoire-géo"],["Français (écrit)","Histoire-géo","Anglais"]],
  prothesiste: [["Arts plastiques ou travaux manuels","SVT","Maths"],["SVT","Physique-chimie","Maths"],["SVT","Arts plastiques","Maths"]],
  audioprothesiste: [["Physique-chimie","SVT","Maths"],["Physique-chimie","Maths","SVT"],["Physique-chimie","Maths","SVT"]],
  secretairemed: [["Français","SVT","Anglais"],["Français","Sciences et techniques sanitaires et sociales","Économie"],["Français","Histoire-géo","Maths"]],
  assistantdentaire: [["SVT","Français (oral)","Anglais"],["SVT","Français","Biologie"],["SVT","Français","Anglais"]],
  avocat: [L.droit, L.droit, L.droit], infirmier: [L.paramed, L.paramed, L.paramed], electricien: [L.manuel, L.pro, L.techno],
  medecin: [L.sante, L.sante, L.sante], ingenieur: [L.sciences, L.sciences, L.techno], psychologue: [L.psy, L.psy, L.psy],
  sport: [L.sport, L.sport, L.sport], kine: [L.sante, L.sport, L.sante], commercial: [L.commerce, L.commerce, L.commerce],
  comptable: [L.gestion, L.gestion, L.gestion], developpeur: [L.info, L.info, L.info], prof: [L.enseign, L.enseign, L.enseign],
  veterinaire: [L.sante, L.sante, L.sante], policier: [L.securite, L.securite, L.securite], communitymanager: [L.com, L.com, L.com],
  pharmacien: [L.sante, L.sante, L.sante], sagefemme: [L.sante, L.sante, L.sante], dentiste: [L.sante, L.sante, L.sante],
  orthophoniste: [["Français (écrit et oral)", "SVT", "Langues vivantes", "Maths"], ["Français (écrit et oral)", "SVT", "Langues vivantes", "Maths"], ["Français (écrit et oral)", "SVT", "Langues vivantes", "Maths"]],
  aidesoignant: [L.social, L.social, L.pro], educateur: [L.social, L.social, L.social], architecte: [L.archi, L.archi, L.techno],
  pilote: [L.aero, L.aero, L.aero], journaliste: [L.journal, L.journal, L.journal], graphiste: [L.art, L.art, L.com],
  cuisinier: [L.manuel, L.pro, L.pro], mecanicien: [L.manuel, L.pro, L.techno], pompier: [L.securite, L.securite, L.securite],
  militaire: [L.securite, L.securite, L.sciences], marketing: [L.commerce, L.commerce, L.eco], osteo: [L.paramed, L.sante, L.sante],
  dieteticien: [L.bio, L.bio, L.bio], opticien: [L.techno, L.techno, L.pro], manip: [L.paramed, L.paramed, L.paramed],
  puericulture: [L.social, L.social, L.pro], assistantsocial: [L.social, L.social, L.social], datascientist: [L.info, L.sciences, L.info],
  cyber: [L.reseau, L.sciences, L.info], jeuxvideo: [L.info, L.info, L.info], notaire: [L.droit, L.droit, L.droit],
  banque: [L.commerce, L.commerce, L.eco], immobilier: [L.commerce, L.commerce, L.commerce], rh: [L.gestion, L.droit, L.commerce],
  patissier: [L.manuel, L.pro, L.manuel], coiffeur: [L.manuel, L.manuel, L.pro], estheticien: [L.manuel, L.pro, L.bio],
  plombier: [L.manuel, L.pro, L.techno], monteur: [L.com, L.com, L.art], pnc: [L.langues, L.langues, L.langues],
  asv: [L.bio, L.bio, L.agri], ergo: [L.paramed, L.paramed, L.paramed], psychomot: [L.paramed, L.paramed, L.paramed],
  preparateur: [L.bio, L.bio, L.bio], ambulancier: [L.social, L.social, L.social], techlabo: [L.bio, L.bio, L.bio],
  douanier: [L.securite, L.securite, L.droit], controleur: [L.sciences, L.aero, L.aero], maitrenageur: [L.sport, L.sport, L.sport],
  soigneur: [L.agri, L.agri, L.agri], agriculteur: [L.agri, L.agri, L.sciences], conducteur: [L.techno, L.techno, L.sciences],
  evenementiel: [L.commerce, L.commerce, L.commerce], uxdesigner: [L.com, L.art, L.art], photographe: [L.art, L.manuel, L.art],
  ingeson: [["Physique", "Maths", "Musique ou culture sonore", "Anglais"], ["Physique", "Maths", "Musique ou culture sonore", "Anglais"], ["Physique", "Maths", "Musique ou culture sonore", "Anglais"]],
  menuisier: [L.manuel, L.pro, L.techno], boulanger: [L.manuel, L.manuel, L.pro], paysagiste: [L.agri, L.manuel, L.archi],
  eje: [L.social, L.social, L.social], magistrat: [L.droit, L.droit, L.droit], juriste: [L.droit, L.droit, L.droit],
  podologue: [L.paramed, L.paramed, L.paramed], orthoptiste: [L.paramed, L.sante, L.paramed], aes: [L.social, L.social, L.pro],
  profsecond: [L.enseign, L.enseign, L.enseign], animateur: [L.social, L.social, L.social], archiint: [L.art, L.art, L.techno],
  chargecom: [L.com, L.com, L.com], anim3d: [L.art, L.art, L.com], reseaux: [L.reseau, L.reseau, L.sciences],
  maintenance: [L.techno, L.techno, L.pro], aeronautique: [L.techno, L.pro, L.securite], logistique: [L.gestion, L.gestion, L.eco],
  styliste: [L.art, L.art, L.art],
};
