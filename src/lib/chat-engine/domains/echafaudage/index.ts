import { EchafaudageDomain } from '../../universal-domain-engine';
import { FORMATIONS, FAQ, TARIFS, REFERENCES } from './knowledge-base';
import type { ChatResponse, ChatContext } from '../../core/types';

// Créer KNOWLEDGE_BASE avec la structure attendue
const KNOWLEDGE_BASE = {
  formations: FORMATIONS,
  faq: FAQ,
  tarifs: TARIFS,
  references: REFERENCES,
  
  utils: {
    getFormation: (id: string) => FORMATIONS[id as keyof typeof FORMATIONS] || null,
    getFormationIds: () => Object.keys(FORMATIONS),
    formationExists: (id: string) => id in FORMATIONS,
    
    searchFaq: (keyword: string) => {
      const lower = keyword.toLowerCase();
      return FAQ.filter(q => 
        q.question.toLowerCase().includes(lower) ||
        q.reponse.toLowerCase().includes(lower) ||
        q.motsClefs?.some((m: string) => m.toLowerCase().includes(lower))
      );
    },
    
    getFaqCategories: () => [...new Set(FAQ.map((q: any) => q.categorie || 'general'))],
    
    getFormationsByCategorie: (categorie: string) => {
      return Object.values(FORMATIONS).filter((f: any) => f.categorie === categorie);
    }
  }
};

export class EchafaudageModule extends EchafaudageDomain {
  constructor() {
    super(KNOWLEDGE_BASE);
  }
  
  async processMessage(userMessage: string, context: ChatContext): Promise<ChatResponse> {
    return super.processMessage(userMessage, context);
  }
}

export default EchafaudageModule;