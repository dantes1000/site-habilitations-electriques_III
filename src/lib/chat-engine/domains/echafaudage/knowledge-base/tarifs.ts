// echafaudages/knowledge-base/tarifs.ts

export const TARIFS = {
  formations: {
    // --- FORMATIONS CERTIFIANTES ---
    'CQP-MONTEUR-ECHFA': {
      type: 'Certification Professionnelle',
      public_recommande: 'Sociétés de montage, entreprises spécialisées, monteurs-échafaudeurs',
      inter: {
        description: 'Formation CQP Monteur-Démonteur d\'Échafaudages (10 jours)',
        fourchette_marche: '1800 € à 2800 € HT',
        moyenne_observee: '2300 € HT',
        duree: '70 heures',
        inclus: [
          'Formation théorique et pratique',
          'Évaluation finale par jury',
          'Frais de certification CQP (FFB)',
          'Attestation et livret de compétences'
        ],
        non_inclus: ['Hébergement', 'Repas', 'Matériel personnel']
      },
      intra: {
        description: 'Formation sur site pour groupe de 4 à 8 personnes',
        fourchette_marche: '5000 € à 9000 € HT',
        moyenne_observee: '7000 € HT',
        duree: '70 heures (10 jours)',
        inclus: [
          'Intervention formateur qualifié',
          'Évaluation collective',
          'Dossier de certification CQP',
          'Supports pédagogiques'
        ]
      }
    },

    'FORMATION-ECHFA-ROULANTS': {
      type: 'Formation Utilisateur / Monteur',
      public_recommande: 'Peintres, plaquistes, artisans, entreprises utilisatrices',
      intra: {
        description: 'Formation échafaudages roulants (NF EN 1004) - 2 à 3 jours',
        fourchette_marche: '400 € à 800 € HT par personne',
        moyenne_observee: '600 € HT par personne',
        duree: '14 à 21 heures',
        inclus: [
          'Théorie (réglementation, risques)',
          'Pratique (stabilisation, utilisation)',
          'Évaluation',
          'Attestation de formation'
        ]
      }
    },

    'FORMATION-ECHFA-SUSPENDUS': {
      type: 'Certification Spécifique',
      public_recommande: 'Façadiers, nettoyeurs, cordistes',
      intra: {
        description: 'Formation échafaudages suspendus (5 jours)',
        fourchette_marche: '1200 € à 2000 € HT par personne',
        moyenne_observee: '1600 € HT par personne',
        duree: '35 heures',
        inclus: [
          'Vérification ancrages',
          'Procédures de levage',
          'Gestion des urgences',
          'Certificat de compétence'
        ]
      }
    },

    'INSPECTEUR-ECHFA': {
      type: 'Certification Professionnelle',
      public_recommande: 'QHSE, chefs de chantier, coordinateurs',
      intra: {
        description: 'Formation inspecteur d\'échafaudages (3 jours)',
        fourchette_marche: '800 € à 1400 € HT par personne',
        moyenne_observee: '1100 € HT par personne',
        duree: '21 heures',
        inclus: [
          'Méthodologie d\'inspection',
          'Rédaction rapport',
          'Cas pratiques',
          'Certificat d\'inspecteur'
        ]
      }
    },

    // --- FORMATIONS UTILISATEURS ---
    'UTILISATEUR-ECHFA': {
      type: 'Formation Utilisateur',
      public_recommande: 'Tous corps d\'état, artisans, maintenance',
      intra: {
        description: 'Formation utilisateur (1-2 jours)',
        fourchette_marche: '300 € à 600 € HT par personne',
        moyenne_observee: '450 € HT par personne',
        duree: '7 à 14 heures',
        inclus: [
          'Identification risques',
          'Vérification avant usage',
          'Bonnes pratiques',
          'Attestation de formation'
        ]
      }
    },

    // --- FORMATIONS POUR AUTORISATION INTERNE ---
    'AUTORISATION-INTERNE': {
      type: 'Accompagnement Procédure Interne',
      description: 'Mise en place d\'une procédure d\'autorisation d\'accès interne',
      public_recommande: 'Toutes entreprises utilisatrices d\'échafaudages',
      intra: {
        description: 'Audit + élaboration procédure + formation référents',
        fourchette_marche: '1500 € à 3000 € HT',
        moyenne_observee: '2200 € HT',
        duree: '3 à 5 jours (selon taille entreprise)',
        inclus: [
          'Audit des pratiques existantes',
          'Rédaction de la procédure d\'autorisation',
          'Modèles de fiche d\'évaluation',
          'Formation des évaluateurs internes',
          'Kit de mise en œuvre (modèles, checklist)'
        ],
        non_inclus: [
          'Certification externe',
          'Cartes professionnelles',
          'Formations individuelles des salariés'
        ]
      }
    }
  },

  conditions: {
    prerequis: [
      'Aucun prérequis pour les formations utilisateur',
      'Maîtrise du français oral/écrit pour les certifications',
      'Aptitude physique pour les formations monteur/inspecteur',
      'Expérience BTP recommandée pour le CQP'
    ],
    modalites: [
      'Formation présentielle obligatoire pour la partie pratique',
      'Effectif limité à 8 stagiaires par formateur (OPPBTP)',
      'Équipements de protection individuelle fournis ou à apporter',
      'Lieu : centre de formation ou chantier pédagogique'
    ]
  },

  financement: {
    cpf: false,
    opco: true,
    entreprise: 'Formation éligible au plan de développement des compétences (art. L6313-1 du Code du travail)',
    particulier: 'Possible en autofinancement, mais rare (obligation employeur)',
    details_opco: 'Prise en charge partielle ou totale selon accords OPCO BTP 2025'
  },

  sources: [
    'Baromètre OPCO BTP – Tarifs Formation BTP 2025',
    'Enquête FFB – Coûts Moyens Formations 2025',
    'Offres publiques organismes (Acti Prévention, Avenir Sécurité, Groupe Atlantic Formation)',
    'Guide Financement CARSAT 2025'
  ]
};