/**
 * Calculateur de devis CACES® et Autorisations de conduite
 * 
 * Permet de générer des estimations tarifaires personnalisées
 */

import { getTarifByFormationId } from './knowledge-base/tarifs';

export interface DevisParams {
  formationId: string;
  nbPersonnes: number;
  modalite: 'inter' | 'intra';
  typeFormation: 'CACES®' | 'Autorisation Employeur';
  optionRecyclage?: boolean;
  distanceKm?: number;
  hebergement?: boolean;
}

export interface DevisResult {
  formationId: string;
  nomFormation: string;
  typeFormation: string;
  modalite: string;
  nbPersonnes: number;
  
  // Tarifs
  tarifUnitaireHT: number;
  tarifTotalHT: number;
  tarifTVA: number;
  tarifTotalTTC: number;
  
  // Options
  fraisDeplacementHT?: number;
  fraisHebergementHT?: number;
  
  // Total final
  totalGeneralHT: number;
  totalGeneralTTC: number;
  
  // Financements possibles
  financementsPossibles: string[];
  
  // Détails
  duree: string;
  observations: string[];
}

const TVA_TAUX = 0.20; // 20%
const FRAIS_DEPLACEMENT_PAR_KM = 0.50; // 0,50 € HT / km
const FRAIS_HEBERGEMENT_PAR_NUIT = 80; // 80 € HT / nuit / personne

/**
 * Calculer un devis pour une formation
 */
export function calculerDevis(params: DevisParams): DevisResult | null {
  const tarif = getTarifByFormationId(params.formationId);
  
  if (!tarif) {
    return null;
  }
  
  // Déterminer le tarif unitaire selon modalité
  let tarifUnitaireHT: number;
  let tarifTotalHT: number;
  
  if (params.modalite === 'inter') {
    tarifUnitaireHT = tarif.tarifInter.moyen;
    tarifTotalHT = tarifUnitaireHT * params.nbPersonnes;
  } else {
    // Intra : tarif forfaitaire pour le groupe
    tarifTotalHT = tarif.tarifIntra?.moyen || tarif.tarifInter.moyen * params.nbPersonnes;
    tarifUnitaireHT = tarifTotalHT / params.nbPersonnes;
  }
  
  // Calculer la TVA
  const tarifTVA = tarifTotalHT * TVA_TAUX;
  const tarifTotalTTC = tarifTotalHT + tarifTVA;
  
  // Frais additionnels pour intra
  let fraisDeplacementHT: number | undefined;
  let fraisHebergementHT: number | undefined;
  
  if (params.modalite === 'intra') {
    if (params.distanceKm && params.distanceKm > 50) {
      fraisDeplacementHT = params.distanceKm * 2 * FRAIS_DEPLACEMENT_PAR_KM; // Aller-retour
    }
    
    if (params.hebergement) {
      // Estimer nb nuits selon durée
      const nbJours = parseInt(tarif.duree.match(/(\d+)/)?.[1] || '1');
      const nbNuits = Math.max(0, nbJours - 1);
      fraisHebergementHT = nbNuits * FRAIS_HEBERGEMENT_PAR_NUIT;
    }
  }
  
  // Total général
  const totalGeneralHT = tarifTotalHT + (fraisDeplacementHT || 0) + (fraisHebergementHT || 0);
  const totalGeneralTTC = totalGeneralHT * (1 + TVA_TAUX);
  
  return {
    formationId: params.formationId,
    nomFormation: tarif.nom,
    typeFormation: tarif.type,
    modalite: params.modalite,
    nbPersonnes: params.nbPersonnes,
    
    tarifUnitaireHT,
    tarifTotalHT,
    tarifTVA,
    tarifTotalTTC,
    
    fraisDeplacementHT,
    fraisHebergementHT,
    
    totalGeneralHT,
    totalGeneralTTC,
    
    financementsPossibles: tarif.financements,
    
    duree: tarif.duree,
    observations: tarif.observations
  };
}

/**
 * Comparer CACES® vs Formation interne pour autorisation
 */
