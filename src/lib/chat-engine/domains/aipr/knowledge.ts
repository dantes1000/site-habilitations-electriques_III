// aipr/knowledge.ts
// Résumé des connaissances pour prompts système

export const RESUME_CONNAISSANCES = {
  obligation_legale: 'Arrêté du 22 décembre 2015 : formation obligatoire pour tout intervenant à proximité des réseaux',
  
  entree_vigueur: '1er janvier 2016',
  
  validite: '5 ans',
  
  trois_niveaux: {
    operateur: {
      nom: 'AIPR Opérateur',
      duree: '3 jours (21h)',
      public: 'Conducteurs d\'engins, terrassiers, canalisateurs',
      role: 'Réalise les travaux sur le terrain'
    },
    encadrant: {
      nom: 'AIPR Encadrant',
      duree: '5 jours (35h)',
      public: 'Chefs de chantier, conducteurs de travaux',
      role: 'Supervise les équipes opérationnelles'
    },
    concepteur: {
      nom: 'AIPR Concepteur',
      duree: '7 jours (49h)',
      public: 'Bureaux d\'études, maîtres d\'œuvre',
      role: 'Conçoit les projets à proximité des réseaux'
    }
  },
  
  objectif_reforme: 'Réduire les endommagements de réseaux (gaz, électricité, eau, télécoms)',
  
  reseaux_concernes: [
    'GAZ (GRTgaz, GRDF)',
    'Électricité (RTE, Enedis)',
    'Eau potable et eaux usées',
    'Télécommunications',
    'Chauffage urbain'
  ],
  
  procedures_cles: [
    'DT (Déclaration de projet de Travaux)',
    'DICT (Déclaration d\'Intention de Commencement de Travaux)',
    'Détection et localisation des réseaux',
    'Permis de fouilles'
  ],
  
  equipe_minimum: {
    operateur: 'Au moins 1 opérateur AIPR sur chantier',
    encadrant: 'Au moins 1 encadrant AIPR pour équipes ≥3 personnes'
  },
  
  sources_officielles: [
    'Arrêté du 22 décembre 2015',
    'Code de l\'environnement R.554-1 à R.554-62',
    'Guide MTE (Ministère de la Transition Écologique)',
    'Norme NF P 98-332'
  ]
};
