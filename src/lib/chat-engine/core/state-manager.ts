export class StateManager {
  private static storage = new Map<string, any>();
  
  static getState(conversationId: string): any {
    return StateManager.storage.get(conversationId) || {
      current: 'initial',
      data: {},
      history: []
    };
  }
  
  static setState(conversationId: string, state: any): void {
    StateManager.storage.set(conversationId, state);
  }
  
  static updateState(conversationId: string, updates: any): void {
    const current = StateManager.getState(conversationId);
    StateManager.setState(conversationId, { ...current, ...updates });
  }
  
  static addHistory(conversationId: string, entry: string): void {
    const state = StateManager.getState(conversationId);
    state.history.push(entry);
    if (state.history.length > 20) {
      state.history = state.history.slice(-20);
    }
    StateManager.setState(conversationId, state);
  }
  
  static clearState(conversationId: string): void {
    StateManager.storage.delete(conversationId);
  }
}
