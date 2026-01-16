// 📚 FAQ SST - Questions fréquentes Sauveteur Secouriste du Travail
// Base de 40+ questions catégorisées - Sources : INRS, Code du travail, recherches 2025-2026

export const FAQ = [
  
  // ============================================================================
  // CATÉGORIE : RÉGLEMENTAIRE
  // ============================================================================
  
  {
    id: 'faq-sst-reg-001',
    categorie: 'Réglementaire',
    question: 'La formation SST est-elle obligatoire ?',
    reponse: 'Oui, selon l\'article R4224-15 du Code du travail, la formation SST est obligatoire dans chaque atelier où sont accomplis des travaux dangereux et sur chaque chantier employant 20 travailleurs au moins pendant plus de 15 jours où sont réalisés des travaux dangereux. Au-delà, l\'INRS recommande fortement de former 10 à 15% de l\'effectif total.',
    sources: ['Code du travail R4224-15', 'Recommandation INRS'],
    motsClefs: ['obligatoire', 'loi', 'obligation', 'réglementation', 'code travail']
  },
  
  {
    id: 'faq-sst-reg-002',
    categorie: 'Réglementaire',
    question: 'Quelle est la base légale de la formation SST ?',
    reponse: 'La base légale repose sur les articles R4224-15 et R4224-16 du Code du travail qui imposent à l\'employeur d\'organiser les premiers secours. Le dispositif SST est encadré par l\'INRS et le réseau Assurance maladie Risques professionnels.',
    sources: ['Code du travail R4224-15', 'Code du travail R4224-16', 'Document référence INRS'],
    motsClefs: ['légal', 'code', 'article', 'loi', 'réglementation']
  },
  
  {
    id: 'faq-sst-reg-003',
    categorie: 'Réglementaire',
    question: 'Combien de SST faut-il dans une entreprise ?',
    reponse: 'Le Code du travail impose au minimum 1 SST par atelier dangereux. L\'INRS recommande 10 à 15% de l\'effectif total, avec au moins 1 SST par site et sur chaque tranche horaire. Le nombre doit être adapté selon les risques, l\'effectif et l\'organisation du travail.',
    sources: ['Code du travail R4224-15', 'Recommandation INRS', 'Document référence SST'],
    motsClefs: ['nombre', 'combien', 'effectif', 'ratio', 'pourcentage', '10%', '15%']
  },
  
  {
    id: 'faq-sst-reg-004',
    categorie: 'Réglementaire',
    question: 'Quelles sont les sanctions si l\'employeur ne forme pas de SST ?',
    reponse: 'L\'employeur risque des sanctions civiles et pénales : faute inexcusable en cas d\'accident, poursuites pour homicide ou blessures involontaires (jusqu\'à 3 ans d\'emprisonnement et 45 000€ d\'amende), amendes administratives lors de contrôles de l\'inspection du travail.',
    sources: ['Code du travail', 'Code pénal'],
    motsClefs: ['sanction', 'amende', 'pénalité', 'risque', 'employeur']
  },
  
  {
    id: 'faq-sst-reg-005',
    categorie: 'Réglementaire',
    question: 'Le SST peut-il remplacer un infirmier ?',
    reponse: 'Non, selon l\'article R4224-15 du Code du travail, les travailleurs formés SST ne peuvent pas remplacer les infirmiers. Le SST intervient en complément et en attendant l\'arrivée des secours spécialisés.',
    sources: ['Code du travail R4224-15'],
    motsClefs: ['infirmier', 'remplacer', 'médical', 'personnel soignant']
  },
  
  // ============================================================================
  // CATÉGORIE : FORMATION
  // ============================================================================
  
  {
    id: 'faq-sst-form-001',
    categorie: 'Formation',
    question: 'Quelle est la durée de la formation SST initiale ?',
    reponse: 'La formation SST initiale dure 14 heures, réparties sur 2 jours (généralement 2 jours consécutifs ou sur 2 semaines). Cette durée est réglementaire et ne peut être réduite.',
    sources: ['Document référence INRS', 'Référentiel SST'],
    motsClefs: ['durée', '14 heures', '2 jours', 'temps', 'combien de temps']
  },
  
  {
    id: 'faq-sst-form-002',
    categorie: 'Formation',
    question: 'Quels sont les prérequis pour suivre une formation SST ?',
    reponse: 'Aucun prérequis de formation n\'est nécessaire pour suivre la formation SST initiale. Il faut simplement être apte physiquement à réaliser les gestes de premiers secours (se baisser, s\'agenouiller, effectuer des compressions thoraciques).',
    sources: ['Document référence INRS'],
    motsClefs: ['prérequis', 'condition', 'requis', 'diplôme', 'formation préalable']
  },
  
  {
    id: 'faq-sst-form-003',
    categorie: 'Formation',
    question: 'Combien de participants maximum dans une formation SST ?',
    reponse: '10 participants maximum par session de formation SST, avec un minimum de 4 participants. Cette limite est fixée par l\'INRS pour garantir la qualité pédagogique et permettre à chaque participant de pratiquer suffisamment.',
    sources: ['Document référence INRS'],
    motsClefs: ['participants', 'stagiaires', 'nombre', 'groupe', 'effectif']
  },
  
  {
    id: 'faq-sst-form-004',
    categorie: 'Formation',
    question: 'Que contient le programme de la formation SST ?',
    reponse: 'Le programme SST comprend 2 domaines : 1) Intervenir face à une situation d\'accident (protéger, examiner, alerter, secourir) avec 8 compétences incluant les gestes de premiers secours (saignement, étouffement, malaise, brûlures, arrêt cardiaque, RCP, DAE). 2) Contribuer à la prévention des risques professionnels dans l\'entreprise.',
    sources: ['Document référence INRS', 'Manuel formateur SST'],
    motsClefs: ['programme', 'contenu', 'apprend', 'enseigne', 'gestes']
  },
  
  {
    id: 'faq-sst-form-005',
    categorie: 'Formation',
    question: 'La formation SST est-elle théorique ou pratique ?',
    reponse: 'La formation SST est principalement pratique : environ 70-80% de pratique avec des mises en situation, manipulations sur mannequins, utilisation du défibrillateur. La partie théorique représente 20-30% et porte sur le cadre juridique, la prévention et les connaissances générales.',
    sources: ['Document référence INRS', 'Pratique formation'],
    motsClefs: ['pratique', 'théorique', 'mises en situation', 'exercices']
  },
  
  // ============================================================================
  // CATÉGORIE : RECYCLAGE MAC SST
  // ============================================================================
  
  {
    id: 'faq-sst-mac-001',
    categorie: 'Recyclage MAC SST',
    question: 'Quelle est la durée de validité du certificat SST ?',
    reponse: 'Le certificat SST est valable 24 mois (2 ans) à compter de la date de formation. Un recyclage MAC SST de 7 heures est obligatoire AVANT l\'expiration pour maintenir la validité.',
    sources: ['Document référence INRS'],
    motsClefs: ['validité', 'durée', '24 mois', '2 ans', 'combien de temps']
  },
  
  {
    id: 'faq-sst-mac-002',
    categorie: 'Recyclage MAC SST',
    question: 'Qu\'est-ce que le MAC SST ?',
    reponse: 'Le MAC SST (Maintien et Actualisation des Compétences) est le recyclage obligatoire de 7 heures (1 jour) que doit suivre tout SST tous les 24 mois pour renouveler son certificat. Il permet de réviser les gestes, actualiser les connaissances et se remettre à niveau.',
    sources: ['Document référence INRS'],
    motsClefs: ['MAC', 'recyclage', 'maintien', 'actualisation', 'compétences']
  },
  
  {
    id: 'faq-sst-mac-003',
    categorie: 'Recyclage MAC SST',
    question: 'Que se passe-t-il si je ne fais pas mon recyclage SST à temps ?',
    reponse: 'Si le recyclage MAC n\'est pas effectué avant l\'expiration du certificat, vous perdez votre statut de SST et ne pouvez plus exercer. Un retard de quelques semaines peut être toléré, mais au-delà de plusieurs mois, une formation initiale complète est recommandée.',
    sources: ['Document référence INRS', 'FAQ INRS'],
    motsClefs: ['retard', 'expiré', 'périmé', 'dépassé', 'oublié']
  },
  
  {
    id: 'faq-sst-mac-004',
    categorie: 'Recyclage MAC SST',
    question: 'Quelle est la durée du recyclage MAC SST ?',
    reponse: 'Le recyclage MAC SST dure 7 heures, soit 1 journée complète. Cette durée est réglementaire et ne peut être réduite. Le programme reprend l\'ensemble des compétences avec actualisation.',
    sources: ['Document référence INRS'],
    motsClefs: ['durée MAC', '7 heures', '1 jour', 'recyclage']
  },
  
  {
    id: 'faq-sst-mac-005',
    categorie: 'Recyclage MAC SST',
    question: 'Peut-on anticiper le recyclage MAC SST avant les 24 mois ?',
    reponse: 'Oui, il est possible et même recommandé de suivre le MAC SST 2-3 mois avant l\'expiration. La nouvelle validité de 24 mois court à partir de la date du MAC, pas de l\'expiration initiale.',
    sources: ['Document référence INRS', 'Pratique organismes'],
    motsClefs: ['anticiper', 'avance', 'avant', 'prévoir']
  },
  
  // ============================================================================
  // CATÉGORIE : CERTIFICATION
  // ============================================================================
  
  {
    id: 'faq-sst-cert-001',
    categorie: 'Certification',
    question: 'Comment obtient-on le certificat SST ?',
    reponse: 'Le certificat SST est délivré après réussite aux épreuves certificatives qui ont lieu pendant la formation. L\'évaluation est continue : mises en situation d\'accident et entretien avec le formateur. L\'ensemble des 8 compétences doit être acquis.',
    sources: ['Document référence INRS', 'Grilles certification'],
    motsClefs: ['certificat', 'obtenir', 'examen', 'validation', 'réussite']
  },
  
  {
    id: 'faq-sst-cert-002',
    categorie: 'Certification',
    question: 'Qui délivre le certificat SST ?',
    reponse: 'Le certificat SST est délivré par le réseau Assurance maladie Risques professionnels / INRS via l\'organisme de formation habilité. Seuls les organismes habilités par l\'INRS/CARSAT peuvent délivrer un certificat SST officiel.',
    sources: ['Document référence INRS'],
    motsClefs: ['délivre', 'organisme', 'habilitation', 'INRS', 'qui']
  },
  
  {
    id: 'faq-sst-cert-003',
    categorie: 'Certification',
    question: 'Le certificat SST est-il reconnu partout en France ?',
    reponse: 'Oui, le certificat SST est valable sur tout le territoire national. Il donne également l\'équivalence avec le PSC1 (Prévention et Secours Civiques de niveau 1) du ministère de l\'Intérieur.',
    sources: ['Document référence INRS', 'Arrêté PSC1'],
    motsClefs: ['reconnu', 'national', 'France', 'partout', 'valable']
  },
  
  {
    id: 'faq-sst-cert-004',
    categorie: 'Certification',
    question: 'Que se passe-t-il si j\'échoue aux épreuves SST ?',
    reponse: 'En cas d\'échec, vous recevez une attestation de formation mais pas le certificat SST. Vous pouvez repasser les épreuves sur les compétences non acquises, généralement sans refaire toute la formation (allègement possible). Pas de limite de tentatives.',
    sources: ['Document référence INRS', 'Pratique organismes'],
    motsClefs: ['échec', 'raté', 'pas réussi', 'recalé']
  },
  
  {
    id: 'faq-sst-cert-005',
    categorie: 'Certification',
    question: 'Le certificat SST équivaut-il au PSC1 ?',
    reponse: 'Oui, le certificat SST à jour de formation continue (MAC) est reconnu équivalent au PSC1 (Prévention et Secours Civiques niveau 1) selon l\'arrêté du 20 août 2018. Cela permet d\'intervenir en secours dans d\'autres contextes que l\'entreprise.',
    sources: ['Arrêté 20 août 2018', 'Document référence INRS'],
    motsClefs: ['PSC1', 'équivalence', 'équivaut', 'reconnaissance']
  },
  
  // ============================================================================
  // CATÉGORIE : GESTES ET SECOURS
  // ============================================================================
  
  {
    id: 'faq-sst-geste-001',
    categorie: 'Gestes et Secours',
    question: 'Quels sont les principaux gestes appris en formation SST ?',
    reponse: 'Les principaux gestes SST : compression manuelle d\'un saignement, manœuvre de Heimlich (étouffement), Position Latérale de Sécurité (PLS), Réanimation Cardio-Pulmonaire (RCP), utilisation du Défibrillateur (DAE), gestion des malaises, brûlures et traumatismes.',
    sources: ['Guide données techniques INRS V5_01/2024'],
    motsClefs: ['gestes', 'apprend', 'technique', 'saignement', 'étouffement', 'arrêt cardiaque']
  },
  
  {
    id: 'faq-sst-geste-002',
    categorie: 'Gestes et Secours',
    question: 'Qu\'est-ce que le DAE et apprend-on à l\'utiliser en SST ?',
    reponse: 'Le DAE (Défibrillateur Automatisé Externe) est un appareil qui permet de délivrer un choc électrique en cas d\'arrêt cardiaque. Oui, l\'utilisation du DAE est enseignée et pratiquée pendant la formation SST sur des DAE de formation.',
    sources: ['Guide données techniques INRS'],
    motsClefs: ['DAE', 'défibrillateur', 'choc électrique', 'arrêt cardiaque']
  },
  
  {
    id: 'faq-sst-geste-003',
    categorie: 'Gestes et Secours',
    question: 'Comment alerter les secours correctement ?',
    reponse: 'Pour alerter correctement : composer le 15 (SAMU), 18 (pompiers) ou 112 (numéro européen). Donner son identité, la localisation précise, le nombre de victimes, leur état, les risques persistants. Ne pas raccrocher avant que les secours ne le demandent.',
    sources: ['Guide données techniques INRS', 'Manuel formateur SST'],
    motsClefs: ['alerte', 'appeler', '15', '18', '112', 'secours', 'SAMU']
  },
  
  {
    id: 'faq-sst-geste-004',
    categorie: 'Gestes et Secours',
    question: 'Combien de temps dure une RCP (massage cardiaque) ?',
    reponse: 'La RCP doit être maintenue sans interruption jusqu\'à l\'arrivée des secours ou jusqu\'à ce que la victime reprenne conscience. Rythme : 30 compressions thoraciques puis 2 insufflations, à répéter en continu. Ne jamais abandonner.',
    sources: ['Guide données techniques INRS V5_01/2024'],
    motsClefs: ['RCP', 'massage cardiaque', 'durée', 'combien de temps']
  },
  
  {
    id: 'faq-sst-geste-005',
    categorie: 'Gestes et Secours',
    question: 'Que faire face à un saignement abondant ?',
    reponse: 'Face à un saignement abondant : 1) Allonger la victime, 2) Comprimer l\'endroit qui saigne avec les mains protégées (gants si possible), 3) Alerter les secours, 4) Maintenir la compression jusqu\'à l\'arrivée des secours. Ne jamais utiliser de garrot sauf situations exceptionnelles.',
    sources: ['Guide données techniques INRS V5_01/2024'],
    motsClefs: ['saignement', 'hémorragie', 'sang', 'compression']
  },
  
  // ============================================================================
  // CATÉGORIE : PRÉVENTION ENTREPRISE
  // ============================================================================
  
  {
    id: 'faq-sst-prev-001',
    categorie: 'Prévention Entreprise',
    question: 'Quel est le rôle du SST dans la prévention ?',
    reponse: 'Le SST est un acteur de la prévention : il repère les situations dangereuses, participe à l\'évaluation des risques, informe son responsable hiérarchique, contribue au Document Unique, propose des actions de prévention. C\'est un relais entre le terrain et la direction.',
    sources: ['Document référence INRS', 'Manuel formateur SST'],
    motsClefs: ['prévention', 'rôle', 'acteur', 'risques']
  },
  
  {
    id: 'faq-sst-prev-002',
    categorie: 'Prévention Entreprise',
    question: 'Le SST doit-il remonter les informations à sa hiérarchie ?',
    reponse: 'Oui, le SST a un devoir d\'information. Il doit signaler à son responsable hiérarchique et/ou aux personnes chargées de la prévention toute situation dangereuse qu\'il repère. Cette remontée d\'information fait partie de ses compétences.',
    sources: ['Document référence INRS', 'Compétence C8'],
    motsClefs: ['informer', 'remonter', 'signaler', 'hiérarchie']
  },
  
  {
    id: 'faq-sst-prev-003',
    categorie: 'Prévention Entreprise',
    question: 'Qu\'est-ce que le Plan d\'Actions Prévention (PAP) ?',
    reponse: 'Le Plan d\'Actions Prévention (PAP) est un outil utilisé en formation SST pour identifier les risques dans l\'entreprise et proposer des actions correctives. Le SST apprend à repérer les dangers, évaluer les risques et proposer des solutions de prévention.',
    sources: ['Manuel formateur SST', 'Document référence INRS'],
    motsClefs: ['PAP', 'plan actions', 'prévention', 'outil']
  },
  
  // ============================================================================
  // CATÉGORIE : FINANCEMENT
  // ============================================================================
  
  {
    id: 'faq-sst-fin-001',
    categorie: 'Financement',
    question: 'La formation SST est-elle éligible au CPF ?',
    reponse: 'Non, la formation SST seule n\'est PAS éligible au CPF (Compte Personnel de Formation). Le financement se fait via l\'OPCO de l\'entreprise ou le plan de développement des compétences. Certaines formations SST couplées à d\'autres certifications peuvent être éligibles CPF.',
    sources: ['Pratique financement 2025'],
    motsClefs: ['CPF', 'compte personnel formation', 'financement', 'éligible']
  },
  
  {
    id: 'faq-sst-fin-002',
    categorie: 'Financement',
    question: 'Comment faire financer une formation SST par l\'OPCO ?',
    reponse: 'Pour financement OPCO : 1) Identifier votre OPCO (selon convention collective), 2) Déposer demande de prise en charge AVANT la formation (4-6 semaines avant), 3) Fournir devis + programme, 4) Attendre accord OPCO, 5) Réaliser formation, 6) Envoyer documents post-formation (facture, émargements, certificats).',
    sources: ['Procédures OPCO 2025'],
    motsClefs: ['OPCO', 'financement', 'prise en charge', 'comment']
  },
  
  {
    id: 'faq-sst-fin-003',
    categorie: 'Financement',
    question: 'Quel est le coût d\'une formation SST ?',
    reponse: 'Tarifs moyens 2025-2026 : Formation initiale inter-entreprise : 150-350€ HT/personne (moyenne 240€). Formation initiale intra-entreprise : 1200-2000€ HT/groupe (moyenne 1400€). Recyclage MAC inter : 100-200€ HT/personne (moyenne 150€). Recyclage MAC intra : 700-1500€ HT/groupe (moyenne 1000€).',
    sources: ['Recherches marché 2025-2026'],
    motsClefs: ['prix', 'coût', 'tarif', 'combien']
  },
  
  // ============================================================================
  // CATÉGORIE : PRATIQUE
  // ============================================================================
  
  {
    id: 'faq-sst-prat-001',
    categorie: 'Pratique',
    question: 'Où trouver un organisme de formation SST habilité ?',
    reponse: 'La liste officielle des organismes habilités SST est disponible sur le site de l\'INRS : www.inrs.fr/services/formation/demultiplication.html. Vérifiez toujours l\'habilitation INRS/CARSAT et la certification Qualiopi pour les financements.',
    sources: ['INRS', 'Liste organismes habilités'],
    motsClefs: ['organisme', 'où', 'trouver', 'habilité', 'liste']
  },
  
  {
    id: 'faq-sst-prat-002',
    categorie: 'Pratique',
    question: 'Peut-on suivre la formation SST à distance (e-learning) ?',
    reponse: 'Non, la formation SST ne peut PAS se faire entièrement à distance. Les gestes de premiers secours nécessitent obligatoirement de la pratique en présentiel avec mannequins, DAE et mises en situation. Seules quelques parties théoriques très limitées pourraient être en distanciel selon les organismes.',
    sources: ['Document référence INRS', 'Pratique pédagogique'],
    motsClefs: ['distance', 'e-learning', 'en ligne', 'distanciel', 'visio']
  },
  
  {
    id: 'faq-sst-prat-003',
    categorie: 'Pratique',
    question: 'Le temps de formation SST est-il payé par l\'employeur ?',
    reponse: 'Oui, le temps consacré à la formation SST est considéré comme du temps de travail effectif et doit être rémunéré par l\'employeur. Les frais de formation sont également à la charge de l\'employeur (obligation légale de sécurité).',
    sources: ['Code du travail', 'Obligation employeur'],
    motsClefs: ['payé', 'rémunéré', 'temps travail', 'employeur']
  },
  
  {
    id: 'faq-sst-prat-004',
    categorie: 'Pratique',
    question: 'Faut-il un matériel spécifique en entreprise après la formation SST ?',
    reponse: 'Oui, l\'entreprise doit mettre à disposition : une trousse de premiers secours adaptée aux risques (article R4224-14 Code du travail), si possible un Défibrillateur Automatisé Externe (DAE), un local ou espace adapté pour les soins, les numéros d\'urgence affichés.',
    sources: ['Code du travail R4224-14', 'Recommandations INRS'],
    motsClefs: ['matériel', 'trousse', 'DAE', 'défibrillateur', 'entreprise']
  },
  
  {
    id: 'faq-sst-prat-005',
    categorie: 'Pratique',
    question: 'Le SST peut-il refuser d\'intervenir ?',
    reponse: 'Non, tout salarié a une obligation légale de porter assistance à une personne en danger (article 223-6 du Code pénal : non-assistance à personne en danger). Le SST formé a un devoir moral et professionnel d\'intervenir dans la limite de ses compétences et sans se mettre en danger.',
    sources: ['Code pénal 223-6', 'Éthique SST'],
    motsClefs: ['refuser', 'obligation', 'intervenir', 'devoir']
  }
];

// Export par défaut
export default FAQ;