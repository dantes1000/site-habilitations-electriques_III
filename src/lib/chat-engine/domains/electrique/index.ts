import { ElectriqueDomain } from '../../universal-domain-engine';
import KNOWLEDGE_BASE from './knowledge-base';
import type { ChatResponse, ChatContext } from '../../core/types';

export class ElectriqueModule extends ElectriqueDomain {
  constructor() {
    super(KNOWLEDGE_BASE);
  }
  
  async processMessage(userMessage: string, context: ChatContext): Promise<ChatResponse> {
    return super.processMessage(userMessage, context);
  }
}

export default ElectriqueModule;
