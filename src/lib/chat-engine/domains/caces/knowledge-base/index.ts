/**
 * Point d'entrée de la base de connaissances CACES® et AUTORISATIONS DE CONDUITE
 * 
 * Exports centralisés et fonctions utilitaires
 */

// Import des données
import { FORMATIONS as FORMATIONS_RECORD, type FormationCACES } from './formations';
import { FAQ as FAQ_DATA, type FAQItem } from './faq';
import { TARIFS as TARIFS_DATA, type TarifFormation } from './tarifs';
import { REFERENCES as REFERENCES_DATA, type Reference } from './references';

// Ré-exports
export { FORMATIONS_RECORD as FORMATIONS, type FormationCACES };
export { FAQ_DATA as FAQ, type FAQItem };
export { TARIFS_DATA as TARIFS, type TarifFormation };
export { REFERENCES_DATA as REFERENCES, type Reference };

// Convertir Record en tableau pour les fonctions utilitaires
const FORMATIONS_ARRAY: FormationCACES[] = Object.values(FORMATIONS_RECORD);

// Alias pour utilisation interne avec typage explicite
const FORMATIONS: FormationCACES[] = FORMATIONS_ARRAY;
const FAQ: FAQItem[] = FAQ_DATA;
const TARIFS = TARIFS_DATA;
const REFERENCES: Reference[] = REFERENCES_DATA;

/**
 * Fonction de recherche dans les formations
 */
export function rechercherFormations(query: string): FormationCACES[] {
  const lowerQuery = query.toLowerCase();
  return FORMATIONS.filter((f: FormationCACES) => 
    f.titre.toLowerCase().includes(lowerQuery) ||
    (f.recommandation && f.recommandation.toLowerCase().includes(lowerQuery)) ||
    (f.categorie && f.categorie.toLowerCase().includes(lowerQuery)) ||
    f.description.toLowerCase().includes(lowerQuery) ||
    (f.motsClefs && f.motsClefs.some((m: string) => m.toLowerCase().includes(lowerQuery)))
  );
}

/**
 * Filtrer formations par type
 */
export function getFormationsByType(type: 'CACES®' | 'Autorisation Employeur' | 'Recyclage CACES®'): FormationCACES[] {
  return FORMATIONS.filter((f: FormationCACES) => f.type === type);
}

/**
 * Filtrer formations par recommandation (R489, R486, R482, etc.)
 */
export function getFormationsByRecommandation(recommandation: string): FormationCACES[] {
  return FORMATIONS.filter((f: FormationCACES) => f.recommandation === recommandation);
}

/**
 * Recherche dans la FAQ
 */
export function rechercherFAQ(query: string): FAQItem[] {
  const lowerQuery = query.toLowerCase();
  return FAQ.filter((faq: FAQItem) => 
    faq.question.toLowerCase().includes(lowerQuery) ||
    faq.reponse.toLowerCase().includes(lowerQuery) ||
    (faq.motsClefs && faq.motsClefs.some((m: string) => m.toLowerCase().includes(lowerQuery)))
  );
}

/**
 * Filtrer FAQ par catégorie
 */
export function getFAQByCategorie(categorie: string): FAQItem[] {
  return FAQ.filter((faq: FAQItem) => faq.categorie === categorie);
}

/**
 * Recherche références par type
 */
export function getReferencesByType(type: string): Reference[] {
  return REFERENCES.filter((r: Reference) => r.type === type);
}

/**
 * Statistiques de la base de connaissances
 */
export function getStats() {
  const formationsArray = FORMATIONS;
  
  return {
    nbFormations: formationsArray.length,
    nbFormationsCACES: formationsArray.filter((f: FormationCACES) => f.type === 'CACES®').length,
    nbFormationsAutorisation: formationsArray.filter((f: FormationCACES) => f.type === 'Autorisation Employeur').length,
    nbRecyclages: formationsArray.filter((f: FormationCACES) => f.type === 'Recyclage CACES®').length,
    nbFAQ: FAQ.length,
    nbTarifs: TARIFS.formations.length,
    nbReferences: REFERENCES.length,
    recommandations: [...new Set(formationsArray.filter((f: FormationCACES) => f.recommandation).map(f => f.recommandation as string))]
  };
}

/**
 * Export global de la base de connaissances
 */
export const KNOWLEDGE_BASE = {
  formations: FORMATIONS,
  faq: FAQ,
  tarifs: TARIFS,
  references: REFERENCES,
  rechercher: {
    formations: rechercherFormations,
    faq: rechercherFAQ
  },
  filtrer: {
    formationsParType: getFormationsByType,
    formationsParRecommandation: getFormationsByRecommandation,
    faqParCategorie: getFAQByCategorie,
    referencesParType: getReferencesByType
  },
  stats: getStats
};

export default KNOWLEDGE_BASE;