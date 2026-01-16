// 📚 TARIFS - AIPR (Autorisation d'Intervention à Proximité des Réseaux)
// Grilles tarifaires, conditions commerciales et financement
// Sources : SOFIS, CEPIM, FTIRA, LAHO, études marché 2025-2026

export const TARIFS = {
  
  // ============================================================================
  // TARIFS FORMATIONS AIPR
  // ============================================================================
  
  formations: {
    
    'AIPR-Operateur': {
      inter: {
        description: 'Formation 1 jour + passage QCM inclus',
        fourchette_marche: '250 à 450 € HT par personne',
        moyenne_observee: '350 € HT',
        duree: '1 jour (7h formation + 1h examen)',
        inclus: ['Formation théorique', 'Entraînement QCM', 'Passage examen officiel', 'Support pédagogique', 'Attestation formation']
      },
      intra: {
        description: 'Formation groupe dans vos locaux',
        fourchette_marche: '1000 à 1800 € HT par jour',
        moyenne_observee: '1300 € HT/jour',
        effectif_max: '12 stagiaires',
        duree: '1 journée',
        prerequis_technique: 'Connexion internet WiFi stable (pour passage QCM sur plateforme MTE)',
        materiel_fourni: 'Formateur + supports + tablettes pour QCM',
        inclus: ['Formateur déplacement inclus selon zone', 'Supports pédagogiques', 'Tablettes numériques QCM', 'Passage examen tous stagiaires']
      },
      examen_seul: {
        description: 'Passage QCM seul sans formation (candidat libre)',
        fourchette_marche: '80 à 150 € HT',
        moyenne_observee: '100 € HT',
        duree: '1 heure',
        note: 'Déconseillé sans préparation - Taux échec élevé'
      }
    },
    
    'AIPR-Encadrant': {
      inter: {
        description: 'Formation 1 jour + QCM 40 questions',
        fourchette_marche: '280 à 500 € HT par personne',
        moyenne_observee: '380 € HT',
        duree: '1 jour (7h + 1h examen)',
        inclus: ['Formation niveau Encadrant', 'Cas pratiques', 'Passage examen 40 questions', 'Support', 'Attestation']
      },
      intra: {
        description: 'Formation groupe encadrants',
        fourchette_marche: '1100 à 1900 € HT par jour',
        moyenne_observee: '1400 € HT/jour',
        effectif_max: '12 stagiaires',
        duree: '1 journée',
        prerequis_technique: 'WiFi pour QCM',
        materiel_fourni: 'Formateur + supports + tablettes'
      },
      examen_seul: {
        fourchette_marche: '100 à 180 € HT',
        moyenne_observee: '120 € HT'
      }
    },
    
    'AIPR-Concepteur': {
      inter: {
        description: 'Formation 1 jour niveau expert + QCM 40 questions',
        fourchette_marche: '300 à 550 € HT par personne',
        moyenne_observee: '400 € HT',
        duree: '1 jour (7h + 1h examen)',
        inclus: ['Formation niveau Concepteur', 'Réglementation approfondie', 'Analyses cas', 'Passage examen', 'Documentation complète']
      },
      intra: {
        description: 'Formation groupe concepteurs/bureaux études',
        fourchette_marche: '1200 à 2000 € HT par jour',
        moyenne_observee: '1500 € HT/jour',
        effectif_max: '12 stagiaires',
        duree: '1 journée',
        prerequis_technique: 'WiFi pour QCM',
        public: 'Maîtres d\'œuvre, bureaux études, maîtres d\'ouvrage'
      },
      examen_seul: {
        fourchette_marche: '100 à 180 € HT',
        moyenne_observee: '120 € HT'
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
      'Localisation géographique',
      'Organisme formation (certifié Qualiopi)',
      'Période (haute/basse saison BTP)',
      'Volume stagiaires',
      'Prestations incluses (supports, QCM, suivi)'
    ],
    tendance_2025_2026: 'Tarifs stables, forte demande secteur BTP'
  },
  
  // ============================================================================
  // CONDITIONS COMMERCIALES
  // ============================================================================
  
  conditions: {
    
    effectifs: {
      inter: 'Inscription individuelle, pas de minimum',
      intra_min: '1 stagiaire minimum (pas de seuil)',
      intra_max: '12 stagiaires maximum',
      intra_optimal: '6 à 10 stagiaires pour qualité pédagogique',
      note: 'Groupes >12 : prévoir 2 sessions ou 2 formateurs'
    },
    
    delais: {
      inter: {
        inscription_min: '48h avant session (selon places disponibles)',
        recommande: '1 semaine avant pour garantir place',
        convocation: 'Envoyée 5-7 jours avant'
      },
      intra: {
        standard: '2 à 3 semaines après réception documents contractuels',
        documents_requis: ['Convention signée', 'Bon commande ou devis accepté', 'Liste stagiaires', 'Test connexion WiFi'],
        avec_opco: '4 à 5 semaines (instruction dossier OPCO incluse)',
        urgence: 'Formation urgente possible sous conditions (supplément éventuel)'
      }
    },
    
    annulation: {
      gratuite: {
        delai: 'Jusqu\'à 10 jours ouvrables avant session',
        conditions: 'Annulation sans frais'
      },
      partielle: {
        delai: 'Entre 10 et 5 jours ouvrables',
        facturation: '50% du montant'
      },
      totale: {
        delai: 'Moins de 5 jours ouvrables',
        facturation: '100% du montant'
      },
      force_majeure: {
        conditions: 'Annulation sans frais sur justificatif (maladie, accident)',
        documents: 'Certificat médical, attestation officielle'
      }
    },
    
    report: {
      gratuit: {
        delai: 'Report gratuit jusqu\'à 10 jours avant',
        nb_reports: '1 report gratuit',
        nouvelle_date: 'À fixer dans les 3 mois'
      },
      au_dela: {
        delai: 'Report à moins de 10 jours',
        conditions: 'Selon disponibilités, peut être facturé'
      }
    },
    
    paiement: {
      conditions: 'Paiement 30 jours fin de mois date facture',
      acompte_intra: '30% acompte à la commande pour INTRA',
      solde: 'Solde à réception facture après formation',
      modes: ['Virement', 'Chèque', 'Paiement OPCO direct (si accord)', 'CB (selon organisme)'],
      facture: {
        emission: 'Facture sous 5 jours après formation',
        contenu: 'Détail, émargements, attestations',
        tva: 'Exonérée'
      }
    },
    
    prerequis_techniques: {
      intra: {
        obligatoire: 'Connexion internet WiFi STABLE et PERFORMANTE',
        raison: 'Passage QCM sur plateforme officielle MTE (reseaux-et-canalisations.ineris.fr)',
        debit_min: 'ADSL minimum, Fibre recommandée',
        nb_connexions: '1 connexion par stagiaire (12 max simultanées)',
        test: 'Test connexion recommandé avant session',
        secours: 'Certains organismes fournissent clés 4G secours',
        salle: 'Salle formation adaptée 12 personnes, écran projection'
      }
    },
    
    materiel_fourni: {
      inter: 'Tout fourni par organisme',
      intra: [
        'Formateur agréé AIPR',
        'Supports pédagogiques papier/numériques',
        'Tablettes numériques pour passage QCM (fournies par organisme)',
        'Accès plateforme examen MTE',
        'Attestations formation et compétences'
      ],
      stagiaire_apporte: 'Rien de particulier (stylo, bloc-notes recommandés)'
    },
    
    validation_examen: {
      reussite: 'Attestation de compétences AIPR délivrée par centre examen agréé MTE',
      echec: 'Attestation formation uniquement, pas attestation compétences',
      rattrapage: {
        delai: 'Pas de délai imposé, peut repasser immédiatement',
        tarif: 'Variable selon organisme : gratuit à 100€ HT',
        nombre: 'Pas de limite tentatives'
      }
    }
  },
  
  // ============================================================================
  // FINANCEMENT
  // ============================================================================
  
  financement: {
    
    cpf: {
      eligible: false,
      raison: 'Formations AIPR NON éligibles CPF',
      alternative: 'OPCO ou plan développement compétences entreprise'
    },
    
    opco: {
      eligible: true,
      description: 'Formations AIPR éligibles financement OPCO',
      procedure: [
        '1. Identifier votre OPCO (selon convention collective)',
        '2. Demande prise en charge AVANT formation (3-4 semaines avant)',
        '3. Fournir devis + programme formation',
        '4. Attendre accord OPCO',
        '5. Réaliser formation',
        '6. Transmettre documents post-formation (facture, émargements, attestations)'
      ],
      delais: '3 à 4 semaines instruction dossier',
      taux: 'Variable selon OPCO et taille entreprise (50% à 100%)',
      opco_principaux: [
        'Constructys (BTP)',
        'OPCO 2i (Industrie)',
        'OCAPIAT (Agriculture, paysage)',
        'AKTO (Services)',
        'OPCO Mobilités',
        'OPCO EP (Entreprises proximité)'
      ]
    },
    
    plan_developpement_competences: {
      eligible: true,
      description: 'Prise en charge budget formation entreprise',
      avantage: 'Souplesse, décision interne, pas dossier externe'
    },
    
    fne_formation: {
      eligible: true,
      conditions: [
        'Entreprises activité partielle',
        'Entreprises mutations économiques',
        'Entreprises en difficulté'
      ],
      prise_en_charge: 'Jusqu\'à 100% pour <300 salariés'
    }
  },
  
  // ============================================================================
  // CENTRES D'EXAMEN AGRÉÉS
  // ============================================================================
  
  centres_examen: {
    agrement: 'Liste officielle centres agréés MTE disponible sur guichet unique',
    mise_a_jour: 'Liste actualisée régulièrement',
    verification: 'Toujours vérifier agrément centre avant inscription',
    url: 'https://www.reseaux-et-canalisations.ineris.fr/ (rubrique AIPR / Centres examen)',
    nombre: 'Plus de 400 centres agréés en France (janvier 2026)',
    repartition: 'Couverture nationale, présence toutes régions'
  },
  
  // ============================================================================
  // INFORMATIONS COMPLÉMENTAIRES
  // ============================================================================
  
  informations_complementaires: {
    
    certification_organismes: {
      qualiopi: 'Certification qualité OBLIGATOIRE pour bénéficier financements publics/OPCO',
      agrement_mte: 'Centre d\'examen doit être agréé MTE pour passage QCM officiel',
      verifier: 'Toujours vérifier Qualiopi + agrément MTE'
    },
    
    taux_reussite: {
      avec_formation: '90 à 95% réussite',
      sans_formation: '40 à 60% réussite (déconseillé)',
      note: 'Formation fortement recommandée pour maximiser chances'
    },
    
    documents_remis: {
      systematique: [
        'Attestation formation individuelle',
        'Attestation compétences AIPR (si réussite QCM)',
        'Support formation complet',
        'Certificat réalisation (pour OPCO)'
      ],
      optionnel: [
        'Accès plateforme entraînement en ligne',
        'Documentation réglementaire complète',
        'Modèles documents (CERFA AIPR)'
      ]
    },
    
    accessibilite_handicap: {
      prise_en_compte: 'Formations accessibles personnes situation handicap',
      adaptation: 'Adaptations possibles selon handicap',
      delai: 'Prévenir 15 jours avant',
      referent: 'Référent handicap disponible organismes',
      amenagements_qcm: 'Temps supplémentaire, assistance lecture possible'
    },
    
    formations_collectives: {
      avantage_intra: [
        'Formation sur mesure contexte entreprise',
        'Cohésion équipe',
        'Exemples adaptés métier',
        'Dates flexibles',
        'Économies si >3-4 personnes'
      ],
      avantage_inter: [
        'Pas organisation logistique',
        'Échanges entre professionnels différentes entreprises',
        'Sessions régulières programmées',
        'Adapté petits effectifs (1-2 personnes)'
      ]
    },
    
    renouvellement: {
      avant_expiration: 'Possibilité renouveler avant fin validité 5 ans',
      apres_expiration: 'Nouveau passage QCM obligatoire',
      preparation: 'Révision questions officielle + éventuellement formation recyclage',
      duree_recyclage: 'Même durée que formation initiale (1 jour)',
      contenu_recyclage: 'Actualisation réglementaire + entraînement QCM'
    },
    
    validite_inter_entreprises: {
      rappel: 'AIPR délivrée par employeur, pas transférable',
      changement_employeur: 'Attestation compétences reste valable 5 ans',
      nouvel_employeur: 'Délivre nouvelle AIPR sur base attestation compétences valide'
    }
  }
};

// Export par défaut
export default TARIFS;