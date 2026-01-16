// 📚 FORMATIONS ÉCHAFAUDAGES - Montage, Utilisation, Vérification
// Base de connaissances 100% sourcée - Recommandations INRS R408 et R457
// Dernière mise à jour : 15 janvier 2026

export const FORMATIONS = {
  
  // ==================== ÉCHAFAUDAGES FIXES (R408) ====================
  
  'ECHAFAUDAGE-FIXE-MONTAGE': {
    id: 'ECHAFAUDAGE-FIXE-MONTAGE',
    nom: 'Montage et Démontage Échafaudages Fixes de Pied (R408)',
    categorie: 'ECHAFAUDAGE_FIXE',
    profileType: 'montage', // ← AJOUT pour qualification
    niveau: 1,
    description: 'Formation au montage, démontage et transformation en sécurité des échafaudages fixes de pied conformément à la recommandation R408 de l\'INRS/CNAMTS',
    
    cadre_reglementaire: {
      obligation: 'Obligatoire selon Code du travail article R4323-69 : montage, démontage et modifications par des travailleurs formés sous direction d\'une personne compétente',
      base_legale: [
        'Code du travail articles R4323-69 à R4323-80',
        'Code du travail articles R4141-13 et R4141-17',
        'Arrêté du 21 décembre 2004 relatif aux vérifications des échafaudages',
        'Recommandation R408 CNAMTS (2004) - Montage, utilisation et démontage des échafaudages de pied',
        'Normes NF EN 12811-1 et NF EN 12810-1'
      ],
      entree_vigueur: 'Obligation de formation depuis 2004',
      objectif: 'Prévenir les risques de chutes de hauteur et assurer la sécurité des monteurs et utilisateurs'
    },
    
    duree: {
      formation: '2 à 3 jours (14 à 21 heures) selon expérience',
      repartition: 'Théorie 30% / Pratique 70%',
      evaluation: 'Évaluation théorique (QCM) et pratique (mise en situation)'
    },
    
    validite: 'Pas de durée réglementaire. Recyclage recommandé tous les 5 ans par l\'INRS. Formation à renouveler en cas d\'évolution du matériel.',
    
    public: {
      type: 'monteur', // ← AJOUT pour qualification
      cible: 'Monteurs d\'échafaudages, personnel BTP, maintenance, travaux en hauteur',
      profils: [
        'Monteurs-échafaudeurs professionnels',
        'Ouvriers BTP amenés à monter des échafaudages',
        'Personnel de maintenance industrielle',
        'Agents techniques des collectivités',
        'Salariés des entreprises de ravalement'
      ],
      effectif: '4 à 10 participants maximum par session',
      prerequis_obligatoire: 'Aptitude médicale au travail en hauteur (suivi médical renforcé). Maîtrise du français lu, écrit, parlé.'
    },
    
    prerequis: {
      age: '18 ans minimum',
      aptitude_medicale: 'Certificat d\'aptitude au travail en hauteur obligatoire (visite médicale)',
      competences: 'Aucune compétence technique préalable requise',
      equipement: 'Port des EPI obligatoire : harnais, casque, gants, chaussures de sécurité'
    },
    
    objectifs_pedagogiques: [
      'Comprendre le plan de montage, démontage ou transformation de l\'échafaudage',
      'Maîtriser la sécurité lors du montage, démontage ou transformation',
      'Appliquer les mesures de prévention des risques de chute de personnes ou d\'objets',
      'Connaître les mesures de sécurité en cas de changement météorologique',
      'Connaître les conditions en matière d\'efforts de structure admissibles',
      'Identifier tout autre risque lié aux opérations'
    ],
    
    contenu: {
      theorique: [
        'Réglementation échafaudages (Code du travail R4323-69 à 80)',
        'Recommandation R408 de la CNAMTS',
        'Risques liés aux chutes de hauteur',
        'Normes NF EN 12811-1 (Echafaudages de pied)',
        'Types d\'échafaudages fixes : multidirectionnels, cadres, tubes-raccords',
        'Lecture de plans de montage et notices fabricants',
        'Classes de charges (1 à 6) et efforts admissibles',
        'Ancrages, amarrages et contreventements',
        'Conditions météorologiques',
        'EPI contre les chutes (harnais, points d\'ancrage)'
      ],
      pratique: [
        'Vérification des éléments avant montage',
        'Montage complet d\'un échafaudage de pied en sécurité',
        'Mise en place des garde-corps, plinthes, planchers',
        'Réalisation des ancrages et amarrages',
        'Balisage et signalisation de la zone',
        'Démontage sécurisé',
        'Stockage et manutention du matériel'
      ]
    },
    
    competences_visees: [
      'Identifier les risques liés au montage/démontage',
      'Vérifier la conformité des éléments constitutifs',
      'Monter un échafaudage conforme à la notice',
      'Réaliser les ancrages et amarrages',
      'Installer les protections collectives',
      'Démonter en sécurité',
      'Signaler les anomalies'
    ],
    
    certification: {
      organisme: 'Organisme de formation habilité INRS/CARSAT',
      document: 'Attestation de compétence formation',
      employeur: 'L\'employeur délivre une attestation de compétence professionnelle',
      equivalence: 'Peut être valorisée dans le CQP Monteur d\'échafaudages'
    },
    
    types_echafaudages_concernes: [
      'Échafaudages multidirectionnels',
      'Échafaudages à cadres',
      'Échafaudages tubes-raccords',
      'Hauteur inférieure à 24 mètres'
    ],
    
    notes_importantes: [
      'Formation obligatoire pour toute opération de montage/démontage',
      'Attestation valable uniquement pour les types d\'échafaudages pratiqués en formation',
      'L\'employeur délivre l\'autorisation de conduite après évaluation',
      'Vérification journalière obligatoire avant utilisation',
      'Inspection initiale + trimestrielle obligatoire (arrêté 21/12/2004)',
      'Recyclage recommandé tous les 5 ans',
      'Formation à renouveler en cas de changement de matériel'
    ],
    
    references_reglementaires: [
      'Code du travail R4323-69 à R4323-80',
      'Recommandation R408 CNAMTS/INRS (2004)',
      'Arrêté du 21 décembre 2004',
      'NF EN 12811-1',
      'NF EN 12810-1'
    ]
  },
  
  'ECHAFAUDAGE-FIXE-UTILISATION': {
    id: 'ECHAFAUDAGE-FIXE-UTILISATION',
    nom: 'Utilisation en Sécurité des Échafaudages Fixes (R408)',
    categorie: 'ECHAFAUDAGE_FIXE',
    profileType: 'utilisation', // ← AJOUT pour qualification
    niveau: 1,
    description: 'Formation à l\'utilisation sécurisée des échafaudages fixes de pied pour personnel travaillant en hauteur',
    
    cadre_reglementaire: {
      obligation: 'Obligatoire selon Code du travail R4323-1 : information et formation des travailleurs utilisant des équipements de travail',
      base_legale: [
        'Code du travail articles R4323-1 à R4323-5',
        'Recommandation R408 CNAMTS',
        'Arrêté du 21 décembre 2004'
      ]
    },
    
    duree: {
      formation: '1 jour (7 heures)',
      repartition: 'Théorie 40% / Pratique 60%'
    },
    
    validite: 'Pas de durée réglementaire. Recyclage recommandé tous les 3 ans.',
    
    public: {
      type: 'utilisateur', // ← AJOUT
      cible: 'Tout personnel amené à travailler sur échafaudage fixe',
      profils: [
        'Ouvriers BTP',
        'Peintres en bâtiment',
        'Électriciens',
        'Personnel de maintenance',
        'Agents d\'entretien'
      ],
      prerequis_obligatoire: 'Aptitude médicale au travail en hauteur'
    },
    
    objectifs_pedagogiques: [
      'Identifier les risques liés au travail sur échafaudage',
      'Vérifier la conformité avant utilisation',
      'Utiliser l\'échafaudage en sécurité',
      'Utiliser les EPI contre les chutes',
      'Signaler les anomalies'
    ],
    
    contenu: {
      theorique: [
        'Réglementation travail en hauteur',
        'Types d\'échafaudages et leurs usages',
        'Classes de charges admissibles',
        'Risques principaux (chutes, effondrements)',
        'Vérifications avant utilisation',
        'Panneaux de signalisation et limites d\'utilisation'
      ],
      pratique: [
        'Accès sécurisé à l\'échafaudage',
        'Vérifications visuelles journalières',
        'Identification des anomalies',
        'Utilisation des EPI',
        'Comportements sûrs sur échafaudage'
      ]
    },
    
    certification: {
      document: 'Attestation de formation',
      employeur: 'L\'employeur autorise le travail sur échafaudage'
    },
    
    notes_importantes: [
      'Ne permet PAS de monter ou démonter un échafaudage',
      'Uniquement pour l\'utilisation d\'échafaudages déjà montés',
      'Vérification visuelle obligatoire avant chaque utilisation',
      'Respecter les charges maximales indiquées',
      'Ne jamais modifier un échafaudage monté'
    ],
    
    references_reglementaires: [
      'Code du travail R4323-1 à R4323-5',
      'Recommandation R408'
    ]
  },
  
  // ==================== ÉCHAFAUDAGES ROULANTS (R457) ====================
  
  'ECHAFAUDAGE-ROULANT-MONTAGE': {
    id: 'ECHAFAUDAGE-ROULANT-MONTAGE',
    nom: 'Montage et Démontage Échafaudages Roulants (R457)',
    categorie: 'ECHAFAUDAGE_ROULANT',
    profileType: 'montage', // ← AJOUT
    niveau: 1,
    description: 'Formation au montage, démontage en sécurité des échafaudages roulants conformément à la recommandation R457 de l\'INRS',
    
    cadre_reglementaire: {
      obligation: 'Obligatoire selon Code du travail article R4323-69',
      base_legale: [
        'Code du travail articles R4323-69 à R4323-80',
        'Recommandation R457 CNAMTS/INRS (2011)',
        'Norme NF EN 1004 (Échafaudages roulants)'
      ],
      entree_vigueur: 'Recommandation R457 applicable depuis 2011'
    },
    
    duree: {
      formation: '1 à 2 jours (7 à 14 heures) selon expérience',
      repartition: 'Théorie 30% / Pratique 70%'
    },
    
    validite: 'Pas de durée réglementaire. Recyclage recommandé tous les 5 ans.',
    
    public: {
      type: 'monteur', // ← AJOUT
      cible: 'Personnel amené à monter/démonter des échafaudages roulants',
      profils: [
        'Monteurs d\'échafaudages',
        'Personnel BTP',
        'Agents de maintenance',
        'Peintres en bâtiment',
        'Électriciens'
      ],
      prerequis_obligatoire: 'Aptitude médicale au travail en hauteur'
    },
    
    objectifs_pedagogiques: [
      'Monter et démonter un échafaudage roulant en sécurité',
      'Vérifier la conformité du montage',
      'Respecter les règles de stabilité',
      'Utiliser l\'échafaudage en sécurité'
    ],
    
    contenu: {
      theorique: [
        'Réglementation échafaudages roulants',
        'Recommandation R457',
        'Norme NF EN 1004',
        'Types d\'échafaudages roulants',
        'Stabilité (rapport hauteur/largeur max 3,5)',
        'Garde-corps intégrés et systèmes MDS',
        'Planchers et escaliers d\'accès',
        'Déplacement en sécurité'
      ],
      pratique: [
        'Vérification des éléments',
        'Montage d\'un échafaudage roulant avec garde-corps intégré',
        'Mise en place des stabilisateurs',
        'Vérification de la stabilité',
        'Déplacement sécurisé (à vide, sol plat)',
        'Démontage'
      ]
    },
    
    competences_visees: [
      'Monter un échafaudage roulant conforme',
      'Vérifier la stabilité (rapport 3,5 max)',
      'Installer les protections collectives',
      'Déplacer en sécurité',
      'Démonter en sécurité'
    ],
    
    certification: {
      organisme: 'Organisme habilité INRS/CARSAT',
      document: 'Attestation de compétence formation R457'
    },
    
    notes_importantes: [
      'Échafaudage roulant : hauteur max généralement 8-12m',
      'Rapport hauteur/largeur max : 3,5 (ou 3 si pas de stabilisateurs)',
      'Déplacement UNIQUEMENT à vide, sur sol plat, sans personne dessus',
      'Stabilisateurs obligatoires si rapport > 3',
      'Garde-corps intégrés type MDS recommandés',
      'Vérification avant chaque utilisation'
    ],
    
    references_reglementaires: [
      'Code du travail R4323-69 à R4323-80',
      'Recommandation R457 CNAMTS/INRS (2011)',
      'NF EN 1004'
    ]
  },
  
  'ECHAFAUDAGE-ROULANT-UTILISATION': {
    id: 'ECHAFAUDAGE-ROULANT-UTILISATION',
    nom: 'Utilisation en Sécurité des Échafaudages Roulants (R457)',
    categorie: 'ECHAFAUDAGE_ROULANT',
    profileType: 'utilisation', // ← AJOUT
    niveau: 1,
    description: 'Formation à l\'utilisation sécurisée des échafaudages roulants',
    
    duree: {
      formation: '0,5 à 1 jour (3,5 à 7 heures)'
    },
    
    public: {
      type: 'utilisateur',
      cible: 'Personnel utilisant des échafaudages roulants déjà montés',
      prerequis_obligatoire: 'Aptitude médicale'
    },
    
    objectifs_pedagogiques: [
      'Utiliser un échafaudage roulant en sécurité',
      'Vérifier avant utilisation',
      'Déplacer en respectant les règles',
      'Identifier les anomalies'
    ],
    
    notes_importantes: [
      'Ne permet PAS de monter/démonter',
      'Uniquement pour l\'utilisation',
      'Vérification avant chaque usage obligatoire'
    ],
    
    references_reglementaires: [
      'Code du travail R4323-1 à R4323-5',
      'Recommandation R457'
    ]
  },
  
  // ==================== CERTIFICATIONS PROFESSIONNELLES ====================
  
  'CQP-MONTEUR-ECHFA': {
    id: 'CQP-MONTEUR-ECHFA',
    nom: 'CQP Monteur-Démonteur d\'Échafaudages - Certification FFB',
    categorie: 'ECHAFAUDAGE_CERTIFICATION',
    profileType: 'montage',
    niveau: 2,
    description: 'Certification professionnelle reconnue par la FFB et l\'OPPBTP, couvrant le montage, démontage, modification et inspection initiale des échafaudages fixes, multidirectionnels, roulants et suspendus.',
    
    cadre_reglementaire: {
      obligation: 'Certification professionnelle recommandée pour les monteurs-échafaudeurs professionnels',
      base_legale: [
        'Code du travail articles R4534-89, R4323-58, L4141-2',
        'Référentiel CQP FFB 2023',
        'Normes NF EN 12811-1, NF EN 12810, NF EN 1004'
      ],
      entree_vigueur: 'Certification mise en place par la FFB',
      objectif: 'Garantir les compétences des monteurs-échafaudeurs professionnels'
    },
    
    duree: {
      formation: '10 jours (70 heures)',
      repartition: 'Théorie 30% / Pratique 70%',
      evaluation: 'Épreuve théorique + mise en situation pratique avec jury FFB'
    },
    
    validite: '5 ans - Recyclage obligatoire',
    
    public: {
      type: 'monteur_professionnel',
      cible: 'Monteurs-échafaudeurs professionnels, entreprises de montage spécialisées, chefs d\'équipe',
      profils: [
        'Monteurs-échafaudeurs professionnels',
        'Chefs d\'équipe montage',
        'Sociétés spécialisées échafaudage',
        'Entreprises de montage'
      ],
      effectif: '6 à 12 participants par session',
      prerequis_obligatoire: 'Aptitude médicale au travail en hauteur + expérience montage recommandée'
    },
    
    prerequis: {
      age: '18 ans minimum',
      aptitude_medicale: 'Certificat d\'aptitude au travail en hauteur obligatoire',
      competences: 'Expérience en montage d\'échafaudages recommandée',
      equipement: 'EPI complets fournis'
    },
    
    objectifs_pedagogiques: [
      'Interpréter les plans d\'échafaudage tous types',
      'Monter/démonter selon les règles de l\'art',
      'Vérifier la stabilité et la conformité',
      'Identifier les défauts critiques',
      'Respecter les consignes de sécurité',
      'Réaliser inspections initiales'
    ],
    
    contenu: {
      theorique: [
        'Réglementation échafaudages complète',
        'Normes NF EN 12811-1, NF EN 12810, NF EN 1004',
        'Recommandations R408 et R457',
        'Plans de montage tous types d\'échafaudages',
        'Calculs de charge et stabilité',
        'Inspection et contrôle qualité',
        'Gestion des situations dangereuses'
      ],
      pratique: [
        'Montage échafaudages multidirectionnels',
        'Montage échafaudages roulants',
        'Montage échafaudages suspendus',
        'Réalisation ancrages complexes',
        'Inspection complète avant mise en service',
        'Démontage sécurisé tous types'
      ]
    },
    
    competences_visees: [
      'Interpréter plans d\'échafaudage',
      'Monter/démonter tous types échafaudages',
      'Vérifier stabilité et conformité',
      'Identifier défauts critiques',
      'Réaliser inspections initiales',
      'Former et encadrer équipes'
    ],
    
    certification: {
      organisme: 'FFB (Fédération Française du Bâtiment)',
      document: 'CQP Monteur-Démonteur d\'Échafaudages',
      employeur: 'Certificat reconnu nationalement',
      equivalence: 'Certification de niveau 2'
    },
    
    notes_importantes: [
      'Certification professionnelle reconnue FFB et OPPBTP',
      'Validité 5 ans avec recyclage obligatoire',
      'Couvre tous types d\'échafaudages',
      'Permet d\'encadrer des équipes',
      'Examen avec jury professionnel',
      'Certification valorisante sur le marché'
    ],
    
    references_reglementaires: [
      'Référentiel CQP FFB 2023',
      'Guide OPPBTP Échafaudages 2024',
      'NF EN 12811-1',
      'NF EN 12810',
      'NF EN 1004'
    ]
  },
  
  'INSPECTEUR-ECHFA': {
    id: 'INSPECTEUR-ECHFA',
    nom: 'Inspecteur Vérificateur d\'Échafaudages',
    categorie: 'ECHAFAUDAGE_VERIFICATION',
    profileType: 'inspection',
    niveau: 3,
    description: 'Formation pour devenir personne compétente pour la vérification périodique des échafaudages conformément à l\'arrêté du 21 décembre 2004.',
    
    cadre_reglementaire: {
      obligation: 'Vérifications obligatoires avant mise en service, hebdomadaires (tous les 7 jours) et après événements selon R4534-104',
      base_legale: [
        'Code du travail article R4534-104',
        'Code du travail articles R4323-66',
        'Arrêté du 21 décembre 2004 relatif aux vérifications',
        'Recommandations R408 et R457',
        'NF EN 12811-3'
      ],
      entree_vigueur: '2004',
      objectif: 'Former les personnes compétentes pour réaliser les vérifications réglementaires'
    },
    
    duree: {
      formation: '3 jours (21 heures)',
      repartition: 'Théorie 40% / Pratique 60%',
      evaluation: 'QCM + évaluation pratique sur site réel'
    },
    
    validite: '3 ans - Recyclage recommandé tous les 3 ans',
    
    public: {
      type: 'inspecteur',
      cible: 'Responsables sécurité, coordonnateurs SPS, chefs de chantier, responsables QHSE',
      profils: [
        'Coordonnateurs SPS',
        'Responsables QHSE',
        'Chefs de chantier',
        'Préventeurs entreprises',
        'Contrôleurs techniques',
        'Responsables sécurité'
      ],
      effectif: '6 à 10 participants',
      prerequis_obligatoire: 'Connaissance secteur BTP et réglementation sécurité'
    },
    
    prerequis: {
      age: '18 ans minimum',
      aptitude_medicale: 'Non requis (travail inspection visuelle)',
      competences: 'Connaissances BTP et sécurité recommandées',
      equipement: 'EPI basiques'
    },
    
    objectifs_pedagogiques: [
      'Réaliser vérifications avant mise en service',
      'Effectuer inspections hebdomadaires',
      'Identifier non-conformités et dangers',
      'Rédiger rapports de vérification conformes',
      'Prescrire mesures correctives',
      'Maîtriser obligations réglementaires'
    ],
    
    contenu: {
      theorique: [
        'Réglementation vérifications (R4534-104)',
        'Arrêté 21 décembre 2004',
        'Obligations vérifications périodiques',
        'Responsabilités inspecteur',
        'Normes NF EN 12811-3',
        'Points de contrôle critiques',
        'Rédaction rapports conformes'
      ],
      pratique: [
        'Inspection échafaudage fixe complet',
        'Inspection échafaudage roulant',
        'Identification non-conformités',
        'Évaluation risques sur site',
        'Rédaction rapport inspection',
        'Prescription mesures correctives'
      ]
    },
    
    competences_visees: [
      'Réaliser inspections complètes',
      'Identifier non-conformités critiques',
      'Évaluer stabilité et conformité',
      'Rédiger rapports réglementaires',
      'Prescrire mesures correctives',
      'Conseiller chefs de chantier'
    ],
    
    certification: {
      organisme: 'Organisme habilité INRS/CARSAT',
      document: 'Certificat Inspecteur Échafaudages',
      employeur: 'Permet d\'être désigné personne compétente',
      equivalence: 'Conforme R4534-104'
    },
    
    notes_importantes: [
      'Vérifications obligatoires avant mise en service',
      'Inspections hebdomadaires (tous les 7 jours)',
      'Vérifications après événements (tempête, choc)',
      'Rapports écrits obligatoires conservés 3 ans',
      'Responsabilité personne compétente',
      'Formation renouvelable tous les 3 ans'
    ],
    
    references_reglementaires: [
      'R4534-104',
      'Arrêté 21/12/2004',
      'Guide OPPBTP Inspection 2024',
      'INRS ED 6145',
      'NF EN 12811-3'
    ]
  },
  
  'RECYCLAGE-MONTEUR': {
    id: 'RECYCLAGE-MONTEUR',
    nom: 'Recyclage Monteurs Échafaudages',
    categorie: 'ECHAFAUDAGE_RECYCLAGE',
    profileType: 'recyclage',
    niveau: 1,
    description: 'Recyclage obligatoire pour maintien des compétences des monteurs d\'échafaudages (R408/R457). Actualisation des connaissances réglementaires et techniques.',
    
    cadre_reglementaire: {
      obligation: 'Recyclage recommandé tous les 5 ans par l\'INRS (R408/R457)',
      base_legale: [
        'Recommandation INRS R408',
        'Recommandation INRS R457',
        'Code du travail R4323-69'
      ],
      entree_vigueur: 'Recommandation INRS',
      objectif: 'Maintenir et actualiser les compétences en sécurité'
    },
    
    duree: {
      formation: '1 à 2 jours (7 à 14 heures)',
      repartition: 'Rappels théoriques + pratique intensive',
      evaluation: 'Évaluation pratique de montage'
    },
    
    validite: '5 ans',
    
    public: {
      type: 'recyclage',
      cible: 'Monteurs déjà formés ayant formation initiale',
      profils: [
        'Monteurs R408 à recycler',
        'Monteurs R457 à recycler',
        'Titulaires CQP à recycler'
      ],
      prerequis_obligatoire: 'Formation initiale échafaudages déjà suivie et pratique régulière'
    },
    
    prerequis: {
      formation_initiale: 'Obligatoire (R408 ou R457 ou CQP)',
      pratique: 'Pratique régulière recommandée',
      aptitude_medicale: 'À jour'
    },
    
    objectifs_pedagogiques: [
      'Actualiser connaissances réglementaires',
      'Réviser techniques de montage',
      'Intégrer évolutions matériels',
      'Analyser retours expérience accidents'
    ],
    
    contenu: {
      theorique: [
        'Évolutions réglementaires',
        'Nouveaux matériels et techniques',
        'Retours expérience accidents récents',
        'Rappels points critiques sécurité'
      ],
      pratique: [
        'Montage complet en situation réelle',
        'Vérification compétences pratiques',
        'Correction erreurs éventuelles'
      ]
    },
    
    competences_visees: [
      'Maintenir niveau compétence',
      'Intégrer évolutions',
      'Corriger mauvaises pratiques'
    ],
    
    certification: {
      document: 'Attestation recyclage',
      validite_prolongee: '5 ans supplémentaires'
    },
    
    notes_importantes: [
      'Recyclage recommandé tous les 5 ans',
      'Obligatoire pour CQP',
      'Pratique régulière entre deux formations recommandée'
    ],
    
    references_reglementaires: [
      'INRS R408',
      'INRS R457',
      'Référentiel CQP FFB'
    ]
  },
  
  'FORMATION-ECHFA-SUSPENDUS': {
    id: 'FORMATION-ECHFA-SUSPENDUS',
    nom: 'Formation Échafaudages Suspendus',
    categorie: 'ECHAFAUDAGE_SUSPENDU',
    profileType: 'montage',
    niveau: 2,
    description: 'Formation spécifique aux plates-formes suspendues motorisées ou manuelles utilisées en façade, conformes à la NF EN 1808.',
    
    cadre_reglementaire: {
      obligation: 'Formation obligatoire en raison du risque chute grave (R4534-104)',
      base_legale: [
        'Code du travail R4534-104',
        'Code du travail R4323-65',
        'Norme NF EN 1808',
        'Recommandation INRS R453'
      ],
      entree_vigueur: 'Obligation réglementaire',
      objectif: 'Prévenir risques chute et défaillance suspension'
    },
    
    duree: {
      formation: '5 jours (35 heures)',
      repartition: 'Théorie 30% / Pratique 70%',
      evaluation: 'Simulation montage, levage et gestion incident'
    },
    
    validite: '3 ans - Recyclage obligatoire tous les 3 ans',
    
    public: {
      type: 'monteur_suspendu',
      cible: 'Nettoyeurs de façades, façadiers, techniciens cordistes, entreprises spécialisées',
      profils: [
        'Nettoyeurs de façades',
        'Façadiers',
        'Techniciens cordistes',
        'Personnel maintenance façades',
        'Entreprises spécialisées travaux suspendus'
      ],
      effectif: '4 à 8 participants',
      prerequis_obligatoire: 'Aptitude médicale renforcée travail en hauteur + bonne condition physique'
    },
    
    prerequis: {
      age: '18 ans minimum',
      aptitude_medicale: 'Certificat aptitude travail suspendu obligatoire (visite spécialisée)',
      competences: 'Expérience travaux en hauteur recommandée',
      equipement: 'Harnais, antichute, EPI complets'
    },
    
    objectifs_pedagogiques: [
      'Vérifier ancrages et câbles suspente',
      'Tester dispositifs sécurité anti-chute',
      'Conduire opérations levage/suspension',
      'Appliquer procédures urgence et évacuation',
      'Inspecter plateformes suspendues'
    ],
    
    contenu: {
      theorique: [
        'Réglementation plateformes suspendues',
        'Norme NF EN 1808',
        'Recommandation R453',
        'Calculs charge et résistance câbles',
        'Ancrages et points d\'attache',
        'Systèmes motorisés et manuels',
        'Dispositifs anti-chute',
        'Procédures évacuation urgence'
      ],
      pratique: [
        'Installation ancrages en toiture',
        'Montage plateforme suspendue',
        'Tests dispositifs sécurité',
        'Manœuvres levage/descente',
        'Simulation incident et évacuation',
        'Inspection complète avant utilisation'
      ]
    },
    
    competences_visees: [
      'Installer ancrages sécurisés',
      'Monter plateformes suspendues',
      'Vérifier dispositifs anti-chute',
      'Conduire opérations suspension',
      'Gérer situations urgence',
      'Évacuer en sécurité'
    ],
    
    certification: {
      organisme: 'Organisme accrédité INRS',
      document: 'Certificat Échafaudages Suspendus',
      employeur: 'Autorisation employeur obligatoire en complément'
    },
    
    types_echafaudages_concernes: [
      'Plateformes suspendues motorisées',
      'Plateformes suspendues manuelles',
      'Nacelles suspendues',
      'Échafaudages volants'
    ],
    
    notes_importantes: [
      'Formation spécialisée hautement technique',
      'Risques majeurs chute de grande hauteur',
      'Vérifications renforcées obligatoires',
      'Recyclage obligatoire tous les 3 ans',
      'Aptitude médicale renforcée requise',
      'EPI anti-chute obligatoires permanents'
    ],
    
    references_reglementaires: [
      'R4534-104',
      'R4323-65',
      'NF EN 1808',
      'INRS ED 6152',
      'OPPBTP R453'
    ]
  },
  
  'UTILISATEUR-ECHFA': {
    id: 'UTILISATEUR-ECHFA',
    nom: 'Formation Utilisateur d\'Échafaudages',
    categorie: 'ECHAFAUDAGE_UTILISATION',
    profileType: 'utilisation',
    niveau: 1,
    description: 'Formation de base destinée à tout travailleur utilisant occasionnellement un échafaudage. Ne permet pas le montage/démontage.',
    
    cadre_reglementaire: {
      obligation: 'Formation obligatoire pour tout utilisateur même ponctuel (R4534-89)',
      base_legale: [
        'Code du travail R4534-89',
        'Code du travail L4141-2',
        'Normes NF EN 12811 et NF EN 1004'
      ],
      entree_vigueur: 'Obligation permanente',
      objectif: 'Prévenir accidents par utilisation incorrecte'
    },
    
    duree: {
      formation: '1 à 2 jours (7 à 14 heures)',
      repartition: 'Théorie 50% / Pratique 50%',
      evaluation: 'QCM + démonstration simple d\'accès/utilisation'
    },
    
    validite: '3 ans (recommandé)',
    
    public: {
      type: 'utilisateur',
      cible: 'Tous corps d\'état, artisans, agents maintenance utilisant échafaudages',
      profils: [
        'Peintres',
        'Plâtriers',
        'Électriciens',
        'Plombiers',
        'Menuisiers',
        'Agents maintenance',
        'Personnel entretien'
      ],
      effectif: '8 à 12 participants',
      prerequis_obligatoire: 'Aptitude médicale travail en hauteur'
    },
    
    prerequis: {
      age: '18 ans minimum',
      aptitude_medicale: 'Certificat aptitude travail en hauteur',
      competences: 'Aucune compétence technique préalable',
      equipement: 'EPI fournis'
    },
    
    objectifs_pedagogiques: [
      'Identifier dangers liés aux échafaudages',
      'Vérifier présence autorisation mise en service',
      'Utiliser sans modifier structure',
      'Signaler dysfonctionnements',
      'Respecter charges maximales'
    ],
    
    contenu: {
      theorique: [
        'Réglementation échafaudages',
        'Types échafaudages et usages',
        'Risques principaux utilisateurs',
        'Vérifications avant utilisation',
        'Charges maximales admissibles',
        'Interdictions et limitations',
        'Signalisation et panneaux'
      ],
      pratique: [
        'Accès sécurisé échafaudage',
        'Vérifications visuelles',
        'Identification anomalies',
        'Comportements sûrs',
        'Signalement défauts'
      ]
    },
    
    competences_visees: [
      'Accéder en sécurité',
      'Vérifier avant usage',
      'Utiliser correctement',
      'Respecter limites',
      'Signaler anomalies'
    ],
    
    certification: {
      organisme: 'Organisme formation',
      document: 'Attestation formation utilisateur',
      employeur: 'Autorisation employeur obligatoire'
    },
    
    notes_importantes: [
      'Ne permet PAS montage/démontage',
      'Uniquement utilisation échafaudages montés',
      'Vérification visuelle avant chaque usage',
      'Ne jamais modifier structure',
      'Respecter charges indiquées',
      'Formation courte mais essentielle'
    ],
    
    references_reglementaires: [
      'R4534-89',
      'L4141-2',
      'Guide INRS Travaux Hauteur',
      'OPPBTP Fiche Employeur'
    ]
  },
  
  'AUTORISATION-ACCES-ECHFA': {
    id: 'AUTORISATION-ACCES-ECHFA',
    nom: 'Procédure d\'Autorisation d\'Accès aux Échafaudages par l\'Employeur',
    categorie: 'ECHAFAUDAGE_AUTORISATION',
    profileType: 'autorisation',
    niveau: 1,
    description: 'Dispositif interne obligatoire permettant à l\'employeur de formaliser l\'aptitude d\'un salarié à utiliser, monter ou inspecter un échafaudage.',
    
    cadre_reglementaire: {
      obligation: 'Employeur doit s\'assurer que seuls travailleurs formés et compétents accèdent aux échafaudages (R4323-58, R4534-89)',
      base_legale: [
        'Code du travail R4323-58',
        'Code du travail R4534-71',
        'Code du travail R4534-89',
        'Code du travail L4141-2',
        'Normes NF EN 12811-1, NF EN 1004'
      ],
      entree_vigueur: 'Obligation permanente',
      objectif: 'Formaliser aptitudes et responsabilités'
    },
    
    duree: {
      formation: 'Variable selon formation préalable',
      evaluation: 'Évaluation compétences par référent',
      delivrance: 'Procédure administrative employeur'
    },
    
    validite: '3 à 5 ans selon politique entreprise',
    
    public: {
      type: 'autorisation',
      cible: 'Toutes entreprises utilisatrices, responsables sécurité, chefs établissement',
      profils: [
        'Employeurs',
        'Responsables sécurité',
        'Chefs établissement',
        'RH',
        'Référents sécurité'
      ]
    },
    
    elements_constitutifs: [
      'Nom et prénom du salarié',
      'Type(s) d\'échafaudage(s) autorisé(s)',
      'Nature activité (utilisation, montage, inspection)',
      'Date délivrance',
      'Durée validité',
      'Signature employeur ou représentant',
      'Conditions et restrictions éventuelles'
    ],
    
    procedure_recommandee: [
      '1. Formation théorique et pratique du salarié',
      '2. Évaluation compétences par référent compétent',
      '3. Vérification aptitude médicale',
      '4. Délivrance autorisation écrite signée',
      '5. Archivage dossier preuve (3 ans minimum)',
      '6. Réévaluation périodique (annuelle recommandée)'
    ],
    
    objectifs_pedagogiques: [
      'Comprendre obligations employeur',
      'Mettre en place procédure autorisation',
      'Évaluer compétences salariés',
      'Délivrer autorisations conformes',
      'Assurer traçabilité et archivage'
    ],
    
    notes_importantes: [
      'Autorisation OBLIGATOIRE en complément formation',
      'Procédure interne à l\'entreprise',
      'Autorisation nominative et limitée',
      'Réévaluation régulière recommandée',
      'Conservation 3 ans minimum',
      'Peut être retirée par employeur si nécessaire'
    ],
    
    avantages: {
      pour_employeur: [
        'Conformité réglementaire assurée',
        'Traçabilité compétences',
        'Responsabilité clarifiée',
        'Preuve en cas contrôle'
      ],
      pour_salarie: [
        'Reconnaissance compétences',
        'Autorisation formelle travail',
        'Protection juridique'
      ]
    },
    
    references_reglementaires: [
      'R4323-58',
      'R4534-71',
      'R4534-89',
      'Guide OPPBTP Employeur Échafaudages',
      'CARSAT Guide Pratique 2025'
    ]
  },
  
  'FORMATION-ECHFA-ROULANTS': {
    id: 'FORMATION-ECHFA-ROULANTS',
    nom: 'Formation Échafaudages Roulants Simplifiée',
    categorie: 'ECHAFAUDAGE_ROULANT',
    profileType: 'utilisation',
    niveau: 1,
    description: 'Formation pratique sur échafaudages mobiles conformes NF EN 1004 (hauteur ≤ 12 m). Ne concerne pas PEMP (nacelles) qui relèvent du CACES®.',
    
    cadre_reglementaire: {
      obligation: 'Employeur doit former et autoriser tout utilisateur (R4534-89)',
      base_legale: [
        'Code du travail R4534-89',
        'Code du travail R4323-60',
        'Norme NF EN 1004'
      ],
      entree_vigueur: 'Obligation permanente',
      objectif: 'Utilisation sécurisée échafaudages roulants'
    },
    
    duree: {
      formation: '2 à 3 jours (14 à 21 heures)',
      repartition: 'Théorie 30% / Pratique 70%',
      evaluation: 'Test pratique montage, stabilisation et utilisation'
    },
    
    validite: '3 à 5 ans selon politique entreprise',
    
    public: {
      type: 'utilisateur',
      cible: 'Peintres, plaquistes, façadiers, artisans, entreprises utilisatrices',
      profils: [
        'Peintres',
        'Plaquistes', 
        'Façadiers',
        'Artisans BTP',
        'Entreprises utilisatrices'
      ],
      effectif: '6 à 10 participants',
      prerequis_obligatoire: 'Aptitude médicale travail en hauteur'
    },
    
    prerequis: {
      age: '18 ans minimum',
      aptitude_medicale: 'Certificat aptitude',
      competences: 'Aucune',
      equipement: 'EPI fournis'
    },
    
    objectifs_pedagogiques: [
      'Stabiliser échafaudage avant utilisation',
      'Vérifier serrages et verrouillages',
      'Ne pas déplacer sous charge',
      'Respecter charge maximale admissible'
    ],
    
    competences_visees: [
      'Monter échafaudage roulant simple',
      'Stabiliser correctement',
      'Utiliser en sécurité',
      'Déplacer selon règles'
    ],
    
    certification: {
      organisme: 'Organisme formation',
      document: 'Attestation formation + recommandation autorisation employeur'
    },
    
    notes_importantes: [
      'Version simplifiée pour artisans',
      'Hauteur limitée ≤ 12m',
      'Ne concerne pas PEMP (CACES®)',
      'Autorisation employeur obligatoire en complément'
    ],
    
    references_reglementaires: [
      'INRS ED 6150',
      'NF EN 1004:2023',
      'OPPBTP Guide Utilisateurs 2024'
    ]
  },
  
  'FORMATION-ECHFA-FIXES': {
    id: 'FORMATION-ECHFA-FIXES',
    nom: 'Formation Échafaudages Fixes Simplifiée',
    categorie: 'ECHAFAUDAGE_FIXE',
    profileType: 'utilisation',
    niveau: 1,
    description: 'Formation sur échafaudages traditionnels (tubes et raccords, systèmes multidirectionnels) conformes NF EN 12811.',
    
    cadre_reglementaire: {
      obligation: 'Seuls travailleurs formés peuvent utiliser ces équipements (R4534-89)',
      base_legale: [
        'Code du travail R4534-89',
        'Code du travail R4323-59',
        'Normes NF EN 12811-1 et NF EN 12810'
      ],
      entree_vigueur: 'Obligation permanente',
      objectif: 'Utilisation sécurisée échafaudages fixes'
    },
    
    duree: {
      formation: '3 à 5 jours (21 à 35 heures)',
      repartition: 'Théorie 40% / Pratique 60%',
      evaluation: 'QCM + démonstration utilisation sécurisée'
    },
    
    validite: '3 à 5 ans',
    
    public: {
      type: 'utilisateur',
      cible: 'Couvreurs, charpentiers, maçons, BTP, travaux publics',
      profils: [
        'Couvreurs',
        'Charpentiers',
        'Maçons',
        'Personnel BTP',
        'Travaux publics'
      ],
      effectif: '6 à 10 participants',
      prerequis_obligatoire: 'Aptitude médicale'
    },
    
    prerequis: {
      age: '18 ans minimum',
      aptitude_medicale: 'Certificat aptitude',
      competences: 'Aucune',
      equipement: 'EPI fournis'
    },
    
    objectifs_pedagogiques: [
      'Vérifier état des composants',
      'Utiliser sans modifier structure',
      'Signaler tout défaut ou instabilité',
      'Porter EPI requis'
    ],
    
    competences_visees: [
      'Accéder en sécurité',
      'Utiliser correctement',
      'Identifier anomalies',
      'Respecter limites'
    ],
    
    certification: {
      organisme: 'Organisme formation',
      document: 'Attestation formation utilisateur'
    },
    
    notes_importantes: [
      'Version simplifiée pour utilisateurs',
      'Ne permet PAS montage/démontage',
      'Autorisation employeur obligatoire',
      'Vérification avant chaque usage'
    ],
    
    references_reglementaires: [
      'Guide INRS ED 6145',
      'OPPBTP Fiche Pratique Échafaudages'
    ]
  }
};

export default FORMATIONS;