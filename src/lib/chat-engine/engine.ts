import { DomainRouter } from './orchestrator/domain-router';
import type { ChatResponse, ChatContext } from './core/types';

export class ChatEngine {
  private conversationId: string;
  private currentDomain: string = 'general';
  
  constructor(conversationId: string) {
    this.conversationId = conversationId;
  }
  
  async processMessage(userMessage: string, context: ChatContext): Promise<ChatResponse> {
    console.log(`Processing message for conversation: ${this.conversationId}`);
    
    // Détecter le domaine
    const detectedDomain = await DomainRouter.detectDomain(userMessage);
    
    // Si nouveau domaine détecté
    if (detectedDomain !== 'general' && detectedDomain !== this.currentDomain) {
      this.currentDomain = detectedDomain;
    }
    
    // Obtenir le module du domaine
    const domainModule = await DomainRouter.getDomain(this.currentDomain);
    
    if (domainModule) {
      try {
        const state = { conversationId: this.conversationId, domain: this.currentDomain };
        return await domainModule.processMessage(userMessage, context, state);
      } catch (error) {
        console.error(`Error in domain ${this.currentDomain}:`, error);
        return this.getFallbackResponse();
      }
    }
    
    // Domaine général (fallback)
    return this.getGeneralResponse();
  }
  
  private getFallbackResponse(): ChatResponse {
    return {
      message: "Désolé, une erreur s'est produite. Veuillez réessayer ou nous contacter directement.",
      nextState: 'error',
      data: {},
      requiresAction: false
    };
  }
  
  private getGeneralResponse(): ChatResponse {
    return {
      message: `Bonjour ! Je suis l'assistant d'Habilitelec Formations. 

Je peux vous aider avec les formations suivantes :

⚡ **Habilitations électriques** (B0, H0, BS, BE, BC, BR, HC...)
🏗️ **CACES** (Chariots élévateurs, Nacelles, Grues...)
🚑 **Sauveteur Secouriste du Travail (SST)**
🚧 **Autorisation d'Intervention à Proximité des Réseaux (AIPR)**
🪜 **Échafaudages et travail en hauteur**
🚚 **Autorisations de conduite**

Sur quel sujet puis-je vous aider aujourd'hui ?`,
      nextState: 'domain_selection',
      data: { message: 'Sélectionnez un domaine' },
      requiresAction: false
    };
  }
}