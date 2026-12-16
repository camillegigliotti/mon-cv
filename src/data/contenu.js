// ─────────────────────────────────────────────────────────────
//  TOUT LE TEXTE DU SITE EST ICI.
//  Pour modifier une phrase : change le texte entre guillemets,
//  enregistre (Cmd + S), puis publie comme d'habitude.
//  Attention à garder les guillemets et les virgules en fin de ligne.
// ─────────────────────────────────────────────────────────────

export const moi = {
  nom: 'Camille Gigliotti',
  poste: 'Senior Product Manager',
  cabinet: 'Hubvisory',
  ville: 'Lille',
  email: 'camille.gigliotti@hubvisory.com',
};

// Les demandes de mission passent par le commercial de Hubvisory.
export const contact = {
  titre: 'Un produit à lancer, une équipe à structurer\u00a0? Parlons-en.',
  texte: "Les demandes de mission passent par Hubert Guislain, Business Manager chez Hubvisory. Il vous mettra en relation avec moi.",
  nom: 'Hubert Guislain',
  role: 'Business Manager, Hubvisory',
  email: 'hubert.guislain@hubvisory.com',
  sujet: 'Mission avec Camille Gigliotti',
};

export const accroche = {
  titre: 'Du cadrage à la croissance, des produits pilotés par la valeur.',
  texte:
    "Senior Product Manager chez Hubvisory, j'ai commercialisé un SaaS en 6 mois, porté la rétention d'un produit à 70 % à un an et réduit de 65 % le temps de qualification des besoins grâce à l'IA. Avec méthode, et dans la bonne humeur.",
  bouton: 'Parlons de votre produit',
};

// Les petites étiquettes qui se rangent toute seules dans l'animation d'accueil.
export const idees = {
  colonnes: ['Maintenant', 'Ensuite', 'Plus tard'],
  conclusion: 'Une feuille de route claire, partagée par tous.',
  etiquettes: [
    { texte: 'Le client veut une appli', colonne: 0, couleur: 'bleu' },
    { texte: 'Et si on testait ?', colonne: 0, couleur: 'cyan' },
    { texte: 'Le métier dit autre chose', colonne: 1, couleur: 'sarcelle' },
    { texte: 'Un MVP en 3 mois', colonne: 1, couleur: 'brume' },
    { texte: "On ajoute de l'IA ?", colonne: 2, couleur: 'cyan' },
    { texte: 'Refaire le tunnel d’achat', colonne: 2, couleur: 'bleu' },
  ],
};

export const situations = [
  {
    probleme: 'Vous avez une idée, pas encore de produit.',
    reponse:
      "Je cadre la vision, la proposition de valeur et le premier périmètre, puis j'accompagne jusqu'à la mise sur le marché. Je l'ai fait pour mon propre produit, et pour un SaaS commercialisé en 6 mois.",
  },
  {
    probleme: 'Votre équipe produit manque de cadre.',
    reponse:
      "Je structure la fonction produit : rituels, priorisation par la valeur, indicateurs, et une méthode adaptée à votre équipe plutôt qu'appliquée par principe (Scrum, Shape Up, Lean).",
  },
  {
    probleme: 'Le métier et la tech ne se comprennent plus.',
    reponse:
      "J'ai passé six ans côté métier avant de devenir PM. Je traduis les besoins du terrain en décisions produit claires, et je réduis les allers-retours entre équipes.",
  },
  {
    probleme: "Votre parcours d'achat perd des clients.",
    reponse:
      "E-commerce et expérience utilisateur sont mon fil rouge : personnalisation, tests A/B, refonte de parcours d'inscription et de paiement, sur le web comme sur mobile.",
  },
  {
    probleme: "Vous voulez mettre l'IA au service de vos équipes.",
    reponse:
      "J'intègre l'IA générative dans le cycle produit (discovery, cadrage, user stories, documentation) et j'ai animé une formation « AI PM » pour un client de Hubvisory.",
  },
];

export const atouts = [
  {
    titre: 'Je viens du terrain',
    texte:
      "E-merchandiser, puis chargée de relation clientèle : je connais les contraintes des équipes métier parce que je les ai vécues.",
  },
  {
    titre: "J'ai entrepris",
    texte:
      "J'ai cofondé Pandi-Panda et je l'ai construit de zéro jusqu'à sa commercialisation. Je sais ce que coûte chaque fonctionnalité.",
  },
  {
    titre: 'Je structure, avec le sourire',
    texte:
      "Proactive, je remets de l'ordre dans les idées et dans les équipes. On me dit aussi qu'il est agréable de travailler avec moi.",
  },
];

