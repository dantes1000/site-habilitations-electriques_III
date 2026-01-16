// 📚 BASE DE CONNAISSANCES SST - Point d'entrée unique
// Importer uniquement ce fichier dans votre bot
// Dernière mise à jour : 13 janvier 2026

import { FORMATIONS } from './formations.ts';
import { TARIFS } from './tarifs';
import { FAQ } from './faq';
import { REFERENCES } from './references';

export const KNOWLEDGE_BASE = {
  formations: FORMATIONS,
  tarifs: TARIFS,
  faq: FAQ,
  references: REFERENCES,

  utils: {
    getFormation: (id: string) => {
      return (FORMATIONS as Record<string, any>)[id] || null;
    },

    getFormationsByCategorie: (categorie: string) => {
      return Object.values(FORMATIONS).filter(f => f.categorie === categorie);
    },

    getFaqByCategorie: (categorie: string) => {
      return FAQ.filter(q => q.categorie === categorie);
    },

    searchFaq: (keyword: string) => {
      const lowerKeyword = keyword.toLowerCase();
      return FAQ.filter(q => 
        q.motsClefs.some(mot => mot.toLowerCase().includes(lowerKeyword)) ||
        q.question.toLowerCase().includes(lowerKeyword) ||
        q.reponse.toLowerCase().includes(lowerKeyword)
      );
    },

    getFaqCategories: () => {
      return [...new Set(FAQ.map(q => q.categorie))];
    },

    getReference: (type: string, id: string) => {
      if (type === 'texte') return REFERENCES.textes_reglementaires.find(p => p.id === id);
      if (type === 'guide') return REFERENCES.guides_techniques.find(n => n.id === id);
      return null;
    },

    getFormationIds: () => {
      return Object.keys(FORMATIONS);
    },

    formationExists: (id: string) => {
      return id in FORMATIONS;
    }
  }
};

export default KNOWLEDGE_BASE;

export { FORMATIONS } from './formations.ts';
export { TARIFS } from './tarifs';
export { FAQ } from './faq';
export { REFERENCES } from './references';

export const METADATA = {
  version: '1.0.0',
  derniere_mise_a_jour: '2026-01-13',
  auteur: 'Habilitelec Formations - JM',
  sources_principales: [
    'Document de référence SST INRS (janvier 2021)',
    'Guide données techniques SST V5_01/2024',
    'Code du travail R4224-15 et R4224-16',
    'Recherches marché 2025-2026',
    'Sites organismes formation SST',
    'Documentation INRS, CARSAT'
  ],
  statistiques: {
    nb_formations: Object.keys(FORMATIONS).length,
    nb_faq: FAQ.length,
    nb_references_textes: REFERENCES.textes_reglementaires.length,
    nb_guides: REFERENCES.guides_techniques.length,
    nb_organismes: REFERENCES.organismes_reference.length
  },
  contact: {
    organisme: 'Habilitelec Formations',
    zone: 'Maurienne, Savoie, Rhône-Alpes'
  }
};