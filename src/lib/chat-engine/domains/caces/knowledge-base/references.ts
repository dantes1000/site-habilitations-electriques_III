/**
 * Base de connaissances - RÉFÉRENCES RÉGLEMENTAIRES ET DOCUMENTAIRES
 * 
 * Textes légaux, recommandations CNAM, guides INRS, documentation CARSAT
 */

export interface Reference {
  id: string;
  type: 'Loi' | 'Décret' | 'Arrêté' | 'Circulaire' | 'Recommandation CNAM' | 'Guide INRS' | 'Norme' | 'Jurisprudence';
  titre: string;
  reference: string;
  datePublication?: string;
  url?: string;
  resume: string;
  pointsClefs: string[];
}

export const REFERENCES: Reference[] = [
  // TEXTES LÉGAUX
  {
    id: 'ref-legal-001',
    type: 'Loi',
    titre: 'Code du travail - Article R4323-55',
    reference: 'Article R4323-55',
    url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018532086',
    resume: 'Obligation de formation à la conduite des équipements de travail mobiles automoteurs et des équipements de levage',
    pointsClefs: [
      'Formation théorique et pratique obligatoire',
      'Formation à la conduite en sécurité',
      'Connaissance des lieux et instructions',
      'Conditions fixées par arrêté ministériel'
    ]
  },
  {
    id: 'ref-legal-002',
    type: 'Décret',
    titre: 'Code du travail - Article R4323-56 (modifié)',
    reference: 'Article R4323-56',
    datePublication: '18 avril 2025',
    url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018532084',
    resume: 'Autorisation de conduite obligatoire délivrée par l\'employeur après vérification de 3 conditions',
    pointsClefs: [
      'Autorisation de conduite OBLIGATOIRE',
      'Délivrée par l\'EMPLOYEUR uniquement',
      'Aptitude médicale (certificat médical)',
      'Contrôle connaissances et savoir-faire',
      'Connaissance des lieux et consignes',
      'Certificat médical valable 5 ans (depuis avril 2025, anciennement 1 an)'
    ]
  },
  {
    id: 'ref-legal-003',
    type: 'Loi',
    titre: 'Code du travail - Article R4323-57',
    reference: 'Article R4323-57',
    url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018532082',
    resume: 'Obligation de vérifier régulièrement que les conditions de délivrance de l\'autorisation restent remplies',
    pointsClefs: [
      'Évaluation ANNUELLE obligatoire des conducteurs',
      'Vérification maintien aptitude et compétences',
      'Indépendant de la validité du CACES®',
      'L\'employeur peut retirer l\'autorisation à tout moment'
    ]
  },
  {
    id: 'ref-legal-004',
    type: 'Arrêté',
    titre: 'Arrêté du 26 septembre 2025 - Conditions formation équipements de travail',
    reference: 'Arrêté 26/09/2025',
    datePublication: '26 septembre 2025',
    url: 'https://www.legifrance.gouv.fr',
    resume: 'Remplace l\'arrêté du 2 décembre 1998. Définit les conditions de formation et d\'évaluation',
    pointsClefs: [
      'Certificat médical valable 5 ans',
      'Contenu théorique et pratique',
      'Référentiels CNAM recommandés',
      'Évaluation formalisée'
    ]
  },
  {
    id: 'ref-legal-005',
    type: 'Circulaire',
    titre: 'Circulaire DRT 99/7 du 15 juin 1999',
    reference: 'Circulaire DRT 99/7',
    datePublication: '15 juin 1999',
    resume: 'Circulaire d\'application de l\'arrêté du 2 décembre 1998 sur la formation à la conduite',
    pointsClefs: [
      'Précise les modalités d\'application',
      'Cas des intérimaires et entreprises extérieures',
      'Responsabilités employeur / ETT / entreprise utilisatrice',
      'Contenu de l\'autorisation de conduite'
    ]
  },
  {
    id: 'ref-legal-006',
    type: 'Jurisprudence',
    titre: 'Cour de cassation - 27 mars 2013',
    reference: 'Cass. Soc. 27/03/2013',
    datePublication: '27 mars 2013',
    resume: 'Obligation de sécurité de résultat de l\'employeur. Responsabilité en cas d\'accident avec conducteur non autorisé',
    pointsClefs: [
      'Responsabilité pénale de l\'employeur',
      'Faute inexcusable possible',
      'Absence d\'autorisation = manquement grave',
      'Indemnisation intégrale des victimes'
    ]
  },

  // RECOMMANDATIONS CNAM
  {
    id: 'ref-cnam-001',
    type: 'Recommandation CNAM',
    titre: 'Recommandation R489 - Chariots élévateurs',
    reference: 'R489',
    datePublication: '1er janvier 2020',
    url: 'https://www.inrs.fr/media.html?refINRS=ED%206209',
    resume: 'Remplace R389. 9 catégories de chariots élévateurs : 1A, 1B, 2A, 2B, 3, 4, 5, 6, 7',
    pointsClefs: [
      'Validité 5 ans',
      '9 catégories couvrant tous types de chariots',
      'Référentiel RC2020',
      'QCM 60 questions, seuil 70%',
      'Évaluation pratique A/B/C'
    ]
  },
  {
    id: 'ref-cnam-002',
    type: 'Recommandation CNAM',
    titre: 'Recommandation R486 - PEMP (nacelles)',
    reference: 'R486',
    datePublication: '1er janvier 2020',
    url: 'https://www.inrs.fr/media.html?refINRS=ED%206207',
    resume: 'Remplace R386. 3 catégories de nacelles : A (verticales), B (multidirectionnelles), C (sans production)',
    pointsClefs: [
      'Validité 5 ans',
      'Cat. A : PEMP verticales (ciseaux)',
      'Cat. B : PEMP multidirectionnelles (articulées, télescopiques)',
      'Cat. C : conduite sans production de travail en hauteur',
      'Référentiel RC2020'
    ]
  },
  {
    id: 'ref-cnam-003',
    type: 'Recommandation CNAM',
    titre: 'Recommandation R482 - Engins de chantier',
    reference: 'R482',
    datePublication: '1er janvier 2020',
    url: 'https://www.inrs.fr/media.html?refINRS=ED%206203',
    resume: 'Remplace R372m. 11 catégories couvrant tous engins de chantier et carrières',
    pointsClefs: [
      'Validité 10 ans (exception)',
      '11 catégories : A, B1, B2, B3, C1, C2, C3, D, E, F, G',
      'Secteurs BTP, TP, carrières, mines',
      'Formation technique approfondie'
    ]
  },
  {
    id: 'ref-cnam-004',
    type: 'Recommandation CNAM',
    titre: 'Recommandation R483 - Grues mobiles',
    reference: 'R483',
    datePublication: '1er janvier 2020',
    url: 'https://www.inrs.fr',
    resume: 'Remplace R383. 2 catégories de grues mobiles automotrices',
    pointsClefs: ['Validité 5 ans', 'Cat. 1 : ≤ 60 tm', 'Cat. 2 : > 60 tm', 'Formation longue et technique']
  },
  {
    id: 'ref-cnam-005',
    type: 'Recommandation CNAM',
    titre: 'Recommandation R487 - Grues à tour',
    reference: 'R487',
    datePublication: '1er janvier 2020',
    url: 'https://www.inrs.fr',
    resume: 'Remplace R377. 3 catégories de grues à tour (GME, GMA, montage)',
    pointsClefs: ['Validité 5 ans', 'Formation BTP hautement qualifiée', 'Habilitation spécifique']
  },
  {
    id: 'ref-cnam-006',
    type: 'Recommandation CNAM',
    titre: 'Recommandation R490 - Grues auxiliaires',
    reference: 'R490',
    datePublication: '1er janvier 2020',
    url: 'https://www.inrs.fr',
    resume: 'Remplace R390. 2 catégories de grues auxiliaires de chargement',
    pointsClefs: ['Validité 5 ans', 'Montées sur véhicule porteur', 'Logistique et transport']
  },
  {
    id: 'ref-cnam-007',
    type: 'Recommandation CNAM',
    titre: 'Recommandation R484 - Ponts roulants et portiques',
    reference: 'R484',
    datePublication: '1er janvier 2020',
    url: 'https://www.inrs.fr',
    resume: 'Nouvelle recommandation 2020. 2 catégories de ponts roulants et portiques',
    pointsClefs: ['Validité 5 ans', 'Utilisation industrielle', 'Manutention lourde']
  },
  {
    id: 'ref-cnam-008',
    type: 'Recommandation CNAM',
    titre: 'Recommandation R485 - Gerbeurs à conducteur accompagnant',
    reference: 'R485',
    datePublication: '1er janvier 2020',
    url: 'https://www.inrs.fr',
    resume: 'Nouvelle recommandation 2020. 2 catégories de gerbeurs à conducteur accompagnant',
    pointsClefs: ['Validité 5 ans', 'Gerbeurs légers à pied', 'Logistique entrepôts']
  },

  // GUIDES INRS
  {
    id: 'ref-inrs-001',
    type: 'Guide INRS',
    titre: 'ED 6348 - Guide pratique des autorisations de conduite',
    reference: 'INRS ED 6348',
    url: 'https://www.inrs.fr/media.html?refINRS=ED%206348',
    resume: 'Guide complet sur les autorisations de conduite : obligations, procédures, modèles',
    pointsClefs: [
      'Distinction CACES® / autorisation',
      'Modèles de documents',
      'Procédure de délivrance',
      'Cas particuliers (intérim, entreprises extérieures)',
      'Évaluation annuelle'
    ]
  },
  {
    id: 'ref-inrs-002',
    type: 'Guide INRS',
    titre: 'ED 96 - Chariots automoteurs de manutention',
    reference: 'INRS ED 96',
    url: 'https://www.inrs.fr/media.html?refINRS=ED%2096',
    resume: 'Guide de sécurité pour l\'utilisation des chariots élévateurs',
    pointsClefs: [
      'Choix du chariot adapté',
      'Vérifications et maintenance',
      'Règles de circulation',
      'Prévention des risques'
    ]
  },
  {
    id: 'ref-inrs-003',
    type: 'Guide INRS',
    titre: 'Base de données OTC - Organismes Testeurs Certifiés',
    reference: 'Base OTC INRS',
    url: 'https://www.inrs.fr/publications/bdd/caces.html',
    resume: 'Liste officielle des 270+ Organismes Testeurs Certifiés en France',
    pointsClefs: [
      'Recherche par recommandation',
      'Recherche par région',
      'Vérification certification OTC',
      'Coordonnées des centres'
    ]
  },
  {
    id: 'ref-inrs-004',
    type: 'Guide INRS',
    titre: 'Référentiel RC2020 - Référentiel de certification CACES®',
    reference: 'RC2020',
    datePublication: '2020',
    resume: 'Référentiel commun à toutes les recommandations CACES® depuis 2020',
    pointsClefs: [
      'Modalités d\'évaluation théorique et pratique',
      'Critères de réussite',
      'Exigences de certification OTC',
      'Procédures de délivrance'
    ]
  }
];

export function getReferencesByType(type: Reference['type']): Reference[] {
  return REFERENCES.filter(r => r.type === type);
}

export function getReferenceById(id: string): Reference | undefined {
  return REFERENCES.find(r => r.id === id);
}

export default REFERENCES;