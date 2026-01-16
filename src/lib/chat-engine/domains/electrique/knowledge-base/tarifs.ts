// 📚 TARIFS - HABILITATIONS ÉLECTRIQUES
// Grilles tarifaires, conditions commerciales et financement
// Sources : SOFIS, GEDAF, ANTARES, CEPIM, études de marché 2025-2026

export const TARIFS = {
  
  // ============================================================================
  // TARIFS INTRA-ENTREPRISE (formateur dans vos locaux)
  // ============================================================================
  
  intra: {
    // Format: { base: prix de base jour, parPersonne: prix par stagiaire, max_stagiaires: effectif max }
    
    'B0-H0-H0V': {
      initial: { 
        base: null, // À définir selon offre commerciale
        parPersonne: null, 
        max_stagiaires: 12,
        duree_jours: 1.5
      },
      recyclage: { 
        base: null, 
        parPersonne: null, 
        max_stagiaires: 12,
        duree_jours: 1
      }
    },
    
    'BS-BE-Manoeuvre': {
      initial: { 
        base: null, 
        parPersonne: null, 
        max_stagiaires: 12,
        duree_jours: 2
      },
      recyclage: { 
        base: null, 
        parPersonne: null, 
        max_stagiaires: 12,
        duree_jours: 1.5
      }
    },
    
    'BR': {
      initial: { 
        base: null, 
        parPersonne: null, 
        max_stagiaires: 12,
        duree_jours: 3
      },
      recyclage: { 
        base: null, 
        parPersonne: null, 
        max_stagiaires: 12,
        duree_jours: 1.5
      }
    },
    
    'B1-B1V-B2-B2V-BC': {
      initial: { 
        base: null, 
        parPersonne: null, 
        max_stagiaires: 12,
        duree_jours: 3
      },
      recyclage: { 
        base: null, 
        parPersonne: null, 
        max_stagiaires: 12,
        duree_jours: 1.5
      }
    },
    
    'BE-HE-Mesure-Essai-Verification-Manoeuvre': {
      initial: { 
        base: null, 
        parPersonne: null, 
        max_stagiaires: 12,
        duree_jours: 2
      },
      recyclage: { 
        base: null, 
        parPersonne: null, 
        max_stagiaires: 12,
        duree_jours: 1.5
      }
    },
    
    'H1-H1V-H2-H2V-HC': {
      initial: { 
        base: null, 
        parPersonne: null, 
        max_stagiaires: 8, // Effectif réduit pour HT
        duree_jours: 3.5
      },
      recyclage: { 
        base: null, 
        parPersonne: null, 
        max_stagiaires: 8,
        duree_jours: 1.5
      }
    },
    
    'B0L-B1L-B2L-BRL-VE': {
      initial: { 
        base: null, 
        parPersonne: null, 
        max_stagiaires: 12,
        duree_jours: 2.5
      },
      recyclage: { 
        base: null, 
        parPersonne: null, 
        max_stagiaires: 12,
        duree_jours: 1
      }
    },
    
    'BP-BR-PV': {
      initial: { 
        base: null, 
        parPersonne: null, 
        max_stagiaires: 12,
        duree_jours: 2
      },
      recyclage: { 
        base: null, 
        parPersonne: null, 
        max_stagiaires: 12,
        duree_jours: 1.5
      }
    }
  },
  
  // ============================================================================
  // TARIFS INTER-ENTREPRISES (sessions programmées)
  // ============================================================================
  
  inter: {
    // Format: { initial: prix par personne, recyclage: prix par personne }
    
    'B0-H0-H0V': { 
      initial: null, 
      recyclage: null 
    },
    
    'BS-BE-Manoeuvre': { 
      initial: null, 
      recyclage: null 
    },
    
    'BR': { 
      initial: null, 
      recyclage: null 
    },
    
    'B1-B1V-B2-B2V-BC': { 
      initial: null, 
      recyclage: null 
    },
    
    'H1-H1V-H2-H2V-HC': { 
      initial: null, 
      recyclage: null 
    },
    
    'B0L-B1L-B2L-BRL-VE': { 
      initial: null, 
      recyclage: null 
    },
    
    'BP-BR-PV': { 
      initial: null, 
      recyclage: null 
    }
  },
  
  // ============================================================================
  // CONDITIONS COMMERCIALES
  // ============================================================================
  
  conditions: {
    
    deplacement: {
      description: 'Frais de déplacement du formateur',
      tarif: 'À définir selon distance et zone géographique',
      franchise: 'Variable selon localisation',
      inclus_maurienne: 'Déplacements inclus dans un rayon de 50km autour de Saint-Jean-de-Maurienne',
      calcul: 'Barème kilométrique ou forfait selon distance',
      hebergement: 'Hébergement et repas formateur à prévoir si formation sur plusieurs jours avec nuitée'
    },
    
    duree_minimale: {
      intra: '1 session minimum, pas de durée minimale imposée',
      inter: 'Inscription individuelle possible, pas de minimum',
      note: 'Certains organismes peuvent facturer un minimum de jours pour déplacements lointains'
    },
    
    effectifs: {
      min_intra: '1 stagiaire minimum (pas de seuil minimum)',
      max_standard_BT: '12 stagiaires pour formations BT',
      max_HT: '8 stagiaires pour formations Haute Tension',
      max_VE: '12 stagiaires pour véhicules électriques',
      optimal: '6 à 8 stagiaires pour qualité pédagogique optimale',
      note: 'Au-delà du maximum, dédoubler les sessions ou prévoir 2 formateurs'
    },
    
    delais: {
      inter: {
        inscription_min: '48h minimum avant début session',
        recommande: '1 semaine avant pour garantir place',
        confirmation: 'Convocation envoyée 7 jours avant'
      },
      intra: {
        standard: 'Délai moyen 2 à 3 semaines après réception documents contractuels',
        urgence: 'Formations en urgence possibles sous conditions (supplément éventuel)',
        avec_opco: '4 à 5 semaines (délai instruction dossier OPCO inclus)'
      },
      documents_requis: [
        'Convention de formation signée',
        'Bon de commande ou devis accepté',
        'Liste des stagiaires avec coordonnées',
        'Informations sur installations (pour INTRA)'
      ]
    },
    
    annulation: {
      gratuite: {
        delai: 'Jusqu\'à 10 jours ouvrables avant la session',
        conditions: 'Annulation sans frais'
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
        conditions: 'Annulation sans frais sur justificatif (maladie, accident, décès)',
        documents: 'Certificat médical, attestation, justificatif officiel'
      },
      note: 'Ces conditions peuvent varier selon organismes - vérifier CGV'
    },
    
    report: {
      gratuit: {
        delai: 'Report gratuit jusqu\'à 10 jours ouvrables avant',
        nb_reports: '1 report gratuit autorisé',
        nouvelle_date: 'Nouvelle date à fixer dans les 3 mois'
      },
      au_dela: {
        delai: 'Report à moins de 10 jours',
        conditions: 'Selon disponibilités, peut être facturé',
        cas_particulier: 'Force majeure : report sans frais sur justificatif'
      }
    },
    
    paiement: {
      conditions_standard: 'Paiement à 30 jours fin de mois date de facture',
      acompte_intra: 'Acompte de 30% à la commande pour formations INTRA',
      solde: 'Solde à réception de facture après formation',
      modes: [
        'Virement bancaire',
        'Chèque',
        'Paiement OPCO direct (si accord préalable)',
        'Carte bancaire (selon organisme)'
      ],
      facture: {
        emission: 'Facture émise dans les 5 jours suivant formation',
        contenu: 'Détail prestations, émargements, attestations',
        tva: 'Formations exonérées de TVA (Art. 261-4-4° CGI)'
      }
    },
    
    convocation: {
      delai_envoi: 'Convocations envoyées 7 jours minimum avant formation',
      contenu: [
        'Lieu précis de formation (adresse complète, plan d\'accès)',
        'Horaires (début/fin, pauses)',
        'Programme détaillé',
        'Matériel à apporter',
        'Tenue requise',
        'Contact formateur/organisme',
        'Informations pratiques (parking, restauration)'
      ],
      confirmation_presence: 'Confirmation de présence demandée 48h avant'
    },
    
    validation_formation: {
      attestation: 'Attestation de formation individuelle délivrée à tous les participants',
      avis: 'Avis après formation remis à employeur ET stagiaire',
      titre_habilitation: 'Titre d\'habilitation délivré UNIQUEMENT par l\'employeur (pas par l\'organisme)',
      validite: 'Formation valable 3 ans (recyclage fortement recommandé)',
      documents_remis: [
        'Attestation de formation nominative',
        'Avis après formation (favorable/défavorable)',
        'Livret stagiaire pédagogique',
        'Carnet de prescriptions (à compléter par employeur)',
        'Certificat de réalisation (pour OPCO)'
      ]
    },
    
    accessibilite_handicap: {
      prise_en_compte: 'Formations accessibles aux personnes en situation de handicap',
      adaptation: 'Adaptations pédagogiques possibles selon handicap',
      referent: 'Référent handicap disponible dans chaque organisme',
      delai: 'Prévenir au moins 15 jours avant pour adapter conditions d\'accueil',
      contact: 'Contacter le référent handicap de l\'organisme'
    }
  },
  
  // ============================================================================
  // FINANCEMENT DES FORMATIONS
  // ============================================================================
  
  financement: {
    
    opco: {
      eligible: true,
      description: 'Formations éligibles au financement par les OPCO (Opérateurs de Compétences)',
      procedure: [
        '1. Identifier votre OPCO (selon convention collective)',
        '2. Faire demande de prise en charge AVANT la formation',
        '3. Fournir devis + programme détaillé',
        '4. Attendre accord OPCO (3-4 semaines)',
        '5. Réaliser la formation',
        '6. Transmettre documents (attestation, émargements, facture)'
      ],
      delais: 'Prévoir 3 à 4 semaines minimum pour instruction dossier et accord',
      taux: 'Prise en charge variable selon OPCO et taille entreprise (50% à 100%)',
      opco_liste: [
        'OPCO 2i (Interindustrie)',
        'AFDAS (Culture, médias, loisirs)',
        'OPCO EP (Entreprises de proximité)',
        'AKTO (Services, numérique)',
        'OPCO Santé',
        'OCAPIAT (Agriculture, agroalimentaire)',
        'Constructys (BTP)',
        'OPCO Mobilités',
        'Atlas (Services financiers, conseil)',
        'Uniformation (Cohésion sociale)',
        'OPCOMMERCE'
      ]
    },
    
    cpf: {
      eligible: false,
      raison: 'Habilitations électriques retirées du CPF depuis le 31/12/2021',
      decision: 'Décision France Compétences (retrait Répertoire Spécifique)',
      note: 'Impossible d\'utiliser le Compte Personnel de Formation',
      alternative: 'Financement OPCO ou plan de développement compétences entreprise'
    },
    
    plan_developpement_competences: {
      eligible: true,
      description: 'Formations prises en charge dans le cadre du plan de développement des compétences de l\'entreprise',
      qui: 'Toutes entreprises (TPE, PME, grandes entreprises)',
      procedure: 'Budget formation entreprise - décision employeur',
      avantage: 'Souplesse, pas de dossier externe, décision interne'
    },
    
    fne_formation: {
      eligible: true,
      description: 'Aide FNE-Formation pour entreprises en difficulté ou en mutation',
      conditions: [
        'Entreprises en activité partielle',
        'Entreprises en mutations économiques',
        'Entreprises en difficulté',
        'Salariés en activité partielle de longue durée (APLD)'
      ],
      prise_en_charge: 'Jusqu\'à 100% pour les entreprises de moins de 300 salariés',
      procedure: 'Demande auprès de la DIRECCTE/DREETS',
      info: 'Se renseigner auprès de votre OPCO ou DREETS régionale'
    },
    
    aide_region: {
      eligible: 'Variable selon région',
      description: 'Certaines régions proposent des aides pour formation professionnelle',
      note: 'Se renseigner auprès du Conseil Régional de votre région',
      exemples: [
        'Chèques formation',
        'Aides TPE/PME régionales',
        'Dispositifs sectoriels spécifiques'
      ]
    },
    
    autres_dispositifs: {
      pro_a: {
        nom: 'Pro-A (Reconversion ou promotion par alternance)',
        eligible: true,
        description: 'Pour salariés en CDI avec qualification insuffisante',
        info: 'Contacter votre OPCO'
      },
      transitions_pro: {
        nom: 'Projet de Transition Professionnelle (ex-CIF)',
        eligible: false,
        raison: 'Durée formation habilitation trop courte pour ce dispositif'
      },
      contrat_apprentissage: {
        nom: 'Contrat d\'apprentissage / professionnalisation',
        eligible: 'Si intégré dans cursus diplômant',
        note: 'Habilitation seule non éligible, doit faire partie d\'un parcours complet'
      }
    }
  },
  
  // ============================================================================
  // TARIFS DE RÉFÉRENCE MARCHÉ (Indicatifs)
  // ============================================================================
  
  tarifs_reference_marche: {
    
    note: 'Tarifs indicatifs observés sur le marché français (2025-2026). Ces tarifs peuvent varier selon : localisation géographique, organisme, période, volume de stagiaires, prestations incluses.',
    
    source: 'Étude comparative : SOFIS, GEDAF, ANTARES, CEPIM, CNFCE, organismes régionaux',
    
    date_reference: 'Janvier 2026',
    
    inter: {
      'B0-H0': {
        fourchette: '200 à 450€ HT par personne',
        duree: '1,5 à 2 jours',
        moyenne_observee: '300€ HT'
      },
      'BS-BE-Manoeuvre': {
        fourchette: '350 à 600€ HT par personne',
        duree: '2 jours',
        moyenne_observee: '450€ HT'
      },
      'BR': {
        fourchette: '450 à 700€ HT par personne',
        duree: '3 jours',
        moyenne_observee: '550€ HT'
      },
      'B1-B2-BR-BC': {
        fourchette: '500 à 850€ HT par personne',
        duree: '3 jours',
        moyenne_observee: '650€ HT'
      },
      'H1-H2-HC': {
        fourchette: '600 à 950€ HT par personne',
        duree: '3 à 4 jours',
        moyenne_observee: '750€ HT'
      },
      'Vehicules-electriques': {
        fourchette: '400 à 650€ HT par personne',
        duree: '2 à 3 jours',
        moyenne_observee: '500€ HT'
      },
      'Photovoltaique': {
        fourchette: '350 à 600€ HT par personne',
        duree: '2 jours',
        moyenne_observee: '450€ HT'
      }
    },
    
    intra: {
      note: 'Tarifs INTRA généralement exprimés en prix jour/formateur',
      'B0-H0': {
        fourchette: '800 à 1500€ HT par jour',
        groupe: 'Jusqu\'à 12 stagiaires',
        moyenne_observee: '1100€ HT/jour'
      },
      'BS-BE-Manoeuvre': {
        fourchette: '900 à 1600€ HT par jour',
        groupe: 'Jusqu\'à 12 stagiaires',
        moyenne_observee: '1200€ HT/jour'
      },
      'BR': {
        fourchette: '1000 à 1800€ HT par jour',
        groupe: 'Jusqu\'à 12 stagiaires',
        moyenne_observee: '1300€ HT/jour'
      },
      'B1-B2-BR-BC': {
        fourchette: '1100 à 1900€ HT par jour',
        groupe: 'Jusqu\'à 12 stagiaires',
        moyenne_observee: '1400€ HT/jour'
      },
      'H1-H2-HC': {
        fourchette: '1200 à 2200€ HT par jour',
        groupe: 'Jusqu\'à 8 stagiaires',
        moyenne_observee: '1600€ HT/jour'
      },
      'Vehicules-electriques': {
        fourchette: '1000 à 1800€ HT par jour',
        groupe: 'Jusqu\'à 12 stagiaires',
        moyenne_observee: '1300€ HT/jour'
      },
      'Photovoltaique': {
        fourchette: '900 à 1700€ HT par jour',
        groupe: 'Jusqu\'à 12 stagiaires',
        moyenne_observee: '1200€ HT/jour'
      },
      frais_supplementaires: {
        deplacement: 'Variable selon distance (0,40 à 0,60€/km)',
        hebergement: '80 à 150€/nuit si nécessaire',
        repas: '15 à 25€/repas si pris en charge'
      }
    },
    
    recyclage: {
      note: 'Tarifs recyclage généralement 30 à 40% moins chers que l\'initial',
      reduction_moyenne: '35%',
      duree_reduite: 'Durées plus courtes (1 à 1,5 jour vs 2-3 jours initial)',
      inter_fourchette: '150 à 400€ HT par personne selon niveau',
      intra_fourchette: '600 à 1200€ HT par jour'
    },
    
    formations_combinees: {
      note: 'Cumul de plusieurs symboles sur même session',
      exemple_B0_H0: 'Même tarif que B0 seul (H0 inclus sans surcoût)',
      exemple_B1V_B2V_BC: 'Tarif unique 3 jours (pas de cumul tarifs individuels)',
      avantage: 'Économies significatives vs formations séparées'
    },
    
    remises_negociables: {
      volume: 'Remises possibles si plusieurs sessions ou grand nombre stagiaires',
      fidelite: 'Tarifs préférentiels clients réguliers',
      secteur: 'Tarifs adaptés secteur public, associations',
      regroupement: 'Plusieurs entreprises d\'un même secteur peuvent mutualiser'
    }
  },
  
  // ============================================================================
  // INFORMATIONS COMPLÉMENTAIRES
  // ============================================================================
  
  informations_complementaires: {
    
    tva: {
      exoneration: true,
      article: 'Article 261-4-4° du Code Général des Impôts',
      condition: 'Formations professionnelles continues exonérées de TVA',
      note: 'Tous les tarifs indiqués sont HT = TTC pour formations pro'
    },
    
    devis: {
      gratuit: true,
      delai: 'Devis fourni sous 24-48h',
      validite: 'Valable généralement 3 mois',
      personnalisation: 'Devis adapté selon besoins spécifiques',
      contenu: [
        'Programme détaillé',
        'Durée précise',
        'Nombre de stagiaires',
        'Tarif détaillé',
        'Conditions générales',
        'Modalités pédagogiques'
      ]
    },
    
    certifications_organismes: {
      qualiopi: 'Certification qualité obligatoire pour bénéficier financements publics',
      datadock: 'Ancien système, remplacé par Qualiopi',
      verifier: 'Toujours vérifier que l\'organisme possède Qualiopi à jour'
    },
    
    comparaison_offres: {
      criteres_qualite: [
        'Certification Qualiopi',
        'Expérience formateurs',
        'Plateaux techniques adaptés',
        'Taux de réussite',
        'Avis clients/stagiaires',
        'Réactivité et accompagnement'
      ],
      ne_pas_choisir_uniquement_sur: 'Le prix le plus bas',
      investissement_securite: 'Formation sécurité = investissement vital pour entreprise'
    }
  }
};

// Export par défaut
export default TARIFS;