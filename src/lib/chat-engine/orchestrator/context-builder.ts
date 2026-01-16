import type { ChatContext } from '../core/types';

export class ContextBuilder {
  static build(messages: any[], quoteData: any = {}): ChatContext {
    return {
      messages: messages.map(msg => ({
        role: msg.role,
        content: msg.content,
        timestamp: new Date().toISOString()
      })),
      quoteData
    };
  }
  
  static extractKeywords(context: ChatContext): string[] {
    const allMessages = context.messages.map(m => m.content).join(' ');
    const keywords: string[] = [];
    
    // Recherche de mots-clés métier
    const domainKeywords = {
      electrique: ['b0', 'h0', 'bs', 'be', 'électrique'],
      caces: ['caces', 'chariot', 'nacelle', 'grue'],
      sst: ['sst', 'secourisme', 'premiers secours'],
      aipr: ['aipr', 'travaux', 'réseaux'],
      echafaudages: ['échafaudage', 'montage', 'hauteur'],
      conduite: ['conduite', 'permis', 'véhicule']
    };
    
    for (const [domain, words] of Object.entries(domainKeywords)) {
      if (words.some(word => allMessages.toLowerCase().includes(word))) {
        keywords.push(domain);
      }
    }
    
    return keywords;
  }
}