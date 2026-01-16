/**
 * Base de connaissances des formations CACES® et des procédures d'autorisation de conduite
 * CORRIGÉ : Ajout de la qualification débutant/expérimenté
 */

export const FORMATIONS = {
  // ==================== FORMATIONS CACES® INITIALES ====================
  
  'CACES-R489-Cat1': {
    id: 'CACES-R489-Cat1',
    nom: 'CACES® R489 Catégorie 1 - Chariots élévateurs (conducteur porté, traction électrique)',
    type: 'CACES®',
    profileType: 'initial', // ← AJOUT
    description: 'Formation INITIALE à la conduite en sécurité des chariots élévateurs de catégorie 1 selon le référentiel R489 v9',
    code_travail: {
      obligation_employeur: "L'employeur doit s'assurer que les conducteurs de chariots élévateurs ont reçu une formation adéquate (R4323-55).",
      autorisation_conduite_obligatoire: true,
      base_legale: ['R4323-55', 'R4323-56', 'R4323-57', 'L4141-2'],
      evaluation_annuelle: "Obligation d'évaluation annuelle des compétences du conducteur (R4323-57)"
    },
    referentiel: {
      norme: 'R489 v9 (2021)',
      organisme: 'CNAMTS/INRS',
      conforme_norme: 'NF EN ISO 18878:2013'
    },
    contenu: {
      theorique: [
        'Réglementation et responsabilités',
        'Caractéristiques techniques des chariots (catégorie 1)',
        'Prévention des risques (renversement, chute de charge, piétons)',
        "Vérifications et maintenance d'usage",
        'Principes de stabilité et de chargement'
      ],
      pratique: [
        'Prise en main du chariot et vérifications préalables',
        'Déplacements sans et avec charge',
        'Manutention de charges (levage, dépilage, empilage)',
        'Circulation en milieu encombré',
        'Exercices de sécurité'
      ],
      duree: {
        initiale: '35 heures minimum (21h théorie, 14h pratique)',
        recyclage: '14 heures minimum'
      }
    },
    public: {
      type: 'debutant_ou_experimente', // ← AJOUT
      concerne: 'Toute personne amenée à conduire des chariots élévateurs de catégorie 1',
      prerequis: ['Être âgé de 18 ans minimum', 'Aptitude médicale (avis médecin du travail)', "Maîtrise de la langue française"],
      aucune_experience_requise: true // ← AJOUT
    },
    validation: {
      type: 'Examen théorique et pratique',
      certificateur: 'Organisme habilité CARSAT ou certificateur accrédité (AFNOR, BV, etc.)',
      validite: {
        duree: '5 ans (recommandation INRS)',
        renouvellement: 'Recyclage obligatoire avant expiration',
        note_importante: "La validité du CACES® n'exonère pas l'employeur de son obligation d'évaluation annuelle"
      }
    },
    engin: 'chariot', // ← AJOUT pour détection
    liens_utiles: [
      'https://www.inrs.fr/risques/conduite-engins-chariots-automoteurs/formation.html',
      'https://www.carsat.fr/formation-caces'
    ]
  },

  'CACES-R489-Cat2': {
    id: 'CACES-R489-Cat2',
    nom: 'CACES® R489 Catégorie 2 - Chariots élévateurs (conducteur porté, moteur thermique)',
    type: 'CACES®',
    profileType: 'initial',
    description: 'Formation INITIALE à la conduite en sécurité des chariots élévateurs de catégorie 2 selon le référentiel R489 v9',
    code_travail: {
      obligation_employeur: "L'employeur doit s'assurer que les conducteurs de chariots élévateurs ont reçu une formation adéquate (R4323-55).",
      autorisation_conduite_obligatoire: true,
      base_legale: ['R4323-55', 'R4323-56', 'R4323-57']
    },
    referentiel: {
      norme: 'R489 v9 (2021)',
      organisme: 'CNAMTS/INRS'
    },
    contenu: {
      duree: {
        initiale: '35 heures minimum',
        recyclage: '14 heures minimum'
      }
    },
    public: {
      type: 'debutant_ou_experimente',
      aucune_experience_requise: true
    },
    validation: {
      validite: {
        duree: '5 ans',
        renouvellement: 'Recyclage obligatoire'
      }
    },
    engin: 'chariot'
  },

  'CACES-R489-Cat3': {
    id: 'CACES-R489-Cat3',
    nom: 'CACES® R489 Catégorie 3 - Chariots élévateurs (conducteur accompagnant, traction électrique)',
    type: 'CACES®',
    profileType: 'initial',
    description: 'Formation INITIALE à la conduite en sécurité des chariots élévateurs de catégorie 3 selon le référentiel R489 v9',
    referentiel: {
      norme: 'R489 v9 (2021)',
      organisme: 'CNAMTS/INRS'
    },
    contenu: {
      duree: {
        initiale: '21 heures minimum',
        recyclage: '14 heures minimum'
      }
    },
    public: {
      type: 'debutant_ou_experimente',
      aucune_experience_requise: true
    },
    validation: {
      validite: {
        duree: '5 ans',
        renouvellement: 'Recyclage obligatoire'
      }
    },
    engin: 'chariot'
  },

  'CACES-R489-Cat4': {
    id: 'CACES-R489-Cat4',
    nom: 'CACES® R489 Catégorie 4 - Chariots élévateurs (conducteur accompagnant, moteur thermique)',
    type: 'CACES®',
    profileType: 'initial',
    referentiel: {
      norme: 'R489 v9 (2021)',
      organisme: 'CNAMTS/INRS'
    },
    contenu: {
      duree: {
        initiale: '21 heures minimum',
        recyclage: '14 heures minimum'
      }
    },
    public: {
      type: 'debutant_ou_experimente',
      aucune_experience_requise: true
    },
    engin: 'chariot'
  },

  'CACES-R489-Cat5': {
    id: 'CACES-R489-Cat5',
    nom: 'CACES® R489 Catégorie 5 - Chariots gerbeurs à conducteur accompagnant',
    type: 'CACES®',
    profileType: 'initial',
    referentiel: {
      norme: 'R489 v9 (2021)',
      organisme: 'CNAMTS/INRS'
    },
    contenu: {
      duree: {
        initiale: '14 heures minimum',
        recyclage: '7 heures minimum'
      }
    },
    public: {
      type: 'debutant_ou_experimente',
      aucune_experience_requise: true
    },
    engin: 'chariot'
  },

  'CACES-R386': {
    id: 'CACES-R386',
    nom: 'CACES® R386 - Pelles hydrauliques ou traction mécanique et tractopelles',
    type: 'CACES®',
    profileType: 'initial',
    description: 'Formation INITIALE à la conduite en sécurité des pelles hydrauliques et tractopelles selon le référentiel R386 v5',
    code_travail: {
      autorisation_conduite_obligatoire: true,
      base_legale: ['R4323-55', 'R4323-56', 'R4323-57']
    },
    referentiel: {
      norme: 'R386 v5 (2018)',
      organisme: 'CNAMTS/INRS'
    },
    contenu: {
      duree: {
        initiale: '49 à 70 heures selon expérience',
        recyclage: '21 heures minimum'
      }
    },
    public: {
      type: 'debutant_ou_experimente',
      aucune_experience_requise: true
    },
    validation: {
      validite: {
        duree: '5 ans',
        renouvellement: 'Recyclage obligatoire'
      }
    },
    engin: 'pelle'
  },

  'CACES-R372': {
    id: 'CACES-R372',
    nom: 'CACES® R372 - Chargeuses sur pneus (télescopiques)',
    type: 'CACES®',
    profileType: 'initial',
    description: 'Formation INITIALE à la conduite en sécurité des chargeuses télescopiques selon le référentiel R372 v5',
    referentiel: {
      norme: 'R372 v5 (2018)',
      organisme: 'CNAMTS/INRS'
    },
    contenu: {
      duree: {
        initiale: '49 à 70 heures selon expérience',
        recyclage: '21 heures minimum'
      }
    },
    public: {
      type: 'debutant_ou_experimente',
      aucune_experience_requise: true
    },
    validation: {
      validite: {
        duree: '5 ans',
        renouvellement: 'Recyclage obligatoire'
      }
    },
    engin: 'chargeuse'
  },

  'CACES-R383': {
    id: 'CACES-R383',
    nom: 'CACES® R383 - Grues à tour',
    type: 'CACES®',
    profileType: 'initial',
    description: 'Formation INITIALE à la conduite en sécurité des grues à tour selon le référentiel R383 v6',
    referentiel: {
      norme: 'R383 v6 (2020)',
      organisme: 'CNAMTS/INRS'
    },
    contenu: {
      duree: {
        initiale: '70 à 105 heures selon expérience',
        recyclage: '21 heures minimum'
      }
    },
    public: {
      type: 'debutant_ou_experimente',
      aucune_experience_requise: true
    },
    validation: {
      validite: {
        duree: '5 ans',
        renouvellement: 'Recyclage obligatoire'
      }
    },
    engin: 'grue'
  },

  'CACES-R390': {
    id: 'CACES-R390',
    nom: 'CACES® R390 - Grues mobiles',
    type: 'CACES®',
    profileType: 'initial',
    referentiel: {
      norme: 'R390 v6 (2020)',
      organisme: 'CNAMTS/INRS'
    },
    contenu: {
      duree: {
        initiale: '70 à 105 heures selon expérience',
        recyclage: '21 heures minimum'
      }
    },
    public: {
      type: 'debutant_ou_experimente',
      aucune_experience_requise: true
    },
    engin: 'grue'
  },

  'CACES-R389': {
    id: 'CACES-R389',
    nom: 'CACES® R389 - Plates-formes élévatrices mobiles de personnel (PEMP)',
    type: 'CACES®',
    profileType: 'initial',
    referentiel: {
      norme: 'R389 v7 (2020)',
      organisme: 'CNAMTS/INRS'
    },
    contenu: {
      duree: {
        initiale: '21 heures minimum',
        recyclage: '7 heures minimum'
      }
    },
    public: {
      type: 'debutant_ou_experimente',
      aucune_experience_requise: true
    },
    validation: {
      validite: {
        duree: '5 ans',
        renouvellement: 'Recyclage obligatoire'
      }
    },
    engin: 'nacelle'
  },

  'CACES-R474': {
    id: 'CACES-R474',
    nom: 'CACES® R474 - Mini-pelles et pelles sur chenilles',
    type: 'CACES®',
    profileType: 'initial',
    referentiel: {
      norme: 'R474 v5 (2018)',
      organisme: 'CNAMTS/INRS'
    },
    contenu: {
      duree: {
        initiale: '49 à 70 heures selon expérience',
        recyclage: '21 heures minimum'
      }
    },
    public: {
      type: 'debutant_ou_experimente',
      aucune_experience_requise: true
    },
    engin: 'pelle'
  },

  'CACES-R482': {
    id: 'CACES-R482',
    nom: 'CACES® R482 - Nacelles',
    type: 'CACES®',
    profileType: 'initial',
    referentiel: {
      norme: 'R482 v5 (2018)',
      organisme: 'CNAMTS/INRS'
    },
    contenu: {
      duree: {
        initiale: '21 heures minimum',
        recyclage: '7 heures minimum'
      }
    },
    public: {
      type: 'debutant_ou_experimente',
      aucune_experience_requise: true
    },
    engin: 'nacelle'
  },

  // ==================== RECYCLAGES CACES® ====================
  'Recyclage-CACES-R489-Cat1': {
    id: 'Recyclage-CACES-R489-Cat1',
    nom: 'Recyclage CACES® R489 Catégorie 1',
    type: 'CACES® Recyclage',
    profileType: 'recyclage', // ← AJOUT CRITIQUE
    description: 'Recyclage pour maintien des compétences et renouvellement du CACES® R489 Catégorie 1',
    code_travail: {
      obligation_employeur: "L'employeur doit vérifier annuellement l'aptitude des conducteurs (R4323-57). Le recyclage CACES® est une façon de répondre à cette obligation.",
      autorisation_conduite_obligatoire: true,
      base_legale: ['R4323-57']
    },
    referentiel: {
      norme: 'R489 v9 (2021)',
      organisme: 'CNAMTS/INRS'
    },
    contenu: {
      theorique: [
        'Rappel réglementaire et évolutions',
        "Analyse d'accidents récents",
        'Actualisation des connaissances techniques'
      ],
      pratique: [
        'Évaluation des compétences pratiques',
        'Exercices de rattrapage si nécessaire',
        'Validation du maintien des aptitudes'
      ],
      duree: {
        standard: '14 heures minimum'
      }
    },
    public: {
      type: 'experimente', // ← AJOUT
      concerne: "Titulaires d'un CACES® R489 Catégorie 1 expiré ou sur le point d'expirer",
      prerequis_obligatoire: 'Être déjà titulaire d\'un CACES® R489 Cat1' // ← AJOUT
    },
    validation: {
      type: 'Évaluation théorique et pratique',
      validite: {
        duree: '5 ans à partir de la date de recyclage',
        condition: 'Réussite aux évaluations'
      }
    },
    recommandation: {
      texte: "Il est recommandé de recycler les conducteurs avant la date d'expiration de leur CACES®. Certains employeurs organisent des recyclages tous les 3 ans pour plus de sécurité.",
      source: 'Guide INRS ED 6168'
    },
    engin: 'chariot'
  },

  // ==================== AUTORISATION DE CONDUITE ====================
  'AUTORISATION-CONDUITE-GENERIQUE': {
    id: 'AUTORISATION-CONDUITE-GENERIQUE',
    nom: "Procédure d'Autorisation de Conduite par l'Employeur",
    type: 'Autorisation Employeur',
    profileType: 'alternative', // ← AJOUT
    description: "Processus permettant à l'employeur de délivrer une autorisation de conduite pour les équipements de travail, conformément au Code du travail",
    code_travail: {
      obligation_employeur: "L'employeur est légalement responsable de délivrer une autorisation de conduite aux opérateurs qu'il estime compétents (R4323-55).",
      base_legale: ['R4323-55', 'R4323-56', 'R4323-57', 'L4141-2'],
      texte_officiel: "L'employeur ne peut confier la conduite d'un équipement de travail qu'aux travailleurs qu'il a autorisés. Cette autorisation est délivrée après formation et vérification des compétences."
    },
    cadre_juridique: {
      distinction_caces: "Le CACES® est un certificat volontaire qui peut servir de preuve de compétence. L'autorisation de conduite est une obligation légale de l'employeur.",
      validite: "L'autorisation de conduite est valable tant que le salarié reste compétent. L'employeur doit vérifier annuellement le maintien des compétences (R4323-57).",
      portee: "L'autorisation est spécifique à l'entreprise, aux équipements précis et aux conditions d'utilisation définies par l'employeur."
    },
    avantages: {
      pour_employeur: [
        'Maîtrise totale du processus de validation',
        "Adaptation aux spécificités de l'entreprise",
        'Coût généralement inférieur au CACES®',
        "Flexibilité dans l'organisation des formations"
      ],
      pour_salarie: [
        'Formation adaptée aux équipements réellement utilisés',
        "Autorisation reconnue dans l'entreprise",
        'Pas de frais de certification externe'
      ]
    },
    limites: {
      considerations: [
        "L'autorisation n'est valable que dans l'entreprise qui l'a délivrée",
        "L'employeur assume l'entière responsabilité de la validation des compétences",
        'Nécessite des compétences internes pour évaluer ou faire appel à un prestataire'
      ]
    },
    liens_utiles: [
      'https://www.inrs.fr/media.html?refINRS=ED%206317',
      'https://www.inrs.fr/risques/conduite-engins/autorisation-conduite.html'
    ]
  }
};

export type FormationId = keyof typeof FORMATIONS;
export type TypeFormation = 'CACES®' | 'CACES® Recyclage' | 'Autorisation Employeur';