export function comparerCACESvsInterne(categorie: 'chariots' | 'nacelles' | 'engins', nbPersonnes: number): {
  caces: DevisResult | null;
  interne: DevisResult | null;
  economie: number;
  recommandation: string;
} {
  // Mapping des formations selon catégorie
  const mappings = {
    chariots: {
      caces: 'CACES-R489-Cat3',
      interne: 'AUTORISATION-CONDUITE-CHARIOTS-INTERNE'
    },
    nacelles: {
      caces: 'CACES-R486-CatA',
      interne: 'AUTORISATION-CONDUITE-NACELLES-INTERNE'
    },
    engins: {
      caces: 'CACES-R482-CatA',
      interne: 'AUTORISATION-CONDUITE-ENGINS-INTERNE'
    }
  };
  
  const mapping = mappings[categorie];
  
  const devisCACES = calculerDevis({
    formationId: mapping.caces,
    nbPersonnes,
    modalite: 'inter',
    typeFormation: 'CACES®'
  });
  
  const devisInterne = calculerDevis({
    formationId: mapping.interne,
    nbPersonnes,
    modalite: 'intra',
    typeFormation: 'Autorisation Employeur'
  });
  
  if (!devisCACES || !devisInterne) {
    return {
      caces: null,
      interne: null,
      economie: 0,
      recommandation: 'Données insuffisantes pour comparer'
    };
  }
  
  const economie = devisCACES.totalGeneralHT - devisInterne.totalGeneralHT;
  const economieParPersonne = economie / nbPersonnes;
  
  let recommandation = '';
  
  if (economieParPersonne >= 300) {
    recommandation = `FORMATION INTERNE recommandée : économie de ${economie.toFixed(2)} € HT (${economieParPersonne.toFixed(2)} € / personne). ` +
                     `Attention : responsabilité totale de l'employeur, reconnaissance limitée hors entreprise.`;
  } else if (economieParPersonne >= 150) {
    recommandation = `ÉCONOMIE MODÉRÉE avec formation interne : ${economie.toFixed(2)} € HT. ` +
                     `Le CACES® offre une meilleure reconnaissance sur le marché du travail pour un surcoût acceptable.`;
  } else {
    recommandation = `CACES® RECOMMANDÉ : surcoût limité (${Math.abs(economie).toFixed(2)} € HT) pour une reconnaissance nationale et une réduction du risque employeur.`;
  }
  
  return {
    caces: devisCACES,
    interne: devisInterne,
    economie,
    recommandation
  };
}

/**
 * Estimer coût recyclage sur période
 */
export function estimerCoutRecyclage(
  formationInitialeId: string,
  nbPersonnes: number,
  periodeAnnees: number
): {
  coutInitial: number;
  nbRecyclages: number;
  coutRecyclages: number;
  coutTotal: number;
  coutAnnuelMoyen: number;
} {
  // Déterminer validité selon formation
  let validiteAns = 5; // Par défaut 5 ans
  if (formationInitialeId.includes('R482')) {
    validiteAns = 10; // Engins de chantier : 10 ans
  }
  
  const tarifInitial = getTarifByFormationId(formationInitialeId);
  if (!tarifInitial) {
    return {
      coutInitial: 0,
      nbRecyclages: 0,
      coutRecyclages: 0,
      coutTotal: 0,
      coutAnnuelMoyen: 0
    };
  }
  
  const coutInitial = tarifInitial.tarifInter.moyen * nbPersonnes;
  const nbRecyclages = Math.floor(periodeAnnees / validiteAns);
  
  // Recyclage = ~50% du coût initial
  const coutRecyclageUnitaire = tarifInitial.tarifInter.moyen * 0.5;
  const coutRecyclages = coutRecyclageUnitaire * nbPersonnes * nbRecyclages;
  
  const coutTotal = coutInitial + coutRecyclages;
  const coutAnnuelMoyen = coutTotal / periodeAnnees;
  
  return {
    coutInitial,
    nbRecyclages,
    coutRecyclages,
    coutTotal,
    coutAnnuelMoyen
  };
}

export default {
  calculerDevis,
  comparerCACESvsInterne,
  estimerCoutRecyclage
};