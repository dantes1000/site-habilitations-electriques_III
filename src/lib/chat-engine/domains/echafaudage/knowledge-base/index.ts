// echafaudages/knowledge-base/index.ts

import { FORMATIONS } from './formations';
import { FAQ } from './faq';
import { TARIFS } from './tarifs';
import { REFERENCES } from './references';

export type TypeEchafaudage = 'ROULANT' | 'FIXE' | 'SUSPENDU' | 'MULTIDIRECTIONNEL' | 'COULISSANT' | 'TOUS';
export type PublicCible = 'UTILISATEUR' | 'MONTEUR' | 'INSPECTEUR' | 'ENTREPRISE';

export const getFormationsByType = (type: TypeEchafaudage) => {
  return Object.values(FORMATIONS).filter(f =>
    f.id.includes('ROULANT') && type === 'ROULANT' ||
    f.id.includes('FIXES') && type === 'FIXE' ||
    f.id.includes('SUSPENDUS') && type === 'SUSPENDU' ||
    f.id.includes('MONTEUR') && type === 'TOUS' ||
    f.type === 'Formation Utilisateur' && ['ROULANT', 'FIXE', 'TOUS'].includes(type)
  );
};

export const getFormationsByPublic = (publicCible: PublicCible) => {
  return Object.values(FORMATIONS).filter(f =>
    (publicCible === 'UTILISATEUR' && f.type === 'Formation Utilisateur') ||
    (publicCible === 'MONTEUR' && f.id.includes('MONTEUR')) ||
    (publicCible === 'INSPECTEUR' && f.id.includes('INSPECTEUR')) ||
    (publicCible === 'ENTREPRISE' && f.id === 'AUTORISATION-ACCES-ECHFA')
  );
};

export const searchFAQ = (query: string) => {
  const terms = query.toLowerCase().split(/\s+/);
  return FAQ.filter(q =>
    terms.some(t =>
      q.question.toLowerCase().includes(t) ||
      q.reponse.toLowerCase().includes(t) ||
      q.motsClefs.some(k => k.toLowerCase().includes(t))
    )
  );
};

export { FORMATIONS, FAQ, TARIFS, REFERENCES };