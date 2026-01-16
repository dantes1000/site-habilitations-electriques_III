/**
 * Base de connaissances - FORMATIONS CACES® et AUTORISATIONS DE CONDUITE
 * 
 * Ce fichier contient l'ensemble des formations CACES® (Certificat d'Aptitude à la Conduite en Sécurité)
 * ainsi que les procédures d'autorisation de conduite par l'employeur.
 * 
 * Sources principales :
 * - Code du travail (Articles R4323-55 à R4323-57)
 * - Recommandations CNAMTS/INRS (R489, R486, R482, R483, R487, R490, R484, R485)
 * - Arrêté du 26 septembre 2025
 * - Documentation INRS (brochures ED 6348, ED 96)
 * - Sites CARSAT et organismes de formation (2025-2026)
 */

// ============================================================================
// TYPES ET INTERFACES
// ============================================================================

export interface FormationCACES {
  id: string;
  titre: string;
  nom: string;
  type: 'CACES®' | 'Autorisation Employeur' | 'Recyclage CACES®';
  profileType?: 'initial' | 'recyclage' | 'alternative';
  categorie?: string;
  recommandation?: string;
  description: string;
  motsClefs: string[];
  
  cadre_reglementaire: {
    obligation_employeur: string;
    autorisation_conduite_obligatoire: boolean;
    base_legale: string[];
    textes_reference: string[];
    sanctions: string;
  };
  
  public_cible: {
    profils: string[];
    prerequis: {
      age_minimum: number;
      aptitude_medicale: string;
      comprehension_francais: boolean;
      autres: string[];
    };
  };
  
  objectifs_pedagogiques: string[];
  
  contenu_formation: {
    duree_totale: string;
    duree_theorique: string;
    duree_pratique: string;
    modules_theoriques: Array<{
      titre: string;
      duree: string;
      contenu: string[];
    }>;
    modules_pratiques: Array<{
      titre: string;
      duree: string;
      contenu: string[];
    }>;
  };
  
  evaluation: {
    epreuve_theorique: {
      format: string;
      duree: string;
      nb_questions?: number;
      seuil_reussite: string;
    };
    epreuve_pratique: {
      format: string;
      duree: string;
      criteres_evaluation: string[];
      seuil_reussite: string;
    };
  };
  
  certification: {
    delivree_par?: string;
    validite: string;
    recyclage_obligatoire: boolean;
    document_delivre: string;
    mentions_certificat?: string[];
  };
  
  organismes: {
    formation_possible_en_interne: boolean;
    certification_OTC_obligatoire?: boolean;
    organismes_certificateurs?: string[];
    liste_OTC_disponible?: string;
  };
  
  engins_concernes: Array<{
    designation: string;
    caracteristiques: string;
    exemples: string[];
  }>;
  
  points_cles_securite: string[];
  
  sources: string[];
}

// ============================================================================
// CONSTANTES
// ============================================================================

const CODE_TRAVAIL_R4323_55 = `Article R.4323-55 du Code du travail : "La conduite des équipements de travail mobiles automoteurs et des équipements de travail servant au levage est réservée aux travailleurs qui ont reçu une formation adéquate. Cette formation est complétée et réactualisée chaque fois que nécessaire."`;

const CODE_TRAVAIL_R4323_56 = `Article R.4323-56 du Code du travail (modifié par Décret n°2025-355 du 18 avril 2025) : "La conduite de certains équipements présentant des risques particuliers, en raison de leurs caractéristiques ou de leur objet, est subordonnée à l'obtention d'une autorisation de conduite délivrée par l'employeur. La validité de cette autorisation de conduite est subordonnée à la détention, par le travailleur, d'une attestation qu'il ne présente pas de contre-indications médicales à la conduite du ou des équipements dont la conduite est autorisée. Cette attestation, d'une validité de cinq ans, est délivrée par le médecin du travail à l'issue d'un examen médical qu'il réalise. Elle est présentée par le travailleur à l'employeur, qui en conserve une copie pendant toute sa durée de validité."`;

const CODE_TRAVAIL_R4323_57 = `Article R.4323-57 du Code du travail : "Des arrêtés des ministres chargés du travail ou de l'agriculture déterminent : 1° Les conditions de la formation exigée à l'article R. 4323-55 ; 2° Les catégories d'équipements de travail dont la conduite nécessite d'être titulaire d'une autorisation de conduite ; 3° Les conditions dans lesquelles l'employeur s'assure que le travailleur dispose de la compétence et de l'aptitude nécessaires pour assumer, en toute sécurité, la fonction de conducteur d'un équipement de travail ; 4° La date à compter de laquelle, selon les catégories d'équipements, entre en vigueur l'obligation d'être titulaire d'une autorisation de conduite."`;

// ============================================================================
// BASE DE DONNÉES DES FORMATIONS
// ============================================================================

