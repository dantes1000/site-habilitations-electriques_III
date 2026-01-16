// 📚 RÉFÉRENCES - AIPR (Autorisation d'Intervention à Proximité des Réseaux)
// Textes officiels, guides, liens et ressources
// Sources : Légifrance, MTE, INERIS, organismes formation

export const REFERENCES = {
  
  // ============================================================================
  // TEXTES RÉGLEMENTAIRES OFFICIELS
  // ============================================================================
  
  textes_reglementaires: [
    {
      id: 'arrete-22-12-2015',
      reference: 'Arrêté du 22 décembre 2015',
      titre: 'Arrêté relatif au contrôle des compétences des personnes intervenant dans les travaux à proximité des réseaux',
      organisme: 'Ministère de la Transition Écologique et Solidaire',
      date_publication: '22 décembre 2015',
      entree_vigueur: '1er janvier 2018',
      statut: 'En vigueur',
      url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000031739411/',
      description: 'Texte fondateur de l\'AIPR. Définit les 3 niveaux (Opérateur, Encadrant, Concepteur), les compétences requises, les modalités d\'examen QCM, la délivrance par l\'employeur. Modifie l\'arrêté du 15 février 2012.',
      contenu_principal: [
        'Article 1 : Champ d\'application AIPR',
        'Annexe 5-1 : Compétences Opérateur',
        'Annexe 5-2 : Compétences Concepteur',
        'Annexe 5-3 : Compétences Encadrant',
        'Annexe 6 : Modalités examen QCM (30 ou 40 questions, 60% réussite)',
        'Liste métiers conduite engins soumis AIPR'
      ],
      impact: 'Obligation AIPR pour tous travaux proximité réseaux depuis 01/01/2018'
    },
    
    {
      id: 'arrete-15-02-2012',
      reference: 'Arrêté du 15 février 2012',
      titre: 'Arrêté pris en application du chapitre IV du titre V du livre V du code de l\'environnement relatif à l\'exécution de travaux à proximité de certains ouvrages souterrains, aériens ou subaquatiques',
      organisme: 'Ministère de l\'Écologie',
      date_publication: '15 février 2012',
      entree_vigueur: '1er juillet 2012',
      statut: 'En vigueur (modifié plusieurs fois)',
      url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000025391351/',
      description: 'Arrêté DT-DICT fondamental de la réforme anti-endommagement. Définit procédures déclarations travaux (DT/DICT), obligations exploitants, classes précision, marquage-piquetage, investigations complémentaires.',
      contenu_principal: [
        'Article 1 : Définitions (classes A, B, C)',
        'Article 3 : Exemptions obligations DT-DICT',
        'Article 4 : Travaux urgents (ATU)',
        'Article 6 : Investigations complémentaires',
        'Article 7 : Obligations exploitants (cartographie, PCRS)',
        'Annexes : Formulaires CERFA, notices',
        'Liste métiers soumis AIPR'
      ],
      modifications: [
        'Arrêté 26/10/2018 (cartographie réseaux)',
        'Arrêté 22/12/2015 (AIPR)',
        'Arrêté 12/01/2016 (formulaires CERFA)'
      ]
    },
    
    {
      id: 'code-env-l554',
      reference: 'Code de l\'environnement - Articles L.554-1 à L.554-11',
      titre: 'Livre V - Titre V - Chapitre IV : Sécurité des réseaux',
      organisme: 'Légifrance',
      statut: 'En vigueur',
      url: 'https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074220/LEGISCTA000006159279/',
      description: 'Base législative réforme anti-endommagement. Définit obligations responsables projets, exécutants, exploitants. Crée guichet unique. Impose compétences personnels (AIPR).',
      articles_cles: [
        'L.554-1 : Obligation déclarations préalables',
        'L.554-2 : Guichet unique (téléservice)',
        'L.554-3 : Obligations exploitants réseaux',
        'L.554-4 : Compétences personnels (AIPR)',
        'L.554-5 : Sanctions pénales'
      ]
    },
    
    {
      id: 'code-env-r554',
      reference: 'Code de l\'environnement - Articles R.554-1 à R.554-62',
      titre: 'Décrets d\'application réforme anti-endommagement',
      organisme: 'Légifrance',
      statut: 'En vigueur',
      url: 'https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074220/LEGISCTA000023270737/',
      description: 'Décrets d\'application détaillant procédures DT-DICT, délais, responsabilités, sanctions administratives.',
      articles_cles: [
        'R.554-1 : Définitions (responsable projet, exécutant)',
        'R.554-2 : Réseaux concernés',
        'R.554-21 à 27 : Délais réponses DT-DICT',
        'R.554-40 à 42 : Sanctions administratives'
      ]
    },
    
    {
      id: 'arrete-29-10-2018',
      reference: 'Arrêté du 29 octobre 2018',
      titre: 'Liste certificats, diplômes et titres Ministère Agriculture permettant délivrance AIPR',
      date_publication: '29 octobre 2018',
      url: 'https://www.legifrance.gouv.fr/',
      description: 'Liste diplômes agricoles donnant équivalence AIPR (BP, Bac Pro aménagements paysagers, etc.)'
    },
    
    {
      id: 'arrete-15-01-2019',
      reference: 'Arrêté du 15 janvier 2019',
      titre: 'Liste diplômes Éducation Nationale permettant délivrance AIPR',
      date_publication: '15 janvier 2019',
      description: 'Liste diplômes professionnels Éducation Nationale et BTS donnant équivalence AIPR'
    },
    
    {
      id: 'cerfa-15465',
      reference: 'Formulaire CERFA 15465*02',
      titre: 'Autorisation d\'intervention à proximité des réseaux (AIPR)',
      organisme: 'Service Public',
      url: 'https://www.formulaires.service-public.fr/gf/cerfa_15465.do',
      description: 'Formulaire officiel pour délivrance AIPR par employeur. Non obligatoire mais recommandé.',
      contenu: [
        'Identité employeur',
        'Identité titulaire',
        'Niveau AIPR (Opérateur/Encadrant/Concepteur)',
        'Preuve compétences (attestation, CACES, diplôme)',
        'Durée validité',
        'Date délivrance'
      ]
    }
  ],
  
  // ============================================================================
  // GUIDES TECHNIQUES OFFICIELS
  // ============================================================================
  
  guides_techniques: [
    {
      id: 'guide-tech-fasc-1',
      titre: 'Guide technique - Fascicule 1 : Préparation du projet',
      organisme: 'Ministère Transition Écologique',
      date: 'Version 3 - Septembre 2018',
      url: 'https://www.reseaux-et-canalisations.ineris.fr/gu-presentation/doc/fascicule-1-V3-2018.pdf',
      description: 'Guide pour responsables projets et concepteurs. Préparation projet, consultation guichet unique, DT, analyse réponses.',
      acces: 'Gratuit sur guichet unique',
      nb_pages: 'Environ 80 pages'
    },
    
    {
      id: 'guide-tech-fasc-2',
      titre: 'Guide technique - Fascicule 2 : Réalisation des travaux',
      organisme: 'Ministère Transition Écologique',
      date: 'Version 3 - Septembre 2018',
      url: 'https://www.reseaux-et-canalisations.ineris.fr/gu-presentation/doc/fascicule-2-V3-2018.pdf',
      description: 'Guide pour encadrants et opérateurs. DICT, marquage-piquetage, exécution travaux, précautions, dommages.',
      acces: 'Gratuit sur guichet unique',
      nb_pages: 'Environ 120 pages',
      contenu_cles: [
        'Chapitre 4 : Marquage-piquetage',
        'Chapitre 5 : Règles terrassement',
        'Chapitre 6 : Travaux sans tranchée',
        'Chapitre 8 : Conduite en cas d\'endommagement'
      ]
    },
    
    {
      id: 'guide-tech-fasc-3',
      titre: 'Guide technique - Fascicule 3 : Guichet unique',
      organisme: 'Ministère Transition Écologique',
      date: 'Version 3 - Septembre 2018',
      url: 'https://www.reseaux-et-canalisations.ineris.fr/',
      description: 'Mode d\'emploi téléservice guichet unique. Fonctionnalités, utilisation DT-DICT dématérialisées.',
      acces: 'Gratuit'
    },
    
    {
      id: 'livret-exploitants',
      titre: 'Livret exploitants de réseaux',
      organisme: 'MTE',
      description: 'Guide pour exploitants réseaux : obligations cartographie, réponses DT-DICT, marquage-piquetage.',
      url: 'https://www.reseaux-et-canalisations.ineris.fr/',
      acces: 'Gratuit'
    },
    
    {
      id: 'livret-prestataires',
      titre: 'Livret prestataires détection',
      organisme: 'MTE',
      description: 'Guide pour prestataires localisation/géoréférencement : certification, techniques détection, obligations.',
      url: 'https://www.reseaux-et-canalisations.ineris.fr/',
      acces: 'Gratuit'
    }
  ],
  
  // ============================================================================
  // LIENS UTILES - SITES OFFICIELS
  // ============================================================================
  
  liens_officiels: [
    {
      id: 'guichet-unique',
      nom: 'Guichet unique - Téléservice réseaux et canalisations',
      url: 'https://www.reseaux-et-canalisations.ineris.fr/',
      organisme: 'INERIS pour compte État',
      description: 'Plateforme officielle OBLIGATOIRE pour DT-DICT. Consultation réseaux, déclarations, récépissés, guides, QCM AIPR.',
      acces: 'Gratuit',
      fonctionnalites: [
        'Consultation cartographie réseaux',
        'Élaboration et envoi DT-DICT',
        'Réception récépissés exploitants',
        'Téléchargement guides techniques',
        'Accès 255 questions QCM AIPR',
        'Liste centres examen agréés',
        'Statistiques endommagements'
      ]
    },
    
    {
      id: 'mte-aipr',
      nom: 'Ministère Transition Écologique - AIPR',
      url: 'https://www.ecologie.gouv.fr/',
      organisme: 'Ministère Transition Écologique',
      description: 'Informations officielles réglementation AIPR, textes, actualités.',
      acces: 'Gratuit'
    },
    
    {
      id: 'legifrance',
      nom: 'Légifrance',
      url: 'https://www.legifrance.gouv.fr/',
      organisme: 'Service public',
      description: 'Textes officiels : Code environnement, arrêtés, décrets.',
      acces: 'Gratuit'
    },
    
    {
      id: 'service-public-aipr',
      nom: 'Service Public - AIPR',
      url: 'https://entreprendre.service-public.fr/',
      organisme: 'Service Public Entreprendre',
      description: 'Fiches pratiques AIPR pour entreprises. Formulaires CERFA.',
      acces: 'Gratuit'
    },
    
    {
      id: 'prevention-btp',
      nom: 'Prévention BTP - AIPR',
      url: 'https://www.preventionbtp.fr/',
      organisme: 'OPPBTP',
      description: 'Documentation prévention BTP. FAQ AIPR détaillée, fiches pratiques, focus réglementaires.',
      acces: 'Gratuit (compte pro)',
      ressources: [
        'FAQ complète AIPR',
        'Focus réglementation',
        'Fiches métiers',
        'Vidéos pédagogiques'
      ]
    },
    
    {
      id: 'capeb',
      nom: 'CAPEB - AIPR',
      url: 'https://www.capeb.fr/',
      organisme: 'Confédération Artisanat Petites Entreprises Bâtiment',
      description: 'Informations AIPR pour artisans BTP. Guides, actualités.',
      acces: 'Gratuit'
    }
  ],
  
  // ============================================================================
  // ORGANISMES DE FORMATION RÉFÉRENCÉS
  // ============================================================================
  
  organismes_formation: [
    {
      id: 'sofis-aipr',
      nom: 'SOFIS',
      nom_complet: 'Santé et Formation pour l\'Industrie et les Services',
      url: 'https://www.sofis.fr/',
      url_aipr: 'https://www.sofis.fr/formations/aipr-formation-operateurs/',
      certification: 'Qualiopi',
      agrement_mte: 'Centre examen agréé MTE',
      localisation: 'Centres : Belz (56), Paris, Lyon',
      zones_intervention: 'France entière',
      formations_aipr: [
        'AIPR Opérateur',
        'AIPR Encadrant',
        'AIPR Concepteur',
        'AIPR Test seul'
      ],
      taux_reussite: '99% (avec formation)',
      taux_satisfaction: '87%',
      duree: '1 jour par niveau',
      modalites: 'Inter et Intra',
      contact: '02 46 85 02 99'
    },
    
    {
      id: 'cepim-aipr',
      nom: 'CEPIM',
      url: 'https://www.cepim.fr/',
      url_aipr: 'https://www.cepim.fr/aipr-autorisation-interv.-proximite-des-reseaux-k66/',
      certification: 'Qualiopi',
      agrement_mte: 'Centre examen agréé MTE',
      localisation: 'Multi-sites France',
      formations_aipr: ['Opérateur', 'Encadrant', 'Concepteur'],
      taux_reussite: '92,4% (2024 - échantillon 1944 apprenants)',
      taux_satisfaction: '86,5% (2024)',
      specialites: 'Prévention risques professionnels'
    },
    
    {
      id: 'ftira-aipr',
      nom: 'FTIRA Formation',
      url: 'https://ftira.fr/',
      url_aipr: 'https://ftira.fr/formations/aipr/',
      certification: 'Qualiopi',
      agrement_mte: 'Centre examen agréé MTE (depuis mars 2022)',
      localisation: 'Vienne (38), Fuveau (13)',
      zones_intervention: 'PACA, Rhône-Alpes',
      formations_aipr: ['3 niveaux'],
      pedagogie: 'Méthode active avec maquette réseaux',
      agrement_inrs: 'Organisme agréé INRS'
    },
    
    {
      id: 'laho-aipr',
      nom: 'Laho Formation',
      url: 'https://laho-formation.fr/',
      url_aipr: 'https://laho-formation.fr/habilitations/autorisation-intervention-proximite-des-reseaux/',
      certification: 'Qualiopi',
      agrement_mte: 'Centre examen agréé',
      formations_aipr: ['Opérateur', 'Encadrant', 'Concepteur'],
      description: 'Organisme spécialisé habilitations professionnelles'
    },
    
    {
      id: 'ofsp-aipr',
      nom: 'OFSP',
      nom_complet: 'Organisme Formation Sécurité Prévention',
      url: 'https://www.ofsp.fr/',
      url_aipr: 'https://www.ofsp.fr/autorisation-dintervention-a-proximite-des-reseaux/',
      certification: 'Qualiopi',
      agrement_mte: 'Centre national examen AIPR',
      formations_aipr: ['Tous niveaux'],
      description: 'Centre national examen, formations sécurité'
    },
    
    {
      id: 'gerard-formation-aipr',
      nom: 'Gérard Formation',
      url: 'https://www.gerard-formation.com/',
      url_aipr: 'https://www.gerard-formation.com/formations/prevention-des-risques/aipr',
      localisation: 'Chavelot (88) Vosges',
      specialites: ['CACES', 'AIPR', 'Sécurité travail'],
      formations_aipr: ['Opérateur', 'Encadrant', 'Concepteur']
    },
    
    {
      id: 'codef-aipr',
      nom: 'CODEF Formation',
      url: 'https://www.codef-formation.fr/',
      url_aipr: 'https://www.codef-formation.fr/formations/autorisation-dintervention-a-proximite-des-reseaux-aipr-concepteur/',
      formations_aipr: ['Concepteur', 'Encadrant', 'Opérateur'],
      modalites: 'Inter, Intra, sur mesure'
    },
    
    {
      id: 'adrar-aipr',
      nom: 'Adrar Formation',
      url: 'https://www.adrar-formation.com/',
      url_aipr: 'https://www.adrar-formation.com/formation/aipr-autorisation-intervention-a-proximite-des-reseaux-concepteur/',
      localisation: 'Toulouse, Montpellier',
      modalites: 'Présentiel / Distanciel',
      formations_aipr: ['Concepteur', 'Encadrant', 'Opérateur']
    }
  ],
  
  // ============================================================================
  // OUTILS ET RESSOURCES
  // ============================================================================
  
  outils_ressources: [
    {
      id: 'qcm-officiel',
      nom: 'Base de 255 questions QCM AIPR',
      url: 'https://www.reseaux-et-canalisations.ineris.fr/',
      rubrique: 'AIPR / Questions QCM',
      description: '255 questions officielles en libre accès pour entraînement. Mises à jour annuelles par comité national.',
      acces: 'Gratuit',
      format: 'Consultation en ligne ou téléchargement',
      utilisation: 'Révision avant examen, autoformation'
    },
    
    {
      id: 'liste-centres-examen',
      nom: 'Liste centres examen agréés MTE',
      url: 'https://www.reseaux-et-canalisations.ineris.fr/',
      rubrique: 'AIPR / Centres examen',
      description: 'Liste officielle et actualisée centres agréés passage QCM AIPR',
      acces: 'Gratuit',
      format: 'Excel téléchargeable',
      mise_a_jour: 'Régulière'
    },
    
    {
      id: 'formulaire-cerfa',
      nom: 'Formulaire CERFA 15465*02 AIPR',
      url: 'https://www.formulaires.service-public.fr/gf/cerfa_15465.do',
      description: 'Formulaire officiel délivrance AIPR par employeur',
      format: 'PDF téléchargeable et modifiable',
      acces: 'Gratuit'
    },
    
    {
      id: 'cartographie-reseaux',
      nom: 'Consultation cartographie réseaux',
      url: 'https://www.reseaux-et-canalisations.ineris.fr/',
      description: 'Consultation gratuite cartographie réseaux pour préparer projet',
      fonctionnalites: ['Identification exploitants zone', 'Visualisation tracés approximatifs', 'Préparation DT'],
      acces: 'Gratuit (création compte)'
    }
  ],
  
  // ============================================================================
  // STATISTIQUES ET CHIFFRES CLÉS
  // ============================================================================
  
  statistiques: {
    endommagements: {
      annuel: 'Plus de 16 000 endommagements réseaux par an en France (avant réforme)',
      reduction: 'Réduction de 30% à 50% depuis réforme 2012 selon type réseau',
      consequences: 'Risques humains, interruptions services, dégâts matériels, environnementaux'
    },
    
    reseaux_france: {
      longueur_totale: 'Plusieurs millions km réseaux (tous types confondus)',
      sensibles: 'Gaz naturel, électricité BT/HT : réseaux sensibles prioritaires',
      zones_denses: 'Concentrations importantes zones urbaines'
    },
    
    formations_aipr: {
      centres_agrees: 'Plus de 400 centres examen agréés MTE (janvier 2026)',
      professionnels_formes: 'Plusieurs centaines milliers depuis 2018',
      taux_reussite_moyen: '90-95% avec formation, 40-60% sans'
    }
  },
  
  // ============================================================================
  // NOTES IMPORTANTES
  // ============================================================================
  
  notes_importantes: [
    'Toujours vérifier agrément MTE du centre examen avant inscription',
    'Questions QCM disponibles gratuitement sur guichet unique pour révision',
    'AIPR obligatoire depuis 1er janvier 2018 - sanctions en cas absence',
    'Validité 5 ans (10 ans si CACES R482 avec IPR)',
    'AIPR délivrée par employeur, pas par organisme formation',
    'Guichet unique OBLIGATOIRE pour consultation avant travaux',
    'Réforme anti-endommagement a réduit significativement nombre dommages',
    'Formation fortement recommandée pour maximiser chances réussite QCM'
  ],
  
  avertissement: 'Les informations contenues dans cette base sont fournies à titre informatif. Elles ne constituent pas un conseil juridique. Pour toute décision importante, consulter les textes officiels et/ou un expert. Les URL et contenus peuvent évoluer.'
};

// Export par défaut
export default REFERENCES;