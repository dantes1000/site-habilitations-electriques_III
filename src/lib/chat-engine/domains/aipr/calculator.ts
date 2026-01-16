import KNOWLEDGE_BASE from './knowledge-base';

export interface QuoteOptions {
  intra: boolean;
  participants: number;
  formationId: string;
  location?: string;
  urgency?: 'standard' | 'urgent';
}

// Interface Formation adaptée pour l'AIPR
interface FormationAIPR {
  id: string;
  nom: string;
  categorie: string;
  niveau: number;
  description: string;
  cadre_reglementaire: {
    obligation: string;
    base_legale: string[];
    entree_vigueur: string;
    objectif_reforme: string;
  };
  duree?: {
    initial: string;
    recyclage: string;
  };
  validite?: string;
  public?: {
    cible: string;
    profils?: string[];
  };
  // Autres propriétés spécifiques à l'AIPR
  references_reglementaires?: string[];
  equipe_minimum?: {
    operateurs: number;
    encadrants: number;
  };
  cartographie_reseaux?: string[];
}

// Interface Tarifs adaptée à votre structure COMPLÈTE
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
    prerequis_technique?: string;
    materiel_fourni?: string;
    inclus: string[];
  };
  examen_seul?: {
    description?: string;
    fourchette_marche?: string;
    moyenne_observee?: string;
    duree?: string;
    note?: string;
  };
}

interface TarifsStructureAIPR {
  formations: {
    [formationId: string]: TarifFormationDetail;
  };
}

export class QuoteCalculator {
  calculateQuote(options: QuoteOptions): any {
    const formation = KNOWLEDGE_BASE.utils.getFormation(options.formationId) as FormationAIPR | null;
    if (!formation) {
      throw new Error(`Formation AIPR ${options.formationId} non trouvée`);
    }
    
    // Récupérer les tarifs avec typage explicite
    const tarifs = KNOWLEDGE_BASE.tarifs as unknown as TarifsStructureAIPR;
    const formationTarifs = tarifs.formations[options.formationId];
    
    if (!formationTarifs) {
      throw new Error(`Tarifs pour la formation ${options.formationId} non trouvés`);
    }
    
    // Extraire les valeurs numériques des chaînes
    let basePrice = 0;
    let description = '';
    let details: any = {};
    
    if (options.intra) {
      // Tarif intra-entreprise
      const intra = formationTarifs.intra;
      description = intra.description;
      details = {
        type: 'Intra-entreprise',
        effectif_max: intra.effectif_max,
        duree: intra.duree,
        materiel_fourni: intra.materiel_fourni,
        prerequis_technique: intra.prerequis_technique,
        inclus: intra.inclus
      };
      
      // Extraire le prix moyen de la chaîne "moyenne_observee"
      const prixMoyen = this.extractPrixMoyen(intra.moyenne_observee);
      basePrice = prixMoyen * this.estimateJoursFormation(intra.duree);
      
      // Ajuster selon le nombre de participants
      const effectifMax = this.extractNombre(intra.effectif_max);
      if (options.participants > effectifMax) {
        // Gérer les groupes supplémentaires
        const groupes = Math.ceil(options.participants / effectifMax);
        basePrice = basePrice * groupes;
      }
    } else {
      // Tarif inter-entreprise
      const inter = formationTarifs.inter;
      description = inter.description;
      details = {
        type: 'Inter-entreprise',
        duree: inter.duree,
        inclus: inter.inclus
      };
      
      // Extraire le prix moyen par personne
      const prixParPersonne = this.extractPrixMoyen(inter.moyenne_observee);
      basePrice = prixParPersonne * options.participants;
    }
    
    // Appliquer les options
    let total = basePrice;
    
    if (options.urgency === 'urgent') {
      total *= 1.2; // 20% de majoration
    }
    
    // Ajouter frais de déplacement si intra
    if (options.intra && options.location) {
      const distance = this.estimateDistance(options.location);
      if (distance > 50) {
        total += (distance - 50) * 0.8; // 0.80€/km au-delà de 50km
      }
    }
    
    // Ajouter frais de dossier AIPR
    if (options.intra) {
      total += 150; // Frais de dossier administratif
    }
    
    return {
      formation: formation.nom,
      niveau: formation.niveau,
      niveauLabel: this.getNiveauLabel(formation.niveau),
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
        formationDuration: formation.duree?.initial || 'Non spécifiée',
        validity: formation.validite || '5 ans (recyclage obligatoire)',
        obligationReglementaire: formation.cadre_reglementaire?.obligation || 'Formation obligatoire par arrêté'
      }
    };
  }
  
  // Méthodes d'extraction pour parser vos chaînes
  private extractPrixMoyen(moyenneObservee: string): number {
    // Exemple: "350 € HT" -> 350
    // Exemple: "1300 € HT/jour" -> 1300
    const match = moyenneObservee.match(/(\d+(?:[,\s]\d+)*)/);
    if (match) {
      // Remplacer les espaces et virgules
      const nombre = match[1].replace(/[\s,]/g, '');
      return parseFloat(nombre);
    }
    return 0;
  }
  
  private extractNombre(chaine: string): number {
    // Exemple: "12 stagiaires" -> 12
    const match = chaine.match(/(\d+)/);
    if (match) {
      return parseInt(match[1], 10);
    }
    return 0;
  }
  
  private estimateJoursFormation(duree: string): number {
    // Exemple: "1 journée" -> 1
    // Exemple: "1 jour (7h formation + 1h examen)" -> 1
    if (duree.includes('journée') || duree.includes('jour')) {
      return 1;
    }
    return 1; // Par défaut
  }
  
  private getNiveauLabel(niveau: number): string {
    switch(niveau) {
      case 1: return 'Opérateur';
      case 2: return 'Encadrant';
      case 3: return 'Conception/Concepteur';
      default: return `Niveau ${niveau}`;
    }
  }
  
  private estimateDistance(location: string): number {
    const distances: Record<string, number> = {
      'paris': 550,
      'lyon': 150,
      'marseille': 400,
      'grenoble': 100,
      'chambéry': 50,
      'annecy': 80,
      'valence': 200,
      'toulouse': 600,
      'nantes': 650,
      'strasbourg': 500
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