// src/lib/chat-engine/state-manager.ts
// Stockage en mémoire pour le POC
// Pour la production, remplacer par une base de données
export interface ConversationState {
  state: string;
  data: any;
  lastUpdated: Date;
  history: Array<{
    role: 'user' | 'assistant';
    message: string;
    timestamp: Date;
  }>;
}
export class StateManager {
  private conversationId: string;
  private static storage = new Map<string, ConversationState>();
  constructor(conversationId: string) {
    this.conversationId = conversationId;
    this.initializeState();
  }
  private initializeState(): void {
    if (!StateManager.storage.has(this.conversationId)) {
      StateManager.storage.set(this.conversationId, {
        state: 'initial',
        data: {},
        lastUpdated: new Date(),
        history: []
      });
    }
  }
  async getCurrentState(): Promise<ConversationState> {
    const state = StateManager.storage.get(this.conversationId);
    if (!state) {
      throw new Error('Conversation state not found');
    }
    return state;
  }
  async updateState(newState: string, data?: any): Promise<void> {
    const currentState = await this.getCurrentState();
    StateManager.storage.set(this.conversationId, {
      state: newState,
      data: { ...currentState.data, ...data },
      lastUpdated: new Date(),
      history: currentState.history
    });
  }
  async addToHistory(role: 'user' | 'assistant', message: string): Promise<void> {
    const currentState = await this.getCurrentState();
    currentState.history.push({
      role,
      message,
      timestamp: new Date()
    });
    // Garder seulement les 50 derniers messages
    if (currentState.history.length > 50) {
      currentState.history = currentState.history.slice(-50);
    }
    StateManager.storage.set(this.conversationId, {
      ...currentState,
      lastUpdated: new Date()
    });
  }
  async getHistory(): Promise<Array<{role: 'user' | 'assistant', message: string, timestamp: Date}>> {
    const currentState = await this.getCurrentState();
    return currentState.history;
  }
  async clearState(): Promise<void> {
    StateManager.storage.delete(this.conversationId);
  }
  // Nettoyage des vieilles conversations (24h)
  static cleanupOldConversations(): void {
    const now = new Date();
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    for (const [conversationId, state] of StateManager.storage.entries()) {
      if (state.lastUpdated < oneDayAgo) {
        StateManager.storage.delete(conversationId);
      }
    }
  }
}
// Exécuter le nettoyage toutes les heures
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    StateManager.cleanupOldConversations();
  }, 60 * 60 * 1000);
}
