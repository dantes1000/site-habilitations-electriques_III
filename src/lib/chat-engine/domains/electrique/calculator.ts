import KNOWLEDGE_BASE from './knowledge-base';

export interface QuoteOptions {
  intra: boolean;
  participants: number;
  formationId: string;
  location?: string;
  urgency?: 'standard' | 'urgent';
}

// Mettez à jour l'interface Formation pour correspondre
interface Formation {
  id: string;
  nom: string;
  categorie: string;
  domaine_tension: string[];
  type_operation: string;
  description: string;
  duree: {
    initial: string;
    recyclage: string;
    pratique_minimum: string;
    details: string;
  };
  validite: string;
  public: {
    cible: string;
    profils: string[];
    effectif: string;
  };
  objectifs?: string[];
  programme?: string[];
  limitations_interdictions?: string[];
  notes_importantes?: string[];
}

// Correction de l'interface TarifsStructure pour correspondre à vos données
interface TarifsStructure {
  intra: {
    [formationId: string]: {
      initial: {
        base: number | null;
        parPersonne: number | null;
        max_stagiaires: number;
        duree_jours: number;
      };
      recyclage: {
        base: number | null;
        parPersonne: number | null;
        max_stagiaires: number;
        duree_jours: number;
      };
    };
  };
  inter: {
    description: string;
    [formationId: string]: {
      initial: number | null;
      recyclage: number | null;
    } | string;
  };
  informations_complementaires: {
    forfait_deplacement: string;
    conditions_generales: string[];
    modalities_paiement: string[];
    certification: string[];
  };
}

export class QuoteCalculator {
  calculateQuote(options: QuoteOptions): any {
    const formation = KNOWLEDGE_BASE.utils.getFormation(options.formationId) as Formation | null;
    if (!formation) {
      throw new Error(`Formation ${options.formationId} non trouvée`);
    }
    
    // Récupérer les tarifs avec typage explicite
    const tarifs = KNOWLEDGE_BASE.tarifs as unknown as TarifsStructure;
    
    let basePrice = 0;
    let description = '';
    
    if (options.intra) {
      // Accéder aux tarifs intra avec une assertion de type
      const intraTarifs = tarifs.intra[options.formationId as keyof typeof tarifs.intra];
      if (intraTarifs) {
        // Logique de calcul pour l'intra
        basePrice = this.calculateIntraPrice(intraTarifs, options.participants);
        description = 'Formation intra-entreprise';
      }
    } else {
      const interTarif = tarifs.inter[options.formationId as keyof typeof tarifs.inter];
      // Vérifier si c'est un tarif et non la description
      if (interTarif && typeof interTarif === 'object' && 'initial' in interTarif) {
        const tarifObj = interTarif as { initial: number | null; recyclage: number | null };
        if (tarifObj.initial !== null) {
          basePrice = tarifObj.initial * options.participants;
          description = typeof tarifs.inter.description === 'string' ? tarifs.inter.description : 'Formation inter-entreprise';
        }
      }
    }
    
    // Appliquer les options
    let total = basePrice;
    
    if (options.urgency === 'urgent') {
      total *= 1.2; // 20% de majoration
    }
    
    // Ajouter frais de déplacement si intra et loin
    if (options.intra && options.location) {
      const distance = this.estimateDistance(options.location);
      if (distance > 50) {
        total += (distance - 50) * 0.5; // 0.50€/km au-delà de 50km
      }
    }
    
    return {
      formation: formation.nom,
      participants: options.participants,
      type: options.intra ? 'Intra-entreprise' : 'Inter-entreprise',
      basePrice: basePrice,
      total: Math.round(total),
      description: description,
      options: options,
      details: {
        formationDuration: formation.duree.initial,
        validity: formation.validite
      }
    };
  }
  
  private calculateIntraPrice(
    tarif: TarifsStructure['intra'][keyof TarifsStructure['intra']], 
    participants: number
  ): number {
    // Simplifier la logique en fonction de votre structure réelle
    if (tarif.initial.base !== null && tarif.initial.parPersonne !== null) {
      if (participants <= tarif.initial.max_stagiaires) {
        return tarif.initial.base + (participants - 1) * tarif.initial.parPersonne;
      } else {
        // Si plus de participants que le maximum, utiliser le tarif max
        return tarif.initial.base + (tarif.initial.max_stagiaires - 1) * tarif.initial.parPersonne;
      }
    }
    
    return 0;
  }
  
  private estimateDistance(location: string): number {
    // Estimation simplifiée
    const distances: Record<string, number> = {
      'paris': 550,
      'lyon': 150,
      'marseille': 400,
      'grenoble': 100,
      'chambéry': 50
    };
    
    const lowerLocation = location.toLowerCase();
    for (const [city, distance] of Object.entries(distances)) {
      if (lowerLocation.includes(city)) {
        return distance;
      }
    }
    
    return 100; // Distance par défaut
  }
}