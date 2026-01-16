// 📚 TARIFS - SST (Sauveteur Secouriste du Travail)
// Grilles tarifaires marché 2025-2026, conditions commerciales et financement
// Sources : Recherches web janvier 2026, organismes formation SST France

export const TARIFS = {
  
  // ============================================================================
  // TARIFS FORMATIONS SST
  // ============================================================================
  
  formations: {
    
    'SST-Initial': {
      inter: {
        description: 'Formation 2 jours SST certifiante + évaluation',
        fourchette_marche: '150 à 350 € HT par personne',
        moyenne_observee: '240 € HT',
        duree: '2 jours (14 heures)',
        inclus: [
          'Formation complète 14h',
          'Support pédagogique participant',
          'Mannequins et DAE de formation',
          'Passage des épreuves certificatives',
          'Certificat SST (si réussite)',
          'Carte SST plastifiée nominative',
          'Attestation de formation'
        ]
      },
      intra: {
        description: 'Formation groupe 2 jours dans vos locaux',
        fourchette_marche: '1 200 à 2 000 € HT pour le groupe',
        moyenne_observee: '1 400 € HT/session',
        effectif_max: '10 stagiaires maximum',
        effectif_min: '4 stagiaires minimum',
        duree: '2 jours (14 heures)',
        materiel_fourni: 'Formateur habilité INRS + mannequins + DAE formation + supports pédagogiques',
        prerequis_technique: 'Salle formation adaptée (20-30m²), tables et chaises',
        inclus: [
          'Formateur habilité INRS déplacement inclus',
          'Matériel pédagogique complet',
          'Mannequins adulte/enfant/nourrisson',
          'Défibrillateur de formation',
          'Supports participants',
          'Certificats et cartes SST',
          'Attestations individuelles'
        ]
      }
    },
    
    'SST-MAC': {
      inter: {
        description: 'Recyclage SST 1 jour - Maintien et Actualisation Compétences',
        fourchette_marche: '100 à 200 € HT par personne',
        moyenne_observee: '150 € HT',
        duree: '1 jour (7 heures)',
        inclus: [
          'Formation MAC 7h',
          'Révision complète gestes secours',
          'Actualisation connaissances',
          'Passage épreuves certificatives',
          'Nouveau certificat SST 24 mois',
          'Nouvelle carte SST',
          'Attestation formation'
        ]
      },
      intra: {
        description: 'Recyclage SST groupe 1 jour dans vos locaux',
        fourchette_marche: '700 à 1 500 € HT pour le groupe',
        moyenne_observee: '1 000 € HT/session',
        effectif_max: '10 stagiaires maximum',
        effectif_min: '4 stagiaires minimum',
        duree: '1 journée (7 heures)',
        materiel_fourni: 'Formateur + mannequins + DAE + supports',
        inclus: [
          'Formateur habilité INRS',
          'Matériel complet',
          'Nouveaux certificats SST',
          'Nouvelles cartes SST',
          'Attestations individuelles'
        ]
      }
    }
  },
  
  // ============================================================================
  // INFORMATIONS TARIFS MARCHÉ
  // ============================================================================
  
  notes_tarifs: {
    tva: 'Formations professionnelles continues exonérées de TVA (Art. 261-4-4° CGI)',
    validite_devis: '3 mois généralement',
    variation_facteurs: [
      'Localisation géographique (Paris +10-20% vs Province)',
      'Organisme formation (certifié Qualiopi obligatoire pour financement)',
      'Habilitation INRS/CARSAT (obligatoire)',
      'Période (demande plus forte septembre-décembre)',
      'Volume stagiaires (tarifs dégressifs)',
      'Prestations incluses (matériel, supports, suivi)'
    ],
    tendance_2025_2026: 'Tarifs stables, demande forte post-COVID, développement formations'
  },
  
  // ============================================================================
  // CONDITIONS COMMERCIALES
  // ============================================================================
  
  conditions: {
    
    effectifs: {
      inter: 'Inscription individuelle, pas de minimum requis',
      intra_min: '4 stagiaires minimum recommandé (pédagogie efficace)',
      intra_max: '10 stagiaires maximum réglementaire INRS',
      intra_optimal: '6 à 8 stagiaires pour qualité optimale',
      note: 'Groupes >10 : prévoir 2 sessions distinctes avec 2 formateurs'
    },
    
    delais: {
      inter: {
        inscription_min: '48h avant session (selon places disponibles)',
        recommande: '1 semaine avant pour garantir place',
        convocation: 'Envoyée 5-7 jours avant la session',
        documents_requis: 'Fiche d\'inscription, règlement intérieur'
      },
      intra: {
        standard: '2 à 3 semaines après réception documents contractuels',
        documents_requis: [
          'Convention de formation signée',
          'Bon de commande ou devis accepté',
          'Liste nominative stagiaires',
          'Informations établissement (risques spécifiques)',
          'Coordonnées contact sur site'
        ],
        avec_opco: '4 à 6 semaines (instruction dossier OPCO incluse)',
        urgence: 'Formation urgente possible sous 7 jours (selon disponibilité formateur)'
      }
    },
    
    annulation: {
      gratuite: {
        delai: 'Jusqu\'à 10 jours ouvrables avant session',
        conditions: 'Annulation sans frais par écrit'
      },
      partielle: {
        delai: 'Entre 10 et 5 jours ouvrables avant',
        facturation: '50% du montant total'
      },
      totale: {
        delai: 'Moins de 5 jours ouvrables avant',
        facturation: '100% du montant total'
      },
      force_majeure: {
        conditions: 'Annulation sans frais sur justificatif valable',
        documents: 'Certificat médical, attestation officielle',
        exemples: 'Maladie, accident, décès, cas de force majeure'
      }
    },
    
    report: {
      gratuit: {
        delai: 'Report gratuit jusqu\'à 10 jours ouvrables avant',
        nb_reports: '1 report gratuit autorisé',
        nouvelle_date: 'À fixer dans les 3 mois suivants'
      },
      au_dela: {
        delai: 'Report à moins de 10 jours avant',
        conditions: 'Selon disponibilités, peut être facturé'
      }
    },
    
    paiement: {
      conditions: 'Paiement 30 jours fin de mois date facture',
      acompte_intra: 'Aucun acompte généralement requis (sauf convention spécifique)',
      solde: 'Solde à réception facture après réalisation formation',
      modes: [
        'Virement bancaire (recommandé)',
        'Chèque (ordre de l\'organisme)',
        'Paiement OPCO direct (selon accord préalable)',
        'CB en ligne (selon organisme)'
      ],
      facture: {
        emission: 'Facture sous 5 jours ouvrés après formation',
        contenu: 'Détail formation, émargements, attestations, certificats',
        tva: 'Exonérée de TVA'
      }
    },
    
    materiel_fourni: {
      inter: 'Tout matériel fourni par organisme formation',
      intra: [
        'Formateur SST habilité INRS/CARSAT',
        'Mannequins de secourisme (adulte, enfant, nourrisson)',
        'Défibrillateur Automatisé Externe de formation',
        'Matériel de simulation (coupe-feu, maquillage)',
        'Supports pédagogiques papier et/ou numériques',
        'Plan d\'Intervention SST',
        'Guide des données techniques',
        'Attestations et certificats'
      ],
      entreprise_fournit: [
        'Salle formation adaptée (20-30m² pour 10 personnes)',
        'Tables et chaises',
        'Espace au sol pour pratique (mises en situation)',
        'Paperboard ou tableau si possible',
        'Vidéoprojecteur et écran (recommandé)'
      ]
    },
    
    validation: {
      reussite: 'Certificat SST + Carte SST nominative (validité 24 mois)',
      echec: 'Attestation de formation uniquement (pas de certificat SST)',
      rattrapage: {
        delai: 'Pas de délai imposé, repasser possible immédiatement',
        modalites: 'Repasser uniquement les compétences non acquises (allègement possible)',
        tarif: 'Variable selon organisme : gratuit à 200€ HT',
        nombre: 'Pas de limite de tentatives',
        recommandation: 'Rattrapage dans les 6 mois après formation initiale'
      }
    }
  },
  
  // ============================================================================
  // FINANCEMENT
  // ============================================================================
  
  financement: {
    
    cpf: {
      eligible: false,
      raison: 'La formation SST n\'est PAS éligible au CPF',
      alternative: 'Financement par OPCO ou plan de développement des compétences entreprise',
      note: 'Certaines formations SST couplées à d\'autres certifications peuvent être éligibles CPF'
    },
    
    opco: {
      eligible: true,
      description: 'Formations SST éligibles au financement OPCO (Opérateurs de Compétences)',
      procedure: [
        '1. Identifier votre OPCO (selon convention collective entreprise)',
        '2. Demande prise en charge AVANT formation (délai 3-6 semaines)',
        '3. Fournir devis + programme formation + liste participants',
        '4. Attendre accord écrit OPCO',
        '5. Réaliser formation',
        '6. Transmettre documents post-formation (facture, émargements, attestations, certificats)'
      ],
      delais: '4 à 6 semaines instruction dossier',
      taux: 'Variable selon OPCO et taille entreprise : 50% à 100%',
      opco_principaux: [
        'Constructys (BTP, construction)',
        'OPCO 2i (Industrie)',
        'AKTO (Services, commerce)',
        'OCAPIAT (Agriculture, agroalimentaire, paysage)',
        'OPCO Santé (Santé, médico-social)',
        'OPCO Mobilités (Transports)',
        'OPCO EP (Entreprises de proximité)',
        'Uniformation (Économie sociale, habitat social)',
        'Atlas (Services financiers, conseil)',
        'AFDAS (Culture, médias, loisirs)',
        'OPCO Commerce (Commerce)'
      ]
    },
    
    plan_developpement_competences: {
      eligible: true,
      description: 'Prise en charge sur budget formation interne entreprise',
      avantage: 'Souplesse, décision interne rapide, pas de dossier externe à monter',
      public: 'Toutes entreprises avec budget formation'
    },
    
    fne_formation: {
      eligible: true,
      conditions: [
        'Entreprises en activité partielle',
        'Entreprises en mutations économiques',
        'Entreprises en difficultés',
        'Entreprises en restructuration'
      ],
      prise_en_charge: 'Jusqu\'à 100% pour entreprises <300 salariés',
      procedure: 'Dossier à déposer auprès de la DIRECCTE/DREETS'
    },
    
    autres_dispositifs: {
      passeport_prevention: {
        description: 'Nouveau dispositif 2025 : traçabilité formations sécurité',
        impact: 'Obligation d\'enregistrer les formations SST dans le Passeport Prévention',
        acces: 'Plateforme numérique nationale',
        avantage: 'Suivi centralisé, mobilité inter-entreprises facilitée'
      }
    }
  },
  
  // ============================================================================
  // ORGANISMES FORMATION HABILITÉS
  // ============================================================================
  
  organismes_formation: {
    habilitation: 'OBLIGATOIRE : Habilitation INRS/CARSAT pour délivrer certificat SST',
    verification: 'Toujours vérifier habilitation organisme avant inscription',
    liste_officielle: 'Liste organismes habilités disponible sur site INRS : www.inrs.fr/services/formation/demultiplication.html',
    mise_a_jour: 'Liste actualisée mensuellement',
    nombre: 'Plusieurs milliers d\'organismes et entreprises habilités en France (janvier 2026)',
    repartition: 'Couverture nationale, tous départements',
    certification_qualiopi: 'Certification Qualiopi OBLIGATOIRE pour bénéficier financements publics/OPCO',
    formateurs: 'Formateurs SST certifiés par réseau Assurance maladie Risques professionnels/INRS',
    exemples_organismes: [
      'Croix-Rouge française',
      'SDIS (Services Départementaux d\'Incendie et Secours)',
      'AFPA (Agence nationale pour la formation professionnelle des adultes)',
      'Organismes privés habilités (nombreux)',
      'Entreprises habilitées en interne (pour leurs salariés)'
    ]
  },
  
  // ============================================================================
  // INFORMATIONS COMPLÉMENTAIRES
  // ============================================================================
  
  informations_complementaires: {
    
    taux_reussite: {
      avec_formation: '90 à 95% de réussite aux épreuves certificatives',
      sans_formation: 'Non applicable (formation obligatoire pour passer les épreuves)',
      note: 'Taux de réussite très élevé grâce à évaluation continue'
    },
    
    documents_remis: {
      systematique: [
        'Certificat SST individuel (si réussite épreuves)',
        'Carte SST plastifiée nominative (validité 24 mois)',
        'Attestation de formation individuelle',
        'Support pédagogique complet',
        'Mémo gestes de premiers secours',
        'Plan d\'Intervention SST'
      ],
      optionnel: [
        'Accès plateforme e-learning (selon organisme)',
        'Documentation réglementaire complète',
        'Guide des données techniques INRS',
        'Vidéos pédagogiques'
      ]
    },
    
    accessibilite_handicap: {
      prise_en_compte: 'Formations SST accessibles personnes en situation de handicap',
      adaptation: 'Adaptations possibles selon type de handicap',
      delai: 'Prévenir organisme 15 jours avant pour mise en place adaptations',
      referent: 'Référent handicap disponible dans organismes certifiés Qualiopi',
      amenagements: [
        'Temps supplémentaire pour épreuves',
        'Aide technique spécifique',
        'Adaptation gestes selon capacités physiques',
        'Supports pédagogiques adaptés (braille, gros caractères)'
      ]
    },
    
    formations_collectives: {
      avantage_intra: [
        'Formation sur mesure adaptée aux risques de l\'entreprise',
        'Cohésion d\'équipe',
        'Exemples concrets métier',
        'Dates flexibles',
        'Économies dès 4-5 personnes'
      ],
      avantage_inter: [
        'Pas d\'organisation logistique',
        'Échanges entre professionnels différentes entreprises',
        'Sessions régulières programmées',
        'Adapté petits effectifs (1-3 personnes)',
        'Découverte autres secteurs'
      ]
    },
    
    duree_validite: {
      certificat: '24 mois (2 ans) à compter date de formation',
      carte: 'Validité identique au certificat',
      recyclage: 'Obligatoire AVANT expiration pour maintenir statut SST',
      consequence_expiration: 'Perte statut SST, impossibilité exercer, formation initiale complète si retard important'
    }
  }
};

// Export par défaut
export default TARIFS;