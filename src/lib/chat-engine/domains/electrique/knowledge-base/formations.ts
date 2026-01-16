/**
 * FORMATIONS HABILITATIONS ÉLECTRIQUES
 * NF C 18-510 | Code du travail R4544-9 à R4544-11 | INRS ED 6127/6313
 */

export interface FormationElectrique {
  id: string;
  titre: string;
  nom: string;
  type: 'Habilitation Initiale' | 'Habilitation Recyclage';
  profileType: 'initial' | 'recyclage';
  categorie: string;
  symboles_habilitation: string[];
  description: string;
  motsClefs: string[];
  cadre_reglementaire: {
    obligation_employeur: string;
    titre_habilitation_obligatoire: boolean;
    base_legale: string[];
    textes_reference: string[];
    sanctions: string;
  };
  public_cible: {
    profils: string[];
    prerequis: {
      qualification_requise: string;
      diplome_ou_experience?: string;
      competences_techniques?: string[];
      aptitude_medicale: string;
      comprehension_francais: boolean;
      autres: string[];
    };
  };
  objectifs_pedagogiques: string[];
  contenu_formation: {
    duree_totale: string;
    duree_theorique: string;
    duree_pratique: string;
    pratique_minimum: string;
    modules_theoriques: Array<{ titre: string; duree: string; contenu: string[]; }>;
    modules_pratiques: Array<{ titre: string; duree: string; contenu: string[]; }>;
  };
  evaluation: {
    epreuve_theorique: { format: string; duree: string; nb_questions: string; seuil_reussite: string; };
    epreuve_pratique: { format: string; duree: string; criteres_evaluation: string[]; seuil_reussite: string; };
    document_delivre: string;
  };
  certification: {
    delivree_par: string;
    validite: string;
    recyclage_obligatoire: boolean;
    renouvellement_conditions: string[];
  };
  equipements_necessaires: {
    epi: string[];
    epc: string[];
    materiel_pedagogique: string[];
  };
  operations_autorisees: string[];
  limitations_interdictions: string[];
  points_cles_securite: string[];
  sources: string[];
}

const REG_BASE = "L'employeur délivre le titre après : formation + avis médical + vérification compétences. Responsabilité pénale si accident.";

