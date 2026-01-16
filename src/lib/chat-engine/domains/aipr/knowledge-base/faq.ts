// 📚 FAQ - AIPR (Autorisation d'Intervention à Proximité des Réseaux)
// Questions exhaustives avec IDs uniques et catégories
// Sources : Prévention BTP, CAPEB, MTE, SOFIS, CEPIM, sites officiels

export const FAQ = [
  
  // ========================================
  // CATÉGORIE: RÉGLEMENTAIRE ET OBLIGATIONS
  // ========================================
  
  {
    id: 'faq-aipr-reg-001',
    categorie: 'Réglementaire',
    question: 'L\'AIPR est-elle obligatoire ? Depuis quand ?',
    reponse: 'Oui, l\'AIPR est OBLIGATOIRE depuis le 1er janvier 2018 pour toutes les entreprises du BTP et secteurs connexes. Tout personnel intervenant à proximité de réseaux (aériens, enterrés ou subaquatiques) doit posséder une AIPR. L\'objectif : améliorer et s\'assurer des compétences des personnels pour réduire les 16 000 endommagements annuels de réseaux en France.',
    sources: ['Arrêté 22 décembre 2015', 'Code environnement L.554-1', 'Prévention BTP'],
    motsClefs: ['obligatoire', '2018', 'obligation', 'date', 'entrée vigueur']
  },
  
  {
    id: 'faq-aipr-reg-002',
    categorie: 'Réglementaire',
    question: 'Qui délivre l\'AIPR ?',
    reponse: 'L\'AIPR est TOUJOURS délivrée par l\'EMPLOYEUR, jamais par l\'organisme de formation. Le processus : 1) Le salarié suit une formation et réussit le QCM officiel, 2) L\'organisme délivre une attestation de compétences, 3) L\'employeur délivre l\'AIPR sur la base de cette attestation. L\'employeur utilise le formulaire CERFA 15465*02.',
    sources: ['Arrêté 22/12/2015', 'Prévention BTP', 'CERFA 15465*02'],
    motsClefs: ['délivrance', 'employeur', 'qui délivre', 'CERFA', 'attestation']
  },
  
  {
    id: 'faq-aipr-reg-003',
    categorie: 'Réglementaire',
    question: 'Quelle est la durée de validité de l\'AIPR ?',
    reponse: 'L\'AIPR a une validité de 5 ans maximum. Exception : si l\'AIPR est adossée au CACES R482 (Engins de chantier) avec option IPR, la validité peut être de 10 ans (durée du CACES R482). Après expiration, un nouveau passage du QCM est obligatoire pour renouveler l\'attestation de compétences.',
    sources: ['Arrêté 22/12/2015', 'CACES R482', 'SOFIS'],
    motsClefs: ['validité', 'durée', '5 ans', '10 ans', 'CACES', 'expiration']
  },
  
  {
    id: 'faq-aipr-reg-004',
    categorie: 'Réglementaire',
    question: 'Quelles sont les sanctions en cas d\'absence d\'AIPR ?',
    reponse: 'Les sanctions sont sévères : 1) Amende de 1 500 € pour l\'employeur, 2) En cas de récidive : amende doublée, 3) Arrêt immédiat du chantier par l\'inspection du travail, 4) Engagement de la responsabilité civile et pénale en cas d\'accident, 5) Refus d\'accès au chantier pour le salarié non habilité. Les maîtres d\'ouvrage peuvent exiger l\'AIPR avant contractualisation.',
    sources: ['Code environnement R.554', 'Prévention BTP'],
    motsClefs: ['sanctions', 'amende', '1500 euros', 'pénalité', 'arrêt chantier']
  },
  
  {
    id: 'faq-aipr-reg-005',
    categorie: 'Réglementaire',
    question: 'L\'AIPR est-elle valable dans une autre entreprise ?',
    reponse: 'NON. Comme l\'habilitation électrique, l\'AIPR est strictement liée à l\'employeur qui l\'a délivrée. Si un salarié change d\'entreprise, le nouvel employeur doit lui délivrer une NOUVELLE AIPR. Par contre, l\'attestation de compétences (QCM réussi) reste valable 5 ans et peut être utilisée par le nouvel employeur pour délivrer l\'AIPR.',
    sources: ['Arrêté 22/12/2015', 'FAQ Prévention BTP'],
    motsClefs: ['changement entreprise', 'validité', 'transfert', 'mobilité', 'nouvel employeur']
  },
  
  {
    id: 'faq-aipr-reg-006',
    categorie: 'Réglementaire',
    question: 'Un intérimaire doit-il avoir une AIPR ?',
    reponse: 'Oui. Le travailleur intérimaire doit posséder l\'attestation de compétences AIPR (QCM réussi). C\'est l\'ENTREPRISE UTILISATRICE (où il effectue sa mission) qui délivre l\'AIPR, PAS l\'entreprise de travail temporaire. L\'entreprise utilisatrice vérifie l\'attestation de compétences avant de délivrer l\'autorisation.',
    sources: ['Droit du travail intérim', 'Prévention BTP'],
    motsClefs: ['intérimaire', 'ETT', 'entreprise utilisatrice', 'mission', 'temporaire']
  },
  
  {
    id: 'faq-aipr-reg-007',
    categorie: 'Réglementaire',
    question: 'Dois-je avoir mon titre AIPR sur moi pendant le travail ?',
    reponse: 'Oui. Le titulaire doit être porteur de son titre d\'AIPR pendant les heures de travail OU le conserver à portée et pouvoir le présenter sur demande (inspection du travail, maître d\'ouvrage, coordinateur SPS). Un format numérique (smartphone/tablette) est acceptable si accessible immédiatement.',
    sources: ['Bonnes pratiques chantier', 'Prévention BTP'],
    motsClefs: ['titre', 'porteur', 'présentation', 'contrôle', 'chantier']
  },
  
  // ========================================
  // CATÉGORIE: NIVEAUX ET DIFFÉRENCES
  // ========================================
  
  {
    id: 'faq-aipr-niv-001',
    categorie: 'Niveaux AIPR',
    question: 'Quels sont les 3 niveaux d\'AIPR ?',
    reponse: 'Il existe 3 niveaux d\'AIPR : 1) OPÉRATEUR : pour personnel intervenant directement sur chantier (conducteurs engins, terrassiers), 2) ENCADRANT : pour chefs de chantier, conducteurs de travaux (préparation et suivi chantier), 3) CONCEPTEUR : pour maîtres d\'œuvre, bureaux d\'études (préparation projets en amont). Chaque niveau supérieur inclut les prérogatives des niveaux inférieurs.',
    sources: ['Arrêté 22/12/2015', 'Prévention BTP'],
    motsClefs: ['3 niveaux', 'opérateur', 'encadrant', 'concepteur', 'différences']
  },
  
  {
    id: 'faq-aipr-niv-002',
    categorie: 'Niveaux AIPR',
    question: 'Un Encadrant peut-il conduire des engins ?',
    reponse: 'Oui. L\'AIPR Encadrant INCLUT automatiquement l\'AIPR Opérateur. Un titulaire Encadrant peut donc conduire des engins de chantier (sous réserve d\'avoir aussi le CACES correspondant et l\'autorisation de conduite de l\'employeur). De même, l\'AIPR Concepteur inclut Encadrant + Opérateur.',
    sources: ['Prévention BTP FAQ', 'SOFIS'],
    motsClefs: ['encadrant', 'opérateur', 'cumul', 'engins', 'conduite', 'inclusion']
  },
  
  {
    id: 'faq-aipr-niv-003',
    categorie: 'Niveaux AIPR',
    question: 'Combien de questions au QCM selon le niveau ?',
    reponse: 'OPÉRATEUR : 30 questions en 1 heure (60% requis = 18 bonnes réponses minimum). ENCADRANT : 40 questions en 1 heure (60% requis = 24 bonnes réponses). CONCEPTEUR : 40 questions en 1 heure (60% requis = 24 bonnes réponses). La base de questions est la même (255 questions officielles), mais la sélection et difficulté varient selon niveau.',
    sources: ['Arrêté 22/12/2015 Annexe 6', 'Plateforme MTE'],
    motsClefs: ['QCM', 'questions', '30', '40', 'nombre', 'durée']
  },
  
  {
    id: 'faq-aipr-niv-004',
    categorie: 'Niveaux AIPR',
    question: 'Puis-je passer directement l\'AIPR Concepteur ?',
    reponse: 'Oui, absolument. Vous pouvez passer directement le niveau Concepteur sans avoir eu Opérateur ou Encadrant avant. Si vous réussissez le QCM Concepteur, vous obtenez automatiquement TOUTES les prérogatives (Concepteur + Encadrant + Opérateur). C\'est stratégique pour personnel polyvalent ou évolution de carrière.',
    sources: ['Prévention BTP', 'Pratiques organismes formation'],
    motsClefs: ['direct', 'concepteur', 'sans passer', 'progression', 'stratégie']
  },
  
  // ========================================
  // CATÉGORIE: FORMATION ET EXAMEN
  // ========================================
  
  {
    id: 'faq-aipr-form-001',
    categorie: 'Formation et Examen',
    question: 'La formation AIPR est-elle obligatoire ou puis-je passer directement l\'examen ?',
    reponse: 'La formation n\'est PAS strictement obligatoire, mais FORTEMENT recommandée. Vous pouvez théoriquement passer directement l\'examen QCM dans un centre agréé. MAIS attention : le taux d\'échec sans formation est très élevé. Les 255 questions sont disponibles en libre accès sur le site du Ministère pour révision, mais une formation structure l\'apprentissage et augmente significativement les chances de réussite.',
    sources: ['Arrêté 22/12/2015', 'Retours centres examen'],
    motsClefs: ['formation obligatoire', 'sans formation', 'direct examen', 'révision']
  },
  
  {
    id: 'faq-aipr-form-002',
    categorie: 'Formation et Examen',
    question: 'Où sont disponibles les questions du QCM AIPR ?',
    reponse: 'Les 255 questions officielles sont disponibles GRATUITEMENT en libre accès sur le site du guichet unique : https://www.reseaux-et-canalisations.ineris.fr/ (rubrique AIPR / QCM). Vous pouvez les consulter, les télécharger et vous entraîner. Les questions de l\'examen sont tirées aléatoirement de cette base.',
    sources: ['Site INERIS guichet unique', 'MTE'],
    motsClefs: ['questions', 'QCM', 'entraînement', 'gratuit', 'site', 'INERIS']
  },
  
  {
    id: 'faq-aipr-form-003',
    categorie: 'Formation et Examen',
    question: 'Quelle est la durée de la formation AIPR ?',
    reponse: 'La formation dure 1 JOUR (7 heures) quel que soit le niveau (Opérateur, Encadrant ou Concepteur). Elle comprend : théorie, études de cas, entraînement QCM, passage examen. Le QCM dure 1 heure supplémentaire. Total : 1 journée complète. Certains organismes proposent formation le matin + examen l\'après-midi.',
    sources: ['SOFIS', 'CEPIM', 'Pratiques organismes'],
    motsClefs: ['durée', '1 jour', '7 heures', 'journée', 'programme']
  },
  
  {
    id: 'faq-aipr-form-004',
    categorie: 'Formation et Examen',
    question: 'Que se passe-t-il si je rate l\'examen AIPR ?',
    reponse: 'En cas d\'échec : 1) Vous ne recevez PAS l\'attestation de compétences, 2) Votre employeur ne peut PAS délivrer l\'AIPR, 3) Vous devez repasser l\'examen QCM (après révision des points faibles), 4) Certains organismes offrent un rattrapage gratuit ou à tarif réduit, 5) Pas de limite au nombre de tentatives. Le taux de réussite moyen avec formation est de 90-95%.',
    sources: ['Pratiques centres examen', 'SOFIS taux réussite'],
    motsClefs: ['échec', 'raté', 'rattrapage', 'repasser', 'seconde chance']
  },
  
  {
    id: 'faq-aipr-form-005',
    categorie: 'Formation et Examen',
    question: 'Puis-je passer l\'AIPR en ligne / e-learning ?',
    reponse: 'La FORMATION peut être partiellement en e-learning pour la partie théorique. Mais l\'EXAMEN QCM doit OBLIGATOIREMENT se dérouler dans un CENTRE D\'EXAMEN AGRÉÉ par le Ministère de la Transition Écologique, en présentiel, sur ordinateur sécurisé. Pas d\'examen à distance possible (pour garantir l\'authenticité).',
    sources: ['Arrêté 22/12/2015', 'Liste centres agréés MTE'],
    motsClefs: ['e-learning', 'distance', 'en ligne', 'présentiel', 'examen']
  },
  
  // ========================================
  // CATÉGORIE: MÉTIERS ET PUBLIC CONCERNÉ
  // ========================================
  
  {
    id: 'faq-aipr-met-001',
    categorie: 'Métiers concernés',
    question: 'Quels métiers nécessitent l\'AIPR Opérateur ?',
    reponse: 'TOUS les conducteurs d\'engins de chantier : pelle, tractopelle, bouteur, niveleuse, compacteur, foreuse, grue, nacelle, chariot élévateur. Aussi : terrassiers manuels, ouvriers VRD, canalisateurs, paysagistes, élagueurs, poseurs de clôtures, plombiers VRD. Sur TOUT chantier, TOUS les conducteurs d\'engins doivent avoir AIPR Opérateur.',
    sources: ['Arrêté 15/02/2012 Annexe 5-1', 'Prévention BTP'],
    motsClefs: ['métiers', 'opérateur', 'conducteur engin', 'qui est concerné', 'terrassier']
  },
  
  {
    id: 'faq-aipr-met-002',
    categorie: 'Métiers concernés',
    question: 'Un paysagiste doit-il avoir l\'AIPR ?',
    reponse: 'Oui. Les paysagistes sont concernés par l\'AIPR Opérateur dès qu\'ils interviennent à proximité de réseaux : plantation d\'arbres, pose de clôtures, travaux de terrassement pour aménagements paysagers. Même une opération simple comme planter un arbre peut toucher une canalisation. L\'AIPR garantit que le paysagiste connaît les procédures DT-DICT et les précautions.',
    sources: ['Article aipr-formations.com', 'CAPEB'],
    motsClefs: ['paysagiste', 'jardinier', 'espaces verts', 'plantation', 'arbres']
  },
  
  {
    id: 'faq-aipr-met-003',
    categorie: 'Métiers concernés',
    question: 'Les électriciens ont-ils besoin de l\'AIPR ?',
    reponse: 'Cela dépend : Pour travaux EXCLUSIVEMENT AÉRIENS (lignes électriques) sans impact sur réseaux souterrains : l\'HABILITATION ÉLECTRIQUE suffit (pas d\'AIPR obligatoire). Pour travaux avec terrassement ou impact possible sur réseaux enterrés : AIPR Opérateur obligatoire EN PLUS de l\'habilitation électrique. L\'AIPR n\'intervient pas en remplacement mais EN COMPLÉMENT de l\'habilitation électrique.',
    sources: ['Arrêté 22/12/2015 Article 1', 'FAQ Prévention BTP'],
    motsClefs: ['électricien', 'habilitation électrique', 'aérien', 'cumul', 'complémentaire']
  },
  
  {
    id: 'faq-aipr-met-004',
    categorie: 'Métiers concernés',
    question: 'Un chef d\'entreprise doit-il avoir l\'AIPR ?',
    reponse: 'Oui, idéalement l\'AIPR Concepteur. Pour chaque projet de travaux, au moins UNE personne de l\'entreprise (souvent le chef d\'entreprise ou son bras droit) doit être titulaire AIPR Concepteur. Exception : si l\'entreprise intervient EXCLUSIVEMENT en sous-traitance sans responsabilité de préparation projet, l\'AIPR Opérateur peut suffire pour les exécutants.',
    sources: ['CAPEB document', 'Prévention BTP'],
    motsClefs: ['chef entreprise', 'patron', 'dirigeant', 'gérant', 'concepteur']
  },
  
  // ========================================
  // CATÉGORIE: RÉSEAUX ET TRAVAUX
  // ========================================
  
  {
    id: 'faq-aipr-res-001',
    categorie: 'Réseaux et Travaux',
    question: 'Quels sont les réseaux concernés par l\'AIPR ?',
    reponse: 'TOUS les réseaux de transport et distribution : Électricité (BT et HT), Gaz naturel, Eau potable, Assainissement (eaux usées, pluviales), Télécommunications (fibre optique, cuivre), Éclairage public, Chauffage urbain, Hydrocarbures et produits chimiques, Réseaux ferroviaires, Autres fluides. Réseaux aériens, enterrés ET subaquatiques.',
    sources: ['Code environnement R.554-2', 'Arrêté 15/02/2012'],
    motsClefs: ['réseaux', 'types', 'gaz', 'électricité', 'eau', 'télécoms', 'quels réseaux']
  },
  
  {
    id: 'faq-aipr-res-002',
    categorie: 'Réseaux et Travaux',
    question: 'Qu\'est-ce que la DT et la DICT ?',
    reponse: 'DT = Déclaration de Travaux (ou Déclaration de projet de Travaux) : effectuée par le RESPONSABLE DE PROJET / MAÎTRE D\'OUVRAGE auprès du guichet unique, AVANT le projet, pour identifier exploitants réseaux présents. DICT = Déclaration d\'Intention de Commencement de Travaux : effectuée par l\'EXÉCUTANT DES TRAVAUX auprès exploitants, AVANT démarrage chantier. Délais réponse : 9 jours pour DT, 7 jours pour DICT (non dématérialisé : +2 jours).',
    sources: ['Arrêté 15/02/2012', 'Guichet unique'],
    motsClefs: ['DT', 'DICT', 'déclaration', 'travaux', 'guichet unique', 'procédure']
  },
  
  {
    id: 'faq-aipr-res-003',
    categorie: 'Réseaux et Travaux',
    question: 'Qu\'est-ce que le marquage-piquetage ?',
    reponse: 'Le marquage-piquetage est la MATÉRIALISATION AU SOL de l\'emplacement des réseaux enterrés par l\'exploitant AVANT le début des travaux. Fait après DT-DICT lors d\'une réunion préparatoire obligatoire. Marquage par couleurs normalisées : Rouge (électricité), Jaune (gaz), Bleu (eau potable), Marron (assainissement), Vert (télécoms), etc. Précise la position, profondeur, limites zones d\'incertitude. Obligatoire et à la charge de l\'exploitant.',
    sources: ['Arrêté 15/02/2012', 'Guide technique fascicule 2'],
    motsClefs: ['marquage', 'piquetage', 'couleurs', 'matérialisation', 'sol']
  },
  
  {
    id: 'faq-aipr-res-004',
    categorie: 'Réseaux et Travaux',
    question: 'Que faire en cas d\'endommagement d\'un réseau ?',
    reponse: 'Procédure IMPÉRATIVE : 1) ARRÊTER immédiatement les travaux et engins, 2) PROTÉGER la zone (balisage, éloignement public), 3) ALERTER secours si danger (18 pompiers / 112) + numéro urgence exploitant (gaz, électricité), 4) INFORMER exploitant réseau concerné, 5) INFORMER maître d\'ouvrage et encadrant chantier, 6) Établir CONSTAT CONTRADICTOIRE de dommage, 7) PAS DE REPRISE avant accord exploitant. Archives constat 2 ans minimum.',
    sources: ['Guide technique fascicule 2 §8', 'Arrêté 15/02/2012'],
    motsClefs: ['endommagement', 'dommage', 'accident', 'coupure', 'fuite', 'que faire']
  },
  
  {
    id: 'faq-aipr-res-005',
    categorie: 'Réseaux et Travaux',
    question: 'Qu\'est-ce qu\'un ATU (Avis de Travaux Urgents) ?',
    reponse: 'ATU = Avis de Travaux Urgents. Procédure simplifiée et accélérée pour travaux ne pouvant être différés (fuite gaz, coupure électricité, dégât des eaux, effondrement voirie). Délais réduits, déclaration simplifiée. MAIS l\'AIPR reste OBLIGATOIRE : sur chantier travaux urgents, TOUS les opérateurs intervenant en terrassement ou approche réseaux aériens doivent avoir AIPR Opérateur + au moins UN encadrant AIPR Encadrant.',
    sources: ['Arrêté 15/02/2012 Article 4', 'CERFA ATU'],
    motsClefs: ['ATU', 'urgence', 'travaux urgents', 'procédure', 'délais']
  },
  
  // ========================================
  // CATÉGORIE: CLASSES DE PRÉCISION
  // ========================================
  
  {
    id: 'faq-aipr-cla-001',
    categorie: 'Classes de précision',
    question: 'Qu\'est-ce que les classes de précision A, B, C ?',
    reponse: 'Les classes définissent l\'INCERTITUDE sur la position des réseaux enterrés : CLASSE A : incertitude ≤ 40 cm (réseaux rigides) ou ≤ 50 cm (réseaux flexibles) - Précision maximale. CLASSE B : incertitude entre Classe A et 1,5 mètre. CLASSE C : incertitude > 1,5 mètre OU exploitant ne peut indiquer classe. Plus la classe est bonne (A), moins il y a besoin d\'investigations complémentaires. Obligation progressive classe A pour réseaux sensibles (gaz, électricité) selon calendrier 2020-2026.',
    sources: ['Arrêté 15/02/2012 Article 1', 'Code environnement'],
    motsClefs: ['classe', 'précision', 'A', 'B', 'C', 'incertitude', 'cartographie']
  },
  
  {
    id: 'faq-aipr-cla-002',
    categorie: 'Classes de précision',
    question: 'Qu\'est-ce que les investigations complémentaires (IC) ?',
    reponse: 'Les investigations complémentaires (IC) sont des opérations de DÉTECTION PRÉCISE des réseaux enterrés réalisées par un prestataire CERTIFIÉ lorsque la cartographie fournie par l\'exploitant est insuffisante (classe B ou C). Techniques : détection électromagnétique, géoradar, acoustique. Obligatoires pour réseaux sensibles (gaz, électricité) si classe insuffisante. FINANCEMENT : pris en charge par l\'EXPLOITANT (depuis 1er janvier 2020), plus par maître d\'ouvrage.',
    sources: ['Arrêté 15/02/2012 Article 7', 'Décret 2018 modifications'],
    motsClefs: ['investigations complémentaires', 'IC', 'détection', 'prestataire', 'certifié']
  },
  
  // ========================================
  // CATÉGORIE: CACES ET AIPR
  // ========================================
  
  {
    id: 'faq-aipr-cac-001',
    categorie: 'CACES et AIPR',
    question: 'Le CACES R482 permet-il d\'obtenir l\'AIPR ?',
    reponse: 'Oui, MAIS seulement le CACES R482 (Engins de chantier) avec option IPR (Intervention Proximité Réseaux). Depuis 1er janvier 2020, si l\'attestation CACES R482 atteste réussite à l\'évaluation QCM AIPR du Ministère, elle vaut attestation de compétences AIPR pour 10 ans (durée CACES). Les autres CACES (R483, R486, R489, R490, etc.) ne permettent PAS d\'obtenir l\'AIPR directement.',
    sources: ['Arrêté 22/12/2015 modifié', 'CACES R482 référentiel', 'Prévention BTP'],
    motsClefs: ['CACES', 'R482', 'engins', 'IPR', 'option', '10 ans']
  },
  
  {
    id: 'faq-aipr-cac-002',
    categorie: 'CACES et AIPR',
    question: 'L\'AIPR remplace-t-elle le CACES ?',
    reponse: 'NON, absolument pas. L\'AIPR et le CACES sont COMPLÉMENTAIRES, pas interchangeables. CACES = compétence CONDUITE SÉCURISÉE de l\'engin. AIPR = compétence INTERVENTION PROXIMITÉ RÉSEAUX. Un conducteur d\'engin doit avoir : 1) CACES correspondant à l\'engin, 2) Autorisation de conduite de l\'employeur, 3) AIPR Opérateur si intervention proximité réseaux. Les 3 sont nécessaires.',
    sources: ['Réglementation conduite engins', 'Prévention BTP'],
    motsClefs: ['CACES', 'remplacement', 'complémentaire', 'différence', 'cumul']
  },
  
  // ========================================
  // CATÉGORIE: FINANCEMENT
  // ========================================
  
  {
    id: 'faq-aipr-fin-001',
    categorie: 'Financement',
    question: 'La formation AIPR est-elle éligible au CPF ?',
    reponse: 'NON. Les formations AIPR ne sont PAS éligibles au Compte Personnel de Formation (CPF). En revanche, elles sont éligibles au financement par les OPCO (Opérateurs de Compétences) et peuvent être intégrées au plan de développement des compétences de l\'entreprise. Contactez votre OPCO 3-4 semaines avant la formation pour monter le dossier.',
    sources: ['France Compétences', 'Pratiques OPCO'],
    motsClefs: ['CPF', 'financement', 'compte personnel', 'non éligible']
  },
  
  {
    id: 'faq-aipr-fin-002',
    categorie: 'Financement',
    question: 'Mon OPCO peut-il financer l\'AIPR ?',
    reponse: 'Oui. Les formations AIPR sont éligibles au financement OPCO. Faire la demande AVANT la formation auprès de votre OPCO (OPCO 2i, Constructys, AKTO, OCAPIAT, etc.). Délai instruction : 3-4 semaines. Taux prise en charge variable selon OPCO et taille entreprise (50% à 100%). Documents requis : devis, programme formation, convention.',
    sources: ['Pratiques OPCO', 'Organismes formation'],
    motsClefs: ['OPCO', 'financement', 'prise en charge', 'opérateur compétences']
  },
  
  // ========================================
  // CATÉGORIE: PRATIQUE CHANTIER
  // ========================================
  
  {
    id: 'faq-aipr-pra-001',
    categorie: 'Pratique chantier',
    question: 'Combien de personnes doivent avoir l\'AIPR sur un chantier ?',
    reponse: 'Obligations minimales : OPÉRATEUR : TOUS les conducteurs d\'engins sur le chantier. ENCADRANT : au minimum UN encadrant par chantier (présent ou joignable demi-journée). CONCEPTEUR : au minimum UN concepteur pour le projet (maître d\'ouvrage ou organisme mandaté). En pratique : plus il y a de titulaires AIPR, mieux c\'est pour la sécurité et la fluidité du chantier.',
    sources: ['Arrêté 22/12/2015', 'Prévention BTP'],
    motsClefs: ['combien', 'nombre', 'personnes', 'minimum', 'chantier']
  },
  
  {
    id: 'faq-aipr-pra-002',
    categorie: 'Pratique chantier',
    question: 'Où trouver le guichet unique pour les DT-DICT ?',
    reponse: 'Le guichet unique est accessible gratuitement sur : https://www.reseaux-et-canalisations.ineris.fr/ - Géré par l\'INERIS pour le compte de l\'État. Permet : consultation réseaux dans zone travaux, élaboration et envoi DT-DICT, réception récépissés exploitants, accès questions QCM AIPR, téléchargement guides techniques. Consultation OBLIGATOIRE avant tous travaux (sauf exceptions).',
    sources: ['Arrêté 22/12/2010', 'Site INERIS'],
    motsClefs: ['guichet unique', 'site', 'INERIS', 'téléservice', 'URL', 'où']
  },
  
  {
    id: 'faq-aipr-pra-003',
    categorie: 'Pratique chantier',
    question: 'Quelles précautions lors du terrassement en classe A ?',
    reponse: 'Même en classe A (précision maximale ≤50cm), précautions OBLIGATOIRES : 1) Respecter marquage-piquetage, 2) Terrassement MANUEL obligatoire dans bande ±40cm autour affleurant visible, 3) Utiliser outils à main non agressifs (pelle, pioche), 4) Sonder progressivement avant creuser, 5) Ne jamais foncer "en aveugle", 6) Arrêt immédiat si découverte réseau, 7) Signaler toute anomalie à encadrant. La classe A réduit le risque mais ne l\'élimine pas.',
    sources: ['Guide technique fascicule 2', 'Règles terrassement'],
    motsClefs: ['terrassement', 'précautions', 'classe A', 'manuel', 'règles']
  }
  
];

// Export par défaut
export default FAQ;