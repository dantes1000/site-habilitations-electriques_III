// Types communs à tous les domaines
export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: string;
}

export interface ConversationState {
  current: string;
  data: Record<string, any>;
  history: string[];
}

export interface ChatResponse {
  message: string;
  nextState: string;
  data: any;
  requiresAction: boolean;
  actionType?: string;
}

export interface ChatContext {
  messages: ChatMessage[];
  quoteData: any;
}

export interface DomainModule {
  name: string;
  keywords: string[];
  processMessage: (userMessage: string, context: any, state: any) => Promise<ChatResponse>;
  getKnowledge?: () => any;
  validateRequest?: (data: any) => boolean;
}