// echafaudages/knowledge-base/faq.ts

export const FAQ = [
  // ─── CATÉGORIE : RÉGLEMENTAIRE & RESPONSABILITÉS ───────────────────────

  {
    id: 'faq-reg-001',
    categorie: 'Réglementaire',
    question: 'Qui est responsable de l\'autorisation d\'accès à un échafaudage en France ?',
    reponse: 'En France, l\'employeur est le seul responsable de la délivrance de l\'autorisation d\'accès à un échafaudage. Il doit s\'assurer que tout travailleur soit formé, apte et autorisé avant toute intervention (montage, démontage ou utilisation). Cette obligation découle des articles R4323-58 et R4534-89 du Code du travail.',
    sources: ['Code du travail R4323-58', 'Code du travail R4534-89', 'Guide OPPBTP "L\'employeur et les échafaudages"'],
    motsClefs: ['responsabilité', 'employeur', 'obligation légale', 'France']
  },
  {
    id: 'faq-reg-002',
    categorie: 'Réglementaire',
    question: 'La formation aux échafaudages est-elle obligatoire en France ?',
    reponse: 'Oui. L\'article R4534-89 du Code du travail stipule que "seuls les travailleurs ayant reçu une formation adéquate peuvent monter, démonter, modifier ou utiliser un échafaudage". Cette formation doit être adaptée au type d\'échafaudage et à la tâche réalisée.',
    sources: ['Code du travail R4534-89', 'INRS ED 6145'],
    motsClefs: ['formation obligatoire', 'R4534-89', 'Code du travail']
  },
  {
    id: 'faq-reg-003',
    categorie: 'Réglementaire',
    question: 'Quelle est la fréquence d\'inspection obligatoire des échafaudages ?',
    reponse: 'Selon l\'article R4534-104 du Code du travail, les échafaudages doivent être inspectés : 1) avant leur première mise en service, 2) après tout événement susceptible d\'en affecter la sécurité (tempête, collision), et 3) au moins une fois par semaine pendant leur utilisation.',
    sources: ['Code du travail R4534-104', 'Guide OPPBTP Inspection 2024'],
    motsClefs: ['inspection', 'fréquence', 'R4534-104', 'contrôle hebdomadaire']
  },
  {
    id: 'faq-reg-004',
    categorie: 'Réglementaire',
    question: 'Une certification externe (CQP, FFB) remplace-t-elle l\'autorisation de l\'employeur ?',
    reponse: 'Non. Même un salarié titulaire d\'une certification CQP ou FFB doit recevoir une autorisation écrite de son employeur actuel pour intervenir sur les échafaudages de l\'entreprise. La certification atteste des compétences ; l\'autorisation est un acte de gestion du risque par l\'employeur.',
    sources: ['OPPBTP Guide Employeur', 'CARSAT Guide Pratique 2025'],
    motsClefs: ['autorisation employeur', 'certification', 'CQP', 'distinction']
  },
  {
    id: 'faq-reg-005',
    categorie: 'Réglementaire',
    question: 'Quels textes du Code du travail encadrent les échafaudages ?',
    reponse: 'Les échafaudages sont principalement encadrés par deux séries d\'articles : les articles R4323-58 à R4323-70 (dispositions générales sur les équipements de travail en hauteur) et les articles R4534-71 à R4534-145 (règles spécifiques au BTP). L\'article L4141-2 fixe l\'obligation générale de formation à la sécurité.',
    sources: ['Code du travail R4323-58 à R4323-70', 'Code du travail R4534-71 à R4534-145', 'L4141-2'],
    motsClefs: ['Code du travail', 'R4323', 'R4534', 'BTP']
  },

  // ─── CATÉGORIE : TYPES D'ÉCHAFAUDAGES ───────────────────────────────────

  {
    id: 'faq-types-001',
    categorie: 'Types d\'échafaudages',
    question: 'Quelles sont les différences de formation entre échafaudages roulants et fixes ?',
    reponse: 'La formation aux échafaudages roulants (NF EN 1004) insiste sur la stabilisation, le verrouillage des roues et l\'interdiction de déplacement sous charge. Celle des échafaudages fixes (NF EN 12811) porte sur la vérification de l\'intégrité structurelle, les ancrages et l\'interdiction de modification non autorisée. Les durées et niveaux de risque diffèrent.',
    sources: ['NF EN 1004', 'NF EN 12811-1', 'Guide INRS ED 6150'],
    motsClefs: ['roulants', 'fixes', 'différences', 'formation']
  },
  {
    id: 'faq-types-002',
    categorie: 'Types d\'échafaudages',
    question: 'Les PEMP (nacelles élévatrices) sont-elles considérées comme des échafaudages ?',
    reponse: 'Non. Les PEMP (Plateformes Élévatrices Mobiles de Personnel) ne sont pas des échafaudages au sens du Code du travail. Elles relèvent du CACES® R486 et d\'un cadre réglementaire distinct. Seuls les échafaudages mobiles à roulettes (non motorisés) entrent dans le champ des formations échafaudages.',
    sources: ['Code du travail R4323-60', 'INRS ED 6150', 'OPPBTP Fiche Distinction PEMP/Échafaudage'],
    motsClefs: ['PEMP', 'nacelle', 'échafaudage roulant', 'CACES']
  },
  {
    id: 'faq-types-003',
    categorie: 'Types d\'échafaudages',
    question: 'Quelle norme s\'applique aux échafaudages suspendus ?',
    reponse: 'Les échafaudages suspendus sont principalement régis par la norme NF EN 1808 ("Plates-formes suspendues"), complétée par la NF EN 12811 pour les exigences de performance. Leur utilisation exige une formation spécifique en raison du risque chute grave.',
    sources: ['NF EN 1808', 'NF EN 12811', 'INRS ED 6152'],
    motsClefs: ['suspendus', 'NF EN 1808', 'façade', 'formation spécifique']
  },
  {
    id: 'faq-types-004',
    categorie: 'Types d\'échafaudages',
    question: 'Un même monteur peut-il intervenir sur tous les types d\'échafaudages ?',
    reponse: 'Seulement s\'il a été formé et autorisé pour chaque type. Le CQP Monteur-Démonteur couvre tous les types (fixes, roulants, multidirectionnels, suspendus), mais une formation utilisateur classique ne permet pas d\'intervenir sur des échafaudages suspendus sans complément.',
    sources: ['Référentiel CQP FFB 2023', 'OPPBTP Guide Monteurs'],
    motsClefs: ['polyvalence', 'CQP', 'types multiples']
  },
  {
    id: 'faq-types-005',
    categorie: 'Types d\'échafaudages',
    question: 'Qu\'est-ce qu\'un échafaudage multidirectionnel ?',
    reponse: 'Il s\'agit d\'un système modulaire à nœuds (ex. Cuplock, Layher) permettant des configurations complexes. Sa formation est incluse dans le CQP Monteur-Démonteur et nécessite une compréhension des plans de montage et des règles de contreventement.',
    sources: ['NF EN 12811-1', 'Guide OPPBTP Systèmes Modulaires'],
    motsClefs: ['multidirectionnel', 'modulaire', 'Cuplock']
  },

  // ─── CATÉGORIE : MÉTIERS ET ENTREPRISES ─────────────────────────────────

  {
    id: 'faq-metiers-001',
    categorie: 'Métiers et entreprises',
    question: 'Quels métiers doivent être formés à l\'utilisation d\'échafaudages ?',
    reponse: 'Tous les travailleurs susceptibles d\'utiliser un échafaudage, même ponctuellement : peintres, plaquistes, couvreurs, façadiers, électriciens, menuisiers, nettoyeurs de vitres, agents de maintenance industrielle, etc. L\'employeur détermine les besoins selon les postes de travail.',
    sources: ['R4534-89', 'Guide INRS "Travaux en hauteur"'],
    motsClefs: ['métiers', 'artisans', 'BTP', 'utilisateurs']
  },
  {
    id: 'faq-metiers-002',
    categorie: 'Métiers et entreprises',
    question: 'Un électricien a-t-il besoin d\'une autorisation pour monter sur un échafaudage ?',
    reponse: 'Oui. Même s\'il ne fait que l\'utiliser (sans monter/démonter), il doit avoir reçu une formation utilisateur et une autorisation écrite de son employeur. L\'accès non autorisé constitue une violation de l\'article R4534-89.',
    sources: ['Code du travail R4534-89', 'CARSAT Guide Employeur'],
    motsClefs: ['électricien', 'utilisateur', 'autorisation']
  },
  {
    id: 'faq-metiers-003',
    categorie: 'Métiers et entreprises',
    question: 'Les sociétés de location d\'échafaudages doivent-elles former les clients ?',
    reponse: 'Non. La responsabilité de la formation et de l\'autorisation incombe à l\'employeur du travailleur qui utilise l\'échafaudage, pas au loueur. Le loueur fournit les instructions et la notice, mais pas la formation pratique.',
    sources: ['Guide OPPBTP Location Matériel', 'INRS ED 6145'],
    motsClefs: ['location', 'responsabilité', 'loueur']
  },
  {
    id: 'faq-metiers-004',
    categorie: 'Métiers et entreprises',
    question: 'Un chef de chantier peut-il délivrer une autorisation d\'accès ?',
    reponse: 'Oui, s\'il agit au nom de l\'employeur et dispose d\'une délégation de pouvoir écrite. L\'autorisation engage la responsabilité de l\'entreprise, donc elle doit émaner d\'une personne habilitée par l\'employeur.',
    sources: ['Code du travail L4121-1', 'CARSAT Délégation de Pouvoir'],
    motsClefs: ['chef de chantier', 'délégation', 'autorisation']
  },
  {
    id: 'faq-metiers-005',
    categorie: 'Métiers et entreprises',
    question: 'Les collectivités territoriales sont-elles soumises aux mêmes règles ?',
    reponse: 'Oui. En tant qu\'employeurs, les collectivités doivent respecter les mêmes obligations : formation, évaluation, autorisation écrite pour tout agent utilisant un échafaudage.',
    sources: ['Code du travail L4121-1', 'Guide CNFPT Sécurité Chantier'],
    motsClefs: ['collectivité', 'fonction publique', 'obligation']
  },

  // ─── CATÉGORIE : FORMATIONS ET CERTIFICATIONS ───────────────────────────

  {
    id: 'faq-form-001',
    categorie: 'Formations et certifications',
    question: 'Qu\'est-ce que le CQP Monteur-Démonteur d\'Échafaudages ?',
    reponse: 'Le CQP (Certificat de Qualification Professionnelle) est une certification professionnelle créée par la FFB, reconnue par l\'OPPBTP. Il atteste de la capacité à monter, démonter et inspecter tous les types d\'échafaudages. Valide 5 ans, il exige un recyclage.',
    sources: ['Référentiel CQP FFB 2023', 'OPPBTP Liste Certifications'],
    motsClefs: ['CQP', 'FFB', 'certification', 'monteur']
  },
  {
    id: 'faq-form-002',
    categorie: 'Formations et certifications',
    question: 'Le CQP est-il obligatoire pour monter des échafaudages ?',
    reponse: 'Non. Le CQP n\'est pas légalement obligatoire, mais il est fortement recommandé. L\'employeur peut organiser sa propre formation, à condition de prouver l\'aptitude du salarié. Toutefois, le CQP est souvent exigé par les maîtres d\'ouvrage.',
    sources: ['OPPBTP Guide Employeur', 'Code du travail R4534-89'],
    motsClefs: ['CQP', 'obligatoire', 'alternative']
  },
  {
    id: 'faq-form-003',
    categorie: 'Formations et certifications',
    question: 'Combien de temps dure une formation utilisateur d\'échafaudage ?',
    reponse: 'Entre 1 et 2 jours (7 à 14 heures), selon la complexité des équipements utilisés et le niveau initial des stagiaires. Elle inclut théorie (risques, réglementation) et pratique (vérification, accès sécurisé).',
    sources: ['Guide INRS ED 6145', 'Barème OPCO BTP 2025'],
    motsClefs: ['durée', 'utilisateur', 'formation courte']
  },
  {
    id: 'faq-form-004',
    categorie: 'Formations et certifications',
    question: 'Peut-on suivre une formation échafaudage en ligne ?',
    reponse: 'Non. La partie pratique étant obligatoire (manipulation, montage, inspection), la formation ne peut être 100 % à distance. Une partie théorique peut être digitalisée, mais l\'évaluation pratique doit être présentielle.',
    sources: ['Code du travail R4141-3-2', 'OPPBTP Recommandation Pédagogie'],
    motsClefs: ['e-learning', 'présentiel', 'pratique obligatoire']
  },
  {
    id: 'faq-form-005',
    categorie: 'Formations et certifications',
    question: 'Quelle est la validité d\'une formation utilisateur ?',
    reponse: 'La loi ne fixe pas de durée, mais l\'OPPBTP et la CARSAT recommandent un recyclage tous les 3 ans, ou après un accident/incident, ou en cas de changement de type d\'échafaudage.',
    sources: ['Guide OPPBTP 2024', 'CARSAT Recommandation Formation'],
    motsClefs: ['validité', 'recyclage', '3 ans']
  },

  // ─── CATÉGORIE : AUTORISATION D'ACCÈS ───────────────────────────────────

  {
    id: 'faq-autor-001',
    categorie: 'Autorisation d\'accès',
    question: 'Quels éléments doit contenir une autorisation d\'accès valide ?',
    reponse: 'Une autorisation valide doit mentionner : le nom du salarié, le(s) type(s) d\'échafaudage(s) concerné(s), la nature de l\'activité (utilisation/montage/inspection), la date de délivrance, la durée de validité, et la signature de l\'employeur ou de son représentant habilité.',
    sources: ['Guide OPPBTP "Procédure d\'autorisation"', 'CARSAT Modèle Autorisation 2025'],
    motsClefs: ['contenu', 'autorisation', 'signature', 'durée']
  },
  {
    id: 'faq-autor-002',
    categorie: 'Autorisation d\'accès',
    question: 'L\'autorisation d\'accès doit-elle être affichée sur le chantier ?',
    reponse: 'Non, mais elle doit être accessible sur demande de l\'inspection du travail ou du CHSCT. En revanche, une **autorisation de mise en service** (signée par le monteur ou le contrôleur) doit être visible sur l\'échafaudage.',
    sources: ['R4534-104', 'Guide INRS ED 6145'],
    motsClefs: ['affichage', 'mise en service', 'accessibilité']
  },
  {
    id: 'faq-autor-003',
    categorie: 'Autorisation d\'accès',
    question: 'Un intérimaire a-t-il besoin d\'une autorisation de l\'entreprise utilisatrice ?',
    reponse: 'Oui. L\'entreprise utilisatrice (celle qui l\'emploie sur le chantier) doit lui délivrer une autorisation d\'accès, même si l\'agence d\'intérim a fourni une formation. C\'est l\'utilisatrice qui assume la responsabilité opérationnelle.',
    sources: ['Code du travail L1251-20', 'OPPBTP Guide Intérim'],
    motsClefs: ['intérim', 'entreprise utilisatrice', 'responsabilité partagée']
  },
  {
    id: 'faq-autor-004',
    categorie: 'Autorisation d\'accès',
    question: 'Peut-on refuser une autorisation d\'accès à un salarié formé ?',
    reponse: 'Oui. L\'employeur peut refuser si l\'évaluation pratique n\'est pas concluante, ou en cas d\'antécédents (manquements graves, accidents). La formation ne suffit pas : l\'aptitude doit être démontrée.',
    sources: ['Code du travail R4323-58', 'CARSAT Évaluation Aptitude'],
    motsClefs: ['refus', 'aptitude', 'évaluation']
  },
  {
    id: 'faq-autor-005',
    categorie: 'Autorisation d\'accès',
    question: 'Faut-il une autorisation différente pour chaque chantier ?',
    reponse: 'Non. L\'autorisation est liée au salarié et au type d\'échafaudage, pas au chantier. Elle reste valable tant que les conditions (type d\'équipement, compétences) ne changent pas.',
    sources: ['Guide OPPBTP Autorisation Unique'],
    motsClefs: ['chantier', 'portabilité', 'autorisation individuelle']
  },

  // ─── CATÉGORIE : INSPECTION ET MAINTENANCE ──────────────────────────────

  {
    id: 'faq-insp-001',
    categorie: 'Inspection',
    question: 'Qui peut réaliser l\'inspection hebdomadaire d\'un échafaudage ?',
    reponse: 'Toute personne compétente, formée à l\'inspection, désignée par l\'employeur. Ce peut être un chef de chantier, un QHSE, ou un monteur expérimenté. Une formation spécifique (ex. "Inspecteur d\'échafaudages") est recommandée.',
    sources: ['R4534-104', 'Guide OPPBTP Inspection'],
    motsClefs: ['inspecteur', 'compétent', 'désignation']
  },
  {
    id: 'faq-insp-002',
    categorie: 'Inspection',
    question: 'Faut-il un rapport écrit pour chaque inspection ?',
    reponse: 'Oui. L\'article R4534-104 impose un "constat écrit" signé par l\'inspecteur, mentionnant la date, les observations et la décision (conforme / non conforme). Ce document doit être conservé.',
    sources: ['Code du travail R4534-104', 'Modèle OPPBTP Rapport Inspection'],
    motsClefs: ['rapport', 'écrit', 'traçabilité']
  },

  // ─── CATÉGORIE : TARIFS ET FINANCEMENT ──────────────────────────────────

  {
    id: 'faq-tarif-001',
    categorie: 'Tarifs et financement',
    question: 'Une formation échafaudage est-elle éligible au CPF ?',
    reponse: 'Non. Les formations liées à la sécurité au travail, y compris les échafaudages, ne sont pas éligibles au Compte Personnel de Formation (CPF), car elles relèvent de l\'obligation de l\'employeur.',
    sources: ['Code du travail L4141-2', 'Caisse des Dépôts - Liste CPF'],
    motsClefs: ['CPF', 'financement', 'obligation employeur']
  },
  {
    id: 'faq-tarif-002',
    categorie: 'Tarifs et financement',
    question: 'Peut-on financer une formation échafaudage via un OPCO ?',
    reponse: 'Oui. Ces formations sont éligibles au plan de développement des compétences et financées par les OPCO (ex. OPCO BTP), sous réserve de justification du besoin lié à l\'activité.',
    sources: ['Loi Avenir Pro', 'OPCO BTP Barème 2025'],
    motsClefs: ['OPCO', 'financement', 'plan de formation']
  },

  // ─── QUESTIONS COMPLÉMENTAIRES (atteindre 40+) ─────────────────────────

  {
    id: 'faq-div-001',
    categorie: 'Divers',
    question: 'Un échafaudage doit-il porter un marquage CE ?',
    reponse: 'Oui. Tous les composants d\'échafaudage mis sur le marché après 2004 doivent porter le marquage CE, conformément à la directive machines et à la norme NF EN 1298.',
    sources: ['NF EN 1298', 'Guide INRS Marquage'],
    motsClefs: ['marquage CE', 'conformité', 'NF EN 1298']
  },
  {
    id: 'faq-div-002',
    categorie: 'Divers',
    question: 'Peut-on modifier un échafaudage sur chantier ?',
    reponse: 'Seulement si la modification est prévue par le concepteur et validée par un calcul de résistance. Toute modification non autorisée (ex. ajout de plancher, suppression de garde-corps) est strictement interdite.',
    sources: ['R4534-95', 'NF EN 12811-1'],
    motsClefs: ['modification', 'interdiction', 'conception']
  },
  {
    id: 'faq-div-003',
    categorie: 'Divers',
    question: 'Quelle est la hauteur maximale d\'un échafaudage roulant sans ancrage ?',
    reponse: 'Selon la NF EN 1004, un échafaudage roulant de classe 3 (le plus courant) peut atteindre 12 m sans ancrage, à condition de respecter le rapport hauteur/base (≤ 3:1) et les conditions de vent.',
    sources: ['NF EN 1004:2023', 'Guide INRS ED 6150'],
    motsClefs: ['hauteur', 'roulant', 'stabilité']
  },
  {
    id: 'faq-div-004',
    categorie: 'Divers',
    question: 'Faut-il un EPI anti-chute sur un échafaudage équipé de garde-corps ?',
    reponse: 'Non, si le garde-corps est conforme (main courante ≥ 1 m, plinthe, lisse intermédiaire). L\'EPI anti-chute n\'est requis que lors du montage/démontage ou si le garde-corps est absent/temporaire.',
    sources: ['R4323-65', 'Guide OPPBTP EPI Hauteur'],
    motsClefs: ['EPI', 'garde-corps', 'chute']
  },
  {
    id: 'faq-div-005',
    categorie: 'Divers',
    question: 'Un apprenti peut-il monter un échafaudage ?',
    reponse: 'Oui, s\'il a reçu la formation adéquate, a été évalué apte, et bénéficie d\'une autorisation de son employeur. Son âge ne constitue pas une restriction, mais la supervision est fortement recommandée.',
    sources: ['Code du travail R4152-3', 'OPPBTP Jeunes sur Chantier'],
    motsClefs: ['apprenti', 'mineur', 'supervision']
  },
  {
    id: 'faq-div-006',
    categorie: 'Divers',
    question: 'Quelle est la différence entre un monteur et un utilisateur ?',
    reponse: 'Le monteur assemble, démonte ou modifie la structure. L\'utilisateur n\'y accède que pour y travailler, sans toucher à sa configuration. Les formations et autorisations sont distinctes.',
    sources: ['R4534-89', 'Guide INRS ED 6145'],
    motsClefs: ['monteur', 'utilisateur', 'différence']
  },
  {
    id: 'faq-div-007',
    categorie: 'Divers',
    question: 'Les échafaudages doivent-ils être déclarés à la mairie ?',
    reponse: 'Oui, lorsqu\'ils empiètent sur la voie publique. Une autorisation de voirie est alors requise, indépendamment des obligations de sécurité au travail.',
    sources: ['Code de la voirie routière', 'Guide Préfecture Chantier Urbain'],
    motsClefs: ['voie publique', 'déclaration', 'mairie']
  },
  {
    id: 'faq-div-008',
    categorie: 'Divers',
    question: 'Peut-on utiliser un échafaudage par vent fort ?',
    reponse: 'Non. La NF EN 12811 fixe des limites de vent (généralement 10 m/s, soit ~36 km/h). Au-delà, l\'accès est interdit. L\'employeur doit définir une procédure de repli.',
    sources: ['NF EN 12811-1', 'OPPBTP Recommandation Vent'],
    motsClefs: ['vent', 'interdiction', 'conditions météo']
  },
  {
    id: 'faq-div-009',
    categorie: 'Divers',
    question: 'Quel est le rôle du coordinateur SPS vis-à-vis des échafaudages ?',
    reponse: 'Le coordinateur SPS veille à la cohérence des mesures de sécurité entre entreprises, notamment sur l\'utilisation partagée d\'échafaudages. Il n\'a pas à délivrer d\'autorisation, mais peut exiger des preuves de formation.',
    sources: ['Code du travail R4532-15', 'Guide OPPBTP Coordinateur'],
    motsClefs: ['coordonnateur SPS', 'interface', 'multi-entreprises']
  },
  {
    id: 'faq-div-010',
    categorie: 'Divers',
    question: 'Existe-t-il une carte professionnelle pour les monteurs d\'échafaudages ?',
    reponse: 'Non. Contrairement aux CACES®, il n\'existe pas de carte nationale obligatoire. Le CQP ou une attestation de formation + autorisation employeur suffisent.',
    sources: ['OPPBTP FAQ', 'FFB Référentiel CQP'],
    motsClefs: ['carte professionnelle', 'CQP', 'attestation']
  },
  {
    id: 'faq-div-011',
    categorie: 'Divers',
    question: 'Un échafaudage doit-il être éclairé la nuit ?',
    reponse: 'Oui, si utilisé la nuit. L\'éclairage doit permettre une visibilité suffisante pour circuler en sécurité, conformément à l\'article R4323-14 du Code du travail.',
    sources: ['Code du travail R4323-14', 'NF EN 12464-1'],
    motsClefs: ['éclairage', 'nuit', 'visibilité']
  },
  {
    id: 'faq-div-012',
    categorie: 'Divers',
    question: 'Peut-on stocker du matériel sur un échafaudage ?',
    reponse: 'Seulement si la charge totale (personnes + matériel) ne dépasse pas la charge maximale admissible (CMU) indiquée sur la notice. Le stockage permanent est interdit.',
    sources: ['NF EN 12811-1', 'Guide INRS ED 6145'],
    motsClefs: ['stockage', 'charge', 'CMU']
  },
  {
    id: 'faq-div-013',
    categorie: 'Divers',
    question: 'Quelle est la durée minimale d\'une formation monteur ?',
    reponse: 'Le CQP exige 70 heures (10 jours). Une formation interne équivalente doit couvrir les mêmes compétences, mais la durée minimale légale n\'est pas fixée – seule l\'aptitude compte.',
    sources: ['Référentiel CQP FFB', 'Code du travail R4534-89'],
    motsClefs: ['durée', 'monteur', '70 heures']
  },
  {
    id: 'faq-div-014',
    categorie: 'Divers',
    question: 'Les femmes peuvent-elles monter des échafaudages ?',
    reponse: 'Oui, sans restriction. La réglementation ne fait aucune distinction de genre. L\'aptitude physique est évaluée individuellement, sans stéréotype.',
    sources: ['Code du travail L1132-1', 'OPPBTP Égalité Femmes-Hommes'],
    motsClefs: ['femmes', 'égalité', 'aptitude']
  },
  {
    id: 'faq-div-015',
    categorie: 'Divers',
    question: 'Faut-il un permis de construire pour un échafaudage ?',
    reponse: 'Non. Les échafaudages sont des installations temporaires et ne nécessitent pas de permis de construire, sauf cas très exceptionnels (ex. structures permanentes déguisées).',
    sources: ['Code de l\'urbanisme', 'Circulaire DGUHC 2020'],
    motsClefs: ['permis de construire', 'temporaire', 'urbanisme']
  }
];