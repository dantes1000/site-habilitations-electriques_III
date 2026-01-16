// echafaudages/calculator.ts

import { TARIFS } from './knowledge-base/tarifs';

export interface CalculDevisParams {
  typeFormation: 'CERTIFICATION' | 'AUTORISATION_INTERNE' | 'FORMATION_UTILISATEUR';
  typeEchafaudage: 'ROULANT' | 'FIXE' | 'SUSPENDU' | 'TOUS';
  nombrePersonnes: number;
  enIntra: boolean;
}

export const calculerDevis = (params: CalculDevisParams): { totalHT: number; detail: string } => {
  const { typeFormation, typeEchafaudage, nombrePersonnes, enIntra } = params;

  if (typeFormation === 'AUTORISATION_INTERNE') {
    const tarif = TARIFS.formations['AUTORISATION-INTERNE'].intra;
    const total = parseFloat(tarif.moyenne_observee.replace(/[^0-9.-]/g, ''));
    return {
      totalHT: total,
      detail: `Accompagnement procédure autorisation interne (${tarif.description})`
    };
  }

  if (typeFormation === 'FORMATION_UTILISATEUR') {
    let key = '';
    if (typeEchafaudage === 'ROULANT') key = 'FORMATION-ECHFA-ROULANTS';
    else if (typeEchafaudage === 'FIXE') key = 'FORMATION-ECHFA-FIXES';
    else key = 'UTILISATEUR-ECHFA';

    const formation = TARIFS.formations[key as keyof typeof TARIFS.formations];
    if (!formation || !('intra' in formation)) {
      throw new Error(`Formation utilisateur non disponible pour le type ${typeEchafaudage}`);
    }
    const prixUnitaire = parseFloat(formation.intra.moyenne_observee.replace(/[^0-9.-]/g, ''));
    const total = prixUnitaire * nombrePersonnes;
    return {
      totalHT: total,
      detail: `${formation.intra.description} × ${nombrePersonnes} pers.`
    };
  }

  if (typeFormation === 'CERTIFICATION') {
    let key = '';
    if (typeEchafaudage === 'SUSPENDU') key = 'FORMATION-ECHFA-SUSPENDUS';
    else if (typeEchafaudage === 'ROULANT') key = 'FORMATION-ECHFA-ROULANTS';
    else key = 'CQP-MONTEUR-ECHFA';

    const formation = TARIFS.formations[key as keyof typeof TARIFS.formations];
    if (!formation) throw new Error('Certification non trouvée');

    if (enIntra) {
      if (!('intra' in formation)) {
        throw new Error(`Pas de tarif intra pour ${key}`);
      }
      const total = parseFloat(formation.intra.moyenne_observee.replace(/[^0-9.-]/g, ''));
      return {
        totalHT: total,
        detail: `${formation.intra.description} (groupe)`
      };
    } else {
      // Mode inter : uniquement si défini
      if (!('inter' in formation)) {
        // Si pas de inter, on redirige vers intra ou erreur
        throw new Error(`La formation ${key} n'est disponible qu'en intra-entreprise.`);
      }
      const total = parseFloat(formation.inter.moyenne_observee.replace(/[^0-9.-]/g, ''));
      return {
        totalHT: total,
        detail: `${formation.inter.description}`
      };
    }
  }

  throw new Error('Type de formation non reconnu');
};