// Toutes les données du site, typées. Le reste du code ne fait que les afficher.

/** Filtres partagés entre « Le matériel » et « Les blocs ouverts ». */
export const FILTERS = {
  produit: 'Rôle produit',
  react: 'React',
  spring: 'Spring Boot',
  sap: 'SAP',
  salesforce: 'Salesforce',
  ia: 'IA générative',
  aws: 'AWS',
  terraform: 'Terraform',
  tests: 'Tests',
} as const;
export type FilterKey = keyof typeof FILTERS;

/** Mois au format « AAAA-MM ». */
export type Month = `${number}-${number}`;

export interface Project {
  id: string;
  name: string;
  /** Description en clair, affichée au-dessus du nom de code. */
  alias?: string;
  role: string;
  period: string;
  commits: number;
  desc: string;
  /** Ce que j'ai fait côté produit sur ce projet. */
  product?: string;
  bullets?: string[];
  stack: string[];
  keys: FilterKey[];
  color: string;
  start: Month;
  end: Month;
}

export interface Contribution {
  id: string;
  name: string;
  desc: string;
  keys: FilterKey[];
  /** Présent quand le projet figure dans le profil des commits. */
  span?: { start: Month; end: Month; commits: number };
}

export const FEATURED: Project[] = [
  {
    id: 'incentive', name: 'Incentive Collaborateur', alias: 'Primes des vendeurs en magasin', role: 'Full stack',
    period: 'janv. 2024 → déc. 2026', commits: 517, color: 'var(--rope)', start: '2024-01', end: '2026-12',
    desc: "Les responsables de magasin définissent des règles de primes, les vendeurs suivent leurs ventes éligibles et leurs gains. Mon projet principal, interface et serveur.",
    bullets: [
      'Calcul des primes à partir des données de facturation, filtres dynamiques et recherche tolérante aux accents.',
      'Création de règles en masse et import CSV robuste, offres commerciales et module de fidélité.',
      'Tableau de bord analytique Apache Superset intégré ; montée de version vers Java 25 et Spring Boot 4.',
    ],
    stack: ['React', 'TypeScript', 'MUI', 'Spring Boot 4', 'Java 25', 'PostgreSQL', 'Cypress'],
    keys: ['produit', 'react', 'spring', 'tests'],
    product: "Quatre PO se sont succédé : je les ai accueillis et formés au produit, à ses règles et à son historique.",
  },
  {
    id: 'studio-ia', name: "Studio d'IA générative", role: 'Serveur et IA',
    period: 'sept. → nov. 2026', commits: 124, color: '#2d6cdf', start: '2026-09', end: '2026-11',
    desc: "On crée ou modifie une démo web en dialoguant avec Claude, puis on la publie en un clic. J'ai conçu le serveur et son intégration au site des démos.",
    bullets: [
      'Agent IA dont les outils sont limités aux fichiers de sa propre démo.',
      "Versionnage git : chaque brouillon est une branche, chaque réponse de l'IA un commit.",
      'Aperçu en direct, pièces jointes (PDF, Word, Excel), déploiement sur trois environnements.',
    ],
    stack: ['Spring AI', 'Amazon Bedrock', 'Claude', 'Spring Boot 4', 'Java 25', 'Terraform'],
    keys: ['ia', 'spring', 'aws', 'terraform'],
  },
  {
    id: 'ca-flash', name: 'CA-Flash', alias: "Chiffre d'affaires des magasins", role: 'Full stack',
    period: 'avr. 2025 → nov. 2026', commits: 199, color: '#2f6b4f', start: '2025-04', end: '2026-11',
    desc: "Tableau de bord du chiffre d'affaires de chaque magasin, avec une vue consolidée pour le siège.",
    bullets: [
      "Agrégation des logiciels de caisse, de la fréquentation et des commandes de l'ERP SAP.",
      "Mise en cache pour limiter la charge sur SAP ; messages d'erreur clairs pour l'utilisateur.",
      "Prise en compte des centres d'audition, mesure d'audience.",
    ],
    stack: ['React 19', 'TanStack', 'shadcn/ui', 'Tailwind', 'Spring Boot 4', 'SAP'],
    keys: ['produit', 'react', 'spring', 'sap'],
    product: 'Projet mené sans PO : lien avec le métier, user stories, backlog et recette.',
  },
  {
    id: 'ipv', name: 'IPV', alias: 'Commande de verres et montures', role: 'Serveur et application historique',
    period: 'déc. 2023 → avr. 2025', commits: 175, color: '#c99a12', start: '2023-12', end: '2025-04',
    desc: "Outil de commande de produits optiques (montures, verres, pièces détachées) relié à l'ERP SAP.",
    bullets: [
      "Maintenance de l'application historique (Java 11, Tomcat), puis de sa réécriture en Spring Boot.",
      'Génération des fichiers de commande au format standard OMA envoyés aux fabricants de verres.',
      'Règles de calcul optique, tests unitaires, conteneurisation Docker.',
    ],
    stack: ['Java 11 → 21', 'Spring Boot', 'SOAP', 'Redis', 'PostgreSQL', 'Docker'],
    keys: ['spring', 'sap', 'tests'],
  },
];

