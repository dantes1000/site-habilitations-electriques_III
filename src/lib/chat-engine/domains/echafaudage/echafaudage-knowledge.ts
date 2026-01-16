// echafaudage/knowledge.ts
// Résumé des connaissances pour prompts système

export const RESUME_CONNAISSANCES = {
  obligation_legale: 'Code du travail R4323-69 : montage/démontage par travailleurs formés sous direction personne compétente',
  
  types_echafaudages: {
    fixes: 'Échafaudages de pied (NF EN 12811) - R408',
    roulants: 'Échafaudages mobiles (NF EN 1004) - R457',
    suspendus: 'Plates-formes suspendues (NF EN 1808)',
    note: 'PEMP (nacelles) = CACES®, pas échafaudages'
  },
  
  recommandations_inrs: {
    r408: 'Échafaudages fixes de pied (2004)',
    r457: 'Échafaudages roulants (2011)'
  },
  
  formations_principales: {
    montage_fixe: {
      nom: 'Montage Échafaudages Fixes (R408)',
      duree: '2-3 jours (14-21h)',
      validite: 'Pas de durée réglementaire, recyclage 5 ans recommandé'
    },
    montage_roulant: {
      nom: 'Montage Échafaudages Roulants (R457)',
      duree: '1-2 jours (7-14h)',
      validite: 'Recyclage 5 ans recommandé'
    },
    utilisation: {
      nom: 'Utilisation Échafaudages',
      duree: '0,5-1 jour',
      note: 'Ne permet PAS montage/démontage'
    },
    inspection: {
      nom: 'Inspecteur Échafaudages',
      duree: '3 jours (21h)',
      validite: '3 ans'
    }
  },
  
  certifications: {
    cqp: 'CQP Monteur-Démonteur (FFB) - 10 jours - validité 5 ans',
    attestations: 'Attestations formation organismes habilités INRS/CARSAT'
  },
  
  verification_obligatoire: {
    initiale: 'Avant première utilisation',
    periodique: 'Hebdomadaire (tous les 7 jours) - R4534-104',
    apres_evenement: 'Après tempête, collision, modification'
  },
  
  regle_stabilite_roulant: 'Rapport hauteur/largeur max 3,5 (ou 3 sans stabilisateurs)',
  
  autorisation_employeur: 'Obligatoire après formation et évaluation (R4323-58)',
  
  public_cible: {
    monteurs: 'Sociétés montage, BTP spécialisé',
    utilisateurs: 'Tous corps état (peintres, couvreurs, maçons)',
    inspecteurs: 'QHSE, chefs chantier, coordinateurs SPS'
  },
  
  sources_officielles: [
    'Code du travail R4323-69 à R4323-80',
    'Recommandations INRS R408 et R457',
    'Normes NF EN 12811-1, NF EN 1004, NF EN 1808',
    'Arrêté 21 décembre 2004',
    'Guides OPPBTP et FFB'
  ]
};
