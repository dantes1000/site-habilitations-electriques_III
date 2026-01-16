// 📚 RÉFÉRENCES RÉGLEMENTAIRES SST
// Textes officiels, guides techniques, organismes
// Sources : Légifrance, INRS, CARSAT

export const REFERENCES = {
  
  textes_reglementaires: [
    {
      id: 'ref-ct-r4224-14',
      type: 'Code du travail',
      reference: 'Article R4224-14',
      titre: 'Matériel de premiers secours',
      contenu: 'Les lieux de travail sont équipés d\'un matériel de premiers secours adapté à la nature des risques et facilement accessible.',
      url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018532202'
    },
    {
      id: 'ref-ct-r4224-15',
      type: 'Code du travail',
      reference: 'Article R4224-15',
      titre: 'Formation de secouriste',
      contenu: 'Un membre du personnel reçoit la formation de secouriste nécessaire pour donner les premiers secours en cas d\'urgence dans : 1° Chaque atelier où sont accomplis des travaux dangereux ; 2° Chaque chantier employant vingt travailleurs au moins pendant plus de quinze jours où sont réalisés des travaux dangereux. Les travailleurs ainsi formés ne peuvent remplacer les infirmiers.',
      url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018532203'
    },
    {
      id: 'ref-ct-r4224-16',
      type: 'Code du travail',
      reference: 'Article R4224-16',
      titre: 'Organisation des secours',
      contenu: 'En l\'absence d\'infirmiers, ou lorsque leur nombre ne permet pas d\'assurer une présence permanente, l\'employeur prend, après avis du médecin du travail, les mesures nécessaires pour assurer les premiers secours aux accidentés et aux malades. Ces mesures qui sont prises en liaison notamment avec les services de secours d\'urgence extérieurs à l\'entreprise sont adaptées à la nature des risques. Ces mesures sont consignées dans un document tenu à la disposition de l\'inspecteur du travail.',
      url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018532204'
    },
    {
      id: 'ref-directive-ce-89-391',
      type: 'Directive européenne',
      reference: 'Directive 89/391/CEE du 12 juin 1989',
      titre: 'Amélioration de la sécurité et de la santé des travailleurs',
      contenu: 'Directive européenne concernant la mise en œuvre de mesures visant à promouvoir l\'amélioration de la sécurité et de la santé des travailleurs au travail.',
      url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:31989L0391'
    },
    {
      id: 'ref-loi-2021-1018',
      type: 'Loi',
      reference: 'Loi n° 2021-1018 du 2 août 2021',
      titre: 'Loi pour renforcer la prévention en santé au travail',
      contenu: 'Loi renforçant les obligations des employeurs en matière de prévention des risques professionnels et de santé au travail.',
      url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043884445'
    }
  ],
  
  guides_techniques: [
    {
      id: 'guide-inrs-2024',
      type: 'Guide technique',
      reference: 'Guide des données techniques et conduites à tenir SST',
      version: 'V5_01/2024 (janvier 2024)',
      editeur: 'INRS',
      description: 'Guide de référence des techniques et conduites à tenir en secourisme pour les formations SST. Conforme aux dernières recommandations nationales (ministère Intérieur), européennes (ERC) et internationales (ILCOR).',
      url: 'https://www.inrs.fr/publications/inrs/guide-donnees-techniques-sst.html'
    },
    {
      id: 'doc-ref-sst-2021',
      type: 'Document de référence',
      reference: 'Document de référence SST',
      version: 'Janvier 2021',
      editeur: 'INRS',
      description: 'Document de référence du dispositif Sauvetage Secourisme du Travail définissant l\'ensemble du dispositif : référentiels d\'activités, de compétences, de certification, modalités de mise en œuvre.',
      url: 'https://www.inrs.fr/media.html?refINRS=ED%204085'
    },
    {
      id: 'manuel-formateur-2024',
      type: 'Manuel formateur',
      reference: 'Manuel du formateur SST',
      version: 'Janvier 2024',
      editeur: 'INRS',
      description: 'Manuel destiné aux formateurs SST pour accompagner la mise en place de formations d\'acteurs SST. Explicitation des compétences, proposition d\'organisation pédagogique, utilisation grilles certification.',
      url: 'https://www.inrs.fr'
    }
  ],
  
  organismes_reference: [
    {
      nom: 'INRS - Institut National de Recherche et de Sécurité',
      role: 'Organisme de référence national pour la prévention des risques professionnels et la formation SST. Élabore les référentiels, habilite les organismes de formation, délivre les certificats.',
      site: 'https://www.inrs.fr',
      contact: 'INRS - 65 boulevard Richard Lenoir - 75011 Paris',
      domaines: ['Référentiels SST', 'Habilitations', 'Formation formateurs', 'Documentation technique']
    },
    {
      nom: 'CARSAT - Caisses d\'Assurance Retraite et de la Santé au Travail',
      role: 'Organismes régionaux du réseau Assurance maladie Risques professionnels. Participent à l\'habilitation des organismes, au suivi et à l\'accompagnement des entités habilitées.',
      site: 'https://www.carsat.fr (portail des CARSAT régionales)',
      domaines: ['Habilitations régionales', 'Accompagnement organismes', 'Prévention risques professionnels']
    },
    {
      nom: 'Croix-Rouge française',
      role: 'Organisme humanitaire historique proposant des formations SST conformes aux référentiels INRS sur tout le territoire.',
      site: 'https://www.croix-rouge.fr',
      domaines: ['Formations SST', 'Formations PSC1', 'Secourisme']
    },
    {
      nom: 'SDIS - Services Départementaux d\'Incendie et de Secours',
      role: 'Services départementaux des pompiers proposant également des formations SST dans certains départements.',
      site: 'https://www.pompiers.fr',
      domaines: ['Formations SST', 'Formations secourisme', 'Prévention incendie']
    }
  ],
  
  statistiques: {
    sst_formes_france: 'Plus de 1 million de SST formés en France',
    accidents_travail_mortels: 'Environ 550-600 accidents du travail mortels par an en France (données CNAMTS)',
    importance_intervention_rapide: 'Une intervention dans les 3 premières minutes augmente significativement les chances de survie en cas d\'arrêt cardiaque (de 5% à 50-70%)',
    taux_reussite_formation: '90-95% de réussite aux épreuves certificatives SST',
    nombre_organismes_habilites: 'Plusieurs milliers d\'organismes et entreprises habilités SST en France (2026)'
  },
  
  numeros_urgence: {
    samu: { numero: '15', description: 'SAMU - Urgences médicales' },
    pompiers: { numero: '18', description: 'Pompiers - Secours incendie et accidents' },
    police: { numero: '17', description: 'Police Secours' },
    urgence_europeen: { numero: '112', description: 'Numéro d\'urgence européen (fonctionne dans toute l\'UE)' },
    sourds_malentendants: { numero: '114', description: 'Urgence par SMS pour personnes sourdes et malentendantes' },
    centres_antipoison: { description: 'Numéros variables selon les régions (consulter www.centres-antipoison.net)' }
  }
};

export default REFERENCES;
