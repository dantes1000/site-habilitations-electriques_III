/**
 * SYSTÈME DE QUALIFICATION UNIVERSEL
 * Applicable à TOUS les domaines : Électrique, CACES, AIPR, SST, Échafaudages
 */

export type DomainType = 'electrique' | 'caces' | 'aipr' | 'sst' | 'echafaudage';

export interface UniversalProfile {
  domain: DomainType;
  profileType: string; // électricien/non_electricien, conducteur/débutant, opérateur/encadrant, etc.
  besoins: string[];
  niveau: 'debutant' | 'intermediaire' | 'expert';
  formations_recommandees: string[];
  metier?: string;
  contexte?: string;
}

// ========================================================================
// RÈGLES DE QUALIFICATION PAR DOMAINE
// ========================================================================

const DOMAIN_RULES = {
  electrique: {
    profiles: {
      non_electricien: {
        indicators: ['boucher', 'commerçant', 'maintenance', 'gérant', 'magasin', 'restaurant', 'hôtel', 'gardien', 'concierge', 'agent entretien'],
        besoins_keywords: ['ampoule', 'disjoncteur', 'réarmer', 'remonter', 'prise', 'interrupteur', 'petit équipement', 'autonomie', 'éviter électricien'],
        formations: ['BS-BE-MANOEUVRE', 'B0-H0-H0V']
      },
      electricien: {
        indicators: ['électricien', 'installateur électrique', 'câblage', 'installation électrique', 'consignation', 'tableau électrique', 'travaux électriques', 'métier électricité'],
        besoins_keywords: ['modifier installation', 'créer circuit', 'consigner', 'armoire électrique', 'travaux sous tension'],
        formations: ['B1-B2-BC-BR', 'H1-H2-HC-HE']
      }
    }
  },
  
  caces: {
    profiles: {
      debutant: {
        indicators: ['jamais conduit', 'première fois', 'débutant', 'aucune expérience', 'apprendre'],
        formations: ['CACES-INITIAL']
      },
      experimente: {
        indicators: ['expérience', 'depuis longtemps', 'je conduis déjà', 'recyclage', 'renouvellement', 'expire', 'expiré'],
        formations: ['CACES-RECYCLAGE']
      }
    },
    engin_detection: {
      chariot: ['chariot', 'élévateur', 'transpalette', 'gerbeur', 'r489'],
      nacelle: ['nacelle', 'pemp', 'plate-forme', 'élévateur personnel', 'r486'],
      pelle: ['pelle', 'pelleteuse', 'excavatrice', 'r386'],
      grue: ['grue', 'tour', 'mobile', 'r383', 'r390'],
      engin_chantier: ['bulldozer', 'chargeuse', 'compacteur', 'r482']
    }
  },
  
  aipr: {
    profiles: {
      operateur: {
        indicators: ['opérateur', 'conducteur engin', 'manœuvre', 'ouvrier', 'terrain', 'chantier'],
        formations: ['AIPR-OPERATEUR']
      },
      encadrant: {
        indicators: ['encadrant', 'chef équipe', 'chef chantier', 'conducteur travaux', 'responsable', 'superviseur'],
        formations: ['AIPR-ENCADRANT']
      },
      concepteur: {
        indicators: ['concepteur', 'bureau étude', 'ingénieur', 'maître œuvre', 'architecte', 'projeteur'],
        formations: ['AIPR-CONCEPTEUR']
      }
    }
  },
  
  sst: {
    profiles: {
      initial: {
        indicators: ['première fois', 'jamais fait', 'nouveau', 'formation initiale'],
        formations: ['SST-INITIAL']
      },
      recyclage: {
        indicators: ['recyclage', 'renouvellement', 'mac', 'maintien acquis', 'expire', 'expiré'],
        formations: ['SST-MAC']
      }
    }
  },
  
  echafaudage: {
    profiles: {
      montage: {
        indicators: ['monter', 'montage', 'installer', 'échafaudage fixe', 'assemblage'],
        formations: ['ECHAFAUDAGE-MONTAGE']
      },
      utilisation: {
        indicators: ['utiliser', 'travailler dessus', 'usage', 'roulant'],
        formations: ['ECHAFAUDAGE-UTILISATION']
      }
    }
  }
};

// ========================================================================
// CLASSE UNIVERSELLE DE QUALIFICATION
// ========================================================================

