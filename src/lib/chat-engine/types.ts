// src/lib/chat-engine/types.ts
export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: string;
}

export interface QuoteData {
  email?: string;
  formationType?: string;
  participantCount?: number;
  location?: string;
  urgency?: 'standard' | 'urgent';
  totalPrice?: number;
  details?: {
    basePrice?: number;
    discount?: number;
    tax?: number;
  };
}

export interface ChatResponse {
  message: string;
  nextState: string;
  data: QuoteData;
  requiresAction: boolean;
  actionType?: 'email_confirmation' | 'quote_generation' | 'contact_request';
}

export interface ChatContext {
  messages: ChatMessage[];
  quoteData: QuoteData;
}