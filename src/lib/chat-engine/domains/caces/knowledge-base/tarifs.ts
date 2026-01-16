/**
 * Base de connaissances - TARIFS CACES® et AUTORISATIONS DE CONDUITE
 * 
 * Tarifs moyens observés sur le marché français 2025-2026
 * Sources : 20+ organismes de formation (CNFCE, Flobel, Formalogistics, 
 * Kab Formation, Les Formateurs Parisiens, Promotrans, AFTRAL, CEPIM, etc.)
 */

export interface TarifFormation {
  formationId: string;
  nom: string;
  type: 'CACES®' | 'Autorisation Employeur' | 'Recyclage CACES®';
  duree: string;
  tarifInter: {
    min: number;
    max: number;
    moyen: number;
    devise: 'EUR';
    ht: boolean;
  };
  tarifIntra?: {
    min: number;
    max: number;
    moyen: number;
    devise: 'EUR';
    ht: boolean;
    pourNbPersonnes: string;
  };
  financements: string[];
  observations: string[];
}

export const TARIFS: { formations: TarifFormation[] } = {
  formations: [
    // ========================================================================
    // CACES® R489 - CHARIOTS ÉLÉVATEURS
    // ========================================================================
    {
      formationId: 'CACES-R489-Cat1A',
      nom: 'CACES® R489 Catégorie 1A - Transpalettes électriques',
      type: 'CACES®',
      duree: '2 jours (14h)',
      tarifInter: { min: 300, max: 500, moyen: 400, devise: 'EUR', ht: true },
      tarifIntra: { min: 1800, max: 3000, moyen: 2400, devise: 'EUR', ht: true, pourNbPersonnes: '4-10 personnes' },
      financements: ['CPF', 'OPCO', 'Pôle emploi (AIF)', 'Plan de développement des compétences'],
      observations: ['Catégorie la plus accessible', 'Formation courte', 'Adapté débutants']
    },
    {
      formationId: 'CACES-R489-Cat1B',
      nom: 'CACES® R489 Catégorie 1B - Gerbeurs électriques',
      type: 'CACES®',
      duree: '2-3 jours (14-21h)',
      tarifInter: { min: 400, max: 600, moyen: 500, devise: 'EUR', ht: true },
      tarifIntra: { min: 2200, max: 3500, moyen: 2800, devise: 'EUR', ht: true, pourNbPersonnes: '4-10 personnes' },
      financements: ['CPF', 'OPCO', 'Pôle emploi (AIF)', 'Plan de développement des compétences'],
      observations: ['Couvre automatiquement la Cat. 1A', 'Formation complète préparation + gerbage']
    },
    {
      formationId: 'CACES-R489-Cat3',
      nom: 'CACES® R489 Catégorie 3 - Chariots frontaux ≤ 6 tonnes',
      type: 'CACES®',
      duree: '3-4 jours (21-28h) selon expérience',
      tarifInter: { min: 700, max: 900, moyen: 800, devise: 'EUR', ht: true },
      tarifIntra: { min: 2500, max: 4000, moyen: 3200, devise: 'EUR', ht: true, pourNbPersonnes: '4-10 personnes' },
      financements: ['CPF', 'OPCO', 'Pôle emploi (AIF)', 'Plan de développement des compétences'],
      observations: ['40% de tous les CACES®', 'Formation la plus demandée', '3 jours pour expérimentés, 4 jours pour débutants']
    },
    {
      formationId: 'CACES-R489-Cat5',
      nom: 'CACES® R489 Catégorie 5 - Chariots à mât rétractable',
      type: 'CACES®',
      duree: '3 jours (21h)',
      tarifInter: { min: 650, max: 850, moyen: 750, devise: 'EUR', ht: true },
      tarifIntra: { min: 2800, max: 4200, moyen: 3500, devise: 'EUR', ht: true, pourNbPersonnes: '4-10 personnes' },
      financements: ['CPF', 'OPCO', 'Pôle emploi (AIF)', 'Plan de développement des compétences'],
      observations: ['Formation technique avancée', 'Travail en hauteur et allées étroites']
    },
    {
      formationId: 'CACES-R489-Combine-1-3-5',
      nom: 'CACES® R489 Catégories 1A+3+5 - Formation combinée',
      type: 'CACES®',
      duree: '4-5 jours (28-35h)',
      tarifInter: { min: 950, max: 1600, moyen: 1250, devise: 'EUR', ht: true },
      tarifIntra: { min: 4000, max: 6500, moyen: 5200, devise: 'EUR', ht: true, pourNbPersonnes: '4-10 personnes' },
      financements: ['CPF', 'OPCO', 'Pôle emploi (AIF)', 'Plan de développement des compétences'],
      observations: ['Économie vs formations séparées', 'Théorie commune', 'Pratique sur 3 types d\'engins']
    },

    // ========================================================================
    // RECYCLAGE R489
    // ========================================================================
    {
      formationId: 'Recyclage-CACES-R489-Cat3',
      nom: 'Recyclage CACES® R489 Catégorie 3 - Renouvellement 5 ans',
      type: 'Recyclage CACES®',
      duree: '2 jours (14h)',
      tarifInter: { min: 400, max: 600, moyen: 500, devise: 'EUR', ht: true },
      tarifIntra: { min: 2000, max: 3000, moyen: 2500, devise: 'EUR', ht: true, pourNbPersonnes: '4-10 personnes' },
      financements: ['CPF', 'OPCO', 'Plan de développement des compétences'],
      observations: ['Tous les 5 ans', 'Révision + évaluation complète', '30-40% moins cher que initial']
    },

    // ========================================================================
    // CACES® R486 - NACELLES (PEMP)
    // ========================================================================
    {
      formationId: 'CACES-R486-CatA',
      nom: 'CACES® R486 Catégorie A - PEMP verticales',
      type: 'CACES®',
      duree: '3 jours (21h)',
      tarifInter: { min: 700, max: 1100, moyen: 900, devise: 'EUR', ht: true },
      tarifIntra: { min: 3000, max: 5000, moyen: 4000, devise: 'EUR', ht: true, pourNbPersonnes: '4-10 personnes' },
      financements: ['CPF', 'OPCO', 'Pôle emploi (AIF)', 'Plan de développement des compétences'],
      observations: ['Nacelles verticales (ciseaux)', 'Formation adaptée BTP et industrie']
    },
    {
      formationId: 'CACES-R486-CatB',
      nom: 'CACES® R486 Catégorie B - PEMP multidirectionnelles',
      type: 'CACES®',
      duree: '3 jours (21h)',
      tarifInter: { min: 700, max: 1100, moyen: 900, devise: 'EUR', ht: true },
      tarifIntra: { min: 3000, max: 5000, moyen: 4000, devise: 'EUR', ht: true, pourNbPersonnes: '4-10 personnes' },
      financements: ['CPF', 'OPCO', 'Pôle emploi (AIF)', 'Plan de développement des compétences'],
      observations: ['Nacelles articulées et télescopiques', 'Formation technique avancée']
    },
    {
      formationId: 'CACES-R486-Combine-A-B',
      nom: 'CACES® R486 Catégories A+B - Formation combinée',
      type: 'CACES®',
      duree: '4 jours (28h)',
      tarifInter: { min: 1200, max: 1500, moyen: 1350, devise: 'EUR', ht: true },
      tarifIntra: { min: 5000, max: 7000, moyen: 6000, devise: 'EUR', ht: true, pourNbPersonnes: '4-10 personnes' },
      financements: ['CPF', 'OPCO', 'Pôle emploi (AIF)', 'Plan de développement des compétences'],
      observations: ['Économie significative', 'Polyvalence nacelles', 'Très demandé secteur BTP']
    },
    {
      formationId: 'Recyclage-CACES-R486-CatA-B',
      nom: 'Recyclage CACES® R486 Cat. A ou B - Renouvellement 5 ans',
      type: 'Recyclage CACES®',
      duree: '1-2 jours (7-14h)',
      tarifInter: { min: 400, max: 700, moyen: 550, devise: 'EUR', ht: true },
      tarifIntra: { min: 2000, max: 3500, moyen: 2750, devise: 'EUR', ht: true, pourNbPersonnes: '4-10 personnes' },
      financements: ['CPF', 'OPCO', 'Plan de développement des compétences'],
      observations: ['Tous les 5 ans', 'Révision théorique + pratique', 'Examen identique à initial']
    },

    // ========================================================================
    // CACES® R482 - ENGINS DE CHANTIER
    // ========================================================================
    {
      formationId: 'CACES-R482-CatA',
      nom: 'CACES® R482 Catégorie A - Engins compacts',
      type: 'CACES®',
      duree: '3-5 jours (21-35h)',
      tarifInter: { min: 800, max: 1200, moyen: 1000, devise: 'EUR', ht: true },
      tarifIntra: { min: 3500, max: 5500, moyen: 4500, devise: 'EUR', ht: true, pourNbPersonnes: '4-10 personnes' },
      financements: ['CPF', 'OPCO', 'Pôle emploi (AIF)', 'Plan de développement des compétences'],
      observations: ['Mini-pelles, mini-chargeuses', 'Secteur BTP, paysagisme, VRD']
    },
    {
      formationId: 'CACES-R482-CatC1',
      nom: 'CACES® R482 Catégorie C1 - Chargeuses ≤ 6 tonnes',
      type: 'CACES®',
      duree: '3-5 jours (21-35h)',
      tarifInter: { min: 900, max: 1300, moyen: 1100, devise: 'EUR', ht: true },
      tarifIntra: { min: 4000, max: 6000, moyen: 5000, devise: 'EUR', ht: true, pourNbPersonnes: '4-10 personnes' },
      financements: ['CPF', 'OPCO', 'Pôle emploi (AIF)', 'Plan de développement des compétences'],
      observations: ['Chargeuses sur pneus', 'Formation technique engins de chargement']
    },
    {
      formationId: 'Recyclage-CACES-R482',
      nom: 'Recyclage CACES® R482 - Renouvellement 10 ans',
      type: 'Recyclage CACES®',
      duree: '2 jours (14h)',
      tarifInter: { min: 500, max: 800, moyen: 650, devise: 'EUR', ht: true },
      tarifIntra: { min: 2500, max: 4000, moyen: 3250, devise: 'EUR', ht: true, pourNbPersonnes: '4-10 personnes' },
      financements: ['CPF', 'OPCO', 'Plan de développement des compétences'],
      observations: ['Tous les 10 ans (exception)', 'Révision complète', 'Évaluation identique à initial']
    },

    // ========================================================================
    // AUTORISATIONS DE CONDUITE SANS CACES® (Formation interne)
    // ========================================================================
    {
      formationId: 'AUTORISATION-CONDUITE-CHARIOTS-INTERNE',
      nom: 'Formation Autorisation de Conduite Chariots (sans CACES®)',
      type: 'Autorisation Employeur',
      duree: '2-3 jours (14-21h)',
      tarifInter: { min: 500, max: 900, moyen: 700, devise: 'EUR', ht: true },
      tarifIntra: { min: 2000, max: 4000, moyen: 3000, devise: 'EUR', ht: true, pourNbPersonnes: '4-12 personnes' },
      financements: ['OPCO', 'Plan de développement des compétences', 'Fonds propres entreprise'],
      observations: [
        'PAS de certification CACES®',
        'Formation + évaluation interne documentée',
        'Économie 200-400€ par personne vs CACES®',
        'Responsabilité totale de l\'employeur',
        'Valable uniquement dans l\'entreprise',
        'Moins reconnu sur le marché du travail'
      ]
    },
    {
      formationId: 'AUTORISATION-CONDUITE-NACELLES-INTERNE',
      nom: 'Formation Autorisation de Conduite Nacelles (sans CACES®)',
      type: 'Autorisation Employeur',
      duree: '2-3 jours (14-21h)',
      tarifInter: { min: 600, max: 1000, moyen: 800, devise: 'EUR', ht: true },
      tarifIntra: { min: 2500, max: 4500, moyen: 3500, devise: 'EUR', ht: true, pourNbPersonnes: '4-12 personnes' },
      financements: ['OPCO', 'Plan de développement des compétences', 'Fonds propres entreprise'],
      observations: [
        'PAS de certification CACES®',
        'Formation + évaluation interne documentée',
        'Économie 300-500€ par personne vs CACES®',
        'Responsabilité totale de l\'employeur',
        'Documentation obligatoire (programme, évaluation, attestation)'
      ]
    },
    {
      formationId: 'AUTORISATION-CONDUITE-ENGINS-INTERNE',
      nom: 'Formation Autorisation de Conduite Engins de Chantier (sans CACES®)',
      type: 'Autorisation Employeur',
      duree: '3-4 jours (21-28h)',
      tarifInter: { min: 700, max: 1200, moyen: 950, devise: 'EUR', ht: true },
      tarifIntra: { min: 3000, max: 5000, moyen: 4000, devise: 'EUR', ht: true, pourNbPersonnes: '4-12 personnes' },
      financements: ['OPCO', 'Plan de développement des compétences', 'Fonds propres entreprise'],
      observations: [
        'PAS de certification CACES®',
        'Formation adaptée aux engins spécifiques de l\'entreprise',
        'Économie significative pour parc important',
        'Formateur interne ou prestataire non certifié OTC',
        'Conservation documents 3 ans minimum'
      ]
    }
  ]
};

// Fonction utilitaire pour filtrer les tarifs
export function getTarifsByType(type: 'CACES®' | 'Autorisation Employeur' | 'Recyclage CACES®'): TarifFormation[] {
  return TARIFS.formations.filter(t => t.type === type);
}

export function getTarifByFormationId(formationId: string): TarifFormation | undefined {
  return TARIFS.formations.find(t => t.formationId === formationId);
}

export function getTarifsChariots(): TarifFormation[] {
  return TARIFS.formations.filter(t => t.formationId.includes('R489') || t.formationId.includes('CHARIOTS'));
}

export function getTarifsNacelles(): TarifFormation[] {
  return TARIFS.formations.filter(t => t.formationId.includes('R486') || t.formationId.includes('NACELLES'));
}

export function getTarifsEngins(): TarifFormation[] {
  return TARIFS.formations.filter(t => t.formationId.includes('R482') || t.formationId.includes('ENGINS'));
}

export default TARIFS;