// Les études de cas. Chacune a sa propre page.
export const realisations = [
  {
    slug: 'pandi-panda',
    couleur: 'bleu',
    nom: 'Pandi-Panda',
    role: 'Cofondatrice, CPO et CMO',
    dates: 'août 2024 à juin 2026',
    lieu: 'Lille, incubée à EuraTechnologies et à la French Tech',
    resume: 'Créer un produit de zéro, et le voir trouver ses clients.',
    chiffreCle: { valeur: '70 %', libelle: 'de rétention à un an' },
    contexte:
      "Entre parents employeurs et assistantes maternelles, tout est compliqué : contrat, calcul du salaire, congés, planning, démarches administratives. Pandi-Panda est une application web installable sur téléphone (une PWA) qui accompagne les deux côtés sur tout l'aspect légal et administratif.",
    actions: [
      'Définition de la vision produit, de la proposition de valeur et du modèle économique, du besoin jusqu’à la monétisation',
      'Conception de parcours métier complexes : contrats, calcul de salaire, congés, planning, démarches',
      'Acquisition par le référencement, le contenu et un podcast',
      'Lauréate du concours de pitch Amazing Ladies',
    ],
    resultats: [
      { valeur: '+60 %', libelle: "d'inscriptions au premier trimestre" },
      { valeur: '70 %', libelle: 'de rétention à un an' },
      { valeur: '1 %', libelle: 'de churn par mois' },
      { valeur: '1 200+', libelle: 'membres dans la communauté' },
      { valeur: '4,9/5', libelle: 'de note Google' },
    ],
    pourVous:
      "Porter un produit sans filet m'a appris à aller à l'essentiel : chaque fonctionnalité doit gagner sa place auprès des utilisateurs.",
  },
  {
    slug: 'olympe-legal',
    couleur: 'sarcelle',
    nom: 'Olympe.legal',
    role: 'First Product Manager',
    dates: 'septembre 2022 à juillet 2024',
    lieu: 'Lille',
    resume: "Bâtir la fonction produit d'une startup, et commercialiser en 6 mois.",
    chiffreCle: { valeur: '6 mois', libelle: 'pour commercialiser le SaaS' },
    contexte:
      "Olympe.legal édite un SaaS de conformité RGPD qui intègre l'IA générative : Olympe GPT, une sorte de ChatGPT des données personnelles pour les entreprises. J'étais la seule Product Manager, avec six développeurs, un designer UX/UI et les deux fondateurs.",
    actions: [
      'Structuration de la fonction produit, à partir de zéro',
      'Passage de Scrum à Shape Up pour livrer plus sereinement',
      'Priorisation par la valeur pour aller vite au marché',
    ],
    resultats: [
      { valeur: '6 mois', libelle: 'pour commercialiser la première solution' },
      { valeur: '+40 %', libelle: "d'adoption sur les parcours clés d'Olympe GPT" },
      { valeur: '500', libelle: 'utilisateurs actifs' },
    ],
    pourVous:
      "Je sais poser un cadre produit là où il n'y en a pas, sans ralentir une équipe qui doit livrer.",
  },
  {
    slug: 'du-metier-au-produit',
    couleur: 'cyan',
    nom: 'Du métier au produit',
    role: 'E-merchandiser, relation client, puis Product Analyst',
    dates: '2013 à 2020',
    lieu: 'Digital Home (groupe Fremaux Delorme) puis Nocibé',
    resume: "Six ans côté métier avant de passer côté produit.",
    chiffreCle: { valeur: '+10 %', libelle: 'de conversion chez Nocibé' },
    contexte:
      "J'ai commencé par l'e-commerce multi-sites et multi-pays sous Magento (Yves Delorme France, Royaume-Uni et États-Unis, Olivier Desforges, Laurence Tavernier), puis la relation client sur les sites du groupe. Chez Nocibé, je suis passée à l'analyse produit et à la personnalisation.",
    actions: [
      'Animation des sites e-commerce de plusieurs marques et pays',
      'Relation client et remontée des retours du terrain aux équipes produit et e-commerce',
      "Cadrage et déploiement de l'outil de personnalisation Qubit chez Nocibé",
    ],
    resultats: [
      { valeur: '+10 %', libelle: 'de taux de conversion sur les parcours ciblés' },
      { valeur: '5', libelle: 'scénarios de personnalisation en production' },
      { valeur: '3', libelle: 'tests A/B menés' },
    ],
    pourVous:
      "Je parle la langue des équipes métier. C'est souvent ce qui manque pour qu'un produit soit vraiment adopté.",
  },
];

