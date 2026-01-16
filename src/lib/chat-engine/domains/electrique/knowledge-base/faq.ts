// 📚 FAQ - HABILITATIONS ÉLECTRIQUES
// 60+ questions exhaustives avec IDs uniques et catégories
// Sources : INRS, NF C 18-510, organismes formation, pratiques terrain

export const FAQ = [
  
  // ========================================
  // CATÉGORIE: RÉGLEMENTAIRE ET OBLIGATIONS
  // ========================================
  
  {
    id: 'faq-reg-001',
    categorie: 'Réglementaire',
    question: 'Quelle est la durée de validité d\'une habilitation électrique ?',
    reponse: 'La norme NF C 18-510 ne fixe pas de durée de validité réglementaire obligatoire. Cependant, il est fortement recommandé de recycler les habilitations tous les 3 ans maximum. L\'employeur doit vérifier annuellement le maintien des compétences de ses salariés habilités. Pour les habilitations TST (Travaux Sous Tension), la validité est limitée à 1 an.',
    sources: ['NF C 18-510 §5.5', 'INRS ED 6127 p.37', 'Code du travail R4544-10'],
    motsClefs: ['validité', 'durée', '3 ans', 'recyclage', 'TST']
  },
  
  {
    id: 'faq-reg-002',
    categorie: 'Réglementaire',
    question: 'Qui délivre l\'habilitation électrique ?',
    reponse: 'L\'habilitation électrique est TOUJOURS délivrée par l\'employeur, jamais par l\'organisme de formation. Le formateur délivre uniquement un "avis après formation" qui recommande ou non l\'attribution de l\'habilitation. C\'est l\'employeur qui, sur la base de cet avis, de l\'aptitude médicale et de l\'analyse du poste, délivre le titre d\'habilitation.',
    sources: ['NF C 18-510 §5.2', 'Code du travail R4544-9 et R4544-10', 'INRS ED 6127 p.16'],
    motsClefs: ['employeur', 'délivrance', 'titre', 'responsabilité', 'avis']
  },
  
  {
    id: 'faq-reg-003',
    categorie: 'Réglementaire',
    question: 'Un travailleur intérimaire peut-il être habilité ?',
    reponse: 'Oui. Le travailleur intérimaire doit avoir suivi une formation adaptée. C\'est l\'entreprise utilisatrice (celle où il est en mission) qui délivre l\'habilitation, PAS l\'entreprise de travail temporaire. L\'entreprise utilisatrice doit vérifier que l\'intérimaire a bien reçu la formation appropriée avant de l\'habiliter.',
    sources: ['INRS ED 6127 p.33', 'Code du travail L4154-2'],
    motsClefs: ['intérimaire', 'ETT', 'entreprise utilisatrice', 'mission', 'temporaire']
  },
  
  {
    id: 'faq-reg-004',
    categorie: 'Réglementaire',
    question: 'Les stagiaires et apprentis doivent-ils être habilités ?',
    reponse: 'Oui. Les stagiaires et jeunes embauchés (apprentis, alternants) sont soumis aux mêmes règles que les autres travailleurs. Ils doivent être habilités après formation et avis médical. ATTENTION : les jeunes de moins de 18 ans ne peuvent PAS effectuer d\'opérations sous tension, sauf dérogation de l\'inspection du travail.',
    sources: ['INRS ED 6127 p.34', 'Code du travail D4153-24', 'NF C 18-510'],
    motsClefs: ['stagiaires', 'apprentis', 'jeunes', 'moins de 18 ans', 'dérogation', 'alternants']
  },
  
  {
    id: 'faq-reg-005',
    categorie: 'Réglementaire',
    question: 'L\'habilitation est-elle obligatoire pour tous les travaux électriques ?',
    reponse: 'Oui, toute personne réalisant des opérations sur les installations électriques OU dans leur voisinage doit être habilitée. Cela inclut les travaux, interventions, consignations, essais, vérifications et manœuvres. Les seules opérations ne nécessitant PAS d\'habilitation sont les utilisations normales d\'appareils électriques (brancher un ordinateur, utiliser un aspirateur) ET les travaux hors tension sans voisinage électrique.',
    sources: ['Code du travail R4544-9', 'NF C 18-510 §3.3', 'INRS ED 6127 p.8'],
    motsClefs: ['obligatoire', 'travaux', 'voisinage', 'exception', 'opérations']
  },
  
  {
    id: 'faq-reg-006',
    categorie: 'Réglementaire',
    question: 'Quelle est la différence entre formation et habilitation ?',
    reponse: 'La FORMATION est une étape préalable obligatoire qui apporte les connaissances théoriques et pratiques. L\'HABILITATION est la reconnaissance par l\'employeur que le salarié peut effectuer certaines tâches en sécurité. Schéma : Formation + Avis médical + Analyse du poste → Habilitation par l\'employeur.',
    sources: ['NF C 18-510 §5.1', 'INRS ED 6127 p.14-15'],
    motsClefs: ['formation', 'habilitation', 'différence', 'employeur', 'process']
  },
  
  {
    id: 'faq-reg-007',
    categorie: 'Réglementaire',
    question: 'L\'employeur peut-il refuser de délivrer l\'habilitation après formation ?',
    reponse: 'Oui, absolument. Même si le stagiaire a réussi l\'évaluation de formation, l\'employeur peut refuser de délivrer l\'habilitation s\'il estime que : 1) Le poste ne nécessite pas cette habilitation, 2) Le salarié n\'a pas les compétences techniques suffisantes, 3) L\'aptitude médicale n\'est pas adaptée, 4) Les conditions de sécurité ne sont pas réunies. L\'employeur est responsable de cette décision.',
    sources: ['NF C 18-510 §5.2.1', 'Code du travail L4121-1', 'INRS ED 6127 p.17'],
    motsClefs: ['employeur', 'refus', 'responsabilité', 'décision', 'avis défavorable']
  },
  
  {
    id: 'faq-reg-008',
    categorie: 'Réglementaire',
    question: 'Un titre d\'habilitation est-il valable dans une autre entreprise ?',
    reponse: 'Non. L\'habilitation est strictement liée à l\'employeur qui l\'a délivrée et aux installations de l\'entreprise. Si un salarié change d\'entreprise, le nouvel employeur doit lui délivrer une nouvelle habilitation (après vérification de la formation, de l\'aptitude médicale et analyse du nouveau poste). La formation reste valable, mais pas le titre d\'habilitation.',
    sources: ['NF C 18-510 §5.2', 'INRS ED 6127 p.33', 'FAQ INRS'],
    motsClefs: ['validité', 'changement entreprise', 'transfert', 'nouvel employeur', 'mobilité']
  },
  
  {
    id: 'faq-reg-009',
    categorie: 'Réglementaire',
    question: 'Dois-je avoir mon titre d\'habilitation sur moi pendant le travail ?',
    reponse: 'Oui. La norme NF C 18-510 indique que le titulaire doit être porteur de son titre d\'habilitation pendant les heures de travail OU le conserver à portée et pouvoir le présenter sur demande. Une version papier est pratique, mais un format numérique (sur smartphone/tablette) est acceptable si accessible immédiatement.',
    sources: ['NF C 18-510 §5.2.4', 'INRS ED 6127 p.19'],
    motsClefs: ['titre', 'porteur', 'présentation', 'numérique', 'papier', 'contrôle']
  },
  
  {
    id: 'faq-reg-010',
    categorie: 'Réglementaire',
    question: 'Quelles sont les obligations de l\'employeur concernant l\'habilitation ?',
    reponse: 'L\'employeur doit : 1) Former le personnel exposé, 2) S\'assurer de l\'aptitude médicale, 3) Délivrer le titre d\'habilitation adapté, 4) Fournir un carnet de prescriptions, 5) Fournir les EPI nécessaires, 6) Vérifier annuellement le maintien des compétences, 7) Organiser le recyclage (recommandé tous les 3 ans), 8) Tenir à jour les titres d\'habilitation, 9) Déclarer les salariés habilités au service de santé au travail (SIR - Suivi Individuel Renforcé).',
    sources: ['Code du travail R4544-9 à R4544-11', 'Code du travail R4624-22 à R4624-28', 'NF C 18-510 §5', 'INRS ED 6127'],
    motsClefs: ['obligations employeur', 'responsabilités', 'devoir', 'EPI', 'formation']
  },
  
  // ========================================
  // CATÉGORIE: TECHNIQUE - SYMBOLES
  // ========================================
  
  {
    id: 'faq-tech-001',
    categorie: 'Technique',
    question: 'Quelle est la différence entre B1 et B2 ?',
    reponse: 'B1 = Exécutant : réalise les travaux électriques sous la direction et la responsabilité d\'un chargé de travaux B2. Ne peut pas travailler seul. B2 = Chargé de travaux : dirige et organise les travaux, assure la sécurité de l\'équipe, peut avoir des exécutants B1 sous ses ordres. Responsable de la bonne exécution et de la sécurité. Le B2 inclut automatiquement le B1.',
    sources: ['NF C 18-510 §11.2 et 11.3', 'INRS ED 6127 p.23-24'],
    motsClefs: ['B1', 'B2', 'différence', 'exécutant', 'chargé de travaux', 'hiérarchie']
  },
  
  {
    id: 'faq-tech-002',
    categorie: 'Technique',
    question: 'Que signifie le "V" dans B1V ou B2V ?',
    reponse: 'Le "V" signifie "Voisinage". Il autorise le titulaire à travailler au voisinage de pièces nues sous tension (dans la zone de voisinage renforcé en BT ou dans les zones de voisinage en HT). Sans le V, le titulaire ne peut travailler QUE hors voisinage (installations consignées et balisées). B1V = exécutant au voisinage, B2V = chargé de travaux au voisinage.',
    sources: ['NF C 18-510 §11.2.2 et 11.3.2', 'INRS ED 6127 p.24'],
    motsClefs: ['voisinage', 'V', 'zone', 'pièces nues', 'tension']
  },
  
  {
    id: 'faq-tech-003',
    categorie: 'Technique',
    question: 'Quelle est la différence entre BS et BR ?',
    reponse: 'BS = Intervention BT Élémentaire : opérations simples et limitées (remplacement à l\'identique, raccordement sur circuit en attente, réarmement). Personnel non électricien. Limité à 400V et 32A. Toujours hors tension. BR = Intervention BT Générale : dépannage, maintenance, connexions/déconnexions (limites strictes). Personnel électricien qualifié. Peut consigner pour son propre compte et diriger un exécutant. Le BR INCLUT automatiquement le BS.',
    sources: ['NF C 18-510 §10.4 et 10.5', 'INRS ED 6127 p.25-26'],
    motsClefs: ['BS', 'BR', 'différence', 'intervention', 'dépannage', 'élémentaire', 'générale']
  },
  
  {
    id: 'faq-tech-004',
    categorie: 'Technique',
    question: 'Puis-je cumuler plusieurs habilitations ?',
    reponse: 'Oui, absolument. Une même personne peut cumuler plusieurs symboles d\'habilitation sur son titre (par exemple : B2V + BR + BC). Certaines habilitations incluent automatiquement des niveaux inférieurs : B2 inclut B1, BR inclut BS, H2 inclut H1. Mais attention : BC (consignation) n\'inclut PAS B1, B2 ou BR. Ce sont des habilitations distinctes.',
    sources: ['NF C 18-510 §5.2.5', 'INRS ED 6127 p.20'],
    motsClefs: ['cumul', 'plusieurs', 'habilitations', 'combinaison', 'symboles multiples']
  },
  
  {
    id: 'faq-tech-005',
    categorie: 'Technique',
    question: 'Quelle habilitation pour remplacer une ampoule ou un fusible ?',
    reponse: 'Cela dépend des conditions : 1) Si l\'équipement a un indice de protection IP2X ou IPXXB ET que c\'est en BT : une personne AVERTIE (non habilitée mais formée) peut le faire. 2) Sinon : habilitation BS minimum (avec mise hors tension et VAT). 3) En HT : toujours habilitation requise (pas d\'exception). IMPORTANT : B0/H0 ne permet PAS ces opérations (ce sont des opérations électriques).',
    sources: ['NF C 18-510 §10.4.4', 'FAQ INRS', 'INRS ED 6127 p.26'],
    motsClefs: ['ampoule', 'fusible', 'remplacement', 'BS', 'IP2X', 'lampe']
  },
  
  {
    id: 'faq-tech-006',
    categorie: 'Technique',
    question: 'Quelle habilitation pour réarmer un disjoncteur ?',
    reponse: 'En BT : 1) Si le disjoncteur est hors local à risques ET possède un IP2X minimum : personne avertie (non habilitée mais formée) peut réarmer. 2) Sinon : habilitation BS ou BE Manœuvre minimum. RECOMMANDATION INRS : habiliter les personnes qui réarment régulièrement des disjoncteurs. En HT : toujours habilitation HE Manœuvre minimum.',
    sources: ['NF C 18-510 §10.4.4 et 10.6.5', 'FAQ INRS', 'INRS ED 6127 p.26'],
    motsClefs: ['disjoncteur', 'réarmement', 'BS', 'BE Manœuvre', 'protection']
  },
  
  {
    id: 'faq-tech-007',
    categorie: 'Technique',
    question: 'Quelle est la différence entre travaux et interventions ?',
    reponse: 'TRAVAUX = opérations d\'envergure, de longue durée : création, modification, extension d\'installations. Réalisés hors tension après consignation. Symboles : B1, B2, H1, H2. INTERVENTIONS = opérations de courte durée, de faible étendue : dépannage, entretien, maintenance. Symboles : BR (BT générale), BS (BT élémentaire). Les travaux nécessitent consignation par un chargé de consignation (BC/HC), les interventions peuvent se faire avec consignation autonome (BR).',
    sources: ['NF C 18-510 §3.3.2 et 3.3.3', 'INRS ED 6127 p.22-23'],
    motsClefs: ['travaux', 'interventions', 'différence', 'consignation', 'durée', 'étendue']
  },
  
  {
    id: 'faq-tech-008',
    categorie: 'Technique',
    question: 'Qu\'est-ce que la consignation électrique ?',
    reponse: 'La consignation est une procédure destinée à mettre et maintenir en sécurité une installation électrique. Elle comprend : 1) Séparation de l\'installation (coupure), 2) Condamnation (verrouillage des organes de coupure), 3) Identification (signalisation de l\'opération), 4) Vérification d\'Absence de Tension (VAT), 5) Mise à la Terre et en Court-Circuit (MALT/MECC si nécessaire en HT). Elle peut être réalisée en 1 ou 2 étapes. Seul un chargé de consignation BC (BT) ou HC (HT) peut consigner pour des tiers.',
    sources: ['NF C 18-510 §6.2.3', 'INRS ED 6127 p.27-29'],
    motsClefs: ['consignation', 'procédure', 'VAT', 'sécurité', 'BC', 'HC', 'MALT']
  },
  
  {
    id: 'faq-tech-009',
    categorie: 'Technique',
    question: 'C\'est quoi une VAT ?',
    reponse: 'VAT = Vérification d\'Absence de Tension. C\'est une opération obligatoire qui consiste à vérifier, à l\'aide d\'un appareil adapté (VAT), que l\'installation est bien hors tension avant d\'intervenir. La VAT fait partie intégrante de la procédure de consignation. Elle doit être réalisée au plus près du lieu de travail et sur tous les conducteurs actifs (phases et neutre).',
    sources: ['NF C 18-510 §6.2.3.5', 'INRS ED 6127 p.28'],
    motsClefs: ['VAT', 'vérification', 'absence', 'tension', 'appareil', 'mesure']
  },
  
  {
    id: 'faq-tech-010',
    categorie: 'Technique',
    question: 'Quelles sont les zones d\'environnement électrique ?',
    reponse: 'En BT : Zone 0 (hors voisinage), Zone 1 (voisinage simple, >30cm des pièces nues), Zone 4 (voisinage renforcé, <30cm). En HT : Zone 0 (hors voisinage), Zone 1 (voisinage simple), Zone 2 (voisinage renforcé). Les distances varient selon la tension. Chaque zone a des prescriptions de sécurité spécifiques. Le symbole d\'habilitation doit correspondre à la zone d\'intervention.',
    sources: ['NF C 18-510 §4.5', 'INRS ED 6127 p.11-13'],
    motsClefs: ['zones', 'environnement', 'voisinage', 'distances', 'DLI', 'DLVS']
  },
  
  {
    id: 'faq-tech-011',
    categorie: 'Technique',
    question: 'Puis-je travailler seul avec une habilitation B1 ?',
    reponse: 'NON. Le symbole B1 (exécutant) implique que vous travaillez TOUJOURS sous la direction et la responsabilité d\'un chargé de travaux B2. Vous ne pouvez pas organiser ni réaliser des travaux de manière autonome. Pour travailler seul : il faut être habilité B2 (travaux) ou BR (interventions). Exception : un B1 peut être seul PHYSIQUEMENT sur le chantier, mais doit rester en liaison avec le B2.',
    sources: ['NF C 18-510 §11.2', 'INRS ED 6127 p.23'],
    motsClefs: ['B1', 'seul', 'autonomie', 'B2', 'direction', 'exécutant']
  },
  
  {
    id: 'faq-tech-012',
    categorie: 'Technique',
    question: 'Un BR peut-il consigner pour d\'autres personnes ?',
    reponse: 'OUI et NON : Le BR peut consigner pour LUI-MÊME et pour UN SEUL exécutant B1V placé sous ses ordres. MAIS le BR ne peut PAS consigner pour des TIERS (autres équipes, autres chargés de travaux). Pour consigner pour des tiers, il faut l\'habilitation BC (Basse Tension) ou HC (Haute Tension). Résumé : BR = consignation "pour soi", BC/HC = consignation "pour autrui".',
    sources: ['NF C 18-510 §10.5.3', 'INRS ED 6127 p.26'],
    motsClefs: ['BR', 'consignation', 'BC', 'tiers', 'autonomie', 'limites']
  },
  
  // ========================================
  // CATÉGORIE: COMMERCIAL ET FINANCEMENT
  // ========================================
  
  {
    id: 'faq-com-001',
    categorie: 'Commercial',
    question: 'Les formations habilitation électrique sont-elles éligibles au CPF ?',
    reponse: 'NON. Depuis le 31 décembre 2021, les formations à l\'habilitation électrique ne sont PLUS éligibles au CPF (Compte Personnel de Formation). Cette décision a été prise par France Compétences qui a retiré ces formations du Répertoire Spécifique. En revanche, elles restent éligibles au financement par les OPCO et peuvent être intégrées au plan de développement des compétences de l\'entreprise.',
    sources: ['Site France Compétences', 'INRS Communication 2021', 'SOFIS FAQ'],
    motsClefs: ['CPF', 'financement', 'non éligible', '2021', 'compte personnel']
  },
  
  {
    id: 'faq-com-002',
    categorie: 'Commercial',
    question: 'Mon OPCO peut-il financer la formation ?',
    reponse: 'Oui. Les formations à l\'habilitation électrique restent éligibles au financement par les OPCO (Opérateurs de Compétences). Il faut faire une demande de prise en charge AVANT la formation auprès de votre OPCO. Prévoir un délai de 3 à 4 semaines pour l\'instruction du dossier et l\'accord de financement. Les taux de prise en charge varient selon les OPCO et la taille de l\'entreprise.',
    sources: ['Sites OPCO', 'Pratiques marché formation'],
    motsClefs: ['OPCO', 'financement', 'prise en charge', 'demande', 'opérateur compétences']
  },
  
  {
    id: 'faq-com-003',
    categorie: 'Commercial',
    question: 'Quelle est la différence entre formation INTRA et INTER ?',
    reponse: 'INTRA-entreprise : le formateur se déplace dans VOS locaux, pour VOS collaborateurs uniquement. Avantages : dates flexibles, adaptation au contexte de l\'entreprise, travail sur vos installations réelles. Tarif au groupe (jour/formateur). INTER-entreprises : vous inscrivez vos collaborateurs à une session programmée dans un centre de formation, avec d\'autres entreprises. Avantages : pas d\'organisation logistique, échanges entre participants d\'horizons différents. Tarif par personne.',
    sources: ['Pratiques organismes formation'],
    motsClefs: ['intra', 'inter', 'différence', 'modalités', 'locaux', 'centre']
  },
  
  {
    id: 'faq-com-004',
    categorie: 'Commercial',
    question: 'Combien de stagiaires maximum par session ?',
    reponse: 'Pour garantir la qualité pédagogique : Maximum 12 stagiaires pour les formations BT (B0, BS, BR, B1/B2/BC). Maximum 8 stagiaires pour les formations HT (H1/H2/HC) en raison de la complexité et des risques. Optimal : 6 à 8 stagiaires pour un accompagnement individualisé et des exercices pratiques de qualité. Il n\'y a généralement pas de minimum pour l\'intra.',
    sources: ['NF C 18-510 Annexe D', 'Pratiques organismes formation', 'SOFIS, GEDAF'],
    motsClefs: ['effectifs', 'nombre', 'stagiaires', 'maximum', 'groupe', 'participants']
  },
  
  {
    id: 'faq-com-005',
    categorie: 'Commercial',
    question: 'Quel est le délai pour organiser une formation ?',
    reponse: 'INTER-entreprise : inscription possible jusqu\'à 48h avant la session (selon places disponibles). INTRA-entreprise : délai moyen de 2 à 3 semaines après réception des documents contractuels (convention, programme, etc.). Formations en urgence possibles sous conditions (supplément tarifaire possible). Prévoir plus de temps si financement OPCO (3-4 semaines supplémentaires).',
    sources: ['SOFIS Conditions', 'GEDAF FAQ', 'Pratiques marché'],
    motsClefs: ['délai', 'organisation', 'planning', 'urgence', 'date']
  },
  
  {
    id: 'faq-com-006',
    categorie: 'Commercial',
    question: 'Puis-je annuler ou reporter une formation ?',
    reponse: 'Annulation gratuite jusqu\'à 10 jours ouvrables avant la session. Entre 10 et 5 jours : facturation de 50%. Moins de 5 jours : facturation de 100%. En cas de force majeure (maladie, accident) : annulation possible sans frais sur justificatif. Report gratuit jusqu\'à 10 jours avant (1 report gratuit autorisé, nouvelle date dans les 3 mois). Ces conditions varient selon les organismes, vérifier les CGV.',
    sources: ['CGV organismes formation', 'Pratiques marché'],
    motsClefs: ['annulation', 'report', 'conditions', 'délais', 'frais', 'CGV']
  },
  
  {
    id: 'faq-com-007',
    categorie: 'Commercial',
    question: 'Que se passe-t-il si je rate l\'évaluation ?',
    reponse: 'Si vous ne réussissez pas l\'évaluation théorique ou pratique, le formateur émet un avis DÉFAVORABLE. Conséquences : 1) L\'employeur ne peut PAS délivrer l\'habilitation, 2) Vous devez suivre une nouvelle formation (éventuellement raccourcie selon l\'organisme), 3) Certains organismes proposent une session de rattrapage gratuite ou à tarif réduit. Le but n\'est pas de "recaler" mais de s\'assurer de votre sécurité.',
    sources: ['NF C 18-510 §5.3', 'Pratiques organismes formation'],
    motsClefs: ['échec', 'évaluation', 'rattrapage', 'avis défavorable', 'recalé']
  },
  
  // ========================================
  // CATÉGORIE: ORGANISATIONNEL
  // ========================================
  
  {
    id: 'faq-org-001',
    categorie: 'Organisationnel',
    question: 'Quel matériel faut-il apporter en formation ?',
    reponse: 'Généralement FOURNI par l\'organisme : supports de cours, livret stagiaire, plateaux techniques et maquettes, EPI de démonstration. À APPORTER : Tenue de travail adaptée (pantalon, chaussures de sécurité), votre titre d\'habilitation actuel (pour recyclage), lunettes de vue si nécessaire, de quoi noter. Pour les formations INTRA avec travaux sur vos installations : apporter vos propres EPI et outils si demandé. Vérifier la convocation pour la liste précise.',
    sources: ['Convocations types organismes formation'],
    motsClefs: ['matériel', 'fournitures', 'apporter', 'EPI', 'tenue', 'équipement']
  },
  
  {
    id: 'faq-org-002',
    categorie: 'Organisationnel',
    question: 'La formation se fait-elle uniquement en présentiel ?',
    reponse: 'La partie PRATIQUE doit OBLIGATOIREMENT être en présentiel (manipulation, maquettes, plateaux techniques). La partie THÉORIQUE peut être réalisée en e-learning ou classe virtuelle pour certains organismes, mais ce n\'est pas recommandé pour les formations initiales. Les recyclages peuvent parfois bénéficier d\'une partie théorique à distance. IMPORTANT : la NF C 18-510 impose une durée minimale de pratique en présentiel.',
    sources: ['NF C 18-510 Annexe D', 'SOFIS Modalités', 'CNFCE Formations'],
    motsClefs: ['présentiel', 'e-learning', 'distance', 'pratique', 'théorie', 'distanciel']
  },
  
  {
    id: 'faq-org-003',
    categorie: 'Organisationnel',
    question: 'Dois-je passer une visite médicale avant la formation ?',
    reponse: 'Idéalement OUI, mais pas obligatoire AVANT la formation. L\'avis d\'aptitude médicale est nécessaire AVANT que l\'employeur délivre l\'habilitation. Processus recommandé : 1) Formation, 2) Avis après formation, 3) Visite médicale (médecin du travail), 4) Délivrance du titre d\'habilitation par l\'employeur. Pour les formations initiales, la visite médicale peut être faite dans les jours suivant la formation.',
    sources: ['Code du travail R4544-10', 'Code du travail R4624-10 à R4624-28', 'INRS ED 6127 p.16'],
    motsClefs: ['visite médicale', 'aptitude', 'médecin du travail', 'avant', 'avis médical']
  },
  
  {
    id: 'faq-org-004',
    categorie: 'Organisationnel',
    question: 'Puis-je suivre plusieurs formations d\'habilitation en même temps ?',
    reponse: 'Oui, c\'est possible et même courant. Exemple : formation B1V + B2V + BR + BC en une seule session de 3 jours. Avantages : gain de temps, économies. MAIS attention : formation plus intense, demande concentration et capacités d\'apprentissage élevées. Pour les débutants, il est recommandé de commencer par un niveau puis d\'ajouter des symboles progressivement. Les personnels expérimentés peuvent suivre plusieurs symboles simultanément.',
    sources: ['Pratiques organismes formation', 'NF C 18-510'],
    motsClefs: ['plusieurs', 'cumuler', 'simultanément', 'session', 'combinée']
  },
  
  {
    id: 'faq-org-005',
    categorie: 'Organisationnel',
    question: 'Y a-t-il des prérequis de diplôme pour suivre une formation d\'habilitation ?',
    reponse: 'Cela dépend du niveau : PERSONNEL NON ÉLECTRICIEN (B0, BS, BE Manœuvre) : aucun diplôme requis. Comprendre les consignes en français suffit. PERSONNEL ÉLECTRICIEN (BR, B1, B2, BC, H1, H2, HC) : compétences électriques nécessaires, soit par diplôme (CAP/BEP/BAC PRO électrotechnique) SOIT par expérience professionnelle significative (minimum 2 ans recommandé). L\'employeur et le formateur évaluent l\'adéquation des prérequis.',
    sources: ['NF C 18-510 §5.1.2', 'INRS ED 6127 p.15'],
    motsClefs: ['prérequis', 'diplôme', 'niveau', 'compétences', 'qualification']
  },
  
  {
    id: 'faq-org-006',
    categorie: 'Organisationnel',
    question: 'Comment se déroule l\'évaluation en formation ?',
    reponse: 'Deux parties obligatoires : THÉORIQUE : QCM de 10 à 40 questions selon le niveau (seuil de réussite : 70% minimum). Durée : 30 minutes à 1h. PRATIQUE : mises en situation sur maquettes/plateaux techniques. Le formateur évalue la capacité du stagiaire à réaliser les opérations en sécurité. Critères : respect des procédures, utilisation des EPI, gestes corrects. Les deux parties doivent être réussies pour obtenir un avis FAVORABLE.',
    sources: ['NF C 18-510 §5.3', 'INRS ED 6127 p.17', 'SOFIS Modalités'],
    motsClefs: ['évaluation', 'QCM', 'pratique', 'examen', 'réussite', 'test']
  },
  
  {
    id: 'faq-org-007',
    categorie: 'Organisationnel',
    question: 'Les EPI sont-ils fournis en formation ?',
    reponse: 'OUI pour la formation (démonstration et exercices) : gants isolants, écran facial, VAT, outillage, etc., sont fournis par l\'organisme. NON pour votre travail quotidien : c\'est l\'EMPLOYEUR qui doit fournir les EPI adaptés à votre habilitation et à votre poste. Les EPI doivent être vérifiés régulièrement et remplacés si défectueux. L\'employeur doit former à l\'utilisation correcte des EPI.',
    sources: ['Code du travail R4321-1 à R4321-5', 'NF C 18-510 §7', 'INRS ED 6127'],
    motsClefs: ['EPI', 'fourniture', 'employeur', 'formation', 'équipements']
  },
  
  {
    id: 'faq-org-008',
    categorie: 'Organisationnel',
    question: 'Que faire si mon habilitation a expiré ?',
    reponse: 'Si expiration < 6 mois : formation de recyclage (MAC) classique possible. Si expiration > 6 mois : nécessité d\'évaluer le niveau → possibilité de recyclage allongé OU formation initiale complète selon l\'évaluation du formateur et de l\'employeur. Si expiration > 3 ans sans pratique : formation initiale fortement recommandée. IMPORTANT : tant que vous n\'avez pas recyclé, vous ne pouvez PAS réaliser d\'opérations nécessitant l\'habilitation expirée.',
    sources: ['NF C 18-510 §5.5', 'Pratiques organismes formation'],
    motsClefs: ['expiration', 'péremption', 'recyclage', 'renouvellement', 'validité expirée']
  },
  
  // ========================================
  // CATÉGORIE: CAS PARTICULIERS
  // ========================================
  
  {
    id: 'faq-cas-001',
    categorie: 'Cas particuliers',
    question: 'Quelle habilitation pour installer des bornes de recharge IRVE ?',
    reponse: 'Pour installer des bornes IRVE : Habilitation électrique BR ou B2V (selon le type d\'installation) + QUALIFICATION IRVE (certification spécifique). La qualification IRVE est OBLIGATOIRE depuis 2017 pour bénéficier des aides publiques. Elle se décline en 3 niveaux : Niveau 1 : bornes sans supervision, Niveau 2 : bornes communicantes avec supervision, Niveau 3 : bornes rapides DC. L\'habilitation électrique seule ne suffit PAS, les deux sont complémentaires.',
    sources: ['Décret 2017-26', 'Arrêté 12/01/2017', 'AFNOR NF C 15-100', 'Qualifelec IRVE'],
    motsClefs: ['IRVE', 'bornes', 'recharge', 'VE', 'qualification', 'véhicules électriques']
  },
  
  {
    id: 'faq-cas-002',
    categorie: 'Cas particuliers',
    question: 'Puis-je travailler sur du photovoltaïque avec une habilitation BR classique ?',
    reponse: 'NON, c\'est insuffisant et dangereux. Le photovoltaïque présente des spécificités importantes : courant continu, impossibilité de mise hors tension des modules (production dès éclairement), tensions élevées, circuits non protégés contre les courts-circuits. Il faut une formation spécifique : Habilitation BP (poseur, monteur) pour installation initiale, OU Habilitation BR PV (avec module PV additionnel) pour maintenance et dépannage. Un BR "classique" ne couvre PAS les installations photovoltaïques.',
    sources: ['NF C 18-510 §12', 'UTE C 15-712-1', 'INRS ED 6127 p.39'],
    motsClefs: ['photovoltaïque', 'PV', 'BR PV', 'BP', 'solaire', 'panneaux']
  },
  
  {
    id: 'faq-cas-003',
    categorie: 'Cas particuliers',
    question: 'Quelle habilitation pour les mécaniciens VE ?',
    reponse: 'Selon les opérations : CARROSSERIE, PEINTURE, REMORQUAGE (pas d\'opération électrique) : B0L. MAINTENANCE MÉCANIQUE avec dépose/repose batterie HT : B1L (sous direction B2L). DIAGNOSTIC, DÉPANNAGE ÉLECTRIQUE : BRL. CHEF D\'ATELIER/RÉCEPTION : B2L. IMPORTANT : ces habilitations sont spécifiques aux véhicules (lettre L). Une habilitation BR "classique" ne suffit PAS pour travailler sur VE.',
    sources: ['NF C 18-550', 'INRS ED 6313', 'SOFIS VE'],
    motsClefs: ['véhicules électriques', 'mécanicien', 'B0L', 'BRL', 'garage', 'VE', 'hybride']
  },
  
  {
    id: 'faq-cas-004',
    categorie: 'Cas particuliers',
    question: 'Les travaux en TBT nécessitent-ils une habilitation ?',
    reponse: 'La TBT (≤50V AC ou ≤120V DC) présente AUSSI des risques électriques : brûlures par arc électrique, court-circuit, incendie. Selon la NF C 18-510 : Si risque de contact avec conducteurs actifs BT lors d\'opérations TBT → habilitation requise. Si environnement TBT isolé et protégé → pas d\'habilitation nécessaire, mais FORMATION À LA SÉCURITÉ recommandée. En pratique : mieux vaut habiliter (au moins B0 ou BS) le personnel travaillant régulièrement sur TBT.',
    sources: ['NF C 18-510 §4.2', 'FAQ INRS', 'INRS ED 6127'],
    motsClefs: ['TBT', 'très basse tension', 'habilitation', 'risques', '12V', '24V']
  },
  
  {
    id: 'faq-cas-005',
    categorie: 'Cas particuliers',
    question: 'Un électricien peut-il former son personnel à l\'habilitation ?',
    reponse: 'OUI, si certaines conditions sont réunies : 1) Avoir les compétences pédagogiques (formation de formateur recommandée), 2) Maîtriser parfaitement la NF C 18-510, 3) Disposer d\'équipements pédagogiques adaptés (maquettes, EPI), 4) Être habilité au niveau égal ou supérieur à celui enseigné, 5) Avoir l\'autorisation de l\'employeur. MAIS en pratique : faire appel à un organisme de formation certifié est fortement recommandé pour garantir la qualité et la conformité de la formation.',
    sources: ['NF C 18-510 §5.1.1', 'INRS ED 6127 p.15', 'Code du travail L6352-1'],
    motsClefs: ['formateur', 'interne', 'former', 'personnel', 'formation interne']
  },
  
  // ========================================
  // CATÉGORIE: BONNES PRATIQUES ET SÉCURITÉ
  // ========================================
  
  {
    id: 'faq-secu-001',
    categorie: 'Bonnes pratiques',
    question: 'Quelles sont les principales causes d\'accidents électriques ?',
    reponse: 'Causes fréquentes d\'accidents électriques (INRS) : 1) NON-RESPECT des consignations (30%), 2) Contact direct avec pièces nues sous tension (25%), 3) Utilisation d\'outils/matériel non adaptés (15%), 4) Absence ou mauvaise utilisation des EPI (15%), 5) Manque de formation/recyclage (10%), 6) Travail sous tension non autorisé (5%). PRÉVENTION : respecter RIGOUREUSEMENT les procédures, porter les EPI, vérifier la consignation, ne JAMAIS improviser.',
    sources: ['INRS Statistiques accidents du travail', 'INRS ED 6127', 'Base EPICEA'],
    motsClefs: ['accidents', 'causes', 'statistiques', 'prévention', 'sécurité']
  },
  
  {
    id: 'faq-secu-002',
    categorie: 'Bonnes pratiques',
    question: 'Que faire en cas d\'accident électrique ?',
    reponse: 'CONDUITE À TENIR : 1) PROTÉGER : couper l\'alimentation électrique (disjoncteur général) si possible, NE PAS toucher la victime tant que le courant n\'est pas coupé. 2) ALERTER : appeler les secours (15 SAMU, 18 Pompiers, 112). 3) SECOURIR : si formé (SST, PSC1), pratiquer les gestes de premiers secours, RCP si nécessaire, position latérale de sécurité si inconscient mais respire. 4) SIGNALER : déclarer l\'accident du travail, analyser les causes (document unique), prendre des mesures correctives.',
    sources: ['INRS ED 6127 p.40-41', 'Référentiel SST', 'Code du travail accidents du travail'],
    motsClefs: ['accident', 'électrocution', 'secours', 'urgence', 'conduite à tenir', 'SST']
  },
  
  {
    id: 'faq-secu-003',
    categorie: 'Bonnes pratiques',
    question: 'Puis-je prêter mon titre d\'habilitation à un collègue ?',
    reponse: 'NON, absolument interdit et TRÈS dangereux. Le titre d\'habilitation est NOMINATIF et PERSONNEL. Il ne peut être ni prêté, ni transféré. Raisons : 1) Responsabilité juridique : en cas d\'accident, c\'est le titulaire du titre qui est responsable, 2) Compétences non transférables : l\'habilitation atteste des compétences d\'UNE personne spécifique, 3) Sanctions : prêt de titre = faute grave, licenciement possible, 4) Risque vital : la personne non formée se met en danger mortel.',
    sources: ['Code du travail', 'NF C 18-510 §5.2', 'Jurisprudence'],
    motsClefs: ['prêt', 'titre', 'interdit', 'nominatif', 'transfert', 'personnel']
  },
  
  {
    id: 'faq-secu-004',
    categorie: 'Bonnes pratiques',
    question: 'Comment vérifier qu\'une installation est bien consignée ?',
    reponse: 'Méthode en 5 étapes : 1) Vérifier visuellement la coupure (position des sectionneurs/disjoncteurs), 2) Vérifier les condamnations (cadenas, pancartes), 3) Effectuer la VAT sur TOUS les conducteurs actifs (phases ET neutre), au plus près de la zone de travail, 4) Vérifier le bon fonctionnement du VAT (avant ET après), 5) En HT : vérifier la MALT/MECC (mise à la terre et en court-circuit). NE JAMAIS faire confiance "aux yeux fermés" → TOUJOURS vérifier personnellement.',
    sources: ['NF C 18-510 §6.2.3', 'INRS ED 6127 p.28-29'],
    motsClefs: ['vérification', 'consignation', 'VAT', 'sécurité', 'procédure', 'contrôle']
  },
  
  {
    id: 'faq-secu-005',
    categorie: 'Bonnes pratiques',
    question: 'Comment entretenir et vérifier ses EPI électriques ?',
    reponse: 'Vérification et entretien des EPI : GANTS ISOLANTS : vérifier visuellement avant chaque usage (déchirures, trous, usure), faire gonfler pour détecter micro-fuites, test diélectrique annuel par organisme agréé, durée de vie limitée (vérifier date fabrication). ÉCRAN FACIAL : vérifier la visière (rayures, fissures), nettoyer régulièrement, remplacer si endommagé. VAT : test de fonctionnement avant et après chaque usage, vérification périodique annuelle. STOCKAGE : endroit sec, à l\'abri de la lumière et de la chaleur, pas de contact avec hydrocarbures. Tenir un registre de vérification.',
    sources: ['NF C 18-510 §7', 'INRS ED 6327 (EPI)', 'Code du travail R4321-4'],
    motsClefs: ['EPI', 'entretien', 'vérification', 'gants', 'maintenance', 'contrôle']
  }
  
];

// Export par défaut
export default FAQ;