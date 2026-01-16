// 📚 FORMATIONS AIPR - Autorisation d'Intervention à Proximité des Réseaux
// Toutes les formations détaillées avec IDs uniques
// Sources : Arrêté 15/02/2012, Arrêté 22/12/2015, MTE, SOFIS, CEPIM, Prévention BTP

export const FORMATIONS = {
  
  // ============================================================================
  // AIPR OPÉRATEUR
  // ============================================================================
  
  'AIPR-Operateur': {
    id: 'AIPR-Operateur',
    nom: 'AIPR Opérateur - Autorisation d\'Intervention à Proximité des Réseaux',
    categorie: 'AIPR Opérateur',
    profileType: 'operateur', // ← AJOUT POUR QUALIFICATION
    niveau: 1,
    
    description: 'Formation AIPR pour personnel intervenant directement dans les travaux à proximité des réseaux aériens ou enterrés, soit en tant que conducteur d\'engin, soit dans le cadre de travaux urgents.',
    
    cadre_reglementaire: {
      obligation: 'Obligatoire depuis le 1er janvier 2018',
      base_legale: [
        'Arrêté du 22 décembre 2015 relatif au contrôle des compétences',
        'Arrêté du 15 février 2012 (réforme anti-endommagement)',
        'Code de l\'environnement articles L.554-1 à 11 et R.554-1 à 62'
      ],
      entree_vigueur: '1er janvier 2018',
      objectif_reforme: 'Réduction des endommagements de réseaux et prévention des risques humains et matériels'
    },
    
    duree: {
      formation: '7 heures (1 jour)',
      examen_qcm: '1 heure (30 questions)',
      total: '1 journée complète',
      details: 'Formation théorique + entraînement QCM + passage examen officiel'
    },
    
    validite: {
      attestation_competences: '5 ans',
      aipr_delivree_employeur: '5 ans maximum (selon attestation de compétences)',
      cas_caces_r482: '10 ans si AIPR adossée au CACES R482',
      renouvellement: 'Passage d\'un nouveau QCM obligatoire'
    },
    
    public: {
      type: 'operateur', // ← AJOUT POUR QUALIFICATION
      cible: 'Personnel intervenant directement dans travaux à proximité réseaux aériens ou enterrés',
      profils: [
        // Conducteurs d\'engins BTP
        'Conducteur de pelle hydraulique',
        'Conducteur de bouteur (bulldozer)',
        'Conducteur de chargeuse',
        'Conducteur de tractopelle (chargeuse-pelleteuse)',
        'Conducteur de niveleuse',
        'Conducteur de compacteur',
        'Conducteur de machine de forage',
        'Conducteur d\'engin de terrassement',
        
        // Conducteurs engins levage
        'Conducteur de grue à tour',
        'Conducteur de grue mobile',
        'Conducteur de grue auxiliaire de chargement',
        'Conducteur de PEMP (nacelle)',
        
        // Conducteurs manutention
        'Conducteur de chariot élévateur (CACES R489)',
        'Opérateur de pompe à béton',
        'Conducteur de tapis à béton',
        
        // Personnel travaux manuels
        'Terrassier manuel',
        'Ouvrier VRD (Voirie Réseaux Divers)',
        'Canalisateur',
        'Compagnon BTP',
        
        // Métiers spécifiques
        'Paysagiste',
        'Élagueur',
        'Agent d\'entretien espaces verts',
        'Poseur de clôtures',
        'Plombier VRD',
        'Installateur réseaux',
        
        // Travaux urgents
        'Agent intervention travaux urgents',
        'Personnel astreinte réseaux',
        'Technicien dépannage urgent'
      ],
      effectif: 'Jusqu\'à 12 stagiaires par session',
      prerequis_obligatoire: 'TOUS les conducteurs d\'engins sur chantier doivent avoir AIPR Opérateur',
      aucune_experience_requise: true // ← AJOUT
    },
    
    prerequis: {
      formation: 'Aucune compétence préalable requise',
      age: '18 ans minimum',
      langue: 'Comprendre et lire le français',
      medical: 'Aptitude médicale selon poste de travail',
      autre: 'Aucun diplôme requis pour suivre la formation'
    },
    
    objectifs_pedagogiques: [
      'Comprendre le contexte réglementaire de la réforme anti-endommagement (DT-DICT)',
      'Identifier les rôles et responsabilités des différents acteurs (maître d\'ouvrage, exploitant, exécutant)',
      'Connaître les types de réseaux concernés et les risques en cas d\'endommagement',
      'Maîtriser les obligations de l\'opérateur avant et pendant les travaux',
      'Appliquer les règles de marquage-piquetage et de repérage des réseaux',
      'Respecter les distances de sécurité et précautions lors du terrassement',
      'Adopter la conduite à tenir en cas d\'endommagement ou d\'incident',
      'Réussir l\'examen QCM officiel du Ministère de la Transition Écologique'
    ],
    
    contenu: {
      theorie: [
        'Contexte et enjeux de la réforme anti-endommagement (16 000 dommages/an en France)',
        'Réglementation DT-DICT : déclaration de travaux, déclaration d\'intention de commencement',
        'Les acteurs : responsable projet, maître d\'ouvrage, maître d\'œuvre, exploitant réseaux, exécutant',
        'Rôles et obligations de l\'opérateur sur chantier',
        'Responsabilités et sanctions applicables (1500€ d\'amende)',
        'Types de réseaux concernés : électricité, gaz, eau, assainissement, télécoms, chaleur, transport matières dangereuses',
        'Risques en cas d\'endommagement : humains (électrocution, explosion), matériels, environnementaux, interruption service',
        'Classes de précision cartographique : A (<50cm), B (<1,5m), C (>1,5m)',
        'Documents obligatoires sur chantier : récépissé DT-DICT, plans réseaux, attestation marquage-piquetage',
        'Marquage-piquetage : lecture des couleurs, symboles, distances de sécurité',
        'Règles d\'or du terrassement : sonder avant creuser, respecter classe A, travaux manuels en zone d\'incertitude',
        'Procédures terrassement mécanique et manuel',
        'Travaux sans tranchée (forage dirigé) : obligations spécifiques',
        'Travaux urgents (ATU) : déclarations simplifiées, délais réduits',
        'Conduite à tenir en cas de dommage : PROTÉGER, ALERTER (18/112 + exploitant), SIGNALER, ARRÊT CHANTIER obligatoire',
        'Constat contradictoire de dommage'
      ],
      pratique: [
        'Lecture et interprétation de plans réseaux',
        'Identification des symboles de marquage au sol',
        'Repérage des affleurants (bouches à clé, coffrets)',
        'Exercices de calcul distances de sécurité',
        'Cas pratiques de situations de chantier',
        'Entraînement intensif sur questions QCM officielles (255 questions disponibles)',
        'Simulations d\'examen en conditions réelles'
      ]
    },
    
    evaluation: {
      type: 'Examen QCM officiel sur plateforme Ministère Transition Écologique',
      nb_questions: '30 questions',
      duree: '1 heure (60 minutes)',
      seuil_reussite: '60% minimum (18 bonnes réponses sur 30)',
      note_requise: '36 points sur 60 (chaque bonne réponse = 2 points)',
      base_questions: '255 questions officielles publiées en libre accès sur site MTE',
      questions_aleatoires: 'Questions tirées aléatoirement parmi la base officielle',
      passage: 'En centre d\'examen agréé par le Ministère',
      materiel: 'Ordinateur ou tablette fourni par le centre',
      document_delivre: 'Attestation de compétences AIPR Opérateur (si réussite)'
    },
    
    obligations_chantier: [
      'Sur TOUT chantier de travaux : TOUS les conducteurs d\'engins DOIVENT être titulaires AIPR Opérateur',
      'Sur chantier travaux urgents : TOUS les opérateurs (manuel et mécanisé) DOIVENT avoir AIPR',
      'L\'AIPR doit être délivrée par l\'EMPLOYEUR (pas par l\'organisme de formation)',
      'Port du titre AIPR obligatoire ou à disposition sur chantier',
      'Un chantier sans AIPR peut être arrêté immédiatement par l\'inspection du travail'
    ],
    
    operations_autorisees: [
      'Conduite d\'engins de chantier en présence de réseaux (après DT-DICT)',
      'Terrassement mécanique dans le respect des précautions',
      'Terrassement manuel en zone d\'incertitude',
      'Interventions sur travaux urgents (après ATU)',
      'Approche des réseaux aériens (lignes électriques, télécoms)',
      'Respect du marquage-piquetage lors des manœuvres'
    ],
    
    limitations: [
      'L\'AIPR Opérateur ne permet PAS la préparation administrative du chantier (rôle Encadrant)',
      'Ne permet PAS de diriger une équipe (rôle Encadrant)',
      'Ne permet PAS l\'analyse des DT-DICT (rôle Concepteur)',
      'Valable uniquement pour les travaux d\'exécution terrain',
      'Ne remplace PAS le CACES (autorisations complémentaires)'
    ],
    
    inclusions: [
      'L\'AIPR Encadrant INCLUT automatiquement AIPR Opérateur',
      'L\'AIPR Concepteur INCLUT automatiquement AIPR Encadrant ET Opérateur',
      'Mais AIPR Opérateur seule ne donne PAS accès aux prérogatives Encadrant ou Concepteur'
    ],
    
    modalites_obtention_aipr: {
      par_employeur: 'L\'employeur délivre l\'AIPR sur la base d\'une des preuves suivantes',
      preuves_acceptees: [
        {
          type: 'Attestation de compétences',
          description: 'QCM officiel MTE réussi',
          validite: '5 ans',
          passage: 'Centre d\'examen agréé MTE'
        },
        {
          type: 'CACES R482 (Engins de chantier)',
          description: 'CACES avec option IPR (Intervention Proximité Réseaux)',
          validite: '10 ans',
          note: 'Seul le CACES R482 permet obtention AIPR (pas les autres CACES)'
        },
        {
          type: 'Diplôme/titre professionnel récent',
          description: 'Diplôme BTP de niveau I à V intégrant compétence AIPR',
          validite: '5 ans max après délivrance',
          condition: 'Doit être inscrit au RNCP et prendre en compte réforme anti-endommagement'
        },
        {
          type: 'Équivalence européenne',
          description: 'Titre équivalent délivré dans État membre UE',
          validite: 'Selon équivalence'
        }
      ]
    },
    
    documents_remis: [
      'Attestation de formation',
      'Attestation de compétences AIPR Opérateur (si réussite QCM)',
      'Support de formation complet',
      'Accès plateforme entraînement QCM (selon organisme)'
    ],
    
    notes_importantes: [
      'L\'AIPR n\'est PAS un diplôme mais une AUTORISATION délivrée par l\'employeur',
      'La formation seule ne suffit pas : il faut RÉUSSIR le QCM',
      'Questions QCM disponibles en libre accès sur https://www.reseaux-et-canalisations.ineris.fr/',
      'Formulaire CERFA 15465*02 pour délivrance AIPR par employeur',
      'Taux de réussite moyen : 90-95% (avec préparation)',
      'En cas d\'échec : possibilité de repasser QCM après révision'
    ],
    
    references_reglementaires: [
      'Arrêté du 22 décembre 2015 (contrôle compétences AIPR)',
      'Arrêté du 15 février 2012 modifié (exécution travaux proximité réseaux)',
      'Code environnement L.554-1 à L.554-11',
      'Code environnement R.554-1 à R.554-62'
    ]
  },

  // ============================================================================
  // AIPR ENCADRANT
  // ============================================================================
  
  'AIPR-Encadrant': {
    id: 'AIPR-Encadrant',
    nom: 'AIPR Encadrant - Autorisation d\'Intervention à Proximité des Réseaux',
    categorie: 'AIPR Encadrant',
    profileType: 'encadrant', // ← AJOUT POUR QUALIFICATION
    niveau: 2,
    
    description: 'Formation AIPR pour personnel de l\'entreprise de travaux intervenant en préparation administrative et technique des travaux (chef de chantier, conducteur de travaux).',
    
    cadre_reglementaire: {
      obligation: 'Obligatoire depuis le 1er janvier 2018',
      base_legale: [
        'Arrêté du 22 décembre 2015',
        'Arrêté du 15 février 2012 modifié',
        'Code environnement L.554-1 à 11'
      ],
      entree_vigueur: '1er janvier 2018'
    },
    
    duree: {
      formation: '7 heures (1 jour)',
      examen_qcm: '1 heure (40 questions)',
      total: '1 journée complète',
      details: 'Formation théorique approfondie + entraînement + examen officiel'
    },
    
    validite: {
      attestation_competences: '5 ans',
      aipr_delivree_employeur: '5 ans maximum',
      renouvellement: 'Passage nouveau QCM obligatoire'
    },
    
    public: {
      type: 'encadrant', // ← AJOUT POUR QUALIFICATION
      cible: 'Personnel encadrement chantier assurant préparation administrative et technique + suivi travaux',
      profils: [
        'Chef de chantier BTP',
        'Chef de chantier VRD',
        'Conducteur de travaux',
        'Conducteur de travaux VRD',
        'Chef d\'équipe travaux',
        'Responsable technique de chantier',
        'Coordinateur travaux',
        'Chargé d\'affaires BTP',
        'Responsable exploitation',
        'Chef de secteur travaux',
        'Ingénieur travaux',
        'Technicien méthodes',
        'Responsable QSE chantier'
      ],
      effectif: 'Jusqu\'à 12 stagiaires',
      prerequis_obligatoire: 'Pour tout chantier : au minimum UN salarié exécutant doit être titulaire AIPR Encadrant'
    },
    
    prerequis: {
      formation: 'Expérience encadrement chantier fortement recommandée',
      competences: 'Connaissance organisation chantier, lecture plans, réglementation BTP',
      age: '18 ans minimum',
      langue: 'Maîtrise français écrit et oral',
      autre: 'Compréhension environnement chantier et procédures administratives'
    },
    
    objectifs_pedagogiques: [
      'Maîtriser la réglementation DT-DICT et obligations administratives',
      'Analyser les récépissés DT-DICT et plans fournis par exploitants',
      'Organiser et superviser le marquage-piquetage',
      'Définir et adapter mesures de prévention selon risques identifiés',
      'Coordonner interventions et respecter procédures sécurité',
      'Gérer les situations d\'arrêt de chantier',
      'Assurer liaison entre maître d\'œuvre et opérateurs terrain',
      'Réagir correctement en cas d\'endommagement',
      'Réussir QCM officiel 40 questions niveau Encadrant'
    ],
    
    contenu: {
      theorie: [
        'Approfondissement réglementation DT-DICT',
        'Rôles détaillés : responsable projet, encadrant, opérateurs',
        'Responsabilités administratives et techniques de l\'encadrant',
        'Analyse récépissés DT-DICT : informations clés, délais, conditions',
        'Organisation marquage-piquetage : qui, quand, comment',
        'Réunion préparatoire obligatoire avec exploitants',
        'Mesures prévention adaptées selon classe précision (A/B/C)',
        'Gestion zones d\'incertitude : investigations complémentaires',
        'Coordination équipes et engins sur chantier',
        'Plan Particulier de Sécurité et Protection Santé (PPSPS)',
        'Documents obligatoires : attestation consignation, compte-rendu marquage',
        'Procédures arrêt chantier et reprise travaux',
        'Déclaration dommages et constat contradictoire',
        'Traçabilité et archivage documents (2 ans minimum)',
        'Cas particuliers : travaux urgents, réseaux transport matières dangereuses'
      ],
      pratique: [
        'Analyse cas réels récépissés DT-DICT',
        'Exercices identification risques sur plans',
        'Rédaction instructions pour opérateurs',
        'Organisation réunions préparatoires',
        'Gestion situations critiques (découverte réseau non déclaré)',
        'Entraînement QCM 40 questions niveau Encadrant'
      ]
    },
    
    evaluation: {
      type: 'Examen QCM officiel MTE niveau Encadrant',
      nb_questions: '40 questions',
      duree: '1 heure',
      seuil_reussite: '60% minimum (24 bonnes réponses sur 40)',
      base_questions: '255 questions officielles (même base que tous niveaux)',
      difficulte: 'Questions plus complexes que niveau Opérateur',
      passage: 'Centre agréé MTE',
      document_delivre: 'Attestation compétences AIPR Encadrant'
    },
    
    obligations_chantier: [
      'Sur TOUT chantier : au minimum UN encadrant titulaire AIPR Encadrant',
      'L\'encadrant doit être présent sur chantier OU joignable dans la demi-journée',
      'Responsable organisation sécurité travaux proximité réseaux',
      'Garant respect procédures DT-DICT',
      'Interface entre maître d\'œuvre et équipes terrain'
    ],
    
    operations_autorisees: [
      'Préparation administrative chantier (DT-DICT, documents)',
      'Préparation technique (analyse risques, mesures prévention)',
      'Organisation et supervision marquage-piquetage',
      'Direction et coordination équipes sur chantier',
      'Validation procédures avant démarrage travaux',
      'Gestion arrêts et reprises chantier',
      'L\'AIPR Encadrant INCLUT automatiquement prérogatives AIPR Opérateur'
    ],
    
    limitations: [
      'Ne permet PAS la préparation projets en amont (rôle Concepteur)',
      'Ne permet PAS l\'analyse investigations complémentaires (Concepteur)',
      'Ne remplace PAS coordinateur SPS si chantier soumis à cette obligation'
    ],
    
    inclusions: [
      'L\'AIPR Encadrant INCLUT automatiquement AIPR Opérateur',
      'Un titulaire Encadrant peut donc conduire engins SI autorisé par employeur',
      'L\'AIPR Concepteur INCLUT Encadrant + Opérateur',
      'Mais Encadrant seule ne donne PAS prérogatives Concepteur'
    ],
    
    documents_remis: [
      'Attestation formation',
      'Attestation compétences AIPR Encadrant (si réussite)',
      'Support formation approfondi',
      'Modèles documents chantier',
      'Accès plateforme entraînement'
    ],
    
    notes_importantes: [
      'Formation plus exigeante que niveau Opérateur',
      'QCM 40 questions (vs 30 pour Opérateur)',
      'Questions portent sur aspects organisationnels et réglementaires',
      'Présence encadrant AIPR obligatoire même si tous opérateurs formés',
      'Rôle clé dans prévention endommagements'
    ],
    
    references_reglementaires: [
      'Arrêté 22/12/2015 Annexe 5-3 (compétences Encadrant)',
      'Arrêté 15/02/2012 modifié',
      'Code environnement L.554 et R.554'
    ]
  },

  // ============================================================================
  // AIPR CONCEPTEUR
  // ============================================================================
  
  'AIPR-Conception': {
    id: 'AIPR-Conception',
    nom: 'AIPR Concepteur - Autorisation d\'Intervention à Proximité des Réseaux',
    categorie: 'AIPR Concepteur',
    profileType: 'concepteur', // ← AJOUT POUR QUALIFICATION
    niveau: 3,
    
    description: 'Formation AIPR pour personnel du maître d\'ouvrage ou maître d\'œuvre intervenant en préparation et suivi des projets de travaux. Niveau le plus complet incluant Encadrant et Opérateur.',
    
    cadre_reglementaire: {
      obligation: 'Obligatoire depuis le 1er janvier 2018',
      base_legale: [
        'Arrêté du 22 décembre 2015',
        'Arrêté du 15 février 2012 modifié',
        'Code environnement L.554-1 à 11'
      ],
      entree_vigueur: '1er janvier 2018'
    },
    
    duree: {
      formation: '7 heures (1 jour)',
      examen_qcm: '1 heure (40 questions)',
      total: '1 journée',
      details: 'Formation théorique niveau expert + examen officiel'
    },
    
    validite: {
      attestation_competences: '5 ans',
      aipr_delivree_employeur: '5 ans maximum',
      renouvellement: 'Passage nouveau QCM'
    },
    
    public: {
      type: 'concepteur', // ← AJOUT POUR QUALIFICATION
      cible: 'Personnel préparation et suivi projets travaux (maîtrise d\'ouvrage, maîtrise d\'œuvre)',
      profils: [
        'Maître d\'œuvre',
        'Chargé d\'études BTP',
        'Chargé d\'études VRD',
        'Ingénieur VRD',
        'Ingénieur bureau d\'études',
        'Chef de projet infrastructure',
        'Responsable projet',
        'Architecte',
        'Urbaniste',
        'Géomètre-expert',
        'Topographe',
        'Coordonnateur SPS',
        'Prestataire localisation réseaux (certification obligatoire)',
        'Prestataire géoréférencement',
        'Géo-référenceur',
        'Prestataire détection réseaux',
        'Bureau contrôle',
        'Assistant maître d\'ouvrage',
        'Responsable technique collectivité'
      ],
      effectif: 'Jusqu\'à 12 stagiaires',
      prerequis_obligatoire: [
        'Pour tout projet travaux : au minimum UN salarié maître d\'ouvrage OU organisme pour son compte doit être titulaire AIPR Concepteur',
        'Pour prestataire localisation/récolement voulant certification : au minimum UNE personne AIPR Concepteur obligatoire'
      ]
    },
    
    prerequis: {
      formation: 'Connaissances techniques réseaux et topographie recommandées',
      competences: 'Lecture plans, compréhension réglementation urbanisme et réseaux',
      experience: 'Expérience gestion projets ou études techniques souhaitée',
      age: '18 ans minimum',
      autre: 'Compréhension enjeux maîtrise d\'ouvrage'
    },
    
    objectifs_pedagogiques: [
      'Maîtriser cadre réglementaire complet réforme anti-endommagement',
      'Préparer projet travaux : consultation guichet unique, élaboration DT',
      'Analyser réponses exploitants et identifier zones à risques',
      'Prescrire et organiser investigations complémentaires (IC)',
      'Définir clauses marchés pour encadrement travaux zone incertitude',
      'Superviser détection réseaux par prestataires certifiés',
      'Assurer suivi projet et interface exploitants-exécutants',
      'Gérer récolement travaux neufs',
      'Maîtriser classes précision cartographique et obligations exploitants',
      'Réussir QCM 40 questions niveau Concepteur'
    ],
    
    contenu: {
      theorie: [
        'Réglementation exhaustive : Code environnement, arrêtés, guide technique',
        'Guichet unique "reseaux-et-canalisations.ineris.fr" : fonctionnement, consultation obligatoire',
        'Procédure DT (Déclaration Travaux) : élaboration, envoi, suivi',
        'Analyse réponses exploitants : délais (9 jours), contenu, cartographie',
        'Classes précision : A (<40-50cm), B (<1,5m), C (>1,5m)',
        'Obligations exploitants selon calendrier réglementaire (2020-2026-2032)',
        'Investigations complémentaires (IC) : quand, qui, comment, financement',
        'Certification prestataires localisation/géoréférencement',
        'Techniques détection : électromagnétisme, géoradar, acoustique',
        'Plan Corps de Rue Simplifié (PCRS) : obligation fond plan',
        'Clauses marchés travaux : gestion zones incertitude, absence préjudice entreprises',
        'Responsabilités maître d\'ouvrage vs maître d\'œuvre',
        'Coordination avec exploitants réseaux sensibles (gaz, électricité)',
        'Réunions obligatoires réseaux transport matières dangereuses',
        'Récolement ouvrages neufs : obligations déclaration',
        'Mise à jour cartographie réseaux',
        'DT-DICT conjointes (régime simultané)',
        'Travaux urgents : procédures spécifiques'
      ],
      pratique: [
        'Consultation guichet unique en conditions réelles',
        'Rédaction DT complètes',
        'Analyse cas complexes récépissés',
        'Prescription investigations complémentaires',
        'Rédaction clauses marchés',
        'Cas projets infrastructure complexes',
        'Entraînement QCM niveau expert'
      ]
    },
    
    evaluation: {
      type: 'Examen QCM officiel MTE niveau Concepteur',
      nb_questions: '40 questions',
      duree: '1 heure',
      seuil_reussite: '60% minimum (24/40)',
      base_questions: '255 questions officielles',
      difficulte: 'Niveau expert, questions réglementaires et techniques approfondies',
      passage: 'Centre agréé MTE',
      document_delivre: 'Attestation compétences AIPR Concepteur'
    },
    
    obligations_projets: [
      'Pour TOUT projet travaux : au moins UN titulaire AIPR Concepteur identifiable',
      'Si maître d\'ouvrage délègue : organisme mandaté doit avoir Concepteur',
      'Prestataires localisation certifiés : AIPR Concepteur obligatoire',
      'Responsable validation études avant lancement travaux'
    ],
    
    operations_autorisees: [
      'Préparation complète projets travaux (études préalables)',
      'Consultation guichet unique et élaboration DT',
      'Analyse réponses exploitants et cartographie',
      'Prescription investigations complémentaires',
      'Rédaction cahiers charges et clauses marchés',
      'Supervision détection réseaux',
      'Suivi projet et coordination acteurs',
      'Validation conformité avant travaux',
      'L\'AIPR Concepteur INCLUT TOUTES prérogatives Encadrant ET Opérateur'
    ],
    
    limitations: [
      'Ne remplace PAS compétences techniques métier (ingénierie, architecture)',
      'Ne dispense PAS autres certifications professionnelles requises'
    ],
    
    inclusions: [
      'L\'AIPR Concepteur est le niveau COMPLET',
      'INCLUT automatiquement AIPR Encadrant',
      'INCLUT automatiquement AIPR Opérateur',
      'Un Concepteur peut donc assurer TOUS les rôles si employeur l\'autorise',
      'Mais Encadrant ou Opérateur seuls ne donnent PAS accès prérogatives Concepteur'
    ],
    
    documents_remis: [
      'Attestation formation niveau Concepteur',
      'Attestation compétences AIPR Concepteur (si réussite)',
      'Documentation technique complète',
      'Guides réglementaires',
      'Modèles documents (DT, clauses marchés)',
      'Accès ressources en ligne'
    ],
    
    notes_importantes: [
      'Niveau le plus exigeant des 3 AIPR',
      'Formation indispensable maîtrise d\'ouvrage et bureaux études',
      'Obligatoire pour prestataires voulant certification localisation réseaux',
      'QCM identique Encadrant (40 questions) mais sélection questions niveau expert',
      'Rôle stratégique dans prévention endommagements dès phase conception'
    ],
    
    prestataires_certification: {
      obligation: 'Prestataires localisation/géoréférencement/récolement doivent avoir au moins 1 personne AIPR Concepteur',
      certification: 'Certification AFNOR ou équivalent requise',
      role: 'Garantie compétence technique et réglementaire'
    },
    
    references_reglementaires: [
      'Arrêté 22/12/2015 Annexe 5-2 (compétences Concepteur)',
      'Arrêté 15/02/2012 modifié Article 7 (investigations complémentaires)',
      'Arrêté 19/02/2013 (certification prestataires)',
      'Code environnement L.554 et R.554 complet'
    ]
  }
};

// Export par défaut
export default FORMATIONS;