// Le parcours, du plus récent au plus ancien.
export const parcours = [
  {
    dates: 'Aujourd’hui',
    poste: 'Senior Product Manager, expertise IA',
    entreprise: 'Hubvisory',
    detail: 'Formation « AI PM » animée pour un client, IA générative dans tout le cycle produit.',
  },
  {
    dates: '2026',
    poste: 'Senior Product Manager',
    entreprise: 'Refectory',
    detail:
      "Six produits pilotés en même temps pour 16 000 entreprises clientes et 35 000 commandes par jour. Un agent IA de qualification des besoins : −65 % de temps de qualification.",
  },
  {
    dates: '2024 à 2026',
    poste: 'Cofondatrice, CPO et CMO',
    entreprise: 'Pandi-Panda',
    detail: 'Un produit créé de zéro, aujourd’hui commercialisé.',
    lien: 'pandi-panda',
  },
  {
    dates: '2022 à 2024',
    poste: 'First Product Manager',
    entreprise: 'Olympe.legal',
    detail: 'Un SaaS commercialisé en 6 mois.',
    lien: 'olympe-legal',
  },
  {
    dates: '2022',
    poste: 'Product Manager, expérience utilisateur',
    entreprise: 'Oney',
    detail: "Trois parcours clés de l'application Oney+ optimisés, en lien avec cinq squads.",
  },
  {
    dates: '2019 à 2020',
    poste: 'Product Analyst et e-merchandising',
    entreprise: 'Nocibé',
    detail: '+10 % de conversion grâce à la personnalisation.',
    lien: 'du-metier-au-produit',
  },
  {
    dates: '2013 à 2019',
    poste: 'E-merchandiser, puis relation client',
    entreprise: 'Digital Home (groupe Fremaux Delorme)',
    detail: 'E-commerce multi-marques et multi-pays.',
    lien: 'du-metier-au-produit',
  },
];

export const formation = [
  'Master 2 Product Manager, OpenClassrooms',
  'Master 1 Communication et Marketing, EFAP',
  'Français, anglais courant',
];

export const audela = {
  podcast: {
    nom: 'Métro Boulot Doudou',
    texte:
      "J'anime ce podcast sur la parentalité dans le milieu professionnel.",
    lien: 'https://open.spotify.com/episode/0i6rp1zb3HLHqpPx6lpN0C',
    embed: 'https://open.spotify.com/embed/episode/0i6rp1zb3HLHqpPx6lpN0C',
  },
  autres: [
    {
      titre: 'Présidente de l’association des parents d’élèves',
      texte: "J'organise les événements de l'école de nos filles avec l'équipe du bureau.",
    },
    {
      titre: 'Mon premier semi-marathon',
      texte: 'Bouclé. La preuve que je tiens la distance.',
    },
    {
      titre: 'Yoga et Pilates',
      texte: "Pour garder l'équilibre, au sens propre comme au figuré.",
    },
  ],
};

// La boîte à outils : logiciels, IA et méthodes.
export const boiteAOutils = {
  ia: {
    titre: 'IA générative',
    outils: ['Claude', 'ChatGPT', 'Gemini', 'Agents IA'],
    usages: [
      'Discovery, cadrage, user stories et documentation assistés par l’IA',
      "Conception d'un agent IA de qualification des besoins : −65 % de temps de qualification",
      'Base de connaissances produit accessible par l’IA à 60 collaborateurs',
      'Animation d’une formation « AI PM » pour un client de Hubvisory',
    ],
  },
  ceSite: {
    titre: 'Ce site, je l’ai construit avec l’IA',
    texte:
      "Je n'avais jamais écrit une ligne de code. J'ai conçu ce site avec Claude, l'assistant IA d'Anthropic : positionnement, structure, design et code. Il est développé avec Astro et publié avec GitHub.",
    outils: ['Claude', 'Astro', 'VS Code', 'GitHub'],
  },
  categories: [
    { titre: 'Pilotage produit', outils: ['Jira', 'Confluence', 'Notion'] },
    { titre: 'Design et UX', outils: ['Figma'] },
    { titre: 'Data et mesure', outils: ['Amplitude', 'GA4', 'Qubit', 'A/B testing'] },
    { titre: 'E-commerce', outils: ['Magento', 'Sparkow', 'SEO'] },
    { titre: 'Méthodes', outils: ['Scrum', 'Shape Up', 'Lean startup', 'OKR'] },
  ],
};

// La courbe animée de l'accueil : les 4 étapes et leur chiffre clé.
export const courbe = {
  etapes: [
    { nom: 'Cadrage', chiffre: 'Vision et valeur' },
    { nom: 'MVP', chiffre: '6 mois pour commercialiser' },
    { nom: 'Lancement', chiffre: '+60 % d’inscriptions' },
    { nom: 'Croissance', chiffre: '70 % de rétention' },
  ],
};
