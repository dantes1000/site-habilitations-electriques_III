import { StateManager } from '../core/state-manager';

export class SessionManager {
  private conversationId: string;
  
  constructor(conversationId: string) {
    this.conversationId = conversationId;
  }
  
  getCurrentDomain(): string {
    const state = StateManager.getState(this.conversationId);
    return state.domain || 'general';
  }
  
  setDomain(domain: string): void {
    StateManager.updateState(this.conversationId, { domain });
  }
  
  getSessionData(): any {
    return StateManager.getState(this.conversationId);
  }
  
  updateSessionData(data: any): void {
    StateManager.updateState(this.conversationId, data);
  }
  
  clearSession(): void {
    StateManager.clearState(this.conversationId);
  }
}