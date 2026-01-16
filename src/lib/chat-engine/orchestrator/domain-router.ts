import type { DomainModule } from '../core/types';

export class DomainRouter {
  private static domains: Map<string, DomainModule> = new Map();
  
  static async initialize() {
    // Chargement dynamique pour éviter les imports circulaires
    if (this.domains.size === 0) {
      const { ElectriqueDomain } = await import('../domains/electrique');
      
      this.domains.set('electrique', {
        name: 'electrique',
        keywords: ['b0', 'h0', 'bs', 'be', 'bc', 'br', 'hc', 'électri', 'habilitation', 'électricité'],
        processMessage: async (userMessage: string, context: any, state: any) => {
          const domain = new ElectriqueDomain(state.conversationId || 'default');
          return domain.processMessage(userMessage, context);
        }
      });
      
      // Ajouter d'autres domaines ici
    }
  }
  
  static async detectDomain(userMessage: string): Promise<string> {
    await this.initialize();
    const lowerMsg = userMessage.toLowerCase();
    
    for (const [name, module] of this.domains) {
      if (module.keywords.some(keyword => lowerMsg.includes(keyword))) {
        return name;
      }
    }
    
    return 'general';
  }
  
  static async getDomain(name: string): Promise<DomainModule | undefined> {
    await this.initialize();
    return this.domains.get(name);
  }
  
  static async listDomains(): Promise<string[]> {
    await this.initialize();
    return Array.from(this.domains.keys());
  }
}