export const FORMATIONS: Record<string, FormationCACES> = {

  // ========================================================================
  // CACES® R489 - CHARIOTS AUTOMOTEURS DE MANUTENTION À CONDUCTEUR PORTÉ
  // ========================================================================

  'CACES-R489-Cat1A': {
    id: 'CACES-R489-Cat1A',
    titre: 'CACES® R489 Catégorie 1A - Transpalettes à conducteur porté',
    nom: 'CACES® R489 Catégorie 1A - Transpalettes à conducteur porté et préparateurs de commandes (levée ≤ 1,20 m)',
    type: 'CACES®',
    profileType: 'initial',
    categorie: '1A',
    recommandation: 'R489',
    description: 'Formation à la conduite en sécurité des transpalettes à conducteur porté et préparateurs de commandes au sol avec une hauteur de levée inférieure ou égale à 1,20 mètre.',
    motsClefs: ['CACES', 'R489', 'Catégorie 1A', 'transpalette', 'conducteur porté', 'chariot élévateur', 'manutention', 'logistique'],
    
    cadre_reglementaire: {
      obligation_employeur: `${CODE_TRAVAIL_R4323_55}\n\n${CODE_TRAVAIL_R4323_56}\n\nL'employeur est le SEUL responsable de délivrer l'autorisation de conduite. Le CACES® est une recommandation (non obligatoire) mais constitue un moyen privilégié de prouver que le conducteur a reçu une formation adéquate.`,
      autorisation_conduite_obligatoire: true,
      base_legale: ['R4323-55', 'R4323-56', 'R4323-57', 'Arrêté du 26 septembre 2025'],
      textes_reference: [
        'Recommandation CNAMTS R489 (01/01/2020)',
        'Arrêté du 26 septembre 2025 relatif à la formation à la conduite des équipements de travail mobiles automoteurs',
        'Circulaire DRT 99/7 du 15 juin 1999'
      ],
      sanctions: `En cas d'accident sans autorisation de conduite : l'employeur risque une amende, une peine de prison, et le dédommagement intégral des préjudices causés. Responsabilité pénale de l'employeur engagée (Cour de cassation, 27 mars 2013 : obligation de sécurité de résultat).`
    },
    
    public_cible: {
      profils: [
        'Opérateurs logistiques en entrepôt',
        'Préparateurs de commandes',
        'Magasiniers',
        'Personnel de réception/expédition',
        'Conducteurs d\'engins de manutention'
      ],
      prerequis: {
        age_minimum: 18,
        aptitude_medicale: 'Certificat médical d\'aptitude délivré par le médecin du travail (validité 5 ans depuis le décret du 18 avril 2025, précédemment 1 an), attestant de l\'absence de contre-indications à la conduite de chariots élévateurs.',
        comprehension_francais: true,
        autres: [
          'Maîtrise des 4 opérations de calcul de base',
          'Compréhension orale du français',
          'Aptitude physique et mentale à la conduite d\'engins'
        ]
      }
    },
    
    objectifs_pedagogiques: [
      'Maîtriser les règles de conduite en sécurité des transpalettes à conducteur porté',
      'Identifier les risques liés à l\'utilisation des chariots de catégorie 1A',
      'Effectuer les vérifications d\'usage avant et après utilisation',
      'Circuler en sécurité dans les zones de travail (entrepôts, allées)',
      'Effectuer les opérations de chargement/déchargement en sécurité',
      'Réaliser la maintenance de premier niveau',
      'Connaître les responsabilités du conducteur et de l\'employeur'
    ],
    
    contenu_formation: {
      duree_totale: '14 à 21 heures (2 à 3 jours)',
      duree_theorique: '7 heures',
      duree_pratique: '7 à 14 heures',
      modules_theoriques: [
        {
          titre: 'Réglementation et responsabilités',
          duree: '1,5 heure',
          contenu: [
            'Code du travail (R4323-55 à R4323-57)',
            'Rôle et responsabilités : constructeur, employeur, conducteur, chef de chantier',
            'Autorisation de conduite vs CACES®',
            'Obligation de formation et d\'évaluation annuelle',
            'Sanctions en cas de non-respect'
          ]
        },
        {
          titre: 'Technologie des chariots automoteurs',
          duree: '2 heures',
          contenu: [
            'Principaux types de chariots R489 et catégories de CACES®',
            'Caractéristiques techniques des transpalettes Cat. 1A',
            'Organes de service, dispositifs de sécurité',
            'Sources d\'énergie : électrique, thermique',
            'Systèmes de direction, freinage, levage',
            'Plaque de charge et capacité nominale',
            'Pictogrammes et signalisation'
          ]
        },
        {
          titre: 'Notions de physique et stabilité',
          duree: '1,5 heure',
          contenu: [
            'Centre de gravité, équilibre des charges',
            'Stabilité du chariot à vide et en charge',
            'Effets du levage, du déplacement, de la pente',
            'Charge nominale et courbe de charge',
            'Notions de résistance des matériaux (palettes, sols)'
          ]
        },
        {
          titre: 'Risques liés à l\'utilisation',
          duree: '1,5 heure',
          contenu: [
            'Renversement du chariot, chute de charges',
            'Collision avec piétons, véhicules, obstacles',
            'Circulation dans les allées étroites',
            'Risques électriques (batterie, recharge)',
            'Risques liés au bruit, vibrations',
            'Co-activité, gestion des flux',
            'Règles de circulation interne'
          ]
        },
        {
          titre: 'Exploitation et vérifications',
          duree: '0,5 heure',
          contenu: [
            'Vérifications journalières (liste INRS)',
            'Consignes d\'utilisation, interdictions',
            'Signalement des anomalies',
            'Maintenance de premier niveau',
            'Fin de poste, mise en sécurité'
          ]
        }
      ],
      modules_pratiques: [
        {
          titre: 'Prise de poste et vérifications',
          duree: '2 heures',
          contenu: [
            'Contrôle visuel de l\'état général du chariot',
            'Vérification du bon fonctionnement des dispositifs de sécurité',
            'Vérification des niveaux (batterie)',
            'Test de freinage, direction, avertisseur sonore',
            'Lecture de la plaque de charge'
          ]
        },
        {
          titre: 'Conduite et circulation',
          duree: '3 à 5 heures',
          contenu: [
            'Prise en main, démarrage, arrêt',
            'Conduite à vide et en charge',
            'Circulation en marche avant et arrière',
            'Gestion de la vitesse en fonction de la charge et du sol',
            'Franchissement de portes, passages étroits',
            'Arrêt et redémarrage en pente',
            'Respect de la signalisation interne'
          ]
        },
        {
          titre: 'Opérations de manutention',
          duree: '2 à 4 heures',
          contenu: [
            'Prise et dépose de palettes au sol',
            'Gerbage/dégerbage à faible hauteur (≤ 1,20 m)',
            'Préparation de commandes au sol',
            'Chargement/déchargement de véhicules',
            'Adéquation charge/chariot',
            'Respect des charges maximales'
          ]
        },
        {
          titre: 'Fin de poste et maintenance',
          duree: '1 à 2 heures',
          contenu: [
            'Stationnement en sécurité',
            'Mise en charge de la batterie (si électrique)',
            'Opérations d\'entretien quotidien',
            'Compte-rendu d\'anomalies',
            'Renseignement du carnet de bord'
          ]
        },
        {
          titre: 'Situations dégradées et manœuvres de secours',
          duree: '1 heure',
          contenu: [
            'Conduite en cas de panne',
            'Réaction en cas de chute de charge',
            'Procédures d\'urgence',
            'Gestion des incidents'
          ]
        }
      ]
    },
    
    evaluation: {
      epreuve_theorique: {
        format: 'QCM sur tablette ou papier',
        duree: '30 minutes (généralement)',
        nb_questions: 60,
        seuil_reussite: '70/100 (42 bonnes réponses minimum sur 60 questions)'
      },
      epreuve_pratique: {
        format: 'Mise en situation réelle sur chariot Cat. 1A',
        duree: '15 à 30 minutes par candidat',
        criteres_evaluation: [
          'Vérifications de prise de poste',
          'Adéquation chariot/opération',
          'Conduite et circulation en sécurité',
          'Réalisation d\'opérations de manutention',
          'Respect des consignes et de la signalisation',
          'Fin de poste et maintenance',
          'Réaction face à une anomalie'
        ],
        seuil_reussite: 'Note A ou B (A = favorable, B = favorable avec remarques, C = défavorable)'
      }
    },
    
    certification: {
      delivree_par: 'Organisme Testeur Certifié (OTC) accrédité par le COFRAC et conventionné par la CNAM',
      validite: '5 ans',
      recyclage_obligatoire: true,
      document_delivre: 'Certificat CACES® R489 Catégorie 1A (carte plastifiée)',
      mentions_certificat: [
        'Nom, prénom du titulaire',
        'Date de délivrance',
        'Date de fin de validité',
        'Catégorie(s) validée(s) : 1A',
        'Nom et logo de l\'OTC',
        'Numéro d\'identification du certificat'
      ]
    },
    
    organismes: {
      formation_possible_en_interne: true,
      certification_OTC_obligatoire: true,
      organismes_certificateurs: [
        'AFNOR Certification',
        'Bureau Veritas Certification',
        'DEKRA Certification',
        'GLOBAL Certification',
        'SGS International'
      ],
      liste_OTC_disponible: 'Base de données INRS : https://www.inrs.fr/publications/bdd/caces.html'
    },
    
    engins_concernes: [
      {
        designation: 'Transpalettes à conducteur porté',
        caracteristiques: 'Hauteur de levée ≤ 1,20 m, conducteur debout sur plateforme',
        exemples: ['Transpalette électrique à conducteur porté', 'Transpalette accompagnant motorisé']
      },
      {
        designation: 'Préparateurs de commandes au sol',
        caracteristiques: 'Hauteur de levée ≤ 1,20 m, poste de conduite non élevable',
        exemples: ['Préparateur de commandes basse levée', 'Chariot pick-to-light bas niveau']
      }
    ],
    
    points_cles_securite: [
      'Toujours vérifier l\'état du chariot avant utilisation',
      'Respecter la capacité nominale indiquée sur la plaque de charge',
      'Ne jamais transporter de personnes sur le chariot',
      'Adapter la vitesse à la charge, au sol et à l\'environnement',
      'Klaxonner aux intersections et zones à risque',
      'Ne jamais abandonner le chariot en marche',
      'Porter les EPI obligatoires (chaussures de sécurité minimum)',
      'Signaler immédiatement toute anomalie',
      'Recharger la batterie dans un local ventilé adapté'
    ],
    
    sources: [
      'Code du travail, articles R4323-55 à R4323-57 (Légifrance, 2025)',
      'Recommandation CNAMTS R489, version du 01/01/2020',
      'Arrêté du 26 septembre 2025 relatif à la formation à la conduite des équipements de travail mobiles automoteurs',
      'INRS - Brochure ED 6348 "Questions-réponses sur la formation, l\'autorisation de conduite et le CACES®" (2022)',
      'INRS - Fiche ED 96 "Le CACES®"',
      'Circulaire DRT 99/7 du 15 juin 1999',
      'Sites d\'organismes de formation certifiés (CNFCE, Flobel, Formalogistics, 2025)',
      'Tarifs marché : enquête auprès de 15+ organismes de formation, janvier 2026'
    ]
  },

  'CACES-R489-Cat1B': {
    id: 'CACES-R489-Cat1B',
    titre: 'CACES® R489 Catégorie 1B - Gerbeurs à conducteur porté',
    nom: 'CACES® R489 Catégorie 1B - Gerbeurs à conducteur porté (levée > 1,20 m)',
    type: 'CACES®',
    profileType: 'initial',
    categorie: '1B',
    recommandation: 'R489',
    description: 'Formation à la conduite en sécurité des gerbeurs à conducteur porté avec une hauteur de levée supérieure à 1,20 mètre.',
    motsClefs: ['CACES', 'R489', 'Catégorie 1B', 'gerbeur', 'conducteur porté', 'hauteur', 'manutention', 'stockage'],
    
    cadre_reglementaire: {
      obligation_employeur: `${CODE_TRAVAIL_R4323_55}\n\n${CODE_TRAVAIL_R4323_56}\n\nL'employeur est le SEUL responsable de délivrer l'autorisation de conduite. Le CACES® est une recommandation (non obligatoire) mais constitue un moyen privilégié de prouver que le conducteur a reçu une formation adéquate.`,
      autorisation_conduite_obligatoire: true,
      base_legale: ['R4323-55', 'R4323-56', 'R4323-57', 'Arrêté du 26 septembre 2025'],
      textes_reference: [
        'Recommandation CNAMTS R489 (01/01/2020)',
        'Arrêté du 26 septembre 2025',
        'Circulaire DRT 99/7 du 15 juin 1999'
      ],
      sanctions: `En cas d'accident sans autorisation de conduite : l'employeur risque une amende, une peine de prison, et le dédommagement intégral des préjudices causés. Responsabilité pénale de l'employeur engagée (Cour de cassation, 27 mars 2013).`
    },
    
    public_cible: {
      profils: [
        'Magasiniers-caristes',
        'Opérateurs logistiques',
        'Préparateurs de commandes en hauteur',
        'Agents de quai',
        'Personnel d\'entrepôt'
      ],
      prerequis: {
        age_minimum: 18,
        aptitude_medicale: 'Certificat médical d\'aptitude délivré par le médecin du travail (validité 5 ans depuis avril 2025), attestant de l\'absence de contre-indications.',
        comprehension_francais: true,
        autres: [
          'Maîtrise des 4 opérations de calcul de base',
          'Absence de vertige (travail en hauteur > 1,20 m)',
          'Bonne condition physique'
        ]
      }
    },
    
    objectifs_pedagogiques: [
      'Conduire en sécurité un gerbeur à conducteur porté avec levée > 1,20 m',
      'Effectuer des opérations de gerbage/dégerbage en hauteur',
      'Maîtriser la stabilité du chariot lors des manœuvres en hauteur',
      'Identifier et prévenir les risques spécifiques au travail en hauteur',
      'Réaliser les vérifications et la maintenance de premier niveau',
      'Respecter les consignes de sécurité et la signalisation'
    ],
    
    contenu_formation: {
      duree_totale: '14 à 21 heures (2 à 3 jours)',
      duree_theorique: '7 heures',
      duree_pratique: '7 à 14 heures',
      modules_theoriques: [
        {
          titre: 'Réglementation et responsabilités',
          duree: '1,5 heure',
          contenu: [
            'Code du travail et obligations',
            'Autorisation de conduite obligatoire',
            'Responsabilités employeur/conducteur',
            'Sanctions en cas d\'infraction'
          ]
        },
        {
          titre: 'Technologie des gerbeurs Cat. 1B',
          duree: '2 heures',
          contenu: [
            'Types de gerbeurs (électrique, accompagnant)',
            'Caractéristiques techniques',
            'Dispositifs de sécurité (limiteur de hauteur, etc.)',
            'Plaque de charge, courbe de charge',
            'Systèmes de levage et de stabilisation'
          ]
        },
        {
          titre: 'Stabilité et physique appliquée',
          duree: '2 heures',
          contenu: [
            'Centre de gravité en hauteur',
            'Stabilité lors du gerbage > 1,20 m',
            'Effets de la hauteur de levée sur l\'équilibre',
            'Influence du sol et de la pente',
            'Précautions lors du déplacement en charge élevée'
          ]
        },
        {
          titre: 'Risques spécifiques',
          duree: '1 heure',
          contenu: [
            'Renversement en hauteur',
            'Chute de charges depuis la hauteur',
            'Collision avec rayonnages en hauteur',
            'Risques liés à la visibilité réduite',
            'Travail sous charges suspendues'
          ]
        },
        {
          titre: 'Exploitation et maintenance',
          duree: '0,5 heure',
          contenu: [
            'Vérifications quotidiennes',
            'Maintenance premier niveau',
            'Signalement anomalies',
            'Consignes de sécurité'
          ]
        }
      ],
      modules_pratiques: [
        {
          titre: 'Prise de poste',
          duree: '1,5 heure',
          contenu: [
            'Contrôles visuels et fonctionnels',
            'Vérification mât et fourches',
            'Test des dispositifs de sécurité en hauteur',
            'Lecture plaque de charge'
          ]
        },
        {
          titre: 'Conduite et manœuvres',
          duree: '4 à 6 heures',
          contenu: [
            'Conduite à vide et en charge',
            'Circulation avec charge en hauteur',
            'Positionnement précis face au rayonnage',
            'Gerbage/dégerbage en hauteur (> 1,20 m)',
            'Gestion de la visibilité',
            'Manœuvres dans les allées étroites'
          ]
        },
        {
          titre: 'Opérations de stockage',
          duree: '2 à 4 heures',
          contenu: [
            'Prise de palettes en hauteur',
            'Dépose en hauteur dans rayonnages',
            'Vérification de l\'adéquation charge/hauteur',
            'Stockage et déstockage multi-niveaux',
            'Préparation de commandes en hauteur'
          ]
        },
        {
          titre: 'Fin de poste et maintenance',
          duree: '1 à 2 heures',
          contenu: [
            'Stationnement en sécurité, fourches au sol',
            'Nettoyage et entretien',
            'Mise en charge',
            'Compte-rendu'
          ]
        }
      ]
    },
    
    evaluation: {
      epreuve_theorique: {
        format: 'QCM',
        duree: '30 minutes',
        nb_questions: 60,
        seuil_reussite: '70/100'
      },
      epreuve_pratique: {
        format: 'Épreuve sur gerbeur Cat. 1B',
        duree: '20 à 30 minutes',
        criteres_evaluation: [
          'Vérifications de prise de poste',
          'Conduite en sécurité',
          'Gerbage/dégerbage en hauteur > 1,20 m',
          'Positionnement précis',
          'Gestion de la stabilité',
          'Respect des consignes'
        ],
        seuil_reussite: 'Note A ou B'
      }
    },
    
    certification: {
      delivree_par: 'Organisme Testeur Certifié (OTC)',
      validite: '5 ans',
      recyclage_obligatoire: true,
      document_delivre: 'Certificat CACES® R489 Catégorie 1B',
      mentions_certificat: [
        'Nom, prénom',
        'Catégorie 1B',
        'Dates validité',
        'OTC délivrant'
      ]
    },
    
    organismes: {
      formation_possible_en_interne: true,
      certification_OTC_obligatoire: true,
      organismes_certificateurs: ['AFNOR', 'Bureau Veritas', 'DEKRA', 'GLOBAL', 'SGS'],
      liste_OTC_disponible: 'https://www.inrs.fr/publications/bdd/caces.html'
    },
    
    engins_concernes: [
      {
        designation: 'Gerbeurs à conducteur porté',
        caracteristiques: 'Hauteur de levée > 1,20 m, conducteur debout',
        exemples: ['Gerbeur électrique haute levée', 'Gerbeur à mât rétractable léger', 'Préparateur de commandes haute levée']
      }
    ],
    
    points_cles_securite: [
      'Vérifier la stabilité avant tout gerbage en hauteur',
      'Ne jamais dépasser la capacité nominale',
      'Adapter la vitesse lors du déplacement avec charge élevée',
      'Vérifier l\'état des rayonnages avant gerbage',
      'Klaxonner et signaler sa présence',
      'Porter un harnais si requis par l\'employeur (certains modèles)',
      'Ne jamais se pencher hors de la plateforme'
    ],
    
    sources: [
      'Code du travail R4323-55 à R4323-57',
      'Recommandation R489 CNAMTS',
      'Arrêté du 26 septembre 2025',
      'INRS ED 6348',
      'Organismes de formation (2025-2026)'
    ]
  },

  'CACES-R489-Cat3': {
    id: 'CACES-R489-Cat3',
    titre: 'CACES® R489 Catégorie 3 - Chariots frontaux ≤ 6 tonnes',
    nom: 'CACES® R489 Catégorie 3 - Chariots élévateurs en porte-à-faux (capacité ≤ 6 tonnes)',
    type: 'CACES®',
    profileType: 'initial',
    categorie: '3',
    recommandation: 'R489',
    description: 'Formation à la conduite en sécurité des chariots élévateurs frontaux en porte-à-faux d\'une capacité nominale inférieure ou égale à 6 tonnes (thermiques ou électriques).',
    motsClefs: ['CACES', 'R489', 'Catégorie 3', 'chariot frontal', 'cariste', 'manutention', 'logistique', 'chariot élévateur'],
    
    cadre_reglementaire: {
      obligation_employeur: `${CODE_TRAVAIL_R4323_55}\n\n${CODE_TRAVAIL_R4323_56}\n\nL'employeur est le SEUL responsable de délivrer l'autorisation de conduite. Le CACES® Cat.3 est le plus répandu en France (représente environ 40% de tous les CACES® délivrés).`,
      autorisation_conduite_obligatoire: true,
      base_legale: ['R4323-55', 'R4323-56', 'R4323-57', 'Arrêté du 26 septembre 2025'],
      textes_reference: [
        'Recommandation CNAMTS R489 (01/01/2020)',
        'Arrêté du 26 septembre 2025',
        'Circulaire DRT 99/7 du 15 juin 1999'
      ],
      sanctions: `Responsabilité pénale de l'employeur en cas d'accident. Amendes pouvant aller jusqu'à 200% de majoration des cotisations AT/MP par les CARSAT, même en l'absence d'accident.`
    },
    
    public_cible: {
      profils: [
        'Caristes confirmés ou débutants',
        'Magasiniers',
        'Opérateurs logistiques',
        'Agents de quai et d\'expédition',
        'Conducteurs d\'engins en entrepôt, usine, chantier'
      ],
      prerequis: {
        age_minimum: 18,
        aptitude_medicale: 'Certificat médical d\'aptitude délivré par le médecin du travail (validité 5 ans), spécifiant "apte à la conduite de chariots élévateurs".',
        comprehension_francais: true,
        autres: [
          'Savoir lire, écrire, compter (niveau primaire minimum)',
          'Maîtrise des 4 opérations de base',
          'Bonne vision (avec correction autorisée)',
          'Absence de contre-indications physiques (dos, articulations)'
        ]
      }
    },
    
    objectifs_pedagogiques: [
      'Conduire en sécurité un chariot élévateur frontal de capacité ≤ 6 tonnes',
      'Maîtriser les manœuvres de gerbage et dégerbage jusqu\'à 4 mètres de hauteur',
      'Identifier et évaluer les risques liés à l\'utilisation des chariots frontaux',
      'Effectuer les vérifications quotidiennes et la maintenance de premier niveau',
      'Circuler en sécurité dans les zones de stockage, allées, quais',
      'Charger et décharger des véhicules en toute sécurité',
      'Respecter les règles de circulation et la signalisation interne'
    ],
    
    contenu_formation: {
      duree_totale: '21 à 35 heures (3 à 5 jours selon niveau)',
      duree_theorique: '7 à 10,5 heures',
      duree_pratique: '14 à 24,5 heures',
      modules_theoriques: [
        {
          titre: 'Réglementation et responsabilités',
          duree: '2 heures',
          contenu: [
            'Code du travail : articles R4323-55 à R4323-57',
            'Autorisation de conduite : conditions de délivrance',
            'Rôle et responsabilités : employeur, conducteur, chef d\'établissement',
            'Sanctions pénales et civiles',
            'CACES® : dispositif volontaire de certification',
            'Différence entre autorisation de conduite et CACES®'
          ]
        },
        {
          titre: 'Technologie des chariots frontaux Cat. 3',
          duree: '3 heures',
          contenu: [
            'Types de chariots frontaux : thermiques (diesel, GPL, GNV), électriques',
            'Organes principaux : châssis, mât, fourches, contrepoids',
            'Systèmes de levage : hydraulique, chaînes',
            'Dispositifs de sécurité : arceau, ceinture, limiteur de vitesse, avertisseur',
            'Plaque de charge et diagramme de charge',
            'Capacité résiduelle en fonction de la hauteur de levée',
            'Commandes : direction, accélération, freinage, levage, inclinaison',
            'Symboles et pictogrammes de sécurité'
          ]
        },
        {
          titre: 'Notions de physique - Stabilité des chariots',
          duree: '2 heures',
          contenu: [
            'Centre de gravité : chariot à vide, chariot en charge',
            'Triangle de sustentation',
            'Effet de levier : charge, contrepoids',
            'Lois de la physique : inertie, force centrifuge',
            'Stabilité longitudinale et transversale',
            'Facteurs affectant la stabilité : vitesse, freinage, pente, état du sol',
            'Courbe de charge : lecture et interprétation',
            'Calcul de la capacité résiduelle'
          ]
        },
        {
          titre: 'Risques liés à l\'utilisation des chariots Cat. 3',
          duree: '2 heures',
          contenu: [
            'Renversement du chariot (latéral, arrière)',
            'Chute de charges depuis le mât',
            'Heurt de piétons, d\'autres véhicules, d\'obstacles',
            'Chute du conducteur (montée/descente, secousses)',
            'Risques liés à la circulation (allées étroites, angles morts, intersections)',
            'Risques liés au chargement de véhicules (pentes, rampes)',
            'Risques électriques (batterie, recharge) ou thermiques (gaz, carburant)',
            'Risques liés à la co-activité, au bruit, aux vibrations',
            'Risques liés aux équipements interchangeables (pince, bennes)'
          ]
        },
        {
          titre: 'Exploitation, vérifications et maintenance',
          duree: '1,5 heure',
          contenu: [
            'Vérifications journalières obligatoires (liste INRS)',
            'Contrôle des dispositifs de sécurité',
            'Inspection visuelle : fourches, mât, roues, signalisation',
            'Vérifications fonctionnelles : freins, direction, klaxon, éclairage',
            'Maintenance de premier niveau : niveaux (huile, eau, batterie), graissage, nettoyage',
            'Carnet de bord et traçabilité',
            'Signalement des anomalies et mise hors service',
            'Règles de stationnement et de fin de poste',
            'Consignes de recharge (électrique) ou de ravitaillement (thermique)'
          ]
        }
      ],
      modules_pratiques: [
        {
          titre: 'Prise de poste et vérifications',
          duree: '3 heures',
          contenu: [
            'Tour du chariot : contrôle visuel de l\'état général',
            'Vérification des pneumatiques, du mât, des fourches, des flexibles',
            'Contrôle des niveaux : huile hydraulique, liquide de refroidissement, batterie',
            'Test des commandes : levage, inclinaison, translation',
            'Test de freinage, direction, avertisseur, gyrophare, feux',
            'Lecture de la plaque de charge, du compteur horaire',
            'Contrôle de la propreté et de la visibilité (pare-brise, rétroviseurs)'
          ]
        },
        {
          titre: 'Conduite et circulation - Chariot à vide',
          duree: '4 à 6 heures',
          contenu: [
            'Montée et descente en sécurité (3 points d\'appui)',
            'Prise en main des commandes',
            'Démarrage, arrêt, mise en sécurité',
            'Conduite en marche avant et arrière',
            'Virages, demi-tours, changements de direction',
            'Franchissement de portes, passages étroits, chicanes',
            'Circulation dans les allées de stockage',
            'Gestion de la vitesse en fonction de l\'environnement',
            'Respect de la signalisation interne (stop, priorité, sens interdit)',
            'Arrêt et redémarrage en pente (marche AV et AR)',
            'Franchissement de plans inclinés, rampes, quais',
            'Utilisation du klaxon aux intersections'
          ]
        },
        {
          titre: 'Conduite en charge',
          duree: '5 à 8 heures',
          contenu: [
            'Adéquation chariot/charge/opération',
            'Prise de palettes au sol : approche, insertion fourches, levée',
            'Mise à hauteur de transport (15-20 cm du sol)',
            'Inclinaison du mât arrière pour sécuriser la charge',
            'Circulation avec charge : vitesse adaptée, anticipation',
            'Gerbage et dégerbage en hauteur (jusqu\'à 3-4 m)',
            'Positionnement précis face aux rayonnages',
            'Gestion de la visibilité : circulation en marche arrière si nécessaire',
            'Prise et dépose en palettiers à différents niveaux',
            'Chargement et déchargement de véhicules (camions, remorques)',
            'Arrimage et calage des charges',
            'Manœuvres sur plan incliné avec charge'
          ]
        },
        {
          titre: 'Opérations spécifiques',
          duree: '2 à 4 heures',
          contenu: [
            'Travail sur quai : accostage, chargement/déchargement',
            'Empilage de palettes en pile',
            'Manipulation de charges volumineuses ou longues',
            'Utilisation d\'équipements complémentaires (si applicable) : pince, benne, fourches télescopiques',
            'Manutention de charges fragiles ou instables',
            'Opérations en extérieur : gestion du vent, du sol irrégulier'
          ]
        },
        {
          titre: 'Fin de poste, stationnement et maintenance',
          duree: '2 heures',
          contenu: [
            'Stationnement en zone autorisée',
            'Fourches posées au sol, mât vertical',
            'Frein de parc serré, clé retirée',
            'Nettoyage du chariot',
            'Maintenance quotidienne : niveaux, graissage',
            'Mise en charge de la batterie (électrique) dans un local ventilé',
            'Remplissage du carnet de bord',
            'Signalement des anomalies au responsable'
          ]
        },
        {
          titre: 'Situations dégradées et manœuvres de secours',
          duree: '1 à 2 heures',
          contenu: [
            'Conduite en cas de panne (freins, direction)',
            'Procédure d\'arrêt d\'urgence',
            'Réaction en cas de chute de charge',
            'Manœuvres de secours en cas de renversement',
            'Communication en cas d\'incident',
            'Évacuation en cas d\'incendie'
          ]
        }
      ]
    },
    
    evaluation: {
      epreuve_theorique: {
        format: 'QCM informatisé ou papier',
        duree: '30 à 45 minutes',
        nb_questions: 60,
        seuil_reussite: '70/100 (42 bonnes réponses minimum sur 60)'
      },
      epreuve_pratique: {
        format: 'Mise en situation réelle sur chariot élévateur Cat. 3 (thermique ou électrique)',
        duree: '30 à 45 minutes par candidat',
        criteres_evaluation: [
          '1. Vérifications de prise de poste (compliance check-list)',
          '2. Adéquation du chariot à l\'opération demandée',
          '3. Conduite et circulation à vide en sécurité',
          '4. Prise de charge au sol et mise à hauteur de transport',
          '5. Circulation en charge, gestion de la stabilité',
          '6. Gerbage en hauteur dans un palettier',
          '7. Dégerbage depuis un palettier',
          '8. Positionnement précis et respect des consignes',
          '9. Chargement/déchargement d\'un véhicule (si applicable)',
          '10. Fin de poste, stationnement, maintenance',
          '11. Comportement face à une anomalie ou un incident',
          '12. Respect de la signalisation et des règles de circulation'
        ],
        seuil_reussite: 'Note A (favorable) ou B (favorable avec remarques). Note C = échec.'
      }
    },
    
    certification: {
      delivree_par: 'Organisme Testeur Certifié (OTC) accrédité par le COFRAC et conventionné par la CNAM',
      validite: '5 ans à compter de la date de délivrance',
      recyclage_obligatoire: true,
      document_delivre: 'Certificat CACES® R489 Catégorie 3 (carte plastifiée au format CB)',
      mentions_certificat: [
        'Nom, prénom du titulaire',
        'Photo d\'identité',
        'Date de naissance',
        'Date de délivrance du CACES®',
        'Date de fin de validité (5 ans après délivrance)',
        'Catégorie validée : 3',
        'Nom et logo de l\'OTC délivrant',
        'Numéro d\'identification unique du certificat',
        'Signature du testeur'
      ]
    },
    
    organismes: {
      formation_possible_en_interne: true,
      certification_OTC_obligatoire: true,
      organismes_certificateurs: [
        'AFNOR Certification',
        'Bureau Veritas Certification',
        'DEKRA Certification',
        'GLOBAL Certification',
        'SGS International'
      ],
      liste_OTC_disponible: 'Base de données INRS : https://www.inrs.fr/publications/bdd/caces.html (270 sites en France, liste actualisée)'
    },
    
    engins_concernes: [
      {
        designation: 'Chariots élévateurs frontaux en porte-à-faux',
        caracteristiques: 'Capacité nominale ≤ 6 tonnes, hauteur de levée jusqu\'à environ 4-5 mètres, thermiques (diesel, GPL, GNV) ou électriques',
        exemples: [
          'Chariot frontal électrique 1,5 t',
          'Chariot frontal diesel 3 t',
          'Chariot frontal GPL 2 t',
          'Chariot frontal GNV 5 t',
          'Chariot frontal 4 roues motrices ≤ 6 t'
        ]
      }
    ],
    
    points_cles_securite: [
      'TOUJOURS effectuer les vérifications de prise de poste (check-list obligatoire)',
      'Vérifier l\'adéquation charge/chariot/opération (plaque de charge)',
      'Ne JAMAIS dépasser la capacité nominale du chariot',
      'Transporter les charges à 15-20 cm du sol, mât incliné arrière',
      'Adapter la vitesse à la charge, au sol, à l\'environnement',
      'Klaxonner aux intersections et en présence de piétons',
      'Ne JAMAIS transporter de personnes sur le chariot ou les fourches',
      'Ne JAMAIS abandonner le chariot en marche (frein de parc, clé retirée)',
      'Porter OBLIGATOIREMENT les EPI : chaussures de sécurité, gilet haute visibilité',
      'Respecter les distances de sécurité avec les piétons et les autres véhicules',
      'Signaler IMMÉDIATEMENT toute anomalie au responsable',
      'En cas de renversement : rester dans la cabine, ne pas sauter',
      'Recharger la batterie uniquement dans un local ventilé adapté',
      'Ne pas utiliser un chariot défectueux, le signaler et le mettre hors service'
    ],
    
    sources: [
      'Code du travail, articles R4323-55 à R4323-57 (Légifrance, version consolidée au 18 avril 2025)',
      'Arrêté du 26 septembre 2025 relatif à la formation à la conduite des équipements de travail mobiles automoteurs et des équipements de levage de charges ou de personnes',
      'Recommandation CNAMTS R489 version du 01/01/2020',
      'INRS - Brochure ED 6348 "Questions-réponses sur la formation, l\'autorisation de conduite et le certificat d\'aptitude à la conduite en sécurité (Caces)" (édition 2022)',
      'INRS - Fiche ED 96 "Le CACES®"',
      'Circulaire DRT 99/7 du 15 juin 1999 relative à l\'application du décret n° 98-1084 du 2 décembre 1998',
      'Cour de cassation, arrêt du 27 mars 2013 : obligation de sécurité de résultat',
      'Sites organismes de formation : CNFCE, Flobel, Formalogistics, Kab Formation, Les Formateurs Parisiens, Promotrans (consultés janvier 2026)',
      'Enquête tarifaire : 20+ organismes de formation, période décembre 2025 - janvier 2026'
    ]
  },

  'CACES-R489-Cat5': {
    id: 'CACES-R489-Cat5',
    titre: 'CACES® R489 Catégorie 5 - Chariots à mât rétractable',
    nom: 'CACES® R489 Catégorie 5 - Chariots élévateurs à mât rétractable',
    type: 'CACES®',
    profileType: 'initial',
    categorie: '5',
    recommandation: 'R489',
    description: 'Formation à la conduite en sécurité des chariots élévateurs à mât rétractable pour opérations de stockage en hauteur dans des allées étroites.',
    motsClefs: ['CACES', 'R489', 'Catégorie 5', 'mât rétractable', 'allées étroites', 'stockage haute densité', 'chariot élévateur'],
    
    cadre_reglementaire: {
      obligation_employeur: `${CODE_TRAVAIL_R4323_55}\n\n${CODE_TRAVAIL_R4323_56}`,
      autorisation_conduite_obligatoire: true,
      base_legale: ['R4323-55', 'R4323-56', 'R4323-57'],
      textes_reference: ['Recommandation R489', 'Arrêté du 26 septembre 2025'],
      sanctions: `Responsabilité pénale et civile de l'employeur en cas d'accident.`
    },
    
    public_cible: {
      profils: ['Caristes spécialisés', 'Magasiniers en entrepôt haute densité', 'Opérateurs logistiques qualifiés'],
      prerequis: {
        age_minimum: 18,
        aptitude_medicale: 'Certificat médical (5 ans)',
        comprehension_francais: true,
        autres: ['Expérience souhaitable en conduite de chariots', 'Bonne coordination œil-main']
      }
    },
    
    objectifs_pedagogiques: [
      'Conduire en sécurité un chariot à mât rétractable',
      'Effectuer des opérations de stockage en hauteur (jusqu\'à 10-12 m)',
      'Travailler dans des allées étroites (1,8-2,5 m)',
      'Maîtriser la technique de rétraction du mât',
      'Gérer les opérations en hauteur avec précision'
    ],
    
    contenu_formation: {
      duree_totale: '21 à 35 heures (3 à 5 jours)',
      duree_theorique: '7 à 10 heures',
      duree_pratique: '14 à 25 heures',
      modules_theoriques: [
        {
          titre: 'Technologie des chariots à mât rétractable',
          duree: '3 heures',
          contenu: ['Principe de rétraction', 'Système de guidage', 'Stabilité spécifique', 'Différences avec chariots frontaux']
        },
        {
          titre: 'Réglementation et stabilité',
          duree: '4 heures',
          contenu: ['Code du travail', 'Physique appliquée', 'Risques spécifiques', 'Exploitation']
        }
      ],
      modules_pratiques: [
        {
          titre: 'Prise en main et conduite',
          duree: '6 à 10 heures',
          contenu: ['Vérifications', 'Conduite en allées étroites', 'Rétraction du mât', 'Positionnement précis']
        },
        {
          titre: 'Opérations en hauteur',
          duree: '8 à 15 heures',
          contenu: ['Gerbage/dégerbage en hauteur', 'Travail jusqu\'à 10-12 m', 'Gestion de la stabilité', 'Maintenance']
        }
      ]
    },
    
    evaluation: {
      epreuve_theorique: {
        format: 'QCM',
        duree: '30 à 45 minutes',
        nb_questions: 60,
        seuil_reussite: '70/100'
      },
      epreuve_pratique: {
        format: 'Épreuve sur chariot Cat. 5',
        duree: '30 à 45 minutes',
        criteres_evaluation: ['Vérifications', 'Conduite en allées étroites', 'Rétraction mât', 'Gerbage hauteur > 6 m', 'Précision', 'Sécurité'],
        seuil_reussite: 'Note A ou B'
      }
    },
    
    certification: {
      delivree_par: 'OTC certifié',
      validite: '5 ans',
      recyclage_obligatoire: true,
      document_delivre: 'Certificat CACES® R489 Catégorie 5'
    },
    
    organismes: {
      formation_possible_en_interne: true,
      certification_OTC_obligatoire: true,
      organismes_certificateurs: ['AFNOR', 'Bureau Veritas', 'DEKRA', 'GLOBAL', 'SGS'],
      liste_OTC_disponible: 'https://www.inrs.fr/publications/bdd/caces.html'
    },
    
    engins_concernes: [
      {
        designation: 'Chariots à mât rétractable',
        caracteristiques: 'Mât rétractable permettant travail en allées étroites, hauteur levée jusqu\'à 10-12 m',
        exemples: ['Chariot rétractable électrique', 'Rétractable bi-directionnel', 'Rétractable tri-directionnel']
      }
    ],
    
    points_cles_securite: [
      'Vérifier la largeur d\'allée avant manœuvre',
      'Rétracter le mât uniquement lorsque nécessaire',
      'Limiter la vitesse en allées étroites',
      'Vérifier l\'état des rayonnages',
      'Porter un harnais si travail > 3 m (selon consignes employeur)',
      'Ne jamais gerber au-delà de la capacité du chariot'
    ],
    
    sources: [
      'Code du travail R4323-55 à R4323-57',
      'Recommandation R489 CNAMTS',
      'INRS ED 6348',
      'Organismes de formation (2025-2026)'
    ]
  },

  // ========================================================================
  // CACES® R486 - PLATES-FORMES ÉLÉVATRICES MOBILES DE PERSONNES (PEMP / NACELLES)
  // ========================================================================

  'CACES-R486-CatA': {
    id: 'CACES-R486-CatA',
    titre: 'CACES® R486 Catégorie A - Nacelles ciseaux',
    nom: 'CACES® R486 Catégorie A - PEMP à élévation verticale (Types 1 et 3)',
    type: 'CACES®',
    profileType: 'initial',
    categorie: 'A',
    recommandation: 'R486',
    description: 'Formation à la conduite en sécurité des plates-formes élévatrices mobiles de personnes à élévation verticale (nacelles ciseaux).',
    motsClefs: ['CACES', 'R486', 'Catégorie A', 'nacelle', 'PEMP', 'ciseaux', 'travail en hauteur', 'élévateur'],
    
    cadre_reglementaire: {
      obligation_employeur: `${CODE_TRAVAIL_R4323_55}\n\n${CODE_TRAVAIL_R4323_56}\n\nLes PEMP nécessitent une autorisation de conduite obligatoire. Formation EPI (harnais) souvent associée.`,
      autorisation_conduite_obligatoire: true,
      base_legale: ['R4323-55', 'R4323-56', 'R4323-57'],
      textes_reference: ['Recommandation R486', 'Arrêté du 26 septembre 2025'],
      sanctions: `Responsabilité pénale et civile de l'employeur.`
    },
    
    public_cible: {
      profils: [
        'Électriciens',
        'Peintres en bâtiment',
        'Agents de maintenance',
        'Monteurs d\'échafaudages',
        'Techniciens intervenant en hauteur'
      ],
      prerequis: {
        age_minimum: 18,
        aptitude_medicale: 'Certificat médical (5 ans), absence de vertige',
        comprehension_francais: true,
        autres: ['Absence de vertige', 'Port du harnais antichute obligatoire', 'Permis B pour Type 3 (PEMP automotrice)']
      }
    },
    
    objectifs_pedagogiques: [
      'Conduire en sécurité une PEMP Cat. A (élévation verticale)',
      'Effectuer des travaux en hauteur depuis la plateforme',
      'Maîtriser le port du harnais antichute',
      'Identifier les risques liés au travail en hauteur',
      'Respecter les consignes de sécurité et distances aux réseaux'
    ],
    
    contenu_formation: {
      duree_totale: '21 heures (3 jours)',
      duree_theorique: '7 heures',
      duree_pratique: '14 heures',
      modules_theoriques: [
        {
          titre: 'Réglementation et responsabilités',
          duree: '1,5 heure',
          contenu: ['Code du travail', 'Autorisation de conduite', 'Responsabilités', 'Travail en hauteur']
        },
        {
          titre: 'Technologie des PEMP Cat. A',
          duree: '2 heures',
          contenu: ['Types 1 et 3', 'Nacelles ciseaux', 'Dispositifs de sécurité', 'Plaque de charge']
        },
        {
          titre: 'Stabilité et risques',
          duree: '2 heures',
          contenu: ['Stabilité PEMP', 'Risques chute', 'Risques renversement', 'Distances aux réseaux électriques']
        },
        {
          titre: 'Exploitation et EPI',
          duree: '1,5 heure',
          contenu: ['Vérifications', 'Port du harnais', 'Ancrage', 'Maintenance']
        }
      ],
      modules_pratiques: [
        {
          titre: 'Prise en main et déplacements',
          duree: '4 heures',
          contenu: ['Vérifications', 'Positionnement', 'Élévation/descente', 'Déplacements Type 3']
        },
        {
          titre: 'Travaux en hauteur',
          duree: '8 heures',
          contenu: ['Port harnais', 'Travail depuis plateforme', 'Gestion stabilité', 'Manœuvres de secours']
        },
        {
          titre: 'Chargement/déchargement',
          duree: '2 heures',
          contenu: ['Chargement sur porte-engin', 'Arrimage', 'Sécurisation transport']
        }
      ]
    },
    
    evaluation: {
      epreuve_theorique: {
        format: 'QCM',
        duree: '30 minutes',
        nb_questions: 60,
        seuil_reussite: '70/100'
      },
      epreuve_pratique: {
        format: 'Épreuve sur PEMP Type 1 et Type 3',
        duree: '30 à 45 minutes',
        criteres_evaluation: ['Vérifications', 'Positionnement', 'Élévation', 'Port harnais', 'Travail en hauteur', 'Chargement/déchargement'],
        seuil_reussite: 'Note A ou B'
      }
    },
    
    certification: {
      delivree_par: 'OTC certifié',
      validite: '5 ans',
      recyclage_obligatoire: true,
      document_delivre: 'Certificat CACES® R486 Catégorie A'
    },
    
    organismes: {
      formation_possible_en_interne: false,
      certification_OTC_obligatoire: true,
      organismes_certificateurs: ['AFNOR', 'Bureau Veritas', 'DEKRA', 'GLOBAL', 'SGS'],
      liste_OTC_disponible: 'https://www.inrs.fr/publications/bdd/caces.html'
    },
    
    engins_concernes: [
      {
        designation: 'PEMP Type 1A',
        caracteristiques: 'Nacelle ciseaux fixe (ne se déplace pas avec plateforme élevée)',
        exemples: ['Nacelle ciseaux électrique fixe']
      },
      {
        designation: 'PEMP Type 3A',
        caracteristiques: 'Nacelle ciseaux automotrice (se déplace avec plateforme élevée)',
        exemples: ['Nacelle ciseaux électrique automotrice', 'Nacelle ciseaux diesel automotrice']
      }
    ],
    
    points_cles_securite: [
      'TOUJOURS porter le harnais antichute ancré à la nacelle',
      'Vérifier l\'état du sol (portance, pente < 5%)',
      'Respecter les distances de sécurité avec les réseaux électriques (3 à 5 m)',
      'Ne jamais dépasser la charge maximale de la plateforme',
      'Interdiction de travailler par vent fort (> 45 km/h)',
      'Baliser la zone d\'évolution au sol',
      'Ne jamais utiliser la PEMP comme grue ou pour déplacer des charges',
      'Signaler immédiatement toute anomalie'
    ],
    
    sources: [
      'Code du travail R4323-55 à R4323-57',
      'Recommandation R486 CNAMTS (remplace R386 depuis 01/01/2020)',
      'Arrêté du 26 septembre 2025',
      'INRS ED 6348',
      'Organismes de formation : FMD Formation, Kab Formation, Promotrans, AFTRAL, CNFCE (2025-2026)'
    ]
  },

  'CACES-R486-CatB': {
    id: 'CACES-R486-CatB',
    titre: 'CACES® R486 Catégorie B - Nacelles articulées',
    nom: 'CACES® R486 Catégorie B - PEMP à élévation multidirectionnelle (Types 1 et 3)',
    type: 'CACES®',
    profileType: 'initial',
    categorie: 'B',
    recommandation: 'R486',
    description: 'Formation à la conduite en sécurité des plates-formes élévatrices mobiles de personnes à élévation multidirectionnelle (nacelles articulées et télescopiques).',
    motsClefs: ['CACES', 'R486', 'Catégorie B', 'nacelle', 'PEMP', 'articulée', 'télescopique', 'travail en hauteur', 'élévateur'],
    
    cadre_reglementaire: {
      obligation_employeur: `${CODE_TRAVAIL_R4323_55}\n\n${CODE_TRAVAIL_R4323_56}`,
      autorisation_conduite_obligatoire: true,
      base_legale: ['R4323-55', 'R4323-56', 'R4323-57'],
      textes_reference: ['Recommandation R486', 'Arrêté du 26 septembre 2025'],
      sanctions: `Responsabilité pénale et civile de l'employeur.`
    },
    
    public_cible: {
      profils: ['Électriciens', 'Couvreurs', 'Façadiers', 'Élagueurs', 'Techniciens maintenance', 'Agents de la collectivité'],
      prerequis: {
        age_minimum: 18,
        aptitude_medicale: 'Certificat médical (5 ans), absence de vertige',
        comprehension_francais: true,
        autres: ['Absence de vertige', 'Port du harnais obligatoire', 'Permis B pour Type 3']
      }
    },
    
    objectifs_pedagogiques: [
      'Conduire en sécurité une PEMP Cat. B (multidirectionnelle)',
      'Maîtriser les manœuvres complexes (articulation, télescopage)',
      'Accéder à des zones difficiles d\'accès',
      'Travailler en hauteur en toute sécurité',
      'Respecter les distances de sécurité'
    ],
    
    contenu_formation: {
      duree_totale: '21 heures (3 jours)',
      duree_theorique: '7 heures',
      duree_pratique: '14 heures',
      modules_theoriques: [
        {
          titre: 'Technologie PEMP Cat. B',
          duree: '3 heures',
          contenu: ['Types 1B et 3B', 'Nacelles articulées', 'Nacelles télescopiques', 'Bras multidirectionnels']
        },
        {
          titre: 'Réglementation et risques',
          duree: '4 heures',
          contenu: ['Code du travail', 'Stabilité complexe', 'Risques spécifiques', 'EPI']
        }
      ],
      modules_pratiques: [
        {
          titre: 'Manœuvres complexes',
          duree: '8 heures',
          contenu: ['Articulation bras', 'Télescopage', 'Positionnement précis', 'Franchissement obstacles']
        },
        {
          titre: 'Travaux en hauteur',
          duree: '6 heures',
          contenu: ['Port harnais', 'Travail depuis plateforme', 'Manœuvres de secours', 'Chargement/déchargement']
        }
      ]
    },
    
    evaluation: {
      epreuve_theorique: {
        format: 'QCM',
        duree: '30 minutes',
        nb_questions: 60,
        seuil_reussite: '70/100'
      },
      epreuve_pratique: {
        format: 'Épreuve sur PEMP Type 1B et Type 3B',
        duree: '30 à 45 minutes',
        criteres_evaluation: ['Vérifications', 'Manœuvres complexes', 'Positionnement', 'Port harnais', 'Chargement/déchargement'],
        seuil_reussite: 'Note A ou B'
      }
    },
    
    certification: {
      delivree_par: 'OTC certifié',
      validite: '5 ans',
      recyclage_obligatoire: true,
      document_delivre: 'Certificat CACES® R486 Catégorie B'
    },
    
    organismes: {
      formation_possible_en_interne: false,
      certification_OTC_obligatoire: true,
      organismes_certificateurs: ['AFNOR', 'Bureau Veritas', 'DEKRA', 'GLOBAL', 'SGS'],
      liste_OTC_disponible: 'https://www.inrs.fr/publications/bdd/caces.html'
    },
    
    engins_concernes: [
      {
        designation: 'PEMP Type 1B',
        caracteristiques: 'Nacelle articulée ou télescopique non automotrice',
        exemples: ['Nacelle articulée sur remorque', 'Nacelle télescopique sur camion']
      },
      {
        designation: 'PEMP Type 3B',
        caracteristiques: 'Nacelle articulée ou télescopique automotrice',
        exemples: ['Nacelle articulée diesel 4x4', 'Nacelle télescopique électrique', 'Nacelle araignée']
      }
    ],
    
    points_cles_securite: [
      'TOUJOURS porter le harnais ancré',
      'Vérifier la stabilité avant toute manœuvre',
      'Respecter les distances aux réseaux électriques',
      'Ne jamais forcer contre un obstacle',
      'Adapter la vitesse aux conditions (vent, sol)',
      'Baliser la zone d\'évolution',
      'Interdiction de travail par vent > 45 km/h'
    ],
    
    sources: [
      'Code du travail R4323-55 à R4323-57',
      'Recommandation R486 CNAMTS',
      'Arrêté du 26 septembre 2025',
      'INRS ED 6348',
      'Organismes de formation (2025-2026)'
    ]
  },

  // ========================================================================
  // CACES® R482 - ENGINS DE CHANTIER
  // ========================================================================

  'CACES-R482-CatA': {
    id: 'CACES-R482-CatA',
    titre: 'CACES® R482 Catégorie A - Engins compacts',
    nom: 'CACES® R482 Catégorie A - Engins compacts (≤ 6 tonnes)',
    type: 'CACES®',
    profileType: 'initial',
    categorie: 'A',
    recommandation: 'R482',
    description: 'Formation à la conduite en sécurité des engins compacts de chantier (mini-pelles, mini-chargeuses) d\'une masse ≤ 6 tonnes.',
    motsClefs: ['CACES', 'R482', 'Catégorie A', 'engins compact', 'mini-pelle', 'mini-chargeuse', 'chantier', 'BTP'],
    
    cadre_reglementaire: {
      obligation_employeur: `${CODE_TRAVAIL_R4323_55}\n\n${CODE_TRAVAIL_R4323_56}`,
      autorisation_conduite_obligatoire: true,
      base_legale: ['R4323-55', 'R4323-56', 'R4323-57'],
      textes_reference: ['Recommandation R482 (remplace R372m depuis 01/01/2020)', 'Arrêté du 26 septembre 2025'],
      sanctions: `Responsabilité pénale et civile de l'employeur.`
    },
    
    public_cible: {
      profils: ['Conducteurs d\'engins de chantier', 'Ouvriers TP', 'Terrassiers', 'Paysagistes', 'Agents de la voirie'],
      prerequis: {
        age_minimum: 18,
        aptitude_medicale: 'Certificat médical (5 ans)',
        comprehension_francais: true,
        autres: ['Bonne condition physique', 'Aptitude aux travaux de terrassement']
      }
    },
    
    objectifs_pedagogiques: [
      'Conduire en sécurité un engin compact de chantier',
      'Effectuer des travaux de terrassement, nivellement',
      'Maîtriser les manœuvres de chargement/déchargement',
      'Identifier les risques liés aux engins de chantier',
      'Respecter les règles de circulation sur chantier'
    ],
    
    contenu_formation: {
      duree_totale: '21 à 35 heures (3 à 5 jours selon niveau)',
      duree_theorique: '7 à 10 heures',
      duree_pratique: '14 à 25 heures',
      modules_theoriques: [
        {
          titre: 'Réglementation engins de chantier',
          duree: '2 heures',
          contenu: ['Code du travail', 'Autorisation de conduite', 'Responsabilités', 'AIPR']
        },
        {
          titre: 'Technologie engins Cat. A',
          duree: '3 heures',
          contenu: ['Mini-pelles', 'Mini-chargeuses', 'Tracteurs ≤ 100 CV', 'Dispositifs de sécurité']
        },
        {
          titre: 'Stabilité et risques',
          duree: '2 à 3 heures',
          contenu: ['Stabilité engins', 'Risques renversement', 'Risques réseaux enterrés', 'Co-activité chantier']
        },
        {
          titre: 'Exploitation',
          duree: '2 heures',
          contenu: ['Vérifications', 'Maintenance', 'Circulation chantier']
        }
      ],
      modules_pratiques: [
        {
          titre: 'Prise en main et conduite',
          duree: '6 à 10 heures',
          contenu: ['Vérifications', 'Conduite', 'Manœuvres de base', 'Circulation']
        },
        {
          titre: 'Travaux de terrassement',
          duree: '8 à 15 heures',
          contenu: ['Terrassement', 'Nivellement', 'Chargement', 'Déchargement', 'Sécurité']
        }
      ]
    },
    
    evaluation: {
      epreuve_theorique: {
        format: 'QCM',
        duree: '30 à 45 minutes',
        nb_questions: 60,
        seuil_reussite: '70/100'
      },
      epreuve_pratique: {
        format: 'Épreuve sur engin Cat. A',
        duree: '30 à 45 minutes',
        criteres_evaluation: ['Vérifications', 'Conduite', 'Terrassement', 'Chargement', 'Sécurité'],
        seuil_reussite: 'Note A ou B'
      }
    },
    
    certification: {
      delivree_par: 'OTC certifié',
      validite: '10 ans (spécificité R482)',
      recyclage_obligatoire: true,
      document_delivre: 'Certificat CACES® R482 Catégorie A'
    },
    
    organismes: {
      formation_possible_en_interne: true,
      certification_OTC_obligatoire: true,
      organismes_certificateurs: ['AFNOR', 'Bureau Veritas', 'DEKRA', 'GLOBAL', 'SGS'],
      liste_OTC_disponible: 'https://www.inrs.fr/publications/bdd/caces.html'
    },
    
    engins_concernes: [
      {
        designation: 'Engins compacts',
        caracteristiques: 'Masse ≤ 6 tonnes',
        exemples: ['Mini-pelle', 'Mini-chargeuse', 'Tracteur agricole ≤ 100 CV', 'Compacteur compact']
      }
    ],
    
    points_cles_securite: [
      'Vérifier l\'absence de réseaux enterrés (DICT obligatoire)',
      'Porter les EPI obligatoires (casque, chaussures, gilet)',
      'Baliser la zone de travail',
      'Respecter les distances de sécurité',
      'Ne jamais transporter de personnes',
      'Signaler toute anomalie'
    ],
    
    sources: [
      'Code du travail R4323-55 à R4323-57',
      'Recommandation R482 CNAMTS (remplace R372m)',
      'Arrêté du 26 septembre 2025',
      'INRS ED 6348',
      'Organismes de formation : CEPIM, Formalogistics, Les Formateurs Parisiens, Promotrans (2025-2026)'
    ]
  },

  'CACES-R482-CatC1': {
    id: 'CACES-R482-CatC1',
    titre: 'CACES® R482 Catégorie C1 - Chargeuses',
    nom: 'CACES® R482 Catégorie C1 - Engins de chargement à déplacement alternatif (chargeuses)',
    type: 'CACES®',
    profileType: 'initial',
    categorie: 'C1',
    recommandation: 'R482',
    description: 'Formation à la conduite en sécurité des engins de chargement à déplacement alternatif (chargeuses sur pneus, tractopelles).',
    motsClefs: ['CACES', 'R482', 'Catégorie C1', 'chargeuse', 'tractopelle', 'engin de chargement', 'chantier', 'BTP'],
    
    cadre_reglementaire: {
      obligation_employeur: `${CODE_TRAVAIL_R4323_55}\n\n${CODE_TRAVAIL_R4323_56}`,
      autorisation_conduite_obligatoire: true,
      base_legale: ['R4323-55', 'R4323-56', 'R4323-57'],
      textes_reference: ['Recommandation R482', 'Arrêté du 26 septembre 2025'],
      sanctions: `Responsabilité pénale et civile de l'employeur.`
    },
    
    public_cible: {
      profils: ['Conducteurs d\'engins TP', 'Terrassiers', 'Carriers', 'Agents de voirie', 'Ouvriers agricoles'],
      prerequis: {
        age_minimum: 18,
        aptitude_medicale: 'Certificat médical (5 ans)',
        comprehension_francais: true,
        autres: ['Bonne condition physique', 'Capacité à travailler en extérieur']
      }
    },
    
    objectifs_pedagogiques: [
      'Conduire en sécurité une chargeuse ou un tractopelle',
      'Effectuer des opérations de chargement de matériaux',
      'Maîtriser le déplacement alternatif (marche avant/arrière)',
      'Réaliser des travaux de terrassement et nivellement',
      'Respecter les consignes de sécurité sur chantier'
    ],
    
    contenu_formation: {
      duree_totale: '21 à 35 heures (3 à 5 jours)',
      duree_theorique: '7 à 10 heures',
      duree_pratique: '14 à 25 heures',
      modules_theoriques: [
        {
          titre: 'Réglementation et technologie',
          duree: '5 heures',
          contenu: ['Code du travail', 'Technologie chargeuses', 'Dispositifs de sécurité', 'Plaque de charge']
        },
        {
          titre: 'Stabilité et risques',
          duree: '2 à 3 heures',
          contenu: ['Stabilité engins chargement', 'Risques renversement', 'Co-activité', 'Réseaux']
        },
        {
          titre: 'Exploitation',
          duree: '2 heures',
          contenu: ['Vérifications', 'Maintenance', 'Signalement anomalies']
        }
      ],
      modules_pratiques: [
        {
          titre: 'Conduite et manœuvres',
          duree: '8 à 15 heures',
          contenu: ['Prise en main', 'Conduite', 'Manœuvres avant/arrière', 'Chargement', 'Déchargement']
        },
        {
          titre: 'Travaux de chantier',
          duree: '6 à 10 heures',
          contenu: ['Terrassement', 'Nivellement', 'Chargement camions', 'Sécurité']
        }
      ]
    },
    
    evaluation: {
      epreuve_theorique: {
        format: 'QCM',
        duree: '30 à 45 minutes',
        nb_questions: 60,
        seuil_reussite: '70/100'
      },
      epreuve_pratique: {
        format: 'Épreuve sur chargeuse ou tractopelle',
        duree: '30 à 45 minutes',
        criteres_evaluation: ['Vérifications', 'Conduite', 'Chargement', 'Déchargement', 'Sécurité'],
        seuil_reussite: 'Note A ou B'
      }
    },
    
    certification: {
      delivree_par: 'OTC certifié',
      validite: '10 ans',
      recyclage_obligatoire: true,
      document_delivre: 'Certificat CACES® R482 Catégorie C1'
    },
    
    organismes: {
      formation_possible_en_interne: true,
      certification_OTC_obligatoire: true,
      organismes_certificateurs: ['AFNOR', 'Bureau Veritas', 'DEKRA', 'GLOBAL', 'SGS'],
      liste_OTC_disponible: 'https://www.inrs.fr/publications/bdd/caces.html'
    },
    
    engins_concernes: [
      {
        designation: 'Chargeuses sur pneus',
        caracteristiques: 'Déplacement alternatif (marche avant/arrière)',
        exemples: ['Chargeuse compacte', 'Chargeuse standard', 'Tractopelle (fonction chargement)']
      }
    ],
    
    points_cles_securite: [
      'Vérifier la stabilité avant chargement',
      'Respecter la capacité du godet',
      'Adapter la vitesse au terrain',
      'Klaxonner lors des manœuvres',
      'Porter les EPI',
      'Baliser la zone'
    ],
    
    sources: [
      'Code du travail R4323-55 à R4323-57',
      'Recommandation R482 CNAMTS',
      'Arrêté du 26 septembre 2025',
      'INRS ED 6348',
      'Organismes de formation (2025-2026)'
    ]
  },

  // ========================================================================
  // RECYCLAGES CACES®
  // ========================================================================

  'Recyclage-CACES-R489-Cat3': {
    id: 'Recyclage-CACES-R489-Cat3',
    titre: 'Recyclage CACES® R489 Catégorie 3',
    nom: 'Recyclage CACES® R489 Catégorie 3 - Chariots élévateurs en porte-à-faux (≤ 6 tonnes)',
    type: 'Recyclage CACES®',
    profileType: 'recyclage',
    categorie: '3',
    recommandation: 'R489',
    description: 'Formation de recyclage obligatoire tous les 5 ans pour renouveler le CACES® R489 Cat. 3.',
    motsClefs: ['recyclage', 'CACES', 'R489', 'Catégorie 3', 'cariste', 'chariot frontal', 'renouvellement'],
    
    cadre_reglementaire: {
      obligation_employeur: `Le recyclage CACES® doit être effectué AVANT l'échéance du certificat (5 ans). En parallèle, l'employeur a l'obligation d'évaluer annuellement les conducteurs (R4323-57) et de maintenir l'autorisation de conduite à jour.`,
      autorisation_conduite_obligatoire: true,
      base_legale: ['R4323-55', 'R4323-56', 'R4323-57'],
      textes_reference: ['Recommandation R489', 'Arrêté du 26 septembre 2025'],
      sanctions: `Conduite sans CACES® valide = absence de preuve de formation = responsabilité employeur engagée.`
    },
    
    public_cible: {
      profils: ['Caristes titulaires du CACES® R489 Cat. 3 arrivant à échéance'],
      prerequis: {
        age_minimum: 18,
        aptitude_medicale: 'Certificat médical à jour (5 ans)',
        comprehension_francais: true,
        autres: ['Détention du CACES® R489 Cat. 3 en cours de validité ou récemment échu', 'Pratique régulière recommandée']
      }
    },
    
    objectifs_pedagogiques: [
      'Actualiser les connaissances théoriques et pratiques',
      'Réviser les évolutions réglementaires',
      'Perfectionner les gestes et techniques de conduite',
      'Renforcer la prévention des risques',
      'Valider le maintien des compétences'
    ],
    
    contenu_formation: {
      duree_totale: '14 heures (2 jours)',
      duree_theorique: '3,5 heures',
      duree_pratique: '10,5 heures',
      modules_theoriques: [
        {
          titre: 'Rappels réglementaires et évolutions',
          duree: '1,5 heure',
          contenu: ['Évolutions Code du travail', 'Nouvelles obligations', 'Retours d\'expérience', 'Accidentologie']
        },
        {
          titre: 'Technologie et stabilité',
          duree: '1 heure',
          contenu: ['Rappels technologie', 'Stabilité', 'Courbe de charge']
        },
        {
          titre: 'Risques et prévention',
          duree: '1 heure',
          contenu: ['Analyse des risques', 'Bonnes pratiques', 'Nouveaux équipements']
        }
      ],
      modules_pratiques: [
        {
          titre: 'Révision conduite et manœuvres',
          duree: '6 heures',
          contenu: ['Vérifications', 'Conduite à vide et en charge', 'Gerbage/dégerbage', 'Circulation']
        },
        {
          titre: 'Perfectionnement',
          duree: '4,5 heures',
          contenu: ['Manœuvres complexes', 'Situations dégradées', 'Optimisation gestes', 'Fin de poste']
        }
      ]
    },
    
    evaluation: {
      epreuve_theorique: {
        format: 'QCM',
        duree: '30 minutes',
        nb_questions: 60,
        seuil_reussite: '70/100'
      },
      epreuve_pratique: {
        format: 'Épreuve sur chariot Cat. 3',
        duree: '20 à 30 minutes',
        criteres_evaluation: ['Vérifications', 'Conduite', 'Gerbage/dégerbage', 'Sécurité'],
        seuil_reussite: 'Note A ou B'
      }
    },
    
    certification: {
      delivree_par: 'OTC certifié',
      validite: '5 ans à compter de la nouvelle date de délivrance',
      recyclage_obligatoire: true,
      document_delivre: 'Nouveau certificat CACES® R489 Catégorie 3 avec nouvelle date de validité'
    },
    
    organismes: {
      formation_possible_en_interne: true,
      certification_OTC_obligatoire: true,
      organismes_certificateurs: ['AFNOR', 'Bureau Veritas', 'DEKRA', 'GLOBAL', 'SGS'],
      liste_OTC_disponible: 'https://www.inrs.fr/publications/bdd/caces.html'
    },
    
    engins_concernes: [
      {
        designation: 'Chariots élévateurs frontaux en porte-à-faux',
        caracteristiques: 'Capacité ≤ 6 tonnes',
        exemples: ['Identiques à la formation initiale']
      }
    ],
    
    points_cles_securite: [
      'Rappel : vérifications quotidiennes obligatoires',
      'Respect strict de la capacité nominale',
      'Port des EPI',
      'Signalement immédiat des anomalies'
    ],
    
    sources: [
      'Recommandation R489 CNAMTS',
      'Code du travail R4323-55 à R4323-57',
      'INRS ED 6348',
      'Organismes de formation (2025-2026)'
    ]
  },

  // ========================================================================
  // AUTORISATION DE CONDUITE PAR L'EMPLOYEUR (GÉNÉRIQUE)
  // ========================================================================

  'AUTORISATION-CONDUITE-GENERIQUE': {
    id: 'AUTORISATION-CONDUITE-GENERIQUE',
    titre: 'Autorisation de conduite par l\'employeur',
    nom: 'Procédure d\'Autorisation de Conduite par l\'Employeur (sans CACES®)',
    type: 'Autorisation Employeur',
    profileType: 'alternative',
    description: 'Cadre réglementaire et procédure pour qu\'un employeur délivre une autorisation de conduite à ses salariés sans passer par la certification CACES®. Formation interne possible.',
    motsClefs: ['autorisation de conduite', 'employeur', 'formation interne', 'réglementation', 'responsabilité', 'sans CACES'],
    
    cadre_reglementaire: {
      obligation_employeur: `L'AUTORISATION DE CONDUITE EST LE SEUL DOCUMENT OBLIGATOIRE selon le Code du travail (R4323-56). Le CACES® est une RECOMMANDATION (non obligatoire).

${CODE_TRAVAIL_R4323_55}

${CODE_TRAVAIL_R4323_56}

${CODE_TRAVAIL_R4323_57}

L'employeur peut délivrer une autorisation de conduite SANS CACES®, à condition de :
1. S'assurer de l'aptitude médicale du conducteur (certificat médecin du travail, 5 ans)
2. Contrôler les connaissances et le savoir-faire (formation interne OU CACES®)
3. Former aux consignes de sécurité spécifiques au site

⚠️ IMPORTANT : L'employeur est SEUL RESPONSABLE de cette évaluation. En cas d'accident, il devra PROUVER qu'il a respecté ces 3 points.

La formation interne doit couvrir les mêmes domaines que le CACES® :
- Règles de sécurité
- Connaissance de l'engin et de ses dispositifs de sécurité
- Vérifications avant utilisation
- Manœuvres en sécurité
- Risques spécifiques`,
      autorisation_conduite_obligatoire: true,
      base_legale: ['R4323-55', 'R4323-56', 'R4323-57'],
      textes_reference: [
        'Arrêté du 26 septembre 2025 relatif à la formation à la conduite des équipements de travail mobiles automoteurs',
        'Circulaire DRT 99/7 du 15 juin 1999',
        'INRS ED 6348 "Questions-réponses sur la formation, l\'autorisation de conduite et le CACES®"'
      ],
      sanctions: `EN CAS D'ACCIDENT sans autorisation de conduite valide :
- Responsabilité pénale de l'employeur engagée (obligation de sécurité de résultat, Cour de cassation 27 mars 2013)
- Sanctions pénales : amende jusqu'à 15 000 €, peine d'emprisonnement (article L4741-1 du Code du travail)
- Sanctions civiles : dédommagement intégral des préjudices
- Majoration des cotisations AT/MP par la CARSAT (jusqu'à 200% en cas de manquement grave)`
    },
    
    public_cible: {
      profils: [
        'Tout salarié amené à conduire un équipement de travail mobile automoteur',
        'Employeurs souhaitant mettre en place une procédure d\'autorisation de conduite interne'
      ],
      prerequis: {
        age_minimum: 18,
        aptitude_medicale: 'Certificat médical d\'aptitude délivré par le médecin du travail (validité 5 ans)',
        comprehension_francais: true,
        autres: [
          'Aucun prérequis de formation spécifique, mais l\'employeur doit évaluer les compétences',
          'L\'employeur doit désigner un formateur compétent (interne ou externe)'
        ]
      }
    },
    
    objectifs_pedagogiques: [
      'Comprendre le cadre réglementaire de l\'autorisation de conduite',
      'Savoir évaluer les compétences d\'un conducteur',
      'Maîtriser la procédure de délivrance de l\'autorisation',
      'Connaître les obligations de suivi et de réévaluation',
      'Définir un programme de formation interne adapté aux risques'
    ],
    
    contenu_formation: {
      duree_totale: 'Variable selon l\'engin et le niveau du conducteur',
      duree_theorique: 'À définir par l\'employeur (minimum 7h recommandé)',
      duree_pratique: 'À définir par l\'employeur (minimum 14h recommandé)',
      modules_theoriques: [
        {
          titre: 'Cadre réglementaire',
          duree: '2 heures',
          contenu: [
            'Code du travail : articles R4323-55 à R4323-57',
            'Différence entre autorisation de conduite et CACES®',
            'Responsabilités de l\'employeur',
            'Sanctions en cas de non-respect'
          ]
        },
        {
          titre: 'Évaluation des compétences',
          duree: '2 heures',
          contenu: [
            'Critères d\'évaluation (savoir, savoir-faire, savoir-être)',
            'Grilles d\'évaluation',
            'Procédure de validation',
            'Traçabilité (registre des autorisations)'
          ]
        },
        {
          titre: 'Conception de la formation interne',
          duree: '3 heures',
          contenu: [
            'Programme de formation adapté aux risques spécifiques',
            'Supports pédagogiques',
            'Évaluation des acquis',
            'Maintien des compétences'
          ]
        }
      ],
      modules_pratiques: [
        {
          titre: 'Mise en œuvre de l\'évaluation',
          duree: '4 heures',
          contenu: [
            'Évaluation des vérifications de prise de poste',
            'Évaluation de la conduite en sécurité',
            'Évaluation des manœuvres spécifiques',
            'Rédaction du compte-rendu d\'évaluation'
          ]
        },
        {
          titre: 'Suivi et réévaluation',
          duree: '2 heures',
          contenu: [
            'Évaluation annuelle obligatoire (R4323-57)',
            'Mise à jour de l\'autorisation de conduite',
            'Gestion des inaptitudes temporaires',
            'Archivage des documents'
          ]
        }
      ]
    },
    
    evaluation: {
      epreuve_theorique: {
        format: 'QCM et/ou entretien',
        duree: 'À définir',
        seuil_reussite: 'À définir par l\'employeur (minimum 70% recommandé)'
      },
      epreuve_pratique: {
        format: 'Mise en situation sur l\'engin concerné',
        duree: 'À définir (minimum 30 minutes recommandé)',
        criteres_evaluation: [
          'Vérifications de sécurité avant utilisation',
          'Connaissance des dispositifs de sécurité',
          'Conduite adaptée à l\'environnement',
          'Respect des consignes de sécurité',
          'Réaction face à une situation anormale'
        ],
        seuil_reussite: 'Validation par le formateur désigné'
      }
    },
    
    certification: {
      validite: '5 ans (mais évaluation annuelle obligatoire)',
      recyclage_obligatoire: true,
      document_delivre: 'Autorisation de conduite signée par l\'employeur',
      mentions_certificat: [
        'Nom, prénom du titulaire',
        'Date de délivrance',
        'Date de fin de validité (5 ans maximum)',
        'Engins autorisés (désignation précise)',
        'Conditions particulières (si applicable)',
        'Signature de l\'employeur ou son représentant'
      ]
    },
    
    organismes: {
      formation_possible_en_interne: true,
      certification_OTC_obligatoire: false,
      organismes_certificateurs: [],
      liste_OTC_disponible: 'Non applicable'
    },
    
    engins_concernes: [
      {
        designation: 'Tous équipements de travail mobiles automoteurs',
        caracteristiques: 'Soumis aux articles R4323-55 à R4323-57 du Code du travail',
        exemples: [
          'Chariots élévateurs',
          'Engins de chantier',
          'Plates-formes élévatrices',
          'Tracteurs agricoles',
          'Tous engins présentant des risques particuliers'
        ]
      }
    ],
    
    points_cles_securite: [
      'L\'autorisation de conduite est OBLIGATOIRE, le CACES® est RECOMMANDÉ',
      'L\'employeur doit CONSERVER la preuve de l\'évaluation des compétences',
      'L\'autorisation doit être RÉÉVALUÉE ANNUELLEMENT',
      'Le certificat médical doit être À JOUR (validité 5 ans)',
      'En cas d\'accident, l\'employeur doit pouvoir PROUVER la formation',
      'La formation interne doit être AU MOINS ÉQUIVALENTE au CACES®'
    ],
    
    sources: [
      'Code du travail, articles R4323-55 à R4323-57',
      'Arrêté du 26 septembre 2025',
      'INRS ED 6348 "Questions-réponses sur la formation, l\'autorisation de conduite et le CACES®"',
      'Circulaire DRT 99/7 du 15 juin 1999',
      'Cour de cassation, arrêt du 27 mars 2013 (n° 11-19.899)'
    ]
  }
};