export const MORE: Project[] = [
  {
    id: 'suivi', name: 'Suivi de Commandes', alias: 'Suivi des commandes clients', role: 'Full stack',
    period: 'févr. 2025 → sept. 2026', commits: 125, color: '#2d6cdf', start: '2025-02', end: '2026-09',
    desc: 'Suivi des commandes de toutes origines (e-commerce, magasin, après-vente) pour les trois enseignes, en interrogeant SAP.',
    stack: ['React 19', 'Spring Boot 3', 'SOAP'], keys: ['react', 'spring', 'sap'],
  },
  {
    id: 'registre', name: 'Registre légal des sociétés', role: 'Full stack',
    period: 'sept. 2023 → oct. 2025', commits: 144, color: '#2f6b4f', start: '2023-09', end: '2025-10',
    desc: 'Informations légales des sociétés du réseau (capital, représentants), raccordé au CRM Salesforce.',
    stack: ['React', 'Spring Boot', 'Salesforce'], keys: ['react', 'spring', 'salesforce'],
  },
  {
    id: 'rgpd', name: 'Demandes RGPD des clients', role: 'Full stack',
    period: 'nov. 2023 → févr. 2026', commits: 102, color: 'var(--rope)', start: '2023-11', end: '2026-02',
    desc: "Consulter, modifier ou supprimer les données d'un client, arrêter ses communications, avec journal des actions.",
    stack: ['React', 'Spring Boot', 'Java 17'], keys: ['react', 'spring'],
  },
  {
    id: 'auto-eval', name: 'Mon Auto Eval', alias: 'Audit qualité des magasins', role: 'Full stack',
    period: 'avr. 2024 → oct. 2026', commits: 83, color: '#c99a12', start: '2024-04', end: '2026-10',
    desc: "Parcours de certification des magasins, questionnaires et conformité AFNOR / VERITAS ; j'ai mis en place les tests de l'interface.",
    stack: ['React 19', 'Vitest', 'Cypress'], keys: ['react', 'tests'],
  },
];