export const FORMATIONS: Record<string, FormationElectrique> = {

  'B0-H0-H0V': {
    id: 'B0-H0-H0V',
    titre: 'B0-H0-H0V - Personnel non électricien',
    nom: 'Habilitation B0-H0-H0V - Travaux d\'ordre non électrique',
    type: 'Habilitation Initiale',
    profileType: 'initial',
    categorie: 'Personnel non électricien',
    symboles_habilitation: ['B0', 'H0', 'H0V', 'B0 Chargé chantier'],
    description: 'Formation pour personnel non électricien travaillant à proximité d\'installations électriques BT/HT sans intervenir dessus.',
    motsClefs: ['B0', 'H0', 'H0V', 'non électricien', 'proximité', 'peintre', 'maçon'],
    cadre_reglementaire: {
      obligation_employeur: REG_BASE,
      titre_habilitation_obligatoire: true,
      base_legale: ['R4544-9', 'R4544-10', 'R4544-11'],
      textes_reference: ['NF C 18-510', 'INRS ED 6127'],
      sanctions: 'Amende 3750€/salarié + responsabilité pénale employeur'
    },
    public_cible: {
      profils: ['Peintre', 'Maçon', 'Plombier', 'Menuisier', 'Élagueur', 'Agent nettoyage', 'Carreleur'],
      prerequis: {
        qualification_requise: 'Aucune compétence électrique requise',
        aptitude_medicale: 'Avis médecin travail obligatoire',
        comprehension_francais: true,
        autres: ['Aucun diplôme requis']
      }
    },
    objectifs_pedagogiques: [
      'Identifier dangers électricité',
      'Connaître domaines tension (TBT/BT/HT)',
      'Respecter zones environnement',
      'Appliquer prescriptions sécurité',
      'Utiliser EPC correctement'
    ],
    contenu_formation: {
      duree_totale: '1,5 à 2 jours (10,5-14h)',
      duree_theorique: '5-7h',
      duree_pratique: '5,5-7h',
      pratique_minimum: '50%',
      modules_theoriques: [
        { titre: 'Réglementation habilitation', duree: '1h', contenu: ['Code travail', 'NF C 18-510', 'Symboles B0/H0/H0V', 'Rôle employeur'] },
        { titre: 'Dangers électricité', duree: '1,5h', contenu: ['Électrisation/électrocution', 'Effets physiologiques', 'Arc électrique', 'Incendie'] },
        { titre: 'Domaines tension/zones', duree: '1h', contenu: ['TBT/BT/HTA/HTB', 'Zones 0/1/2/4', 'Distances limites'] },
        { titre: 'EPC/EPI et documents', duree: '1h', contenu: ['Balisage', 'EPI requis', 'Documents travail', 'Acteurs'] },
        { titre: 'Conduite tenir accident', duree: '0,5h', contenu: ['Protéger/Alerter/Secourir', 'Numéros urgence'] }
      ],
      modules_pratiques: [
        { titre: 'Reconnaissance installations', duree: '2h', contenu: ['Identification zones', 'Repérage risques', 'Lecture signalisation'] },
        { titre: 'Mesures prévention', duree: '2h', contenu: ['Balisage', 'EPC/EPI', 'Respect consignes'] },
        { titre: 'Simulation accident', duree: '1,5h', contenu: ['Réaction accident', 'Alerte secours', 'Évaluation pratique'] }
      ]
    },
    evaluation: {
      epreuve_theorique: { format: 'QCM', duree: '15-30min', nb_questions: '10-20', seuil_reussite: '70%' },
      epreuve_pratique: { format: 'Évaluation maquette', duree: '15-30min', criteres_evaluation: ['Identification risques', 'Respect procédures', 'EPI/EPC'], seuil_reussite: 'Avis favorable' },
      document_delivre: 'Avis après formation'
    },
    certification: {
      delivree_par: 'EMPLOYEUR',
      validite: '3 ans max',
      recyclage_obligatoire: true,
      renouvellement_conditions: ['Recyclage 3 ans', 'Changement fonction', '6 mois interruption']
    },
    equipements_necessaires: {
      epi: ['Casque', 'Chaussures S3', 'Gants', 'Gilet HV'],
      epc: ['Balisage', 'Signalisation', 'Nappe isolante'],
      materiel_pedagogique: ['Maquettes BT/HT', 'EPI complets', 'Supports cours']
    },
    operations_autorisees: ['Travaux non électriques zone balisée', 'Accès locaux électriques sous surveillance'],
    limitations_interdictions: ['Ne permet PAS travaux électriques', 'Ne permet PAS réarmement', 'Ne permet PAS remplacement matériel'],
    points_cles_securite: ['Chiffre 0 = aucune intervention électrique', 'H0V spécifique lignes aériennes HT', 'Toujours respecter balisage'],
    sources: ['NF C 18-510', 'INRS ED 6127', 'Code travail R4544-9/10/11']
  },

  'BS-BE-MANOEUVRE': {
    id: 'BS-BE-MANOEUVRE',
    titre: 'BS-BE Manœuvre - Interventions élémentaires',
    nom: 'Habilitation BS-BE Manœuvre',
    type: 'Habilitation Initiale',
    profileType: 'initial',
    categorie: 'Personnel non électricien',
    symboles_habilitation: ['BS', 'BE Manœuvre BT', 'BE Manœuvre HT'],
    description: 'Formation interventions élémentaires BT (remplacement à l\'identique) et manœuvres exploitation.',
    motsClefs: ['BS', 'BE Manoeuvre', 'boucher', 'commerçant', 'ampoule', 'disjoncteur'],
    cadre_reglementaire: {
      obligation_employeur: REG_BASE,
      titre_habilitation_obligatoire: true,
      base_legale: ['R4544-9', 'R4544-10'],
      textes_reference: ['NF C 18-510 §4.3', 'INRS ED 6127 p28-32'],
      sanctions: 'Responsabilité pénale + amende 3750€/salarié'
    },
    public_cible: {
      profils: ['Boucher', 'Commerçant', 'Gérant', 'Agent maintenance', 'Gardien'],
      prerequis: {
        qualification_requise: 'Aucune compétence électrique requise',
        aptitude_medicale: 'Avis médecin travail obligatoire',
        comprehension_francais: true,
        autres: ['Aucun diplôme']
      }
    },
    objectifs_pedagogiques: [
      'Réaliser interventions élémentaires BT',
      'Remplacer à l\'identique uniquement',
      'Raccorder circuits attente ≤16A',
      'Manœuvrer appareils coupure',
      'Réarmer disjoncteurs',
      'Respecter limites BS'
    ],
    contenu_formation: {
      duree_totale: '2 jours (14h)',
      duree_theorique: '7h',
      duree_pratique: '7h',
      pratique_minimum: '50%',
      modules_theoriques: [
        { titre: 'Réglementation BS', duree: '1h', contenu: ['NF C 18-510 §4.3', 'Symbole BS limites', 'BE Manœuvre', 'Remplacement identique'] },
        { titre: 'Dangers électricité', duree: '1,5h', contenu: ['Effets courant', 'Contacts', 'Arc BT', 'Zones'] },
        { titre: 'Matériel et interventions', duree: '2h', contenu: ['Matériel BT', 'Remplacement identique', 'Circuits attente ≤16A', 'VAT', 'Limites strictes'] },
        { titre: 'EPI/EPC', duree: '1,5h', contenu: ['Gants classe 0', 'Écran facial', 'VAT', 'Mise sécurité'] },
        { titre: 'BE Manœuvre', duree: '1h', contenu: ['Manœuvres exploitation', 'Réarmement', 'Consignes'] }
      ],
      modules_pratiques: [
        { titre: 'Remplacements identiques', duree: '3h', contenu: ['Ampoules/néons', 'Fusibles', 'Prises', 'Interrupteurs', 'Vérification références'] },
        { titre: 'Raccordements attente', duree: '1,5h', contenu: ['Circuits ≤16A', 'Luminaires/prises', 'Couleurs câblage', 'Serrage'] },
        { titre: 'Manœuvres/EPI', duree: '1,5h', contenu: ['Réarmement', 'Manœuvres', 'Port gants', 'VAT'] },
        { titre: 'Mises en situation', duree: '1h', contenu: ['Scénarios réalistes', 'Évaluation'] }
      ]
    },
    evaluation: {
      epreuve_theorique: { format: 'QCM', duree: '30-45min', nb_questions: '20-30', seuil_reussite: '70%' },
      epreuve_pratique: { format: 'Maquettes BT', duree: '20-30min', criteres_evaluation: ['Respect procédures', 'Vérification identique', 'EPI', 'Gestes techniques'], seuil_reussite: 'Avis favorable' },
      document_delivre: 'Avis habilitation BS-BE'
    },
    certification: {
      delivree_par: 'EMPLOYEUR',
      validite: '3 ans max',
      recyclage_obligatoire: true,
      renouvellement_conditions: ['Recyclage 3 ans', 'Changement fonction', '6 mois interruption']
    },
    equipements_necessaires: {
      epi: ['Gants isolants classe 0', 'Écran facial anti-arc', 'Vêtements coton', 'Chaussures S3'],
      epc: ['VAT', 'Outillage isolé 1000V', 'Cadenas', 'Balisage'],
      materiel_pedagogique: ['Maquettes BT', 'Matériel réel', 'EPI complets', 'VAT']
    },
    operations_autorisees: ['Remplacement ampoules/fusibles/prises à l\'identique', 'Raccordement circuits attente ≤16A', 'Réarmement disjoncteurs', 'Manœuvres exploitation'],
    limitations_interdictions: ['Uniquement à l\'identique', 'Pas modifications', 'Pas création circuits', 'Pas intervention tableaux', 'Pas consignation'],
    points_cles_securite: ['BS = élémentaire uniquement', 'Mot-clé: IDENTIQUE', 'Formation la plus demandée commerçants', 'BS inclut B0', 'Doute = arrêt'],
    sources: ['NF C 18-510 §4.3', 'INRS ED 6127 p28-32', 'Code travail R4544']
  },

  'B1-B2-BC-BR': {
    id: 'B1-B2-BC-BR',
    titre: 'B1-B2-BC-BR - Électriciens qualifiés BT',
    nom: 'Habilitation B1-B2-BC-BR - Travaux/interventions BT',
    type: 'Habilitation Initiale',
    profileType: 'initial',
    categorie: 'Électricien qualifié',
    symboles_habilitation: ['B1', 'B2', 'BC', 'BR'],
    description: 'Formation électriciens qualifiés pour travaux, interventions et consignations BT.',
    motsClefs: ['B1', 'B2', 'BC', 'BR', 'électricien', 'travaux BT', 'intervention'],
    cadre_reglementaire: {
      obligation_employeur: REG_BASE,
      titre_habilitation_obligatoire: true,
      base_legale: ['R4544-9', 'R4544-10'],
      textes_reference: ['NF C 18-510', 'INRS ED 6127'],
      sanctions: 'Responsabilité pénale employeur'
    },
    public_cible: {
      profils: ['Électricien professionnel', 'Installateur électrique', 'Technicien maintenance électrique', 'Électricien industriel'],
      prerequis: {
        qualification_requise: 'Électricien qualifié OBLIGATOIRE',
        diplome_ou_experience: 'CAP/BEP/BAC PRO électrotechnique OU 2 ans expérience',
        competences_techniques: ['Grandeurs électriques', 'Loi Ohm', 'Schémas BT', 'Appareillage BT'],
        aptitude_medicale: 'Avis médecin travail obligatoire',
        comprehension_francais: true,
        autres: []
      }
    },
    objectifs_pedagogiques: [
      'Réaliser travaux électriques hors tension BT',
      'Diriger équipe travaux (B2)',
      'Consigner installations (BC)',
      'Intervenir dépannage maintenance (BR)',
      'Appliquer NF C 18-510 strictement'
    ],
    contenu_formation: {
      duree_totale: '3 jours (21h)',
      duree_theorique: '10,5h',
      duree_pratique: '10,5h',
      pratique_minimum: '50%',
      modules_theoriques: [
        { titre: 'Réglementation électricien', duree: '2h', contenu: ['NF C 18-510 complète', 'Symboles B1/B2/BC/BR', 'Attributions', 'Responsabilités'] },
        { titre: 'Risques BT spécifiques', duree: '1,5h', contenu: ['Arc BT', 'Court-circuit', 'Risques travaux', 'Mesures prévention'] },
        { titre: 'Consignation BT', duree: '2h', contenu: ['Procédure 5 étapes', 'VAT', 'Condamnation', 'Attestation consignation'] },
        { titre: 'Interventions générales', duree: '2h', contenu: ['BR limites', 'Dépannage', 'Maintenance', 'Essais/mesures'] },
        { titre: 'Documents et organisation', duree: '1,5h', contenu: ['Autorisation travail', 'Instruction sécurité', 'Organisation chantier B2'] }
      ],
      modules_pratiques: [
        { titre: 'Consignation complète BT', duree: '3h', contenu: ['Séparation', 'Condamnation', 'VAT', 'MALT', 'Balisage'] },
        { titre: 'Travaux hors tension', duree: '3h', contenu: ['Câblage tableaux', 'Raccordements', 'Pose appareillage', 'Vérifications'] },
        { titre: 'Interventions BR', duree: '2h', contenu: ['Dépannages courants', 'Mesures', 'Recherche pannes'] },
        { titre: 'Direction travaux B2', duree: '2,5h', contenu: ['Organisation équipe', 'Instructions sécurité', 'Évaluation'] }
      ]
    },
    evaluation: {
      epreuve_theorique: { format: 'QCM', duree: '45min', nb_questions: '30-40', seuil_reussite: '70%' },
      epreuve_pratique: { format: 'Installations BT réelles', duree: '45-60min', criteres_evaluation: ['Consignation complète', 'VAT correcte', 'EPI/EPC', 'NF C 18-510', 'Gestes techniques', 'Organisation B2'], seuil_reussite: 'Avis favorable' },
      document_delivre: 'Avis habilitation détaillé'
    },
    certification: {
      delivree_par: 'EMPLOYEUR',
      validite: '3 ans max',
      recyclage_obligatoire: true,
      renouvellement_conditions: ['Recyclage 3 ans', 'Changement fonction', '6 mois interruption']
    },
    equipements_necessaires: {
      epi: ['Gants isolants classe 0/1', 'Écran facial classe 2', 'Vêtements ignifugés', 'Casque isolant', 'Tapis isolant'],
      epc: ['VAT BT', 'Outillage isolé', 'Cadenas consignation', 'Nappe isolante'],
      materiel_pedagogique: ['Installations BT réelles', 'Tableaux didactiques', 'VAT', 'EPI complets']
    },
    operations_autorisees: ['B1: travaux sous direction B2', 'B2: direction travaux/équipe', 'BC: consignation BT', 'BR: interventions générales', 'Création/modification installations', 'Essais/mesures'],
    limitations_interdictions: ['B1 travaille sous direction B2', 'BR interventions courtes', 'BT uniquement ≤1000V', 'HT nécessite H1/H2'],
    points_cles_securite: ['Réservé électriciens qualifiés', 'Non-électriciens interdits', 'Consignation BC stricte', 'BR limité interventions courtes'],
    sources: ['NF C 18-510', 'INRS ED 6127', 'Code travail R4544']
  },

  'B1V-B2V': {
    id: 'B1V-B2V',
    titre: 'B1V-B2V - Voisinage BT',
    nom: 'Habilitation B1V-B2V - Travaux voisinage BT',
    type: 'Habilitation Initiale',
    profileType: 'initial',
    categorie: 'Électricien qualifié',
    symboles_habilitation: ['B1V', 'B2V'],
    description: 'Formation électriciens travaillant au voisinage pièces nues sous tension BT.',
    motsClefs: ['B1V', 'B2V', 'voisinage', 'BT', 'électricien'],
    cadre_reglementaire: {
      obligation_employeur: REG_BASE,
      titre_habilitation_obligatoire: true,
      base_legale: ['R4544-9', 'R4544-10'],
      textes_reference: ['NF C 18-510 §7.2', 'INRS ED 6127'],
      sanctions: 'Responsabilité pénale'
    },
    public_cible: {
      profils: ['Électricien maintenance', 'Électricien dépannage', 'Installateur'],
      prerequis: {
        qualification_requise: 'Électricien qualifié',
        diplome_ou_experience: 'CAP/BEP électrotechnique OU 2 ans',
        competences_techniques: ['Maîtrise BT', 'Appareillage', 'Schémas'],
        aptitude_medicale: 'Avis médecin travail',
        comprehension_francais: true,
        autres: []
      }
    },
    objectifs_pedagogiques: [
      'Travailler voisinage pièces nues BT',
      'Respecter distances DMA/DLI',
      'Mettre en œuvre protections voisinage',
      'Utiliser EPI/EPC voisinage'
    ],
    contenu_formation: {
      duree_totale: '3 jours (21h)',
      duree_theorique: '10,5h',
      duree_pratique: '10,5h',
      pratique_minimum: '50%',
      modules_theoriques: [
        { titre: 'Risques voisinage', duree: '2h', contenu: ['Voisinage pièces nues', 'Distances DMA/DLI', 'Zone 1', 'Mesures protection'] },
        { titre: 'Symboles B1V/B2V', duree: '1,5h', contenu: ['Rôles', 'Limites', 'B2V direction', 'Procédures'] },
        { titre: 'Protections voisinage', duree: '2h', contenu: ['Écrans/nappes', 'Surveillance', 'EPI renforcés'] }
      ],
      modules_pratiques: [
        { titre: 'Travaux voisinage', duree: '3h', contenu: ['Simulations voisinage', 'Écrans/nappes', 'Distances respect'] },
        { titre: 'EPI/EPC voisinage', duree: '2h', contenu: ['Utilisation', 'Vérifications'] },
        { titre: 'Mises en situation', duree: '2h', contenu: ['Scénarios réalistes', 'Évaluation'] }
      ]
    },
    evaluation: {
      epreuve_theorique: { format: 'QCM', duree: '45min', nb_questions: '30-40', seuil_reussite: '70%' },
      epreuve_pratique: { format: 'Voisinage réel', duree: '30min', criteres_evaluation: ['Distances respect', 'Protections', 'EPI/EPC', 'Identification risques'], seuil_reussite: 'Avis favorable' },
      document_delivre: 'Avis habilitation'
    },
    certification: {
      delivree_par: 'EMPLOYEUR',
      validite: '3 ans max',
      recyclage_obligatoire: true,
      renouvellement_conditions: ['Recyclage 3 ans']
    },
    equipements_necessaires: {
      epi: ['Gants isolants', 'Écran facial renforcé', 'Vêtements ignifugés'],
      epc: ['Écrans/nappes isolantes', 'Tapis isolant'],
      materiel_pedagogique: ['Installations voisinage', 'EPI']
    },
    operations_autorisees: ['Travaux voisinage pièces nues BT', 'Travaux armoires sous tension', 'Interventions proximité'],
    limitations_interdictions: ['Zone voisinage uniquement', 'Protections obligatoires', 'Travaux sous tension complexes interdits'],
    points_cles_securite: ['Souvent couplé B1-B2', 'B1V: exécutant sous B2V', 'B2V: chargé travaux voisinage', 'Risques accrus'],
    sources: ['NF C 18-510 §7.2', 'INRS ED 6127']
  },

  'H1-H2-HC-HE': {
    id: 'H1-H2-HC-HE',
    titre: 'H1-H2-HC-HE - Haute tension',
    nom: 'Habilitation H1-H2-HC-HE - Travaux HT',
    type: 'Habilitation Initiale',
    profileType: 'initial',
    categorie: 'Électricien qualifié HT',
    symboles_habilitation: ['H1', 'H2', 'HC', 'HE'],
    description: 'Formation électriciens haute tension HTA/HTB.',
    motsClefs: ['H1', 'H2', 'HC', 'HE', 'haute tension', 'HTA', 'HTB'],
    cadre_reglementaire: {
      obligation_employeur: REG_BASE,
      titre_habilitation_obligatoire: true,
      base_legale: ['R4544-9', 'R4544-10'],
      textes_reference: ['NF C 18-510', 'INRS ED 6313'],
      sanctions: 'Responsabilité pénale'
    },
    public_cible: {
      profils: ['Électricien HT', 'Technicien postes HT', 'Agent exploitation HT'],
      prerequis: {
        qualification_requise: 'Électricien qualifié + expérience HT',
        diplome_ou_experience: 'Formation électricien + expérience HT obligatoire',
        competences_techniques: ['Maîtrise électricité', 'Connaissance HT', 'Schémas HT'],
        aptitude_medicale: 'Avis médecin travail',
        comprehension_francais: true,
        autres: []
      }
    },
    objectifs_pedagogiques: [
      'Réaliser travaux HT hors tension',
      'Diriger travaux HT (H2)',
      'Consigner HT (HC)',
      'Essais/mesures HT (HE)'
    ],
    contenu_formation: {
      duree_totale: '3 jours (21h)',
      duree_theorique: '10,5h',
      duree_pratique: '10,5h',
      pratique_minimum: '50%',
      modules_theoriques: [
        { titre: 'Réglementation HT', duree: '2h', contenu: ['NF C 18-510 HT', 'Symboles H1/H2/HC/HE', 'Attributions', 'Responsabilités'] },
        { titre: 'Risques HT spécifiques', duree: '2h', contenu: ['Arc HT', 'Distances HT', 'Tension induite', 'Surtensions'] },
        { titre: 'Consignation HT', duree: '2h', contenu: ['Procédure HT', 'VAT HT', 'Condamnation', 'MALT HT'] },
        { titre: 'Essais/mesures HT', duree: '1,5h', contenu: ['Mesures HT', 'Essais', 'Appareils HE'] }
      ],
      modules_pratiques: [
        { titre: 'Consignation HT', duree: '3h', contenu: ['Procédure complète HT', 'VAT HT', 'Condamnation HT'] },
        { titre: 'Travaux HT', duree: '3h', contenu: ['Travaux postes HT', 'Raccordements HT'] },
        { titre: 'Essais HT', duree: '2h', contenu: ['Mesures HT', 'Essais', 'HE'] }
      ]
    },
    evaluation: {
      epreuve_theorique: { format: 'QCM', duree: '45min', nb_questions: '30-40', seuil_reussite: '70%' },
      epreuve_pratique: { format: 'Installations HT', duree: '45-60min', criteres_evaluation: ['Consignation HT', 'VAT HT', 'EPI HT', 'Procédures', 'Distances'], seuil_reussite: 'Avis favorable' },
      document_delivre: 'Avis habilitation HT'
    },
    certification: {
      delivree_par: 'EMPLOYEUR',
      validite: '3 ans max',
      recyclage_obligatoire: true,
      renouvellement_conditions: ['Recyclage 3 ans']
    },
    equipements_necessaires: {
      epi: ['Gants isolants classe 2/3/4 (>7500V)', 'Écran facial classe 3', 'Vêtements arc HT'],
      epc: ['VAT HT', 'Perches isolantes HT', 'Cadenas consignation HT'],
      materiel_pedagogique: ['Installations HT', 'VAT HT', 'EPI HT']
    },
    operations_autorisees: ['H1: travaux HT sous H2', 'H2: direction travaux HT', 'HC: consignation HT', 'HE: essais/mesures HT'],
    limitations_interdictions: ['H1 sous direction H2', 'Risques majeurs HT', 'Formation très spécialisée'],
    points_cles_securite: ['HT = risques majeurs', 'Expérience HT obligatoire', 'Distances sécurité accrues'],
    sources: ['NF C 18-510', 'INRS ED 6313']
  },

  'BP': {
    id: 'BP',
    titre: 'BP - Photovoltaïque',
    nom: 'Habilitation BP - Photovoltaïque NF C 18-550',
    type: 'Habilitation Initiale',
    profileType: 'initial',
    categorie: 'Électricien qualifié',
    symboles_habilitation: ['BP'],
    description: 'Formation électriciens installateurs/mainteneurs photovoltaïque.',
    motsClefs: ['BP', 'photovoltaïque', 'PV', 'solaire', 'NF C 18-550'],
    cadre_reglementaire: {
      obligation_employeur: REG_BASE,
      titre_habilitation_obligatoire: true,
      base_legale: ['R4544-9', 'R4544-10'],
      textes_reference: ['NF C 18-510', 'NF C 15-100', 'NF C 18-550'],
      sanctions: 'Responsabilité pénale'
    },
    public_cible: {
      profils: ['Installateur PV', 'Mainteneur PV', 'Électricien solaire'],
      prerequis: {
        qualification_requise: 'Électricien qualifié',
        diplome_ou_experience: 'Formation électricien',
        competences_techniques: ['Électricité', 'Courant continu'],
        aptitude_medicale: 'Avis médecin travail',
        comprehension_francais: true,
        autres: []
      }
    },
    objectifs_pedagogiques: [
      'Installer systèmes PV',
      'Raccorder DC et AC',
      'Maintenir installations PV',
      'Identifier risques PV spécifiques'
    ],
    contenu_formation: {
      duree_totale: '2 jours (14h)',
      duree_theorique: '7h',
      duree_pratique: '7h',
      pratique_minimum: '50%',
      modules_theoriques: [
        { titre: 'Technologie PV', duree: '2h', contenu: ['Modules PV', 'Onduleurs', 'Courant DC', 'Normes PV'] },
        { titre: 'Risques PV spécifiques', duree: '2h', contenu: ['Tension permanente', 'Arc DC', 'Impossibilité consignation DC', 'Risques toiture'] },
        { titre: 'Raccordement PV', duree: '1,5h', contenu: ['DC/AC', 'Protection', 'Mise terre'] },
        { titre: 'Maintenance PV', duree: '1,5h', contenu: ['Dépannage', 'Mesures PV', 'Vérifications'] }
      ],
      modules_pratiques: [
        { titre: 'Installation PV', duree: '2h', contenu: ['Raccordements DC', 'Onduleurs', 'Protections'] },
        { titre: 'Mesures PV', duree: '2h', contenu: ['Mesures DC/AC', 'Tests modules', 'Vérifications'] },
        { titre: 'Maintenance PV', duree: '2h', contenu: ['Dépannages', 'Recherche pannes', 'EPI PV'] }
      ]
    },
    evaluation: {
      epreuve_theorique: { format: 'QCM', duree: '30min', nb_questions: '20-30', seuil_reussite: '70%' },
      epreuve_pratique: { format: 'Installation PV', duree: '30min', criteres_evaluation: ['Raccordements DC/AC', 'Mesures', 'EPI', 'Risques PV'], seuil_reussite: 'Avis favorable' },
      document_delivre: 'Avis habilitation BP'
    },
    certification: {
      delivree_par: 'EMPLOYEUR',
      validite: '3 ans max',
      recyclage_obligatoire: true,
      renouvellement_conditions: ['Recyclage 3 ans']
    },
    equipements_necessaires: {
      epi: ['Gants isolants', 'Écran facial', 'Harnais (toiture)'],
      epc: ['Détecteur tension DC', 'Outillage isolé'],
      materiel_pedagogique: ['Installations PV', 'Modules', 'Onduleurs', 'EPI']
    },
    operations_autorisees: ['Installation PV', 'Raccordement DC/AC', 'Maintenance PV', 'Dépannage onduleurs'],
    limitations_interdictions: ['Modules toujours sous tension (lumière)', 'Impossibilité consignation DC complète', 'Risques toiture'],
    points_cles_securite: ['Tension permanente DC', 'Arc DC dangereux', 'Souvent couplé formation hauteur'],
    sources: ['NF C 18-510', 'NF C 15-100', 'NF C 18-550']
  },

  'B0-H0-RECYCLAGE': {
    id: 'B0-H0-RECYCLAGE',
    titre: 'Recyclage B0-H0-H0V',
    nom: 'Recyclage Habilitation B0-H0-H0V',
    type: 'Habilitation Recyclage',
    profileType: 'recyclage',
    categorie: 'Personnel non électricien',
    symboles_habilitation: ['B0', 'H0', 'H0V'],
    description: 'Recyclage obligatoire tous les 3 ans pour habilitation B0-H0-H0V.',
    motsClefs: ['recyclage', 'B0', 'H0', 'révision'],
    cadre_reglementaire: {
      obligation_employeur: 'Recyclage OBLIGATOIRE tous les 3 ans selon NF C 18-510.',
      titre_habilitation_obligatoire: true,
      base_legale: ['R4544-11'],
      textes_reference: ['NF C 18-510'],
      sanctions: 'Habilitation invalide si recyclage non fait'
    },
    public_cible: {
      profils: ['Tous profils ayant suivi formation initiale B0-H0-H0V'],
      prerequis: {
        qualification_requise: 'Avoir suivi formation initiale',
        aptitude_medicale: 'Avis médical à jour',
        comprehension_francais: true,
        autres: ['Avoir pratiqué']
      }
    },
    objectifs_pedagogiques: [
      'Actualiser connaissances',
      'Réviser risques électriques',
      'Revoir zones environnement',
      'Perfectionnement pratique'
    ],
    contenu_formation: {
      duree_totale: '1 jour (7h)',
      duree_theorique: '3,5h',
      duree_pratique: '3,5h',
      pratique_minimum: '50%',
      modules_theoriques: [
        { titre: 'Révision réglementation', duree: '1h', contenu: ['Rappels NF C 18-510', 'Évolutions réglementaires'] },
        { titre: 'Rappel risques', duree: '1h', contenu: ['Dangers électricité', 'Retours expérience'] },
        { titre: 'Révision zones/limites', duree: '1h', contenu: ['Zones 0/1/2/4', 'Limites B0/H0'] }
      ],
      modules_pratiques: [
        { titre: 'Exercices révision', duree: '2h', contenu: ['Identification zones', 'Balisage', 'EPI'] },
        { titre: 'Évaluation recyclage', duree: '1,5h', contenu: ['Évaluation théorie/pratique'] }
      ]
    },
    evaluation: {
      epreuve_theorique: { format: 'QCM', duree: '15min', nb_questions: '10-15', seuil_reussite: '70%' },
      epreuve_pratique: { format: 'Exercices pratiques', duree: '15min', criteres_evaluation: ['Respect procédures', 'EPI', 'Identification'], seuil_reussite: 'Avis favorable' },
      document_delivre: 'Nouvel avis habilitation B0-H0 (3 ans)'
    },
    certification: {
      delivree_par: 'EMPLOYEUR',
      validite: '3 ans',
      recyclage_obligatoire: true,
      renouvellement_conditions: ['Recyclage tous les 3 ans']
    },
    equipements_necessaires: {
      epi: ['Identiques formation initiale'],
      epc: ['Identiques formation initiale'],
      materiel_pedagogique: ['Maquettes', 'EPI']
    },
    operations_autorisees: ['Identiques formation initiale'],
    limitations_interdictions: ['Identiques formation initiale'],
    points_cles_securite: ['Recyclage OBLIGATOIRE', 'Durée 1 jour', 'Révision + actualisation'],
    sources: ['NF C 18-510', 'INRS ED 6127']
  },

  'BS-BE-RECYCLAGE': {
    id: 'BS-BE-RECYCLAGE',
    titre: 'Recyclage BS-BE Manœuvre',
    nom: 'Recyclage Habilitation BS-BE Manœuvre',
    type: 'Habilitation Recyclage',
    profileType: 'recyclage',
    categorie: 'Personnel non électricien',
    symboles_habilitation: ['BS', 'BE Manœuvre'],
    description: 'Recyclage obligatoire tous les 3 ans pour habilitation BS-BE.',
    motsClefs: ['recyclage', 'BS', 'BE Manoeuvre'],
    cadre_reglementaire: {
      obligation_employeur: 'Recyclage OBLIGATOIRE tous les 3 ans.',
      titre_habilitation_obligatoire: true,
      base_legale: ['R4544-11'],
      textes_reference: ['NF C 18-510 §4.3'],
      sanctions: 'Habilitation invalide'
    },
    public_cible: {
      profils: ['Tous profils ayant suivi BS-BE initial'],
      prerequis: {
        qualification_requise: 'Avoir suivi BS initial',
        aptitude_medicale: 'Avis à jour',
        comprehension_francais: true,
        autres: ['Pratique régulière']
      }
    },
    objectifs_pedagogiques: [
      'Actualiser connaissances BS',
      'Réviser limites interventions',
      'Revoir remplacement identique',
      'Perfectionnement pratique'
    ],
    contenu_formation: {
      duree_totale: '1,5 jour (10,5h)',
      duree_theorique: '5h',
      duree_pratique: '5,5h',
      pratique_minimum: '50%',
      modules_theoriques: [
        { titre: 'Révision BS', duree: '1,5h', contenu: ['Rappels BS', 'Évolutions', 'Limites strictes'] },
        { titre: 'Rappel risques BT', duree: '1h', contenu: ['Dangers BT', 'Retours expérience'] },
        { titre: 'Révision matériel', duree: '1,5h', contenu: ['Identique', 'Circuits attente', 'VAT'] }
      ],
      modules_pratiques: [
        { titre: 'Remplacements révision', duree: '2h', contenu: ['Ampoules/prises/fusibles', 'Vérification identique'] },
        { titre: 'Manœuvres/EPI', duree: '1,5h', contenu: ['Réarmement', 'Gants/écran', 'VAT'] },
        { titre: 'Évaluation recyclage', duree: '2h', contenu: ['Évaluation complète'] }
      ]
    },
    evaluation: {
      epreuve_theorique: { format: 'QCM', duree: '20min', nb_questions: '15-20', seuil_reussite: '70%' },
      epreuve_pratique: { format: 'Maquettes BT', duree: '20min', criteres_evaluation: ['Procédures', 'Identique', 'EPI', 'Gestes'], seuil_reussite: 'Avis favorable' },
      document_delivre: 'Nouvel avis habilitation BS-BE (3 ans)'
    },
    certification: {
      delivree_par: 'EMPLOYEUR',
      validite: '3 ans',
      recyclage_obligatoire: true,
      renouvellement_conditions: ['Recyclage 3 ans']
    },
    equipements_necessaires: {
      epi: ['Identiques initial'],
      epc: ['Identiques initial'],
      materiel_pedagogique: ['Maquettes BT', 'EPI', 'VAT']
    },
    operations_autorisees: ['Identiques initial'],
    limitations_interdictions: ['Identiques initial'],
    points_cles_securite: ['Recyclage OBLIGATOIRE 3 ans', 'Durée 1,5 jour', 'Révision complète'],
    sources: ['NF C 18-510 §4.3']
  },

  'B1-B2-RECYCLAGE': {
    id: 'B1-B2-RECYCLAGE',
    titre: 'Recyclage B1-B2-BC-BR',
    nom: 'Recyclage Habilitation B1-B2-BC-BR',
    type: 'Habilitation Recyclage',
    profileType: 'recyclage',
    categorie: 'Électricien qualifié',
    symboles_habilitation: ['B1', 'B2', 'BC', 'BR'],
    description: 'Recyclage obligatoire tous les 3 ans pour électriciens B1-B2-BC-BR.',
    motsClefs: ['recyclage', 'B1', 'B2', 'électricien'],
    cadre_reglementaire: {
      obligation_employeur: 'Recyclage OBLIGATOIRE 3 ans.',
      titre_habilitation_obligatoire: true,
      base_legale: ['R4544-11'],
      textes_reference: ['NF C 18-510'],
      sanctions: 'Habilitation invalide'
    },
    public_cible: {
      profils: ['Électriciens ayant suivi B1-B2 initial'],
      prerequis: {
        qualification_requise: 'Formation initiale B1-B2',
        aptitude_medicale: 'Avis à jour',
        comprehension_francais: true,
        autres: ['Pratique régulière travaux BT']
      }
    },
    objectifs_pedagogiques: [
      'Actualiser NF C 18-510',
      'Réviser consignation',
      'Revoir procédures travaux',
      'Perfectionnement'
    ],
    contenu_formation: {
      duree_totale: '1,5 jour (10,5h)',
      duree_theorique: '5h',
      duree_pratique: '5,5h',
      pratique_minimum: '50%',
      modules_theoriques: [
        { titre: 'Actualisation réglementaire', duree: '1,5h', contenu: ['Évolutions NF C 18-510', 'Retours expérience'] },
        { titre: 'Révision consignation', duree: '1,5h', contenu: ['Procédure 5 étapes', 'VAT', 'Attestation'] },
        { titre: 'Rappel travaux/interventions', duree: '2h', contenu: ['B1/B2/BC/BR', 'Organisation', 'Documents'] }
      ],
      modules_pratiques: [
        { titre: 'Consignation BT révision', duree: '2h', contenu: ['Procédure complète', 'VAT', 'Condamnation'] },
        { titre: 'Travaux pratiques', duree: '2h', contenu: ['Câblage', 'Raccordements', 'Vérifications'] },
        { titre: 'Évaluation recyclage', duree: '1,5h', contenu: ['Évaluation complète'] }
      ]
    },
    evaluation: {
      epreuve_theorique: { format: 'QCM', duree: '30min', nb_questions: '20-30', seuil_reussite: '70%' },
      epreuve_pratique: { format: 'Installations BT', duree: '30min', criteres_evaluation: ['Consignation', 'VAT', 'Procédures', 'Gestes'], seuil_reussite: 'Avis favorable' },
      document_delivre: 'Nouvel avis habilitation B1-B2 (3 ans)'
    },
    certification: {
      delivree_par: 'EMPLOYEUR',
      validite: '3 ans',
      recyclage_obligatoire: true,
      renouvellement_conditions: ['Recyclage 3 ans']
    },
    equipements_necessaires: {
      epi: ['Identiques initial'],
      epc: ['Identiques initial'],
      materiel_pedagogique: ['Installations BT', 'VAT', 'EPI']
    },
    operations_autorisees: ['Identiques initial'],
    limitations_interdictions: ['Identiques initial'],
    points_cles_securite: ['Recyclage OBLIGATOIRE', '1,5 jour', 'Révision consignation essentielle'],
    sources: ['NF C 18-510', 'INRS ED 6127']
  },

  'H1-H2-RECYCLAGE': {
    id: 'H1-H2-RECYCLAGE',
    titre: 'Recyclage H1-H2-HC-HE',
    nom: 'Recyclage Habilitation H1-H2-HC-HE',
    type: 'Habilitation Recyclage',
    profileType: 'recyclage',
    categorie: 'Électricien qualifié HT',
    symboles_habilitation: ['H1', 'H2', 'HC', 'HE'],
    description: 'Recyclage obligatoire tous les 3 ans pour électriciens HT.',
    motsClefs: ['recyclage', 'H1', 'H2', 'HT'],
    cadre_reglementaire: {
      obligation_employeur: 'Recyclage OBLIGATOIRE 3 ans.',
      titre_habilitation_obligatoire: true,
      base_legale: ['R4544-11'],
      textes_reference: ['NF C 18-510', 'INRS ED 6313'],
      sanctions: 'Habilitation invalide'
    },
    public_cible: {
      profils: ['Électriciens HT ayant suivi H1-H2 initial'],
      prerequis: {
        qualification_requise: 'Formation initiale H1-H2',
        aptitude_medicale: 'Avis à jour',
        comprehension_francais: true,
        autres: ['Pratique HT régulière']
      }
    },
    objectifs_pedagogiques: [
      'Actualiser connaissances HT',
      'Réviser consignation HT',
      'Revoir procédures HT',
      'Perfectionnement'
    ],
    contenu_formation: {
      duree_totale: '1,5 jour (10,5h)',
      duree_theorique: '5h',
      duree_pratique: '5,5h',
      pratique_minimum: '50%',
      modules_theoriques: [
        { titre: 'Actualisation HT', duree: '1,5h', contenu: ['Évolutions réglementaires HT', 'Retours expérience HT'] },
        { titre: 'Révision consignation HT', duree: '1,5h', contenu: ['Procédure HT', 'VAT HT', 'MALT HT'] },
        { titre: 'Rappel travaux HT', duree: '2h', contenu: ['H1/H2/HC/HE', 'Risques HT', 'Documents'] }
      ],
      modules_pratiques: [
        { titre: 'Consignation HT révision', duree: '2h', contenu: ['Procédure HT complète', 'VAT HT'] },
        { titre: 'Travaux HT pratiques', duree: '2h', contenu: ['Travaux postes HT', 'Essais HT'] },
        { titre: 'Évaluation recyclage', duree: '1,5h', contenu: ['Évaluation HT complète'] }
      ]
    },
    evaluation: {
      epreuve_theorique: { format: 'QCM', duree: '30min', nb_questions: '20-30', seuil_reussite: '70%' },
      epreuve_pratique: { format: 'Installations HT', duree: '30min', criteres_evaluation: ['Consignation HT', 'VAT HT', 'Procédures', 'Distances'], seuil_reussite: 'Avis favorable' },
      document_delivre: 'Nouvel avis habilitation H1-H2 (3 ans)'
    },
    certification: {
      delivree_par: 'EMPLOYEUR',
      validite: '3 ans',
      recyclage_obligatoire: true,
      renouvellement_conditions: ['Recyclage 3 ans']
    },
    equipements_necessaires: {
      epi: ['Identiques initial'],
      epc: ['Identiques initial'],
      materiel_pedagogique: ['Installations HT', 'VAT HT', 'EPI HT']
    },
    operations_autorisees: ['Identiques initial'],
    limitations_interdictions: ['Identiques initial'],
    points_cles_securite: ['Recyclage OBLIGATOIRE', '1,5 jour', 'Révision HT critique'],
    sources: ['NF C 18-510', 'INRS ED 6313']
  },

  'BP-RECYCLAGE': {
    id: 'BP-RECYCLAGE',
    titre: 'Recyclage BP Photovoltaïque',
    nom: 'Recyclage Habilitation BP Photovoltaïque',
    type: 'Habilitation Recyclage',
    profileType: 'recyclage',
    categorie: 'Électricien qualifié',
    symboles_habilitation: ['BP'],
    description: 'Recyclage obligatoire tous les 3 ans pour habilitation BP.',
    motsClefs: ['recyclage', 'BP', 'photovoltaïque', 'PV'],
    cadre_reglementaire: {
      obligation_employeur: 'Recyclage OBLIGATOIRE 3 ans.',
      titre_habilitation_obligatoire: true,
      base_legale: ['R4544-11'],
      textes_reference: ['NF C 18-510', 'NF C 18-550'],
      sanctions: 'Habilitation invalide'
    },
    public_cible: {
      profils: ['Installateurs/mainteneurs PV habilités BP'],
      prerequis: {
        qualification_requise: 'Formation initiale BP',
        aptitude_medicale: 'Avis à jour',
        comprehension_francais: true,
        autres: ['Pratique PV régulière']
      }
    },
    objectifs_pedagogiques: [
      'Actualiser connaissances PV',
      'Réviser risques DC',
      'Revoir consignation DC/AC',
      'Perfectionnement'
    ],
    contenu_formation: {
      duree_totale: '1 jour (7h)',
      duree_theorique: '3,5h',
      duree_pratique: '3,5h',
      pratique_minimum: '50%',
      modules_theoriques: [
        { titre: 'Actualisation technologie PV', duree: '1h', contenu: ['Nouvelles technologies PV', 'Évolutions onduleurs'] },
        { titre: 'Révision risques PV', duree: '1h', contenu: ['Risques DC', 'Arc DC', 'Consignation impossible DC'] },
        { titre: 'Rappel raccordement PV', duree: '1h', contenu: ['DC/AC', 'Mise terre', 'Protections'] }
      ],
      modules_pratiques: [
        { titre: 'Consignation DC/AC révision', duree: '1,5h', contenu: ['Procédures DC/AC', 'Mesures'] },
        { titre: 'Maintenance PV pratique', duree: '1h', contenu: ['Dépannages', 'Recherche pannes'] },
        { titre: 'Évaluation recyclage', duree: '1h', contenu: ['Évaluation PV'] }
      ]
    },
    evaluation: {
      epreuve_theorique: { format: 'QCM', duree: '20min', nb_questions: '15-20', seuil_reussite: '70%' },
      epreuve_pratique: { format: 'Installation PV', duree: '20min', criteres_evaluation: ['Risques PV', 'Consignation DC/AC', 'Mesures', 'EPI'], seuil_reussite: 'Avis favorable' },
      document_delivre: 'Nouvel avis habilitation BP (3 ans)'
    },
    certification: {
      delivree_par: 'EMPLOYEUR',
      validite: '3 ans',
      recyclage_obligatoire: true,
      renouvellement_conditions: ['Recyclage 3 ans']
    },
    equipements_necessaires: {
      epi: ['Identiques initial'],
      epc: ['Identiques initial'],
      materiel_pedagogique: ['Installations PV', 'Modules', 'Onduleurs']
    },
    operations_autorisees: ['Identiques initial'],
    limitations_interdictions: ['Identiques initial'],
    points_cles_securite: ['Recyclage OBLIGATOIRE', '1 jour', 'Secteur évolution rapide'],
    sources: ['NF C 18-510', 'NF C 15-100', 'NF C 18-550']
  }
};

export default FORMATIONS;

export function getFormation(id: string): FormationElectrique | undefined {
  return FORMATIONS[id];
}

export function getFormationIds(): string[] {
  return Object.keys(FORMATIONS);
}

export function getFormationsByCategorie(categorie: string): FormationElectrique[] {
  return Object.values(FORMATIONS).filter(f => f.categorie === categorie);
}

export function getFormationsByType(profileType: 'initial' | 'recyclage'): FormationElectrique[] {
  return Object.values(FORMATIONS).filter(f => f.profileType === profileType);
}

export function searchFormations(query: string): FormationElectrique[] {
  const lowerQuery = query.toLowerCase();
  return Object.values(FORMATIONS).filter(f => 
    f.nom.toLowerCase().includes(lowerQuery) ||
    f.description.toLowerCase().includes(lowerQuery) ||
    f.symboles_habilitation.some(s => s.toLowerCase().includes(lowerQuery)) ||
    f.motsClefs.some(m => m.toLowerCase().includes(lowerQuery))
  );
}




export type FormationDetail = FormationElectrique;
export type FormationsMap = Record<string, FormationElectrique>;
