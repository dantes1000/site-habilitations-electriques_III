// électrique/knowledge-base/index.ts
// Point d'entrée de la base de connaissances

import { FORMATIONS } from './knowledge-base/formations';
import { TARIFS } from './knowledge-base/tarifs';
import { FAQ } from './knowledge-base/faq';
import { REFERENCES } from './knowledge-base/references';

// ============================================================================
// STRUCTURE UNIFIÉE DE LA BASE DE CONNAISSANCES
// ============================================================================

export const KNOWLEDGE_BASE = {
  formations: FORMATIONS,
  tarifs: TARIFS,
  faq: FAQ,
  references: REFERENCES,

  // Fonctions utilitaires
  utils: {
    // Rechercher une formation par ID
    getFormation: (id: string) => {
      return FORMATIONS[id] || null;
    },

    // Obtenir tous les IDs de formations
    getFormationIds: () => {
      return Object.keys(FORMATIONS);
    },

    // Rechercher des formations par catégorie
    getFormationsByCategorie: (categorie: string) => {
      return Object.values(FORMATIONS).filter(f => f.categorie === categorie);
    },

    // Vérifier si une formation existe
    formationExists: (id: string) => {
      return id in FORMATIONS;
    },

    // Rechercher FAQ par catégorie
    getFaqByCategorie: (categorie: string) => {
      return FAQ.filter(q => q.categorie === categorie);
    },

    // Rechercher FAQ par mot-clé
    searchFaq: (keyword: string) => {
      const lowerKeyword = keyword.toLowerCase();
      return FAQ.filter(q => 
        q.motsClefs.some(mot => mot.toLowerCase().includes(lowerKeyword)) ||
        q.question.toLowerCase().includes(lowerKeyword) ||
        q.reponse.toLowerCase().includes(lowerKeyword)
      );
    },

    // Obtenir toutes les catégories de FAQ disponibles
    getFaqCategories: () => {
      return [...new Set(FAQ.map(q => q.categorie))];
    },

    // Rechercher référence par ID
    getReference: (type: string, id: string) => {
      if (type === 'pdf') return REFERENCES.pdfs_inrs.find(p => p.id === id);
      if (type === 'norme') return REFERENCES.normes.find(n => n.id === id);
      return null;
    }
  }
};

// Export par défaut
export default KNOWLEDGE_BASE;

// Exports nommés pour imports spécifiques
export { FORMATIONS } from './knowledge-base/formations';
export { TARIFS } from './knowledge-base/tarifs';
export { FAQ } from './knowledge-base/faq';
export { REFERENCES } from './knowledge-base/references';

// Export des types
export type { FormationDetail, FormationsMap } from './knowledge-base';