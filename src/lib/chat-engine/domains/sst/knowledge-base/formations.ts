// 📚 FORMATIONS SST - Sauveteur Secouriste du Travail
// Base de connaissances 100% sourcée - Référentiel INRS V5_01/2024
// Dernière mise à jour : 13 janvier 2026

export const FORMATIONS = {
  
  'SST-Initial': {
    id: 'SST-Initial',
    nom: 'Formation SST Initiale - Sauveteur Secouriste du Travail',
    categorie: 'SST Initial',
    niveau: 1,
    description: 'Formation permettant d\'acquérir les compétences pour intervenir face à une situation d\'accident du travail et contribuer à la prévention des risques professionnels dans l\'entreprise.',
    
    cadre_reglementaire: {
      obligation: 'Obligatoire dans chaque atelier où sont accomplis des travaux dangereux et chaque chantier employant 20 travailleurs au moins pendant plus de 15 jours où sont réalisés des travaux dangereux (Code du travail)',
      base_legale: [
        'Code du travail articles R4224-15 et R4224-16',
        'Document de référence SST INRS (janvier 2021)',
        'Guide des données techniques et conduites à tenir SST V5_01/2024',
        'Recommandation CNAMTS R 443'
      ],
      entree_vigueur: 'Dispositif SST créé dans les années 1950, formalisé par l\'INRS',
      objectif_reforme: 'Former des acteurs de prévention capables d\'intervenir en premiers secours et de participer à la prévention des risques professionnels dans l\'entreprise'
    },
    
    duree: {
      formation: '2 jours (14 heures)',
      repartition: 'Formation continue sur 2 journées non consécutives possibles',
      evaluation: 'Évaluation continue tout au long de la formation'
    },
    
    validite: '24 mois (2 ans) - Recyclage MAC SST obligatoire avant expiration',
    
    public: {
      cible: 'Tout salarié d\'une entreprise, quel que soit son secteur d\'activité',
      profils: [
        'Salariés travaillant en atelier avec travaux dangereux',
        'Personnel de chantier BTP',
        'Tout collaborateur désigné par l\'employeur',
        'Personnels d\'accueil et de sécurité',
        'Membres du CSSCT/CSE',
        'Encadrants d\'équipe',
        'Personnel administratif',
        'Travailleurs isolés',
        'Personnel technique',
        'Agents de maîtrise'
      ],
      effectif: '4 à 10 participants maximum par session',
      prerequis_obligatoire: 'Aucun diplôme ou formation préalable requis'
    },
    
    prerequis: {
      formation: 'Aucun prérequis de formation',
      age: 'Pas de limite d\'âge réglementaire (formation possible dès 16 ans)',
      aptitudes: 'Aptitude physique à réaliser les gestes de premiers secours (se baisser, s\'agenouiller, effectuer compressions thoraciques)'
    },
    
    objectifs_pedagogiques: [
      'Situer son rôle de SST dans l\'organisation des secours dans l\'entreprise',
      'Protéger de façon adaptée',
      'Examiner la victime',
      'Garantir une alerte favorisant l\'arrivée de secours adaptés au plus près de la victime',
      'Secourir la victime présentant un saignement abondant',
      'Secourir la victime présentant un étouffement',
      'Secourir la victime présentant un malaise',
      'Secourir la victime présentant une brûlure, un traumatisme ou une plaie',
      'Situer son rôle d\'acteur de la prévention dans son entreprise',
      'Contribuer à la mise en œuvre d\'actions de prévention'
    ],
    
    competences_domaine1: {
      titre: 'DOMAINE 1 : Intervenir face à une situation d\'accident du travail',
      competences: [
        {
          numero: 'C1',
          intitule: 'Situer son rôle de SST dans l\'organisation des secours',
          details: [
            'Identifier le cadre juridique du rôle du SST',
            'Délimiter son champ d\'intervention en matière de secours'
          ]
        },
        {
          numero: 'C2',
          intitule: 'Protéger de façon adaptée',
          details: [
            'Mettre en œuvre les mesures de protection décrites dans le processus d\'alerte aux populations',
            'Identifier les dangers persistants et repérer les personnes exposées',
            'Supprimer ou isoler le danger persistant, ou soustraire la victime au danger sans s\'exposer'
          ]
        },
        {
          numero: 'C3',
          intitule: 'Examiner la victime',
          details: [
            'Rechercher la présence d\'un ou plusieurs signes indiquant que la vie de la victime est menacée',
            'Reconnaître les signes de détresse vitale'
          ]
        },
        {
          numero: 'C4',
          intitule: 'Garantir une alerte favorisant l\'arrivée de secours adaptés',
          details: [
            'Transmettre aux secours les informations nécessaires',
            'Organiser l\'accès des secours sur les lieux de l\'accident'
          ]
        },
        {
          numero: 'C5',
          intitule: 'Secourir la victime de manière appropriée',
          sous_competences: [
            'Secourir une victime qui saigne abondamment',
            'Secourir une victime qui s\'étouffe',
            'Secourir une victime qui se plaint de malaise',
            'Secourir une victime qui se plaint de brûlures',
            'Secourir une victime qui se plaint d\'une douleur empêchant certains mouvements',
            'Secourir une victime qui se plaint d\'une plaie qui ne saigne pas abondamment',
            'Secourir une victime qui ne répond pas mais respire',
            'Secourir une victime en arrêt cardiaque'
          ]
        }
      ]
    },
    
    competences_domaine2: {
      titre: 'DOMAINE 2 : Contribuer à la prévention des risques professionnels',
      competences: [
        {
          numero: 'C6',
          intitule: 'Situer son rôle d\'acteur de la prévention',
          details: [
            'Appréhender les notions de base en matière de prévention',
            'Situer le rôle du SST en tant qu\'acteur de la prévention dans son entreprise'
          ]
        },
        {
          numero: 'C7',
          intitule: 'Contribuer à la mise en œuvre d\'actions de prévention',
          details: [
            'Repérer les situations dangereuses dans le cadre du travail',
            'Supprimer ou réduire, ou contribuer à supprimer ou réduire les situations dangereuses'
          ]
        },
        {
          numero: 'C8',
          intitule: 'Informer les personnes désignées',
          details: [
            'Informer son responsable hiérarchique et/ou les personnes chargées de prévention',
            'Rendre compte des actions menées'
          ]
        }
      ]
    },
    
    contenu: {
      partie_secours: [
        'Le rôle du SST dans l\'organisation des secours',
        'Protéger : supprimer ou isoler un danger',
        'Examiner une victime : reconnaître les signes de détresse vitale',
        'Alerter ou faire alerter les secours appropriés',
        'Gestes de premiers secours :',
        '  - Saignement abondant : compression manuelle',
        '  - Étouffement : méthode de Heimlich',
        '  - Malaise : installer, interroger, surveiller',
        '  - Brûlures : refroidir, protéger',
        '  - Traumatismes : immobiliser',
        '  - Plaies : nettoyer et protéger',
        '  - Victime inconsciente qui respire : Position Latérale de Sécurité (PLS)',
        '  - Arrêt cardiaque : Réanimation Cardio-Pulmonaire (RCP) et Défibrillateur (DAE)'
      ],
      partie_prevention: [
        'Le cadre juridique de l\'intervention du SST',
        'Les acteurs internes et externes de la prévention',
        'Le mécanisme de l\'accident',
        'Repérer les dangers dans une situation de travail',
        'Identifier les risques professionnels',
        'Le Plan d\'Actions Prévention (PAP)',
        'Informer les personnes désignées dans l\'entreprise',
        'Remonter les informations concernant les situations dangereuses'
      ],
      pratique: [
        'Mises en situation d\'accidents simulés',
        'Apprentissage sur mannequins de secourisme',
        'Utilisation du Défibrillateur Automatisé Externe (DAE)',
        'Cas concrets adaptés aux risques de l\'entreprise',
        'Exercices pratiques individuels et en binôme',
        'Simulation d\'alertes des secours',
        'Manipulation du matériel de premiers secours'
      ],
      outils_pedagogiques: [
        'Plan d\'Intervention SST (logigramme)',
        'Plan d\'Actions Prévention (PAP)',
        'Guide des données techniques INRS',
        'Mannequins adulte, enfant, nourrisson',
        'Défibrillateur de formation',
        'Matériel de simulation (maquillage, coupe-feu)',
        'Supports visuels et pédagogiques'
      ]
    },
    
    evaluation: {
      type: 'Évaluations certificatives sur mise en situation',
      modalites: 'Évaluation continue tout au long de la formation',
      epreuve_1: {
        titre: 'Mise en situation d\'accident du travail',
        description: 'Le candidat doit montrer sa capacité à mettre en œuvre l\'ensemble des compétences permettant d\'intervenir efficacement face à la situation proposée',
        duree: 'Variable selon la situation'
      },
      epreuve_2: {
        titre: 'Entretien avec le formateur',
        description: 'Le candidat doit répondre à des questions permettant de vérifier ses connaissances',
        duree: 'Variable'
      },
      validation: 'Obtention du Certificat SST délivré par le réseau Assurance maladie Risques professionnels / INRS',
      criteres: 'L\'ensemble des compétences doit être acquis selon les critères définis dans les grilles de certification SST',
      duree_validite: '24 mois (2 ans)'
    },
    
    certification: {
      organisme: 'Réseau Assurance maladie Risques professionnels / INRS',
      document: 'Certificat SST national',
      carte: 'Carte SST nominative plastifiée',
      validite: '24 mois',
      equivalence: 'Le certificat SST à jour équivaut à l\'unité d\'enseignement Prévention et Secours Civiques de niveau 1 (PSC1) du Ministère de l\'Intérieur',
      habilitation_organismes: 'Seuls les organismes habilités par le réseau Assurance maladie Risques professionnels / INRS peuvent délivrer le certificat SST'
    },
    
    recyclage: {
      obligation: 'Recyclage MAC SST obligatoire tous les 24 mois AVANT l\'expiration du certificat',
      duree_mac: '1 jour (7 heures)',
      contenu_mac: [
        'Révision des gestes de premiers secours',
        'Actualisation des connaissances',
        'Nouveautés réglementaires et techniques',
        'Mises en situation pratiques',
        'Évaluation continue'
      ],
      periodicite: 'Maximum 24 mois de date à date',
      consequence_non_respect: 'Perte du statut de SST et obligation de repasser une formation initiale complète',
      tolerance: 'Possible de repasser le MAC même avec quelques semaines de retard, mais au-delà de plusieurs mois, une formation initiale est recommandée'
    },
    
    ratio_entreprise: {
      obligation_legale: 'Au minimum 1 SST par atelier dangereux et par chantier de plus de 20 personnes pendant plus de 15 jours avec travaux dangereux (Code du travail R4224-15)',
      recommandation_inrs: '10 à 15% de l\'effectif total de l\'entreprise',
      calcul_sites: 'Au moins 1 SST présent par site',
      calcul_horaires: '1 SST présent sur chaque tranche horaire de travail',
      adaptation: [
        '1 SST pour 20 personnes en environnement à faible risque',
        '1 SST pour 10 personnes en environnement à haut risque',
        'Adapter selon : effectifs, risques, horaires, répartition géographique'
      ],
      couverture: 'Assurer une couverture continue sur tous les horaires de travail, y compris nuits, weekends, périodes de congés'
    },
    
    documents_remis: [
      'Certificat SST (si réussite aux épreuves certificatives)',
      'Carte SST plastifiée nominative (validité 24 mois)',
      'Attestation de formation individuelle',
      'Mémo des gestes de premiers secours',
      'Support pédagogique de formation',
      'Plan d\'Intervention SST',
      'Guide des données techniques (selon organisme)'
    ],
    
    notes_importantes: [
      'Le SST ne remplace pas un infirmier (Code du travail)',
      'Le SST intervient en attendant l\'arrivée des secours spécialisés',
      'Le SST est un acteur de la prévention dans l\'entreprise au-delà de son rôle de secouriste',
      'La formation SST s\'inscrit dans la démarche globale de prévention des risques professionnels',
      'Le SST doit être formé même s\'il pratique peu : les gestes doivent être régulièrement actualisés',
      'L\'employeur doit mettre à disposition du matériel de premiers secours et un local adapté',
      'Le temps consacré à la formation SST est considéré comme temps de travail',
      'Le certificat SST est valable sur tout le territoire national',
      'Statistiques : Plus de 1 million de SST formés en France'
    ],
    
    references_reglementaires: [
      'Code du travail articles R4224-14, R4224-15, R4224-16',
      'Document de référence SST INRS (janvier 2021)',
      'Guide des données techniques et conduites à tenir SST V5_01/2024',
      'Manuel du formateur SST (janvier 2024)',
      'Recommandations scientifiques nationales (ministère Intérieur DGSCGC)',
      'Recommandations européennes (ERC - European Resuscitation Council)',
      'Recommandations internationales (ILCOR)',
      'Directive européenne 89/391/CEE du 12 juin 1989',
      'Loi n° 2021-1018 du 2 août 2021 pour renforcer la prévention en santé au travail'
    ]
  },
  
  'SST-MAC': {
    id: 'SST-MAC',
    nom: 'MAC SST - Maintien et Actualisation des Compétences SST',
    categorie: 'SST Recyclage',
    niveau: 1,
    description: 'Formation de recyclage obligatoire tous les 24 mois permettant de maintenir et actualiser les compétences du Sauveteur Secouriste du Travail à un niveau au moins équivalent voire supérieur à celui de la formation initiale.',
    
    cadre_reglementaire: {
      obligation: 'Obligatoire tous les 24 mois maximum pour maintenir la validité du certificat SST (de date à date)',
      base_legale: [
        'Code du travail articles R4224-15 et R4224-16',
        'Document de référence SST INRS (janvier 2021)',
        'Guide des données techniques et conduites à tenir SST V5_01/2024'
      ],
      entree_vigueur: 'Obligation de formation continue depuis la création du dispositif SST',
      objectif_reforme: 'Maintenir les compétences des SST à jour et assurer leur capacité d\'intervention efficace dans la durée'
    },
    
    duree: {
      formation: '1 jour (7 heures)',
      repartition: 'Formation continue sur 1 journée',
      evaluation: 'Évaluation continue tout au long de la formation'
    },
    
    validite: '24 mois (2 ans) - Nouveau recyclage MAC SST obligatoire avant expiration',
    
    public: {
      cible: 'Titulaires d\'un certificat SST, valide ou expiré depuis moins de 24 mois',
      profils: [
        'SST certifiés dont le certificat arrive à expiration',
        'SST dont le certificat est expiré depuis peu',
        'Tout SST souhaitant actualiser ses compétences'
      ],
      effectif: '4 à 10 participants maximum par session',
      prerequis_obligatoire: 'Être titulaire du certificat SST délivré par une entité habilitée'
    },
    
    prerequis: {
      formation: 'Certificat SST valide ou expiré depuis moins de 24 mois',
      age: 'Pas de limite d\'âge',
      aptitudes: 'Aptitude physique à réaliser les gestes de premiers secours',
      documents: 'Apporter son certificat SST ou sa carte SST lors de l\'inscription'
    },
    
    objectifs_pedagogiques: [
      'Maintenir les compétences du SST à un niveau au moins équivalent voire supérieur à celui de la formation initiale',
      'Actualiser ses connaissances en matière de prévention',
      'Actualiser ses connaissances en matière de secours',
      'Mettre à jour ses compétences techniques',
      'Prendre connaissance des évolutions réglementaires et scientifiques',
      'S\'entraîner sur des cas concrets et des mises en situation'
    ],
    
    contenu: {
      revision_gestes: [
        'Révision complète des gestes de premiers secours',
        'Actualisation des techniques (compression manuelle, PLS, RCP)',
        'Utilisation du Défibrillateur Automatisé Externe (DAE)',
        'Nouvelles recommandations scientifiques',
        'Gestion des situations particulières'
      ],
      nouveautes: [
        'Évolutions du Guide des données techniques INRS',
        'Nouvelles procédures d\'alerte (système FR-Alert)',
        'Actualisation réglementaire',
        'Retours d\'expérience',
        'Nouveaux risques professionnels (chaleur, risques psychosociaux)'
      ],
      prevention: [
        'Rappel du rôle du SST dans la prévention',
        'Actualisation sur les risques de l\'entreprise',
        'Plan d\'Actions Prévention',
        'Remontée d\'informations'
      ],
      pratique: [
        'Mises en situation d\'accidents simulés',
        'Exercices pratiques sur mannequins',
        'Manipulation du DAE',
        'Cas concrets adaptés à l\'entreprise',
        'Correction et amélioration des gestes'
      ]
    },
    
    evaluation: {
      type: 'Évaluation continue tout au long de la formation',
      modalites: 'Mises en situation pratiques et entretien',
      epreuves: 'Épreuves certificatives identiques à la formation initiale',
      validation: 'Renouvellement du Certificat SST pour 24 mois',
      criteres: 'L\'ensemble des compétences doit être acquis',
      echec: 'En cas d\'échec, possibilité de repasser le MAC ou suivre une formation initiale complète'
    },
    
    certification: {
      organisme: 'Réseau Assurance maladie Risques professionnels / INRS',
      document: 'Nouveau certificat SST',
      carte: 'Nouvelle carte SST nominative (l\'ancienne carte est récupérée par le formateur)',
      validite: '24 mois à compter de la date du MAC',
      equivalence: 'Maintien de l\'équivalence PSC1'
    },
    
    periodicite: {
      delai_maximum: '24 mois de date à date',
      anticipation: 'Possibilité de suivre le MAC avant l\'expiration (recommandé 2-3 mois avant)',
      retard_acceptable: 'Quelques semaines de retard tolérées selon appréciation de l\'organisme',
      retard_important: 'Au-delà de plusieurs mois de retard, formation initiale complète recommandée',
      consequence_depassement: 'Perte du statut SST, impossibilité d\'exercer en tant que SST'
    },
    
    documents_remis: [
      'Nouveau certificat SST (validité 24 mois)',
      'Nouvelle carte SST plastifiée',
      'Attestation de formation',
      'Support pédagogique actualisé',
      'Mémo des gestes mis à jour'
    ],
    
    notes_importantes: [
      'Le MAC SST est obligatoire pour maintenir la validité du certificat',
      'Un SST dont le certificat est expiré perd son statut et ne peut plus exercer',
      'Le MAC doit être effectué AVANT la date d\'expiration du certificat',
      'L\'entreprise peut organiser des MAC plus fréquents si elle le souhaite (annuels par exemple)',
      'Le temps de formation MAC est considéré comme temps de travail',
      'Le non-respect du MAC met l\'employeur en non-conformité avec ses obligations',
      'Le formateur adapte le contenu du MAC aux retours d\'expérience et aux évolutions'
    ],
    
    references_reglementaires: [
      'Document de référence SST INRS (janvier 2021)',
      'Guide des données techniques et conduites à tenir SST V5_01/2024',
      'Manuel du formateur SST (janvier 2024)',
      'Code du travail articles R4224-15 et R4224-16'
    ]
  }
};

// Export par défaut
export default FORMATIONS;