export const OTHERS: Contribution[] = [
  { id: 'api-societes', name: 'API sociétés et magasins', desc: 'API serverless (AWS Lambda compilée en natif) sur les données Salesforce, documentée en OpenAPI.', keys: ['aws', 'salesforce'], span: { start: '2024-09', end: '2026-09', commits: 50 } },
  { id: 'api-caisse', name: 'API indicateurs de caisse', desc: 'Calcul des indicateurs de vente depuis les logiciels de caisse, traitements parallèles et cache.', keys: [], span: { start: '2025-07', end: '2026-11', commits: 37 } },
  { id: 'passerelle', name: "Passerelle d'API", desc: "Infrastructure as code (Terraform) des points d'entrée des API et de leur authentification.", keys: ['aws', 'terraform'], span: { start: '2025-01', end: '2026-11', commits: 45 } },
  { id: 'ats-ia', name: 'ATS-IA', desc: "Assistant IA interne de l'entreprise sur Amazon Bedrock ; base de connaissance construite à partir de PDF, en Python.", keys: ['ia', 'aws'], span: { start: '2025-09', end: '2026-03', commits: 17 } },
  { id: 'socle', name: 'Socle Spring Boot commun', desc: "Bibliothèque partagée par les applications Java de l'équipe : connecteur ServiceNow, connecteurs de données.", keys: ['spring'], span: { start: '2025-07', end: '2026-09', commits: 13 } },
  { id: 'visionneuse', name: 'Visionneuse documentaire', desc: 'Visionneuse PDF plein écran à accès sécurisé, créée de zéro.', keys: [], span: { start: '2026-09', end: '2026-11', commits: 12 } },
  { id: 'portail', name: 'Portail support', desc: 'Refonte avec le CMS headless Strapi 5 et Astro, déployée en conteneur sur AWS.', keys: ['aws'], span: { start: '2026-11', end: '2026-11', commits: 6 } },
  { id: 'donnees', name: 'Données et outillage', desc: 'Modèles dbt sur Snowflake, gabarits de comptes rendus PDF, infrastructure partagée.', keys: [] },
  { id: 'cdp', name: 'Démonstrateur Customer Data Platform', desc: 'Preuve de concept Apache Unomi : profils clients unifiés, segmentation, consentements RGPD.', keys: [] },
];

/** Une technologie, éventuellement reliée à un filtre de projets. */
export type Chip = string | [label: string, key: FilterKey];

export interface SkillGroup { name: string; color: string; chips: Chip[] }

