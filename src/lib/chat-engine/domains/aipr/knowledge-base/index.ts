// 📚 BASE DE CONNAISSANCES - AIPR (Autorisation d'Intervention à Proximité des Réseaux)
// Point d'entrée unique - Importer uniquement ce fichier dans votre bot
// Dernière mise à jour : 13 janvier 2026

import { FORMATIONS } from './formations';
import { TARIFS } from './tarifs';
import { FAQ } from './faq.ts';
import { REFERENCES } from './references';

// ============================================================================
// STRUCTURE UNIFIÉE DE LA BASE DE CONNAISSANCES
// ============================================================================

export const KNOWLEDGE_BASE = {
  formations: FORMATIONS,
  tarifs: TARIFS,
  faq: FAQ,
  references: REFERENCES,

  // Fonctions utilitaires pour recherche
  utils: {
    // Rechercher une formation par ID
    getFormation: (id: string) => {
    return (FORMATIONS as Record<string, any>)[id] || null;
    },

    // Rechercher des formations par catégorie
    getFormationsByCategorie: (categorie: string) => {
      return Object.values(FORMATIONS).filter(f => f.categorie === categorie);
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
      if (type === 'texte') return REFERENCES.textes_reglementaires.find(p => p.id === id);
      if (type === 'guide') return REFERENCES.guides_techniques.find(n => n.id === id);
      return null;
    },

    // Obtenir tous les IDs de formations disponibles
    getFormationIds: () => {
      return Object.keys(FORMATIONS);
    },

    // Vérifier si une formation existe
    formationExists: (id: string) => {
      return id in FORMATIONS;
    }
  }
};

// Export par défaut
export default KNOWLEDGE_BASE;

// Exports nommés pour imports spécifiques
export { FORMATIONS } from './formations';
export { TARIFS } from './tarifs';
export { FAQ } from './faq.ts';
export { REFERENCES } from './references';

// ============================================================================
// MÉTADONNÉES
// ============================================================================

export const METADATA = {
  version: '1.0.0',
  derniere_mise_a_jour: '2026-01-13',
  auteur: 'Habilitelec Formations - JM',
  sources_principales: [
    'Arrêté du 15 février 2012 (réforme anti-endommagement)',
    'Arrêté du 22 décembre 2015 (AIPR)',
    'Code de l\'environnement L.554-1 à 11 et R.554-1 à 62',
    'Ministère de la Transition Écologique (MTE)',
    'Sites organismes formation : SOFIS, CEPIM, FTIRA, LAHO',
    'Prévention BTP, CAPEB'
  ],
  statistiques: {
    nb_formations: Object.keys(FORMATIONS).length,
    nb_faq: FAQ.length,
    nb_references_textes: REFERENCES.textes_reglementaires.length,
    nb_organismes: REFERENCES.organismes_formation.length
  },
  contact: {
    organisme: 'Habilitelec Formations',
    formateur: 'JM - Formateur certifié AIPR',
    zone: 'Maurienne, Savoie, Rhône-Alpes'
  }
};