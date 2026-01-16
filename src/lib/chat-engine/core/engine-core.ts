// Classe de base pour tous les domaines
import { ClaudeService } from './claude-service.js';
import type { ChatResponse, ChatContext } from './types';

export abstract class EngineCore {
  protected conversationId: string;
  protected claudeService: ClaudeService;

  constructor(conversationId: string) {
    this.conversationId = conversationId;
    this.claudeService = new ClaudeService();
  }

  abstract detectIntent(userMessage: string): string;
  abstract processMessage(userMessage: string, context: ChatContext): Promise<ChatResponse>;
  
  protected async callClaude(prompt: string, systemContext: string): Promise<string> {
    return this.claudeService.generateResponse(prompt, systemContext);
  }
  
  protected extractEmail(text: string): string | null {
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
    const match = text.match(emailRegex);
    return match ? match[0] : null;
  }
  
  protected extractNumbers(text: string): number[] {
    const numbers = text.match(/\d+/g);
    return numbers ? numbers.map(Number) : [];
  }
}