export class UniversalQualifier {
  /**
   * Qualifie un utilisateur pour N'IMPORTE QUEL domaine
   */
  static qualify(userMessage: string, domain: DomainType): UniversalProfile {
    const lower = userMessage.toLowerCase();
    const rules = DOMAIN_RULES[domain];
    
    if (!rules) {
      throw new Error(`Domaine ${domain} non supporté`);
    }
    
    let bestProfile = '';
    let maxScore = 0;
    let besoins: string[] = [];
    
    // Analyser chaque profil du domaine
    Object.entries(rules.profiles).forEach(([profileName, profileData]) => {
      let score = 0;
      
      // Compter les indicateurs
      profileData.indicators?.forEach((indicator: string) => {
        if (lower.includes(indicator)) score += 2;
      });
      
      // Analyser besoins spécifiques
      if (profileData.besoins_keywords) {
        profileData.besoins_keywords.forEach((keyword: string) => {
          if (lower.includes(keyword)) {
            score += 1;
            besoins.push(keyword);
          }
        });
      }
      
      if (score > maxScore) {
        maxScore = score;
        bestProfile = profileName;
      }
    });
    
    // Détection engin pour CACES
    let enginDetecte = '';
    if (domain === 'caces' && 'engin_detection' in rules) {
      Object.entries(rules.engin_detection).forEach(([enginType, keywords]) => {
        if ((keywords as string[]).some(kw => lower.includes(kw))) {
          enginDetecte = enginType;
        }
      });
    }
    
    const profileData = rules.profiles[bestProfile as keyof typeof rules.profiles];
    
    return {
      domain,
      profileType: bestProfile || 'inconnu',
      besoins: besoins.length > 0 ? besoins : ['À clarifier'],
      niveau: this.detectNiveau(lower),
      formations_recommandees: profileData?.formations || [],
      contexte: enginDetecte || undefined
    };
  }
  
  private static detectNiveau(message: string): 'debutant' | 'intermediaire' | 'expert' {
    if (['débutant', 'jamais', 'première fois', 'aucune connaissance'].some(kw => message.includes(kw))) {
      return 'debutant';
    }
    if (['expérimenté', 'depuis longtemps', 'métier', 'professionnel'].some(kw => message.includes(kw))) {
      return 'expert';
    }
    return 'intermediaire';
  }
  
  /**
   * Questions de clarification par domaine
   */
  static getClarificationQuestions(domain: DomainType, profile: UniversalProfile): string[] {
    const questions: Record<DomainType, string[]> = {
      electrique: [
        "Exercez-vous un métier dans le domaine de l'électricité ?",
        "Quelles interventions électriques souhaitez-vous réaliser ?"
      ],
      caces: [
        "Quel type d'engin souhaitez-vous conduire ?",
        "Avez-vous déjà de l'expérience en conduite d'engins ?"
      ],
      aipr: [
        "Quelle est votre fonction sur le chantier ? (opérateur, encadrant, concepteur)",
        "Travaillez-vous à proximité des réseaux ?"
      ],
      sst: [
        "Avez-vous déjà suivi une formation SST ?",
        "Souhaitez-vous une formation initiale ou un recyclage ?"
      ],
      echafaudage: [
        "Allez-vous monter des échafaudages ou simplement les utiliser ?",
        "Type d'échafaudage : fixe ou roulant ?"
      ]
    };
    
    return questions[domain] || ["Pouvez-vous préciser vos besoins ?"];
  }
  
  /**
   * Explication par domaine
   */
  static getExplanation(profile: UniversalProfile): string {
    const explanations: Record<string, Record<string, string>> = {
      electrique: {
        non_electricien: `✅ Profil NON-ÉLECTRICIEN détecté
Formations recommandées : BS-BE Manœuvre (interventions simples)
Vous pourrez : changer ampoules, réarmer disjoncteurs, remplacer prises
Vous ne pourrez pas : modifier installations, créer circuits`,
        
        electricien: `✅ Profil ÉLECTRICIEN détecté
Formations recommandées : B1-B2-BC-BR (travaux électriques complets)
Vous pourrez : tous travaux BT, consignation, modifications installations`
      },
      
      caces: {
        debutant: `✅ Formation CACES INITIALE recommandée
Aucune expérience requise. Formation complète théorie + pratique.`,
        
        experimente: `✅ RECYCLAGE CACES recommandé
Pour conducteurs expérimentés avec CACES expiré ou proche expiration.`
      },
      
      aipr: {
        operateur: `✅ AIPR OPÉRATEUR recommandée
Pour personnel terrain travaillant à proximité des réseaux.`,
        
        encadrant: `✅ AIPR ENCADRANT recommandée
Pour chefs d'équipe et responsables de chantier.`,
        
        concepteur: `✅ AIPR CONCEPTEUR recommandée
Pour bureaux d'études et maîtres d'œuvre.`
      },
      
      sst: {
        initial: `✅ Formation SST INITIALE recommandée
Formation complète Sauveteur Secouriste du Travail (2 jours).`,
        
        recyclage: `✅ Recyclage SST (MAC) recommandé
Maintien et actualisation des compétences (1 jour).`
      },
      
      echafaudage: {
        montage: `✅ Formation MONTAGE ÉCHAFAUDAGE recommandée
Pour personnel montant/démontant des échafaudages.`,
        
        utilisation: `✅ Formation UTILISATION ÉCHAFAUDAGE recommandée
Pour personnel utilisant des échafaudages montés.`
      }
    };
    
    return explanations[profile.domain]?.[profile.profileType] || 
           `Profil : ${profile.profileType}\nFormations : ${profile.formations_recommandees.join(', ')}`;
  }
}
