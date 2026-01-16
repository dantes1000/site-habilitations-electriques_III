// src/lib/chat-engine/quote-calculator.ts
import { KnowledgeBase } from '../knowledge/knowledge-base';
export interface QuoteData {
  formationId: string;
  participants: number;
  isRecycling?: boolean;
  isIntraEnterprise?: boolean;
  distance?: number;
}
export interface QuoteResult {
  formationName: string;
  participants: number;
  duration: string;
  pricePerPerson: number;
  discount: number;
  subtotal: number;
  discountAmount: number;
  totalHT: number;
  tva: number;
  totalTTC: number;
  validUntil: string;
  quoteNumber: string;
}
export class QuoteCalculator {
  private knowledgeBase: KnowledgeBase;
  constructor() {
    this.knowledgeBase = new KnowledgeBase();
  }
  async parseQuoteRequest(message: string): Promise<Partial<QuoteData>> {
    // Logique simplifiée d'extraction
    const lowerMessage = message.toLowerCase();
    // Extraire le nombre
    const numberMatch = message.match(/\d+/);
    const participants = numberMatch ? parseInt(numberMatch[0]) : 1;
    // Identifier la formation
    const formations = await this.knowledgeBase.getAllFormations();
    let formationId = '';
    for (const formation of formations) {
      if (lowerMessage.includes(formation.id.toLowerCase()) || 
          lowerMessage.includes(formation.name.toLowerCase())) {
        formationId = formation.id;
        break;
      }
    }
    // Détecter si c'est un recyclage
    const isRecycling = lowerMessage.includes('recyclage') || 
                       lowerMessage.includes('recycler') || 
                       lowerMessage.includes('maintien');
    // Détecter si intra-entreprise
    const isIntraEnterprise = lowerMessage.includes('intra') || 
                             lowerMessage.includes('sur site') || 
                             lowerMessage.includes('nos locaux');
    return {
      formationId,
      participants,
      isRecycling,
      isIntraEnterprise
    };
  }
  async calculateQuote(data: QuoteData): Promise<QuoteResult> {
    const formation = await this.knowledgeBase.getFormationById(data.formationId);
    if (!formation) {
      throw new Error(`Formation ${data.formationId} non trouvée`);
    }
    // Prix de base
    const basePrice = data.isRecycling ? formation.recyclingPrice : formation.price;
    // Calculer la remise
    const discount = this.calculateDiscount(data.participants);
    const discountAmount = (basePrice * data.participants * discount) / 100;
    const subtotal = (basePrice * data.participants) - discountAmount;
    // Ajouter frais intra-entreprise si nécessaire
    let additionalFees = 0;
    if (data.isIntraEnterprise) {
      additionalFees = this.calculateIntraFees(data.distance || 0, data.participants);
    }
    const totalHT = subtotal + additionalFees;
    const tva = totalHT * 0.20; // TVA 20%
    const totalTTC = totalHT + tva;
    // Générer un numéro de devis
    const quoteNumber = `DEV-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${Math.floor(Math.random() * 10000)}`;
    // Date de validité (30 jours)
    const validUntil = new Date();
    validUntil.setDate(validUntil.getDate() + 30);
    return {
      formationName: formation.fullName,
      participants: data.participants,
      duration: formation.duration,
      pricePerPerson: basePrice,
      discount,
      subtotal: basePrice * data.participants,
      discountAmount,
      totalHT,
      tva,
      totalTTC,
      validUntil: validUntil.toLocaleDateString('fr-FR'),
      quoteNumber
    };
  }
  private calculateDiscount(participants: number): number {
    if (participants >= 11) return 15;
    if (participants >= 6) return 10;
    if (participants >= 4) return 5;
    return 0;
  }
  private calculateIntraFees(distance: number, participants: number): number {
    // Frais de déplacement : 0.50€/km au-delà de 50km
    const travelFee = distance > 50 ? (distance - 50) * 0.50 : 0;
    // Frais de logistique : 150€ fixe
    const logisticsFee = 150;
    // Matériel supplémentaire : 50€ par participant au-delà de 10
    const materialFee = participants > 10 ? (participants - 10) * 50 : 0;
    return travelFee + logisticsFee + materialFee;
  }
  formatPrice(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2
    }).format(amount);
  }
}
