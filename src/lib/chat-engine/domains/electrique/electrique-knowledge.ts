// électrique/knowledge.ts
// Résumé des connaissances pour prompts système

export const RESUME_CONNAISSANCES = {
  norme_reference: 'NF C 18-510',
  validite_habilitations: '3 ans (recyclage obligatoire)',
  
  distinction_critique: {
    non_electriciens: {
      formations: ['B0-H0-H0V', 'BS-BE Manœuvre'],
      public: 'Personnel sans qualification électrique',
      exemples: 'Boucher, commerçant, peintre, maçon, agent maintenance'
    },
    electriciens: {
      formations: ['B1-B2-BC-BR', 'H1-H2-HC-HE'],
      public: 'Électriciens qualifiés uniquement',
      prerequis: 'Qualification professionnelle d\'électricien obligatoire'
    }
  },
  
  formation_la_plus_demandee: {
    nom: 'BS-BE Manœuvre',
    pour_qui: 'Commerçants, artisans, agents maintenance NON électriciens',
    permet: 'Changer ampoule, fusible, prise à l\'identique, réarmer disjoncteur',
    ne_permet_pas: 'Modifier installation, créer circuits, intervenir tableaux'
  },
  
  erreur_frequente: 'BS-BE est pour NON-électriciens, pas pour électriciens qualifiés',
  
  obligation_employeur: 'Délivrer titre d\'habilitation après formation + évaluation (Code du travail)',
  
  sources_officielles: ['INRS ED 6127', 'INRS ED 6313', 'NF C 18-510']
};
