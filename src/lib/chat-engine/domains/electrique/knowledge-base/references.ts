// 📚 RÉFÉRENCES - HABILITATIONS ÉLECTRIQUES
// Documents officiels, normes, liens et ressources
// Sources : INRS, AFNOR, organismes formation, sites officiels

export const REFERENCES = {
  
  // ============================================================================
  // DOCUMENTS PDF OFFICIELS INRS
  // ============================================================================
  
  pdfs_inrs: [
    {
      id: 'ed-6127',
      titre: 'ED 6127 - L\'habilitation électrique',
      titre_complet: 'L\'habilitation électrique - Démarche de prévention',
      organisme: 'INRS (Institut National de Recherche et de Sécurité)',
      url: 'https://www.inrs.fr/media.html?refINRS=ED+6127',
      url_direct_pdf: 'https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6127.pdf',
      description: 'Document de référence complet sur l\'habilitation électrique. Explique la démarche de prévention, les différents symboles, les responsabilités de chacun. Destiné aux employeurs, travailleurs habilités et formateurs.',
      date_publication: 'Janvier 2021',
      nb_pages: '44 pages',
      public_cible: 'Employeurs, travailleurs, formateurs, préventeurs',
      telechargement: 'Gratuit sur inrs.fr',
      format: 'PDF',
      langue: 'Français',
      contenu_principal: [
        'Cadre réglementaire et normatif',
        'Analyse des risques électriques',
        'Démarche d\'habilitation',
        'Symboles d\'habilitation détaillés',
        'Formation et évaluation',
        'Rôles et responsabilités',
        'Recyclage et maintien compétences'
      ]
    },
    
    {
      id: 'ed-6313',
      titre: 'ED 6313 - L\'habilitation électrique - Opérations sur véhicules et engins',
      titre_complet: 'L\'habilitation électrique - Opérations sur véhicules et engins à énergie électrique embarquée',
      organisme: 'INRS',
      url: 'https://www.inrs.fr/media.html?refINRS=ED+6313',
      url_direct_pdf: 'https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6313.pdf',
      description: 'Guide spécifique aux opérations sur véhicules électriques et hybrides (VE/VH). Couvre les habilitations B0L, B1L, B2L, BRL. Explique les spécificités des batteries haute tension et les risques associés.',
      date_publication: 'Novembre 2018',
      nb_pages: '32 pages',
      public_cible: 'Mécaniciens automobiles, électriciens VE, responsables ateliers, carrossiers',
      telechargement: 'Gratuit sur inrs.fr',
      format: 'PDF',
      langue: 'Français',
      contenu_principal: [
        'Réglementation NF C 18-550',
        'Risques spécifiques VE/VH',
        'Batteries haute tension',
        'Symboles d\'habilitation avec "L"',
        'Procédures de mise en sécurité VE',
        'Conduite à tenir en cas d\'incident VE'
      ]
    },
    
    {
      id: 'ed-6187',
      titre: 'ED 6187 - La prévention du risque électrique',
      titre_complet: 'La prévention du risque électrique - Principaux textes réglementaires',
      organisme: 'INRS',
      url: 'https://www.inrs.fr/media.html?refINRS=ED+6187',
      description: 'Compilation des principaux textes réglementaires sur la prévention des accidents d\'origine électrique. Code du travail, décrets, arrêtés applicables.',
      date_publication: 'Mars 2015 (mises à jour régulières)',
      nb_pages: '48 pages',
      public_cible: 'Employeurs, responsables HSE, juristes, préventeurs',
      telechargement: 'Gratuit sur inrs.fr',
      format: 'PDF',
      langue: 'Français',
      contenu_principal: [
        'Textes Code du travail applicables',
        'Décrets d\'application',
        'Arrêtés ministériels',
        'Circulaires d\'application',
        'Jurisprudence'
      ]
    },
    
    {
      id: 'ed-6177',
      titre: 'ED 6177 - Travailler en sécurité face au risque électrique',
      titre_complet: 'Travailler en sécurité face au risque électrique - Fiche pratique',
      organisme: 'INRS',
      url: 'https://www.inrs.fr/media.html?refINRS=ED+6177',
      description: 'Fiche pratique synthétique pour personnes habilitées. Aide à repérer des situations potentiellement dangereuses et à agir pour maîtriser le risque électrique.',
      date_publication: 'Décembre 2019',
      nb_pages: '2 pages (fiche recto-verso)',
      public_cible: 'Travailleurs habilités, encadrement',
      telechargement: 'Gratuit sur inrs.fr',
      format: 'PDF',
      langue: 'Français',
      usage: 'Affichage atelier, rappel procédures, formation continue'
    },
    
    {
      id: 'ed-6327',
      titre: 'ED 6327 - Équipements de protection individuelle (EPI)',
      titre_complet: 'Les équipements de protection individuelle des mains et des bras',
      organisme: 'INRS',
      url: 'https://www.inrs.fr/media.html?refINRS=ED+6327',
      description: 'Guide sur les EPI pour mains et bras, incluant les gants isolants électriques. Critères de choix, utilisation, entretien, vérification.',
      public_cible: 'Employeurs, acheteurs EPI, préventeurs, utilisateurs',
      telechargement: 'Gratuit sur inrs.fr',
      format: 'PDF',
      langue: 'Français'
    }
  ],
  
  // ============================================================================
  // NORMES OFFICIELLES
  // ============================================================================
  
  normes: [
    {
      id: 'nfc-18-510',
      reference: 'NF C 18-510',
      titre: 'Opérations sur les ouvrages et installations électriques et dans un environnement électrique - Prévention du risque électrique',
      organisme: 'AFNOR / UTE (Union Technique de l\'Électricité)',
      date_publication: 'Décembre 2020 (Amendement A2)',
      date_premiere_edition: 'Janvier 2012',
      statut: 'Norme homologuée',
      prix_indicatif: 'Environ 150€ HT',
      url_achat: 'https://www.boutique.afnor.org/',
      description: 'Norme de référence ABSOLUE définissant les prescriptions de sécurité pour les opérations sur installations électriques. Définit les symboles d\'habilitation, les procédures, les zones, les EPI, les documents de travail.',
      contenu_principal: [
        'Domaines de tension et zones d\'environnement',
        'Symboles d\'habilitation (signification, limites)',
        'Formation et habilitation',
        'Travaux hors tension',
        'Travaux au voisinage',
        'Interventions BT',
        'Opérations spécifiques (essais, vérifications, manœuvres)',
        'Consignation',
        'Installations photovoltaïques',
        'Documents de travail'
      ],
      annexes: [
        'Annexe A : Glossaire',
        'Annexe B : Distances',
        'Annexe C : Documents',
        'Annexe D : Durées de formation recommandées'
      ],
      indispensable_pour: 'Formateurs, responsables HSE, bureaux d\'études, chargés de consignation'
    },
    
    {
      id: 'nfc-18-550',
      reference: 'NF C 18-550',
      titre: 'Opérations sur les véhicules et engins à énergie électrique embarquée - Prévention du risque électrique',
      organisme: 'AFNOR / UTE',
      date_publication: 'Décembre 2018',
      statut: 'Recueil d\'instructions UTE',
      prix_indicatif: 'Environ 120€ HT',
      url_achat: 'https://www.boutique.afnor.org/',
      description: 'Recueil définissant les prescriptions de sécurité pour les opérations sur véhicules et engins à énergie électrique embarquée (VE, VH, engins électriques).',
      contenu_principal: [
        'Symboles d\'habilitation avec lettre "L"',
        'Spécificités véhicules électriques et hybrides',
        'Batteries haute tension',
        'Procédures de mise en sécurité VE',
        'Seuils d\'habilitation',
        'Formation spécifique VE'
      ],
      indispensable_pour: 'Formateurs VE, garagistes, constructeurs automobiles'
    },
    
    {
      id: 'nfc-15-100',
      reference: 'NF C 15-100',
      titre: 'Installations électriques à basse tension',
      organisme: 'AFNOR',
      date_publication: 'Mises à jour régulières',
      statut: 'Norme de conception des installations',
      prix_indicatif: 'Variable selon version (100 à 300€)',
      url_achat: 'https://www.boutique.afnor.org/',
      description: 'Norme de référence pour la conception et la réalisation des installations électriques basse tension (logements, bâtiments, industrie).',
      note: 'Importante pour conception installations, complémentaire à NF C 18-510 (exploitation)',
      indispensable_pour: 'Bureaux d\'études, installateurs, électriciens, architectes'
    },
    
    {
      id: 'ute-c-15-712-1',
      reference: 'UTE C 15-712-1',
      titre: 'Installations photovoltaïques',
      organisme: 'UTE',
      description: 'Guide pour l\'installation et la mise en œuvre des systèmes photovoltaïques. Complément à la NF C 18-510 pour le photovoltaïque.',
      indispensable_pour: 'Installateurs PV, bureaux d\'études solaires'
    }
  ],
  
  // ============================================================================
  // CODE DU TRAVAIL - ARTICLES CLÉ
  // ============================================================================
  
  code_travail: [
    {
      id: 'r4544-9',
      reference: 'Article R4544-9',
      titre: 'Formation et habilitation obligatoires',
      contenu: 'Les opérations sur les installations électriques ou dans leur voisinage ne peuvent être effectuées que par des travailleurs habilités.',
      url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018532167',
      categorie: 'Obligation formation et habilitation'
    },
    
    {
      id: 'r4544-10',
      reference: 'Article R4544-10',
      titre: 'Délivrance de l\'habilitation par l\'employeur',
      contenu: 'L\'employeur délivre, maintient ou renouvelle l\'habilitation selon les modalités contenues dans les normes mentionnées à l\'article R. 4544-3. L\'employeur remet à chaque travailleur un titre d\'habilitation. Ce titre est à la disposition de l\'inspection du travail.',
      url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018532165',
      categorie: 'Rôle employeur'
    },
    
    {
      id: 'r4544-11',
      reference: 'Article R4544-11',
      titre: 'Définition de l\'habilitation',
      contenu: 'L\'habilitation mentionnée à l\'article R. 4544-9 est la reconnaissance, par l\'employeur, de la capacité d\'une personne placée sous son autorité à accomplir, en sécurité vis-à-vis du risque électrique, les tâches qui lui sont confiées.',
      url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018532163',
      categorie: 'Définition habilitation'
    },
    
    {
      id: 'l4121-1',
      reference: 'Article L4121-1',
      titre: 'Obligation générale de sécurité de l\'employeur',
      contenu: 'L\'employeur prend les mesures nécessaires pour assurer la sécurité et protéger la santé physique et mentale des travailleurs.',
      url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000035640828',
      categorie: 'Obligation générale employeur'
    },
    
    {
      id: 'r4624-22-28',
      reference: 'Articles R4624-22 à R4624-28',
      titre: 'Suivi Individuel Renforcé (SIR)',
      contenu: 'Travailleurs exposés à certains risques professionnels (dont risque électrique) bénéficient d\'un suivi individuel renforcé comprenant une visite médicale d\'aptitude avant l\'affectation.',
      url: 'https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000018532151/',
      categorie: 'Suivi médical'
    }
  ],
  
  // ============================================================================
  // LIENS UTILES - ORGANISMES OFFICIELS
  // ============================================================================
  
  liens_officiels: [
    {
      id: 'inrs-principal',
      nom: 'INRS - Institut National de Recherche et de Sécurité',
      url: 'https://www.inrs.fr/',
      description: 'Site principal de l\'INRS. Référence absolue en prévention des risques professionnels.',
      type: 'Organisme officiel',
      acces: 'Gratuit'
    },
    
    {
      id: 'inrs-risques-electriques',
      nom: 'INRS - Risques électriques',
      url: 'https://www.inrs.fr/risques/electriques/',
      description: 'Page dédiée aux risques électriques : brochures, vidéos, outils, FAQ, actualités.',
      type: 'Ressource thématique',
      acces: 'Gratuit',
      contenu: [
        'Dossier complet risque électrique',
        'Publications téléchargeables',
        'Vidéos pédagogiques',
        'FAQ détaillée',
        'Outils interactifs'
      ]
    },
    
    {
      id: 'inrs-habilitation',
      nom: 'INRS - Habilitation électrique',
      url: 'https://www.inrs.fr/risques/electriques/habilitation-electrique.html',
      description: 'Page spécifique habilitation : documents ED 6127, ED 6313, outils, webinaires.',
      type: 'Ressource spécialisée',
      acces: 'Gratuit'
    },
    
    {
      id: 'ministere-travail',
      nom: 'Ministère du Travail',
      url: 'https://travail-emploi.gouv.fr/',
      description: 'Site officiel : réglementation du travail, santé au travail, formation professionnelle.',
      type: 'Organisme gouvernemental',
      acces: 'Gratuit'
    },
    
    {
      id: 'legifrance',
      nom: 'Légifrance - Code du travail',
      url: 'https://www.legifrance.gouv.fr/',
      description: 'Textes officiels : Code du travail, décrets, arrêtés, circulaires.',
      type: 'Textes légaux',
      acces: 'Gratuit'
    },
    
    {
      id: 'afnor',
      nom: 'AFNOR Éditions - Boutique des normes',
      url: 'https://www.boutique.afnor.org/',
      description: 'Achat des normes officielles (NF C 18-510, NF C 18-550, etc.).',
      type: 'Boutique normes',
      acces: 'Payant (normes)'
    },
    
    {
      id: 'carsat',
      nom: 'CARSAT - Caisses d\'Assurance Retraite et de Santé au Travail',
      url: 'https://www.carsat.fr/',
      description: 'Informations régionales prévention des risques. Subventions prévention disponibles.',
      type: 'Organisme régional',
      acces: 'Gratuit',
      note: 'Choisir votre CARSAT selon région'
    },
    
    {
      id: 'france-competences',
      nom: 'France Compétences',
      url: 'https://www.francecompetences.fr/',
      description: 'Organisme régulateur formation professionnelle et certification.',
      type: 'Organisme officiel',
      acces: 'Gratuit'
    }
  ],
  
  // ============================================================================
  // OUTILS ET RESSOURCES PÉDAGOGIQUES
  // ============================================================================
  
  outils_pedagogiques: [
    {
      id: 'outil-choix-symbole',
      nom: 'Outil INRS : Choix du symbole d\'habilitation',
      url: 'https://www.inrs.fr/metiers/electricite/symbole-habilitation.html',
      description: 'Outil interactif pour déterminer le(s) symbole(s) d\'habilitation nécessaire(s) selon l\'opération à réaliser.',
      type: 'Outil en ligne interactif',
      acces: 'Gratuit',
      public: 'Employeurs, préventeurs, formateurs'
    },
    
    {
      id: 'webinaire-inrs',
      nom: 'Webinaire INRS - Comment choisir le symbole d\'habilitation',
      reference: 'Anim-184',
      description: 'Vidéo pédagogique expliquant comment choisir les symboles d\'habilitation adaptés.',
      type: 'Vidéo',
      duree: 'Environ 30 minutes',
      acces: 'Gratuit sur inrs.fr'
    },
    
    {
      id: 'modele-titre-habilitation',
      nom: 'Modèle de titre d\'habilitation',
      description: 'Modèle conforme NF C 18-510 téléchargeable pour création titres d\'habilitation.',
      source: 'INRS ED 6127 Annexes',
      type: 'Document modèle',
      format: 'PDF / Word',
      acces: 'Gratuit'
    },
    
    {
      id: 'modele-attestation-consignation',
      nom: 'Modèle d\'attestation de consignation',
      description: 'Modèle d\'attestation de consignation/déconsignation conforme NF C 18-510.',
      source: 'INRS ED 6127 Annexes',
      type: 'Document modèle',
      format: 'PDF / Word',
      acces: 'Gratuit'
    },
    
    {
      id: 'videos-inrs',
      nom: 'Vidéos INRS sur le risque électrique',
      description: 'Collection de vidéos pédagogiques : accidents, prévention, procédures.',
      url: 'https://www.inrs.fr/media/videos.html',
      type: 'Vidéothèque',
      acces: 'Gratuit',
      usage: 'Formation, sensibilisation, support pédagogique'
    }
  ],
  
  // ============================================================================
  // ORGANISMES DE FORMATION RÉFÉRENCÉS
  // ============================================================================
  
  organismes_formation: [
    {
      id: 'sofis',
      nom: 'SOFIS',
      nom_complet: 'Santé et Formation pour l\'Industrie et les Services',
      url: 'https://www.sofis.fr/',
      url_habilitations: 'https://www.sofis.fr/20-habilitation-electrique',
      description: 'Organisme de formation certifié spécialisé en santé et sécurité au travail. Large catalogue habilitations électriques (B0 à HT, VE, PV).',
      localisation: 'National (centres à Belz, Paris, Lyon)',
      zones_intervention: 'Toute la France',
      certification: 'Qualiopi',
      specialites: [
        'Habilitations électriques tous niveaux',
        'Secourisme (SST)',
        'Sécurité incendie',
        'Travail en hauteur',
        'RPS et QVCT'
      ],
      formations_electriques: [
        'B0-H0-H0V',
        'BS-BE Manœuvre',
        'BR',
        'B1-B2-BR-BC',
        'H1-H2-HC',
        'Véhicules électriques',
        'Formateur habilitation électrique'
      ]
    },
    
    {
      id: 'gedaf',
      nom: 'GEDAF / ELSETE',
      url: 'https://gedaf-formation.fr/',
      description: 'Centre de formation spécialisé BTP, industrie et habilitations électriques.',
      localisation: 'Rhône-Alpes (Valence, Grenoble, Chambéry)',
      zones_intervention: 'Auvergne-Rhône-Alpes',
      certification: 'Qualiopi',
      centres: [
        'VALENCE : Pôle 2000, Rue des Entreprenants, 07130 SAINT PERAY',
        'GRENOBLE : 33 rue des Glairons, 38400 SAINT MARTIN D\'HERES',
        'CHAMBÉRY : 949 rue Denis Papin, 73290 LA MOTTE-SERVOLEX'
      ],
      contact: '04.75.81.06.06 (Valence) / 04.76.42.56.80 (Grenoble/Chambéry)'
    },
    
    {
      id: 'antares',
      nom: 'ANTARES Formation',
      url: 'https://www.anteres.fr/',
      url_habilitations: 'https://www.anteres.fr/fr-FR/all-courses?famille=9',
      description: 'Organisme multi-domaines : habilitations électriques, bureautique, langues, AutoCAD.',
      localisation: 'Multi-sites France',
      certification: 'Qualiopi',
      specialites: [
        'Habilitations électriques',
        'Bureautique (Excel, Word, PowerPoint)',
        'AutoCAD',
        'Langues étrangères'
      ]
    },
    
    {
      id: 'cepim',
      nom: 'CEPIM',
      url: 'https://www.cepim.fr/',
      url_habilitations: 'https://www.cepim.fr/formations-habilitations-electriques-k3',
      description: 'Centre de formation spécialisé en habilitations électriques et prévention des risques.',
      localisation: 'France',
      certification: 'Qualiopi',
      note: 'Préconise recyclage tous les 3 ans (NF C 18-510 ne l\'impose pas mais le recommande)'
    },
    
    {
      id: 'cnfce',
      nom: 'CNFCE - Centre National de la Formation Conseil en Entreprise',
      url: 'https://www.cnfce.com/formations/habilitation-electrique',
      description: 'Large catalogue formations professionnelles. Habilitations électriques tous niveaux.',
      localisation: 'National',
      certification: 'Qualiopi',
      specialite: 'Formations sur-mesure adaptées secteurs d\'activité',
      durees_formations: 'Variables selon profil : 1 à 4 jours'
    }
  ],
  
  // ============================================================================
  // INFORMATIONS COMPLÉMENTAIRES
  // ============================================================================
  
  notes_importantes: [
    'Toujours vérifier que l\'organisme de formation possède la certification Qualiopi',
    'La norme NF C 18-510 est la référence absolue pour l\'habilitation électrique',
    'L\'INRS met à disposition gratuitement une documentation exhaustive de qualité',
    'Les documents INRS (ED 6127, ED 6313) sont régulièrement mis à jour',
    'Le titre d\'habilitation est délivré par l\'employeur, jamais par l\'organisme de formation',
    'L\'avis médical d\'aptitude est obligatoire avant délivrance de l\'habilitation',
    'Le recyclage tous les 3 ans est une recommandation forte de la norme NF C 18-510'
  ],
  
  avertissement: 'Les informations contenues dans cette base de connaissances sont fournies à titre informatif et pédagogique. Elles ne constituent pas un conseil juridique. Pour toute décision importante, consulter les textes officiels et/ou un expert. Les URL et tarifs peuvent évoluer dans le temps.'
};

// Export par défaut
export default REFERENCES;