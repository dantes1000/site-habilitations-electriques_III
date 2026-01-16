// 📚 FORMATIONS SST - Sauveteur Secouriste du Travail
// Base de connaissances 100% sourcée - Référentiel INRS V5_01/2024
// CORRIGÉ : Ajout profileType pour qualification automatique

export const FORMATIONS = {
  
  'SST-Initial': {
    id: 'SST-Initial',
    nom: 'Formation SST Initiale - Sauveteur Secouriste du Travail',
    categorie: 'SST Initial',
    profileType: 'initial', // ← AJOUT pour qualification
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
      type: 'debutant', // ← AJOUT pour qualification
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
      prerequis_obligatoire: 'Aucun diplôme ou formation préalable requis',
      aucune_experience_requise: true // ← AJOUT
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
    profileType: 'recyclage', // ← AJOUT CRITIQUE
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
      type: 'experimente', // ← AJOUT pour qualification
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
    
    periodicite: {
      delai_maximum: '24 mois de date à date',
      anticipation: 'Possibilité de suivre le MAC avant l\'expiration (recommandé 2-3 mois avant)',
      retard_acceptable: 'Quelques semaines de retard tolérées selon appréciation de l\'organisme',
      retard_important: 'Au-delà de plusieurs mois de retard, formation initiale complète recommandée',
      consequence_depassement: 'Perte du statut SST, impossibilité d\'exercer en tant que SST'
    },
    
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

export default FORMATIONS;