export const SKILLS: SkillGroup[] = [
  { name: 'Produit', color: 'var(--rope)', chips: [['User stories', 'produit'], ['Gestion du backlog', 'produit'], 'Priorisation', ['Recette fonctionnelle', 'produit'], 'Démos utilisateurs', 'Animation de réunions métier', 'Onboarding des PO'] },
  { name: 'Back-end', color: 'var(--rope)', chips: ['Java 11 → 25', ['Spring Boot 2 → 4', 'spring'], 'Spring Data JPA', 'Spring Security', 'MapStruct', 'Liquibase'] },
  { name: 'Front-end', color: 'var(--sky)', chips: [['React 16 → 19', 'react'], 'TypeScript', 'Vite', 'TanStack Query et Router', 'Zustand', 'MUI', 'Tailwind CSS', 'shadcn/ui'] },
  { name: 'Intégration', color: 'var(--moss)', chips: ['REST / OpenAPI', 'SOAP / Apache CXF', ['SAP', 'sap'], ['Salesforce', 'salesforce'], 'ServiceNow', 'Apache Superset'] },
  { name: 'Données', color: 'var(--sun)', chips: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Snowflake', 'dbt'] },
  { name: 'Cloud AWS', color: 'var(--rope)', chips: ['ECS Fargate', ['Lambda', 'aws'], ['API Gateway', 'aws'], 'CloudFront', 'S3', 'SQS', ['Bedrock', 'ia']] },
  { name: 'DevOps', color: 'var(--sky)', chips: [['Terraform', 'terraform'], 'Docker', 'Bitbucket Pipelines', 'Maven', 'pnpm', 'SonarQube'] },
  { name: 'Sécurité', color: 'var(--moss)', chips: ['Okta (SSO)', 'OIDC', 'SAML2', 'PKCE', 'Droits par rôles'] },
  { name: 'Tests', color: 'var(--sun)', chips: [['JUnit', 'tests'], 'Testcontainers', 'MockMvc', ['Vitest', 'tests'], 'Testing Library', ['Cypress', 'tests']] },
  { name: 'IA', color: 'var(--rope)', chips: [['Spring AI', 'ia'], ['Amazon Bedrock', 'ia'], 'Claude', 'RAG', 'Python', 'Claude Code'] },
  { name: 'CMS et web', color: 'var(--sky)', chips: ['Strapi 5', 'Astro', 'Thymeleaf'] },
  { name: 'Aussi', color: 'var(--moss)', chips: ['Node.js', 'Express', 'Socket.IO', 'C# / .NET', 'Azure'] },
  { name: 'Langues et méthode', color: 'var(--sun)', chips: ['Anglais courant (un an à Dublin)', 'Scrum (Scrum Master en projet de fin d\'études)', 'Profil transverse', 'Autonomie', 'Force de proposition'] },
];

/** Les prises marquées du bloc de l'en-tête : la carrière, prise après prise. */
export interface Milestone { year: string; label: string; detail: string; target: string }
export const MILESTONES: Milestone[] = [
  { year: '2023', label: 'Uppli · ATS', detail: "Début de ma mission chez Audioptic Trade Services : registre des sociétés, demandes RGPD, commande de verres.", target: 'parcours' },
  { year: '2024', label: 'Incentive', detail: "Lancement d'Incentive Collaborateur, l'application de primes qui deviendra mon projet principal.", target: 'p-incentive' },
  { year: '2025', label: 'CA-Flash', detail: "Un produit mené sans PO : besoin, user stories, backlog, recette, et le développement front et back.", target: 'p-ca-flash' },
  { year: '2026', label: "Studio d'IA", detail: "Un studio où l'on crée des démos web en dialoguant avec Claude, sur Spring AI et Amazon Bedrock.", target: 'p-studio-ia' },
];

/** Projets présents dans le profil des commits (nom court, période, commits). */
export const TIMELINE: { name: string; start: Month; end: Month; commits: number }[] = [
  ...[...FEATURED, ...MORE].map(p => ({ name: p.name, start: p.start, end: p.end, commits: p.commits })),
  ...OTHERS.filter(o => o.span).map(o => ({ name: o.name, ...o.span! })),
];

export const PROFILE_MARKS: [Month, string, string][] = [
  ['2023-09', 'Départ', 'Registre, RGPD'],
  ['2024-01', 'Incentive', 'projet principal'],
  ['2025-04', 'CA-Flash', 'SAP, caisses'],
  ['2026-09', "Studio d'IA", 'Spring AI, Bedrock'],
];

/** Les deux mains de « Main gauche, main droite ». */
export const STRANDS = {
  prod: [
    ['Comprendre le besoin', 'Animation et participation aux réunions avec les équipes métier des magasins et du siège.'],
    ['Écrire', 'Rédaction des user stories et découpage des fonctionnalités.'],
    ['Prioriser', 'Gestion du backlog, arbitrages avec le métier.'],
    ['Valider', 'Recette fonctionnelle et démos aux utilisateurs.'],
    ['Transmettre', 'Accueil et formation de quatre PO successifs sur Incentive Collaborateur.'],
  ],
  tech: [
    ['Développer', 'Full stack Java / Spring Boot et React / TypeScript, de la base de données à la production.'],
    ['Intégrer', 'SAP, Salesforce, ServiceNow, logiciels de caisse, Snowflake.'],
    ['Estimer juste', "Je sais ce que coûte une fonctionnalité parce que je l'ai codée."],
    ['Garantir la qualité', 'Tests à chaque niveau, SonarQube, 522 revues de code en douze mois.'],
    ['Innover', 'IA générative appliquée : Spring AI, Amazon Bedrock, Claude.'],
  ],
} as const;

export const EMAIL = 'pro.cormier.yohann@gmail.com';
