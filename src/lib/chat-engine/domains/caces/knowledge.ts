// caces/knowledge.ts
// Résumé des connaissances pour prompts système

export const RESUME_CONNAISSANCES = {
  obligation_legale: 'Code du travail R4323-55 à R4323-57 : Formation + Autorisation de conduite obligatoires',
  
  distinction_critique: {
    autorisation_conduite: {
      statut: 'OBLIGATOIRE par la loi (R4323-56)',
      delivree_par: 'Employeur uniquement',
      validite: 'Tant que salarié reste compétent',
      transferable: 'NON - propre à l\'entreprise et au site',
      base_sur: '3 conditions réglementaires (aptitude médicale + compétences + connaissance site)'
    },
    caces: {
      statut: 'Recommandation CNAM (non obligatoire)',
      delivre_par: 'Organismes Testeurs Certifiés (OTC)',
      validite: '5 ans (10 ans pour R482)',
      transferable: 'OUI - valable dans toute la France',
      note: 'NE REMPLACE PAS l\'autorisation de conduite'
    }
  },
  
  trois_conditions_r4323_56: {
    condition1: 'Aptitude médicale (certificat médecin du travail, valable 5 ans)',
    condition2: 'Compétences (CACES® valide OU formation interne documentée)',
    condition3: 'Connaissance du site (instructions sécurité spécifiques)'
  },
  
  referentiels_principaux: {
    r489: {
      nom: 'Chariots élévateurs',
      version: 'v9 (2021)',
      categories: '9 (1A à 7)',
      validite: '5 ans',
      plus_courant: 'Cat. 3 (chariots frontaux ≤6T)'
    },
    r486: {
      nom: 'Nacelles (PEMP)',
      categories: '3 (A, B, C)',
      validite: '5 ans'
    },
    r482: {
      nom: 'Engins de chantier',
      categories: '11 (A à G)',
      validite: '10 ans',
      particularite: 'Seul CACES® valable 10 ans'
    },
    autres: 'R483 (grues mobiles), R487 (grues tour), R490 (grues auxiliaires), R484 (ponts), R485 (gerbeurs)'
  },
  
  public_cible: {
    debutants: 'Formation initiale CACES® (aucune expérience requise)',
    experimentes: 'Recyclage CACES® (avant expiration du certificat)',
    entreprises: 'Autorisation de conduite interne (alternative légale au CACES®)'
  },
  
  duree_formations: {
    initial_chariots: '35h minimum (théorie + pratique)',
    recyclage: '14h minimum',
    note: 'Durées variables selon catégorie et expérience'
  },
  
  evaluation_annuelle_obligatoire: 'L\'employeur doit évaluer les compétences chaque année (R4323-57) même avec CACES® valide',
  
  responsabilites: {
    employeur: 'Obligation de sécurité de résultat + délivrance autorisation',
    sanctions: 'Responsabilité pénale en cas d\'accident sans autorisation',
    documents_conserver: 'Autorisations, certificats médicaux, évaluations (3 ans minimum)'
  },
  
  avantages_formation_interne: {
    legal: 'Légalement acceptable si bien documentée',
    cout: 'Moins cher que CACES® (500-1200€ vs 700-1600€)',
    limite: 'Reconnaissance limitée hors entreprise'
  },
  
  sources_officielles: [
    'Code du travail R4323-55 à R4323-57',
    'Recommandations INRS (R489, R486, R482, etc.)',
    'INRS ED 6348 (Guide autorisations)',
    'Arrêté 26 septembre 2025',
    'Liste OTC : https://www.inrs.fr/publications/bdd/caces.html'
  ]
};