// Contenu institutionnel partagé entre les pages publiques.
// Règle : aucun texte factice — les éléments non fournis affichent
// la mention « [À fournir par le CSN] ».

export const A_FOURNIR = "[À fournir par le CSN]";

export const CSN = {
  nom: "Conseil Scientifique National",
  sigle: "CSN",
  tutelle:
    "Ministère de l'Enseignement Supérieur, Universitaire, Recherche Scientifique et Innovations",
  republique: "République Démocratique du Congo",
};

export const CADRE_LEGAL = {
  annee: "1982",
  ordonnance:
    "Ordonnance-loi n° 82-040 du 5 novembre 1982 (abrogée)",
  loi: "Loi n° 26/031 du 06 août 2026",
  journalOfficiel: "Journal officiel du 20 août 2026",
  resume:
    "Organe de coordination, de programmation et d'évaluation des activités scientifiques nationales et Conseil d'administration de l'ensemble des institutions publiques de recherche en République Démocratique du Congo.",
};

export const LOI_26_031 = {
  reference: "Loi n° 26/031 du 06 août 2026",
  objet:
    "portant principes fondamentaux relatifs à la Recherche Scientifique et Technologique en République Démocratique du Congo",
  journalOfficiel: "Journal officiel du 20 août 2026",
  entreEnVigueur:
    "Entrée en vigueur 30 jours après publication au Journal officiel (art. 114).",
  conformite:
    "Délai de mise en conformité de 12 mois (art. 109).",
  abrogation:
    "L'ordonnance-loi n° 82-040 du 5 novembre 1982 est abrogée (art. 113).",
};

export const CONTACT = {
  adresse:
    "Immeuble Kasaï (2e niveau), commune de la Gombe, Kinshasa, République Démocratique du Congo",
  telephone: "+243 99 21 454",
  email: null as string | null, // [À fournir par le CSN]
  horaires: "Du lundi au vendredi, de 08h30 à 17h30.",
};

// Comptes officiels à brancher une fois vérifiés — null = non publié.
export const RESEAUX_SOCIAUX = [
  {
    label: "Facebook",
    url: "https://www.facebook.com/csnrdc/directory_intro",
  },
  {
    label: "YouTube",
    url: "https://www.youtube.com/channel/UCeWDyg-AE9L7Abc3uLu61Ig",
  },
  { label: "X (Twitter)", url: null as string | null },
  { label: "LinkedIn", url: null as string | null },
];

// Rôles du CSN tels que définis par la Loi n° 26/031 du 06 août 2026.
// Les attributions détaillées relèvent des textes d'application à venir.
export const MISSIONS_CSN = [
  {
    titre: "Coordonner",
    description:
      "Organe de coordination des activités scientifiques nationales (art. 27).",
  },
  {
    titre: "Programmer",
    description:
      "Contribue à la programmation des activités de recherche scientifique et technologique (art. 27).",
  },
  {
    titre: "Évaluer",
    description:
      "Évalue les activités scientifiques nationales (art. 64).",
  },
  {
    titre: "Administrer",
    description:
      "Conseil d'administration de l'ensemble des institutions publiques de recherche (art. 27).",
  },
  {
    titre: "Coordonner intersectoriellement",
    description:
      "Assure la coordination intersectorielle de la recherche (art. 32).",
  },
  {
    titre: "Rassembler les budgets",
    description:
      "Rassemble les budgets des institutions de recherche scientifique et d'innovation technologique et les soumet au Ministre (art. 78).",
  },
  {
    titre: "Textes d'application",
    description:
      "Attributions détaillées [À préciser par texte d'application].",
  },
];

export const GOUVERNANCE = {
  composition:
    "Composition applicable jusqu'aux textes d'application de la Loi n° 26/031 : le Conseil est composé de 19 à 25 membres nommés pour un mandat de 5 ans renouvelable par le Président de la République sur proposition de la tutelle.",
  organes: [
    {
      nom: "La Plénière",
      description:
        "Instance délibérante suprême du Conseil, saisie des questions relevant de ses attributions.",
    },
    {
      nom: "Le Présidium",
      description:
        "Organe de direction qui assure la coordination des travaux du Conseil entre deux sessions.",
    },
    {
      nom: "Le Secrétariat permanent",
      description:
        "Assure l'administration, le suivi des travaux et la mise en œuvre des décisions du Conseil.",
    },
  ],
  commissions:
    "Le Conseil s'appuie sur des commissions scientifiques spécialisées.",
};

export const DOMAINES_CENTRES = [
  "Sciences et Technologies",
  "Sciences de la Vie et Santé",
  "Environnement et Ressources Naturelles",
  "Sciences Humaines et Sociales",
  "Centres Multidisciplinaires",
  "Innovation et Financement",
] as const;

export const PARTENAIRE_NOTE =
  "L'INRB (Institut National de Recherche Biomédicale), rattaché au Ministère de la Santé pour ses activités cliniques, entretient un partenariat étroit avec le CSN.";
