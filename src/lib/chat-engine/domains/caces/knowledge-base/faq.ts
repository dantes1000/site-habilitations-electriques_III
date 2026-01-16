
/**
 * Base de connaissances - FAQ CACES® et AUTORISATIONS DE CONDUITE
 * 
 * 40+ questions fréquentes couvrant :
 * - Différences CACES® / Autorisation de conduite
 * - Obligations employeur
 * - Procédures de délivrance
 * - Validité et recyclage
 * - Financement
 * - Cas particuliers
 * 
 * Sources : INRS, CARSAT, Code du travail, organismes de formation (2025-2026)
 */

export interface FAQItem {
  id: string;
  categorie: string;
  question: string;
  reponse: string;
  sources: string[];
  motsClefs: string[];
}

export const FAQ: FAQItem[] = [
  // ========================================================================
  // CATÉGORIE : RÉGLEMENTAIRE & DISTINCTION CACES/AUTORISATION
  // ========================================================================
  {
    id: 'faq-reg-001',
    categorie: 'Réglementaire',
    question: 'Qui est responsable de l\'autorisation de conduire un chariot élévateur ou un engin de chantier ?',
    reponse: 'L\'EMPLOYEUR est le SEUL responsable de délivrer l\'autorisation de conduite (Article R4323-56 du Code du travail). Cette autorisation est OBLIGATOIRE. Le CACES® n\'est qu\'une recommandation qui aide l\'employeur à prouver que le conducteur a bien reçu une formation adéquate, mais ce n\'est PAS obligatoire.',
    sources: ['Code du travail R4323-56', 'INRS ED 6348'],
    motsClefs: ['responsabilité', 'employeur', 'obligation légale', 'autorisation conduite']
  },
  
  {
    id: 'faq-reg-002',
    categorie: 'Réglementaire',
    question: 'Quelle est la différence entre l\'autorisation de conduite et le CACES® ?',
    reponse: 'L\'AUTORISATION DE CONDUITE est un document OBLIGATOIRE délivré par l\'employeur (Code du travail R4323-56). Elle est propre à l\'entreprise et au(x) site(s) concerné(s). Le CACES® est un certificat NON OBLIGATOIRE, délivré par un Organisme Testeur Certifié (OTC). Il est valable dans toute la France et prouve que le conducteur maîtrise la conduite en sécurité selon les recommandations de la CNAM. Le CACES® facilite la délivrance de l\'autorisation de conduite mais ne la remplace pas.',
    sources: ['Code du travail R4323-55 à R4323-57', 'INRS', 'Ministère du Travail'],
    motsClefs: ['différence', 'autorisation', 'CACES', 'obligatoire', 'facultatif']
  },
  
  {
    id: 'faq-reg-003',
    categorie: 'Autorisation de conduite',
    question: 'Peut-on délivrer une autorisation de conduite sans CACES® ?',
    reponse: 'OUI, absolument. L\'employeur peut délivrer une autorisation de conduite SANS que le salarié possède un CACES®. Pour cela, l\'employeur doit s\'assurer de 3 conditions : (1) Aptitude médicale du conducteur (certificat médecin du travail), (2) Contrôle des connaissances et savoir-faire (formation interne OU CACES®), (3) Connaissance des lieux et consignes de sécurité du site. L\'employeur doit pouvoir PROUVER qu\'il a vérifié ces 3 conditions, notamment en cas de contrôle ou d\'accident.',
    sources: ['Code du travail R4323-56', 'INRS ED 6348', 'Circulaire DRT 99/7'],
    motsClefs: ['sans CACES', 'formation interne', 'autorisation possible', 'conditions']
  },
  
  {
    id: 'faq-reg-004',
    categorie: 'Réglementaire',
    question: 'Quelles sont les 3 conditions pour délivrer une autorisation de conduite ?',
    reponse: 'Selon l\'Article R4323-56 et l\'Arrêté du 26 septembre 2025, l\'employeur doit vérifier : (1) APTITUDE MÉDICALE : certificat médical délivré par le médecin du travail, valable 5 ans (depuis avril 2025, auparavant 1 an), attestant l\'absence de contre-indications. (2) COMPÉTENCES : contrôle des connaissances théoriques et du savoir-faire pratique (CACES® OU formation interne documentée). (3) CONNAISSANCE DU SITE : formation aux consignes de sécurité spécifiques au(x) site(s) d\'utilisation, formalisée par écrit et signée.',
    sources: ['Code du travail R4323-56', 'Arrêté du 26 septembre 2025', 'INRS'],
    motsClefs: ['3 conditions', 'aptitude médicale', 'compétences', 'connaissance site']
  },
  
  {
    id: 'faq-reg-005',
    categorie: 'Réglementaire',
    question: 'Le CACES® est-il obligatoire ?',
    reponse: 'NON, le CACES® n\'est PAS obligatoire. C\'est l\'AUTORISATION DE CONDUITE qui est obligatoire (Code du travail R4323-56). Le CACES® est une RECOMMANDATION de la CNAM (Caisse Nationale d\'Assurance Maladie) qui permet à l\'employeur de s\'assurer plus facilement que le conducteur possède les compétences nécessaires. En pratique, la plupart des employeurs exigent le CACES® car il constitue une preuve reconnue de formation et limite leur responsabilité en cas d\'accident.',
    sources: ['Code du travail', 'CNAM', 'INRS ED 6348'],
    motsClefs: ['CACES obligatoire', 'non', 'recommandation', 'preuve']
  },
  
  {
    id: 'faq-reg-006',
    categorie: 'Réglementaire',
    question: 'Quels sont les risques pour l\'employeur en cas d\'absence d\'autorisation de conduite ?',
    reponse: 'En l\'absence d\'autorisation de conduite ou en cas de non-respect des 3 conditions réglementaires, l\'employeur risque : (1) AMENDE en cas de contrôle de l\'inspection du travail, (2) MAJORATION des cotisations AT/MP jusqu\'à 200% par les CARSAT, même sans accident, (3) RESPONSABILITÉ PÉNALE en cas d\'accident (faute inexcusable, mise en danger d\'autrui), avec risque de PEINE DE PRISON, (4) DÉDOMMAGEMENT INTÉGRAL des préjudices causés au salarié et aux tiers. La Cour de cassation (27 mars 2013) a rappelé l\'obligation de sécurité de résultat de l\'employeur.',
    sources: ['Code du travail', 'Code pénal', 'Cour de cassation 27/03/2013', 'CARSAT'],
    motsClefs: ['risques', 'sanctions', 'employeur', 'responsabilité', 'amende', 'prison']
  },
  
  // ========================================================================
  // CATÉGORIE : CACES®
  // ========================================================================
  
  {
    id: 'faq-caces-001',
    categorie: 'CACES®',
    question: 'Quelles sont les principales catégories de CACES® ?',
    reponse: 'Il existe 8 recommandations CACES® couvrant différents types d\'engins : R482 (11 catégories : engins de chantier), R483 (2 cat. : grues mobiles), R484 (2 cat. : ponts roulants), R485 (2 cat. : gerbeurs à conducteur accompagnant), R486 (3 cat. : nacelles PEMP), R487 (3 cat. : grues à tour), R489 (9 cat. : chariots élévateurs), R490 (2 cat. : grues auxiliaires). Les plus répandus sont le R489 (chariots, ~40% des CACES) et le R486 (nacelles).',
    sources: ['CNAM', 'INRS', 'Recommandations 2020'],
    motsClefs: ['catégories', 'recommandations', 'R482', 'R486', 'R489']
  },
  
  {
    id: 'faq-caces-002',
    categorie: 'CACES®',
    question: 'Combien de temps dure une formation CACES® ?',
    reponse: 'La durée dépend de la catégorie et du niveau du stagiaire : FORMATION INITIALE : 2 à 5 jours (14 à 35 heures) selon catégorie et expérience. Par exemple, R489 Cat. 3 (chariot frontal) : 3 jours pour débutants, 2 jours pour expérimentés. R486 Cat. A ou B (nacelles) : 3 jours. R482 engins de chantier : 3 à 5 jours. RECYCLAGE : 1 à 2 jours (7 à 14 heures), tous les 5 ans pour la plupart (10 ans pour R482).',
    sources: ['Recommandations CNAM', 'Organismes de formation 2025-2026'],
    motsClefs: ['durée', 'formation', 'jours', 'heures']
  },
  
  {
    id: 'faq-caces-003',
    categorie: 'CACES®',
    question: 'Quelle est la durée de validité d\'un CACES® ?',
    reponse: 'RÈGLE GÉNÉRALE : 5 ans pour la plupart des CACES® (R483, R484, R485, R486, R487, R489, R490). EXCEPTION : 10 ans pour les engins de chantier (R482, anciennement R372). Un recyclage est OBLIGATOIRE avant l\'échéance pour renouveler le certificat. ATTENTION : même avec un CACES® valide, l\'employeur doit évaluer annuellement le conducteur (R4323-57) et peut retirer l\'autorisation de conduite à tout moment.',
    sources: ['Recommandations CNAM', 'Code du travail R4323-57'],
    motsClefs: ['validité', '5 ans', '10 ans', 'recyclage']
  },
  
  {
    id: 'faq-caces-004',
    categorie: 'CACES®',
    question: 'Qui peut délivrer un CACES® ?',
    reponse: 'Seuls les ORGANISMES TESTEURS CERTIFIÉS (OTC) peuvent délivrer un CACES®. Ces organismes doivent être certifiés par l\'un des 5 organismes certificateurs accrédités par le COFRAC et conventionnés par la CNAM : (1) AFNOR Certification, (2) Bureau Veritas, (3) DEKRA Certification, (4) GLOBAL Certification, (5) SGS International. Liste des 270+ OTC disponible sur : https://www.inrs.fr/publications/bdd/caces.html. Un employeur NE PEUT PAS délivrer de CACES® en interne (sauf s\'il est lui-même OTC certifié).',
    sources: ['CNAM', 'INRS', 'COFRAC', 'Liste OTC 2025'],
    motsClefs: ['OTC', 'organisme testeur', 'certification', 'COFRAC']
  },
  
  {
    id: 'faq-caces-005',
    categorie: 'CACES®',
    question: 'Comment se déroule l\'examen CACES® ?',
    reponse: 'L\'examen CACES® comprend 2 épreuves : (1) ÉPREUVE THÉORIQUE : QCM de 60 questions (généralement) sur tablette ou papier, durée 30 à 45 min. Seuil de réussite : 70/100 (42 bonnes réponses minimum). Thèmes : réglementation, technologie, stabilité, risques, exploitation. (2) ÉPREUVE PRATIQUE : mise en situation réelle sur l\'engin concerné, durée 20 à 45 min. Le testeur évalue selon une grille : vérifications, conduite, manœuvres, sécurité. Notation A (favorable), B (favorable avec remarques), C (défavorable = échec). Il faut réussir LES DEUX épreuves pour obtenir le CACES®.',
    sources: ['Recommandations CNAM', 'Référentiel RC2020', 'OTC'],
    motsClefs: ['examen', 'QCM', 'pratique', 'testeur', 'épreuves']
  },
  
  {
    id: 'faq-caces-006',
    categorie: 'CACES®',
    question: 'Peut-on passer plusieurs catégories de CACES® en même temps ?',
    reponse: 'OUI, il est possible et courant de passer plusieurs catégories simultanément, surtout dans la même recommandation. Avantages : (1) ÉCONOMIE : la partie théorique est commune, on ne paie qu\'une fois. Par exemple, théorie R489 validée = valable 1 an pour toutes les catégories R489. (2) GAIN DE TEMPS : formations combinées (ex : R489 Cat. 1+3+5 en 4-5 jours au lieu de 3x3 jours séparés). Exemples courants : R489 Cat. 1A+1B+3+5 (chariots polyvalents), R486 Cat. A+B (nacelles), R482 Cat. A+C1 (engins de chantier).',
    sources: ['Recommandations CNAM', 'FAQ CACES 2020', 'Organismes de formation'],
    motsClefs: ['plusieurs catégories', 'combiné', 'économie', 'théorie commune']
  },
  
  {
    id: 'faq-caces-007',
    categorie: 'CACES®',
    question: 'Le CACES® est-il valable dans toute la France ?',
    reponse: 'OUI, le CACES® est valable sur TOUT le territoire français, quelle que soit l\'entreprise ou le secteur d\'activité. C\'est un certificat national reconnu par le Ministère du Travail. MAIS ATTENTION : le CACES® seul ne suffit PAS. Pour travailler dans une nouvelle entreprise, il faut OBLIGATOIREMENT obtenir une AUTORISATION DE CONDUITE spécifique délivrée par le nouvel employeur, qui doit vérifier : (1) le CACES® valide, (2) l\'aptitude médicale, (3) et former aux consignes du nouveau site.',
    sources: ['Code du travail', 'Ministère du Travail', 'INRS ED 6348'],
    motsClefs: ['valable', 'France', 'national', 'nouvelle entreprise']
  },
  
  // ========================================================================
  // CATÉGORIE : AUTORISATION DE CONDUITE
  // ========================================================================
  
  {
    id: 'faq-auth-001',
    categorie: 'Autorisation de conduite',
    question: 'Comment rédiger une autorisation de conduite ?',
    reponse: 'L\'autorisation de conduite doit être un document ÉCRIT, signé par l\'employeur (ou son représentant) et conservé. Contenu minimum : (1) NOM et PRÉNOM du conducteur, (2) ENGIN(S) concerné(s) : type, modèle, catégorie CACES équivalente, (3) SITE(S) d\'utilisation autorisés, (4) DATE de délivrance, (5) SIGNATURE de l\'employeur + CACHET de l\'entreprise, (6) DURÉE de validité (si limitée dans le temps), (7) Pièces jointes recommandées : copie certificat médical, copie CACES (si existant), attestation formation interne, attestation consignes de sécurité signées. Conserver 3 ans minimum.',
    sources: ['Code du travail', 'INRS', 'Modèles CARSAT'],
    motsClefs: ['rédiger', 'document', 'contenu', 'signature', 'cachet']
  },
  
  {
    id: 'faq-auth-002',
    categorie: 'Autorisation de conduite',
    question: 'Quelle est la durée de validité d\'une autorisation de conduite ?',
    reponse: 'La durée de validité n\'est PAS définie par la réglementation. L\'employeur décide. En pratique : (1) L\'autorisation est souvent liée à la validité du CACES® (5 ans) OU de l\'aptitude médicale (5 ans depuis 2025). (2) L\'employeur DOIT réévaluer l\'autorisation en cas de : changement de machine, problème de santé, ajout d\'équipement, changement de site, fin de validité du CACES ou certificat médical, longue absence (>3 mois recommandé). (3) OBLIGATION ANNUELLE : même avec autorisation valide, l\'employeur doit évaluer le conducteur au moins 1 fois par an (R4323-57).',
    sources: ['INRS ED 6348', 'Code du travail R4323-57', 'CARSAT'],
    motsClefs: ['durée validité', 'réévaluation', 'annuelle', 'conditions']
  },
  
  {
    id: 'faq-auth-003',
    categorie: 'Autorisation de conduite',
    question: 'L\'employeur peut-il faire une formation interne pour l\'autorisation de conduite ?',
    reponse: 'OUI, absolument. L\'employeur peut organiser une formation INTERNE sans passer par un CACES®. Conditions : (1) FORMATEUR COMPÉTENT : personne ayant l\'expérience et les compétences techniques ET pédagogiques (pas obligatoirement certifiée, mais l\'employeur doit le justifier). (2) PROGRAMME STRUCTURÉ : formation théorique + pratique basée sur les référentiels INRS (R489, R486, etc.), adaptée aux engins et au site. (3) ÉVALUATION DOCUMENTÉE : tests théoriques et pratiques, avec grille d\'évaluation et résultats archivés. (4) TRAÇABILITÉ : programme, feuilles d\'émargement, attestations, résultats conservés 3 ans. Avantage : moins cher qu\'un CACES®. Inconvénient : l\'employeur assume l\'entière responsabilité de l\'évaluation.',
    sources: ['Code du travail R4323-55', 'INRS', 'Circulaire DRT 99/7'],
    motsClefs: ['formation interne', 'sans CACES', 'formateur', 'évaluation']
  },
  
  {
    id: 'faq-auth-004',
    categorie: 'Autorisation de conduite',
    question: 'Un salarié avec CACES® peut-il conduire sans autorisation de conduite ?',
    reponse: 'NON. Même avec un CACES® valide, le salarié NE PEUT PAS conduire sans autorisation de conduite délivrée par son employeur. Le CACES® prouve la compétence, mais l\'AUTORISATION DE CONDUITE est le document OBLIGATOIRE qui autorise le conducteur à utiliser un engin spécifique sur un site spécifique. En cas d\'accident ou de contrôle sans autorisation, c\'est la RESPONSABILITÉ DE L\'EMPLOYEUR qui est engagée, même si le salarié possède un CACES®.',
    sources: ['Code du travail R4323-56', 'INRS', 'Jurisprudence'],
    motsClefs: ['CACES seul', 'insuffisant', 'autorisation obligatoire']
  },
  
  {
    id: 'faq-auth-005',
    categorie: 'Autorisation de conduite',
    question: 'L\'autorisation de conduite est-elle transférable d\'une entreprise à l\'autre ?',
    reponse: 'NON. L\'autorisation de conduite est PROPRE À L\'ENTREPRISE qui l\'a délivrée. Elle n\'est PAS transférable. Lorsqu\'un salarié change d\'employeur (même avec un CACES® valide), le NOUVEL EMPLOYEUR doit délivrer une NOUVELLE autorisation de conduite après avoir vérifié : (1) CACES® ou formation valide, (2) Aptitude médicale, (3) Connaissance des lieux et consignes du nouveau site. Le CACES®, lui, reste valable (c\'est un certificat personnel), mais l\'autorisation doit être re-délivrée.',
    sources: ['Code du travail', 'INRS ED 6348', 'Circulaire DRT 99/7'],
    motsClefs: ['transférable', 'non', 'nouvelle entreprise', 'nouvelle autorisation']
  },
  
  {
    id: 'faq-auth-006',
    categorie: 'Autorisation de conduite',
    question: 'L\'autorisation de conduite doit-elle être portée sur soi ?',
    reponse: 'La réglementation n\'impose PAS que le conducteur porte l\'autorisation sur lui en permanence. MAIS elle doit être : (1) DISPONIBLE RAPIDEMENT en cas de contrôle de l\'inspection du travail ou des agents CARSAT, (2) ACCESSIBLE sur le site de travail. En pratique : certaines entreprises demandent au conducteur de la porter sur lui (portefeuille, badge), d\'autres la conservent dans le bureau d\'exploitation à proximité. Conseil : la conserver à portée de main pour pouvoir la présenter sous 5 minutes en cas de contrôle.',
    sources: ['INRS', 'Code du travail', 'Pratiques entreprises'],
    motsClefs: ['porter sur soi', 'disponibilité', 'contrôle', 'inspection']
  },
  
  // ========================================================================
  // CATÉGORIE : CAS PARTICULIERS
  // ========================================================================
  
  {
    id: 'faq-cas-001',
    categorie: 'Cas particuliers',
    question: 'Quelle autorisation pour les intérimaires ?',
    reponse: 'CAS SPÉCIFIQUE : (1) L\'ENTREPRISE DE TRAVAIL TEMPORAIRE (ETT) est responsable de la formation et de l\'évaluation des compétences de l\'intérimaire (CACES® ou formation équivalente + aptitude médicale). (2) L\'ENTREPRISE UTILISATRICE doit délivrer l\'autorisation de conduite pour la durée de la mission, après avoir vérifié : le CACES® ou la formation, l\'aptitude médicale, ET formé l\'intérimaire aux consignes du site. (3) En cas d\'accident, la responsabilité peut être PARTAGÉE entre l\'ETT et l\'entreprise utilisatrice si l\'une n\'a pas rempli ses obligations.',
    sources: ['Circulaire DRT 99/7 du 15/06/1999', 'INRS ED 6348', 'Code du travail'],
    motsClefs: ['intérimaire', 'ETT', 'entreprise utilisatrice', 'responsabilité partagée']
  },
  
  {
    id: 'faq-cas-002',
    categorie: 'Cas particuliers',
    question: 'Quelle autorisation pour les salariés d\'entreprises extérieures ?',
    reponse: 'Lorsqu\'un salarié d\'une entreprise extérieure intervient sur un site : (1) L\'EMPLOYEUR (entreprise extérieure) est responsable de : l\'aptitude médicale, le CACES® ou formation équivalente. (2) L\'ENTREPRISE EXTÉRIEURE délivre l\'autorisation de conduite MAIS doit s\'assurer que le salarié connaît les lieux et instructions du site d\'intervention. (3) L\'ENTREPRISE UTILISATRICE (où se déroule l\'intervention) peut exiger de vérifier le CACES® et l\'autorisation, et doit informer sur les consignes spécifiques via le plan de prévention.',
    sources: ['Circulaire DRT 99/7', 'INRS', 'Plan de prévention'],
    motsClefs: ['entreprise extérieure', 'sous-traitant', 'plan de prévention']
  },
  
  {
    id: 'faq-cas-003',
    categorie: 'Cas particuliers',
    question: 'L\'employeur doit-il se délivrer une autorisation à lui-même ?',
    reponse: 'NON, l\'employeur n\'est pas obligé de se délivrer une autorisation de conduite à lui-même. MAIS en cas d\'accident, il doit être capable de PROUVER qu\'il satisfait aux 3 conditions réglementaires : (1) Aptitude médicale (certificat médical), (2) Compétences (CACES® ou formation documentée), (3) Connaissance des lieux (évident puisque c\'est son entreprise). Conseil : même pour l\'employeur, il est recommandé de posséder un CACES® pour faciliter la preuve de compétence.',
    sources: ['INRS ED 6348', 'Code du travail'],
    motsClefs: ['employeur', 'chef entreprise', 'auto-autorisation', 'non obligatoire']
  },
  
  {
    id: 'faq-cas-004',
    categorie: 'Cas particuliers',
    question: 'Un CACES® 1B couvre-t-il automatiquement le 1A ?',
    reponse: 'OUI. Selon la hiérarchie des catégories R489, le CACES® 1B (gerbeurs > 1,20 m) couvre automatiquement la catégorie 1A (transpalettes ≤ 1,20 m) car elle est de niveau inférieur. MAIS l\'inverse n\'est PAS vrai : un CACES® 1A ne couvre PAS le 1B. Principe général : une catégorie "supérieure" couvre les catégories "inférieures" de même type. Attention : cela ne dispense pas l\'employeur de délivrer une autorisation de conduite pour les engins spécifiquement utilisés.',
    sources: ['Recommandation R489', 'FAQ CACES 2020', 'CNAM'],
    motsClefs: ['équivalence', '1B couvre 1A', 'hiérarchie catégories']
  },
  
  {
    id: 'faq-cas-005',
    categorie: 'Cas particuliers',
    question: 'Peut-on conduire occasionnellement sans autorisation ?',
    reponse: 'NON, JAMAIS. La conduite d\'un équipement soumis à autorisation (chariots, nacelles, engins de chantier) nécessite TOUJOURS une autorisation de conduite, même pour une utilisation ponctuelle ou exceptionnelle. Il n\'y a AUCUNE exception pour les "petits déplacements" ou la "conduite occasionnelle". En cas d\'accident, même mineur, l\'employeur sera en infraction grave et sa responsabilité pénale pourra être engagée.',
    sources: ['Code du travail R4323-56', 'INRS', 'Jurisprudence'],
    motsClefs: ['occasionnel', 'exceptionnel', 'toujours obligatoire', 'aucune exception']
  },
  
  // ========================================================================
  // CATÉGORIE : RECYCLAGE
  // ========================================================================
  
  {
    id: 'faq-recy-001',
    categorie: 'Recyclage',
    question: 'Quand faut-il recycler son CACES® ?',
    reponse: 'Le recyclage doit être effectué AVANT l\'échéance du CACES®. Délais selon recommandation : R489, R486, R483, R484, R485, R487, R490 : TOUS LES 5 ANS. R482 (engins de chantier) : TOUS LES 10 ANS. Recommandation : anticiper 3 à 6 mois avant la date d\'échéance pour éviter toute interruption. Si le CACES® expire, le conducteur NE PEUT PLUS conduire jusqu\'à renouvellement. L\'employeur peut alors retirer l\'autorisation de conduite.',
    sources: ['Recommandations CNAM', 'INRS'],
    motsClefs: ['recyclage', 'quand', '5 ans', '10 ans', 'échéance']
  },
  
  {
    id: 'faq-recy-002',
    categorie: 'Recyclage',
    question: 'Le recyclage CACES® est-il plus court que la formation initiale ?',
    reponse: 'OUI. Le recyclage est plus court car il s\'agit d\'actualiser et de valider le maintien des compétences, pas de former depuis zéro. Durées moyennes : RECYCLAGE R489/R486/R482 : 1 à 2 jours (7 à 14 heures) au lieu de 3-5 jours en initial. Contenu : rappels réglementaires, évolutions technologiques, révision pratique, évaluation théorique et pratique. ATTENTION : les épreuves du recyclage sont identiques à l\'initial (même QCM, même pratique, mêmes critères). Un échec au recyclage = nécessité de repasser une formation complète.',
    sources: ['Recommandations CNAM', 'Organismes de formation 2025-2026'],
    motsClefs: ['durée recyclage', 'plus court', '1 à 2 jours']
  },
  
  {
    id: 'faq-recy-003',
    categorie: 'Recyclage',
    question: 'Peut-on recycler un CACES® après son expiration ?',
    reponse: 'OUI, mais avec précautions. Si le CACES® est expiré depuis : MOINS DE 6 MOIS : recyclage possible (selon tolérance des OTC). 6 MOIS À 2 ANS : certains OTC acceptent un recyclage "renforcé" (durée allongée). PLUS DE 2 ANS : il faut généralement repasser une FORMATION INITIALE complète. PENDANT L\'EXPIRATION : le conducteur NE PEUT PAS conduire légalement. L\'employeur doit retirer l\'autorisation de conduite. Conseil : TOUJOURS anticiper le recyclage AVANT échéance.',
    sources: ['Pratiques OTC', 'Recommandations CNAM', 'INRS'],
    motsClefs: ['CACES expiré', 'recyclage après', 'tolérance', 'formation initiale']
  },
  
  {
    id: 'faq-recy-004',
    categorie: 'Recyclage',
    question: 'L\'employeur doit-il réévaluer annuellement les conducteurs ?',
    reponse: 'OUI, c\'est une OBLIGATION RÉGLEMENTAIRE (R4323-57). Même si le CACES® est valide (5 ou 10 ans), l\'employeur doit : (1) ÉVALUER AU MOINS 1 FOIS PAR AN les connaissances et le savoir-faire de chaque conducteur. (2) VÉRIFIER le maintien de l\'aptitude médicale et de la conformité aux consignes. (3) DOCUMENTER cette évaluation (feuille d\'évaluation, compte-rendu). (4) RETIRER l\'autorisation si nécessaire (inaptitude, non-respect règles). Cette évaluation annuelle conditionne le MAINTIEN de l\'autorisation de conduite, indépendamment du CACES®.',
    sources: ['Code du travail R4323-57', 'INRS ED 6348', 'CARSAT'],
    motsClefs: ['évaluation annuelle', 'obligation', 'employeur', 'R4323-57']
  },
  
  // ========================================================================
  // CATÉGORIE : FINANCEMENT
  // ========================================================================
  
  {
    id: 'faq-fin-001',
    categorie: 'Financement',
    question: 'Combien coûte une formation CACES® ?',
    reponse: 'TARIFS MARCHÉ 2025-2026 (moyennes observées) : R489 Cat. 3 (chariot frontal) INTER : 700 à 900 € HT, INTRA : 2500 à 4000 € HT (groupe). R489 Cat. 1+3+5 (combiné) INTER : 950 à 1600 € HT. R486 Cat. A ou B (nacelle) INTER : 700 à 1100 € HT. R486 Cat. A+B INTER : 1200 à 1500 € HT. R482 engins chantier INTER : 1000 à 2000 € HT selon catégories. RECYCLAGE : 30 à 50% moins cher que l\'initial. Facteurs de variation : organisme, région, nombre de stagiaires (intra), durée, matériel fourni.',
    sources: ['Enquête 20+ organismes formation', 'CNFCE, Flobel, Formalogistics, Kab Formation, Promotrans, AFTRAL (2025-2026)'],
    motsClefs: ['prix', 'tarif', 'coût', 'formation']
  },
  
  {
    id: 'faq-fin-002',
    categorie: 'Financement',
    question: 'Le CACES® peut-il être financé par le CPF ?',
    reponse: 'OUI, les formations CACES® sont éligibles au CPF (Compte Personnel de Formation) car elles sont inscrites au Répertoire Spécifique de France Compétences (codes RS). Pour utiliser le CPF : (1) Vérifier son solde sur https://www.moncompteformation.gouv.fr. (2) Chercher une formation CACES® éligible CPF. (3) S\'inscrire directement en ligne. Le CPF est alimenté de 500 € par an (temps plein) dans la limite de 5000 €. Attention : tous les organismes ne sont pas éligibles CPF, vérifier avant inscription.',
    sources: ['France Compétences', 'Répertoire Spécifique', 'MonCompteFormation'],
    motsClefs: ['CPF', 'financement', 'Compte Personnel de Formation', 'éligible']
  },
  
  {
    id: 'faq-fin-003',
    categorie: 'Financement',
    question: 'Les OPCO peuvent-ils financer le CACES® ?',
    reponse: 'OUI, les OPCO (Opérateurs de Compétences) peuvent financer les formations CACES® pour les salariés. Conditions : (1) L\'entreprise doit cotiser à un OPCO (selon sa branche professionnelle). (2) Faire une demande de prise en charge AVANT la formation. (3) Les montants et conditions varient selon l\'OPCO et les accords de branche. Principaux OPCO : AKTO, ATLAS, Constructys, OPCO 2i, OPCO EP, OPCO Mobilités, OPCO Santé, Ocapiat, Uniformation, L\'OPCOMMERCE, AFDAS. Conseil : contacter l\'OPCO de l\'entreprise pour connaître les modalités.',
    sources: ['OPCO', 'France Compétences', 'Ministère du Travail'],
    motsClefs: ['OPCO', 'financement employeur', 'prise en charge']
  },
  
  {
    id: 'faq-fin-004',
    categorie: 'Financement',
    question: 'Pôle emploi peut-il financer le CACES® ?',
    reponse: 'OUI, Pôle emploi peut financer une formation CACES® pour les demandeurs d\'emploi dans le cadre : (1) AIDE INDIVIDUELLE À LA FORMATION (AIF) : prise en charge totale ou partielle si la formation facilite le retour à l\'emploi. (2) ACTION DE FORMATION CONVENTIONNÉE (AFC) : formations collectives financées par Pôle emploi. (3) PRÉPARATION OPÉRATIONNELLE À L\'EMPLOI (POE) : si un employeur s\'engage à embaucher après la formation. Démarche : (1) Identifier un besoin (offre d\'emploi nécessitant le CACES®), (2) Trouver un organisme, (3) Faire un devis, (4) Déposer une demande AIF sur son espace Pôle emploi. Délai de réponse : 10 à 15 jours.',
    sources: ['Pôle emploi', 'AIF', 'Ministère du Travail'],
    motsClefs: ['Pôle emploi', 'demandeur emploi', 'AIF', 'financement']
  },
  
  {
    id: 'faq-fin-005',
    categorie: 'Financement',
    question: 'Une formation interne coûte-t-elle moins cher qu\'un CACES® ?',
    reponse: 'OUI, généralement. FORMATION INTERNE (autorisation sans CACES) : Coût principal = temps formateur interne (ou prestataire externe non certifié). Fourchette observée : 500 à 1200 € HT par personne (formation sur mesure, sans frais de certification). PAS de frais de certification OTC, PAS de frais de dossier CARSAT, PAS de carte CACES plastifiée. CACES® CERTIFIÉ : Inclut formation + certification OTC + frais administratifs + carte. Coût : 700 à 1600 € HT selon catégorie. ÉCONOMIE : 200 à 600 € par personne en formation interne. MAIS : responsabilité totale de l\'employeur, moins reconnu sur le marché du travail.',
    sources: ['Enquête organismes formation', 'Prestataires formation interne', 'INRS'],
    motsClefs: ['coût formation interne', 'moins cher', 'économie', 'sans certification']
  },
  
  // ========================================================================
  // CATÉGORIE : ORGANISMES
  // ========================================================================
  
  {
    id: 'faq-org-001',
    categorie: 'Organismes',
    question: 'Comment choisir un organisme de formation CACES® ?',
    reponse: 'Critères de sélection : (1) CERTIFICATION OTC OBLIGATOIRE : vérifier que l\'organisme est certifié sur https://www.inrs.fr/publications/bdd/caces.html. (2) PROXIMITÉ : choisir un centre proche pour limiter les frais de déplacement. (3) MOYENS MATÉRIELS : vérifier la disponibilité d\'engins adaptés (marque, modèle, état). (4) TAUX DE RÉUSSITE : demander les statistiques (objectif > 90%). (5) AVIS ET RÉPUTATION : consulter les avis en ligne, demander des références. (6) TARIFS : comparer les prix (attention aux offres trop basses = qualité ?). (7) FINANCEMENT : vérifier l\'éligibilité CPF/OPCO. (8) FLEXIBILITÉ : inter ou intra, dates disponibles.',
    sources: ['INRS', 'ASSOCCA', 'Bonnes pratiques organismes'],
    motsClefs: ['choisir organisme', 'critères', 'OTC', 'certification']
  },
  
  {
    id: 'faq-org-002',
    categorie: 'Organismes',
    question: 'Quels sont les principaux organismes de formation CACES® en France ?',
    reponse: 'Quelques organismes nationaux reconnus : (1) AFTRAL : leader national, 140+ centres. (2) APAVE : groupe historique, présence nationale. (3) Bureau Veritas : certification + formation. (4) CNFCE : 45+ centres partenaires. (5) Formalogistics : spécialisé logistique. (6) Promotrans : transport et logistique. (7) CEPIM : Bretagne et régions. (8) Les Formateurs Parisiens : Île-de-France. Il existe 270+ sites OTC certifiés en France (liste exhaustive sur INRS). Vérifier systématiquement la certification OTC avant inscription.',
    sources: ['Liste OTC INRS 2025', 'ASSOCCA', 'Sites organismes'],
    motsClefs: ['organismes', 'AFTRAL', 'APAVE', 'Bureau Veritas', 'CNFCE']
  },
  
  {
    id: 'faq-org-003',
    categorie: 'Organismes',
    question: 'Qu\'est-ce qu\'un testeur CACES® ?',
    reponse: 'Un TESTEUR CACES® est la personne physique qui réalise les épreuves théoriques et pratiques du CACES®. Qualification requise : (1) Être titulaire du CACES® de la catégorie concernée (à jour). (2) Avoir une expérience professionnelle significative (généralement 3+ ans). (3) Suivre une formation pédagogique spécifique. (4) Être qualifié et habilité par un OTC certifié. (5) Respecter les référentiels de la CNAM (RC2020). Le testeur est indépendant du formateur (peut être la même personne mais avec "casquettes" distinctes). Sa mission : ÉVALUER objectivement, pas former.',
    sources: ['Référentiel RC2020', 'CNAM', 'OTC'],
    motsClefs: ['testeur', 'évaluateur', 'qualification', 'habilitation']
  },
  
  {
    id: 'faq-org-004',
    categorie: 'Organismes',
    question: 'Comment vérifier qu\'un organisme est bien certifié OTC ?',
    reponse: 'Méthode officielle : (1) Aller sur https://www.inrs.fr/publications/bdd/caces.html. (2) Sélectionner la RECOMMANDATION (ex : R489) et la RÉGION. (3) Vérifier que l\'organisme apparaît dans la liste avec son numéro de certification. Alternative : (1) Demander à l\'organisme son certificat OTC (délivré par AFNOR, Bureau Veritas, DEKRA, GLOBAL ou SGS). (2) Vérifier la date de validité (certificats valables 3 ans, renouvelables). ATTENTION : un organisme non certifié NE PEUT PAS délivrer de CACES® valide. La "carte CACES" délivrée serait invalide.',
    sources: ['INRS', 'Base OTC', 'CNAM'],
    motsClefs: ['vérifier OTC', 'certification', 'base INRS', 'liste']
  },
  
  // ========================================================================
  // QUESTIONS ADDITIONNELLES
  // ========================================================================
  
  {
    id: 'faq-add-001',
    categorie: 'Réglementaire',
    question: 'Un ancien CACES® R389 est-il encore valable ?',
    reponse: 'OUI, les anciens CACES® restent valables jusqu\'à leur DATE D\'ÉCHÉANCE. Exemples : R389 (chariots) → devient R489 depuis 01/01/2020. R386 (nacelles) → devient R486 depuis 01/01/2020. R372m (engins chantier) → devient R482 depuis 01/01/2020. Un CACES® R389 délivré en 2019 reste valable jusqu\'en 2024 (5 ans). Au RECYCLAGE : il faut repasser le nouveau référentiel (R489 au lieu de R389). Les catégories ont parfois changé (ex : R389 Cat. 3 = R489 Cat. 3, mais R386 1A+3A = R486 Cat. A).',
    sources: ['CNAM', 'FAQ CACES 2020', 'Recommandations'],
    motsClefs: ['ancien CACES', 'R389', 'R386', 'R372', 'validité', 'transition']
  },
  
  {
    id: 'faq-add-002',
    categorie: 'Cas particuliers',
    question: 'Peut-on conduire un chariot thermique avec un CACES® électrique (ou inversement) ?',
    reponse: 'OUI. Les CACES® R489 (chariots) ne distinguent PAS thermique / électrique. Un CACES® R489 Cat. 3 couvre TOUS les chariots frontaux ≤ 6t, qu\'ils soient ÉLECTRIQUES, DIESEL, GPL, ou GNV. MAIS ATTENTION : (1) La FORMATION doit couvrir les spécificités de chaque énergie (recharge batterie vs ravitaillement, risques électriques vs thermiques). (2) L\'EMPLOYEUR doit former aux spécificités des engins utilisés dans l\'entreprise. (3) L\'autorisation de conduite doit préciser les types d\'engins autorisés. Idem pour R486 (nacelles électriques vs diesel).',
    sources: ['Recommandation R489', 'FAQ CACES 2020', 'INRS'],
    motsClefs: ['thermique', 'électrique', 'équivalence', 'énergie']
  },
  
  {
    id: 'faq-add-003',
    categorie: 'CACES®',
    question: 'Le CACES® est-il reconnu à l\'international ?',
    reponse: 'NON, le CACES® est un dispositif FRANÇAIS, non reconnu officiellement à l\'étranger. Pour travailler dans un autre pays : (1) Pays UE : certains pays acceptent le CACES® comme preuve de compétence, mais une formation complémentaire locale peut être requise. (2) Hors UE : généralement, il faut obtenir une certification locale équivalente (ex : ITSSAR au Royaume-Uni, IPAF pour nacelles à l\'international). (3) Le CACES® peut toutefois être un ATOUT dans un CV pour démontrer l\'expérience, mais ne remplace pas les exigences locales. (4) Pour l\'export de compétences, l\'IPAF (International Powered Access Federation) propose des certifications nacelles reconnues dans 80+ pays.',
    sources: ['CNAM', 'IPAF', 'Pratiques internationales'],
    motsClefs: ['international', 'étranger', 'reconnaissance', 'IPAF']
  },
  
  {
    id: 'faq-add-004',
    categorie: 'Réglementaire',
    question: 'Qu\'est-ce que l\'évaluation annuelle obligatoire des conducteurs ?',
    reponse: 'L\'Article R4323-57 impose à l\'employeur de VÉRIFIER RÉGULIÈREMENT que les conditions de délivrance de l\'autorisation de conduite sont toujours remplies. En pratique : (1) ÉVALUATION AU MOINS 1 FOIS PAR AN de chaque conducteur : observation de la conduite, vérification des connaissances, respect des consignes. (2) CONTRÔLE de l\'aptitude médicale (validité certificat). (3) RÉÉVALUATION en cas de : changement d\'engin, incident/accident, longue absence, modification des conditions de travail. (4) TRAÇABILITÉ : documenter les évaluations (fiche, compte-rendu). (5) DÉCISION : maintien, adaptation ou retrait de l\'autorisation. Cette évaluation conditionne le maintien de l\'autorisation, INDÉPENDAMMENT de la validité du CACES®.',
    sources: ['Code du travail R4323-57', 'INRS ED 6348', 'Circulaire DRT 99/7'],
    motsClefs: ['évaluation annuelle', 'R4323-57', 'obligation', 'suivi conducteurs']
  }
];

