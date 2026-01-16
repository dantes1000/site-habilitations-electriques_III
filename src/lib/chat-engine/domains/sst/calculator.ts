import KNOWLEDGE_BASE from './knowledge-base';

export interface QuoteOptions {
  intra: boolean;
  participants: number;
  formationId: string;
  location?: string;
  urgency?: 'standard' | 'urgent';
}

interface FormationSST {
  id: string;
  nom: string;
  categorie: string;
  niveau: number;
  duree: any;
  validite: string;
}

interface TarifFormationDetail {
  inter: {
    description: string;
    fourchette_marche: string;
    moyenne_observee: string;
    duree: string;
    inclus: string[];
  };
  intra: {
    description: string;
    fourchette_marche: string;
    moyenne_observee: string;
    effectif_max: string;
    duree: string;
    inclus: string[];
  };
}

export class QuoteCalculator {
  calculateQuote(options: QuoteOptions): any {
    const formation = KNOWLEDGE_BASE.utils.getFormation(options.formationId) as FormationSST | null;
    if (!formation) {
      throw new Error(`Formation SST ${options.formationId} non trouvée`);
    }
    
    const tarifs = KNOWLEDGE_BASE.tarifs as any;
    const formationTarifs = tarifs.formations[options.formationId] as TarifFormationDetail;
    
    if (!formationTarifs) {
      throw new Error(`Tarifs pour la formation ${options.formationId} non trouvés`);
    }
    
    let basePrice = 0;
    let description = '';
    let details: any = {};
    
    if (options.intra) {
      const intra = formationTarifs.intra;
      description = intra.description;
      details = {
        type: 'Intra-entreprise',
        effectif_max: intra.effectif_max,
        duree: intra.duree,
        inclus: intra.inclus
      };
      
      const prixMoyen = this.extractPrixMoyen(intra.moyenne_observee);
      basePrice = prixMoyen;
      
      const effectifMax = this.extractNombre(intra.effectif_max);
      if (options.participants > effectifMax) {
        const groupes = Math.ceil(options.participants / effectifMax);
        basePrice = basePrice * groupes;
      }
    } else {
      const inter = formationTarifs.inter;
      description = inter.description;
      details = {
        type: 'Inter-entreprise',
        duree: inter.duree,
        inclus: inter.inclus
      };
      
      const prixParPersonne = this.extractPrixMoyen(inter.moyenne_observee);
      basePrice = prixParPersonne * options.participants;
    }
    
    let total = basePrice;
    
    if (options.urgency === 'urgent') {
      total *= 1.15;
    }
    
    if (options.intra && options.location) {
      const distance = this.estimateDistance(options.location);
      if (distance > 50) {
        total += (distance - 50) * 0.65;
      }
    }
    
    return {
      formation: formation.nom,
      participants: options.participants,
      description: description,
      tarifDetails: {
        basePrice: Math.round(basePrice),
        total: Math.round(total),
        fourchette: options.intra ? 
          formationTarifs.intra.fourchette_marche : 
          formationTarifs.inter.fourchette_marche,
        moyenneObservee: options.intra ? 
          formationTarifs.intra.moyenne_observee : 
          formationTarifs.inter.moyenne_observee
      },
      details: {
        ...details,
        validity: formation.validite
      }
    };
  }
  
  private extractPrixMoyen(moyenneObservee: string): number {
    const match = moyenneObservee.match(/(\d+(?:[,\s]\d+)*)/);
    if (match) {
      const nombre = match[1].replace(/[\s,]/g, '');
      return parseFloat(nombre);
    }
    return 0;
  }
  
  private extractNombre(chaine: string): number {
    const match = chaine.match(/(\d+)/);
    if (match) {
      return parseInt(match[1], 10);
    }
    return 0;
  }
  
  private estimateDistance(location: string): number {
    const distances: Record<string, number> = {
      'paris': 550, 'lyon': 150, 'marseille': 400,
      'grenoble': 100, 'chambéry': 50, 'annecy': 80,
      'valence': 200, 'toulouse': 600, 'nantes': 650,
      'strasbourg': 500, 'lille': 700, 'bordeaux': 650
    };
    
    const lowerLocation = location.toLowerCase();
    for (const [city, distance] of Object.entries(distances)) {
      if (lowerLocation.includes(city)) {
        return distance;
      }
    }
    
    return 150;
  }
}