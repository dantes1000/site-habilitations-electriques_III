import { ClaudeService } from './claude-service';
import { StateManager, type ConversationState } from './state-manager'; // Importez le type

export interface ChatResponse {
  message: string;
  nextState: string;
  data: any;
  requiresAction: boolean;
  actionType?: string;
}

export interface ChatContext {
  messages: any[];
  quoteData: any;
}

export interface HistoryEntry {
  role: 'user' | 'assistant';
  message: string;
  timestamp: Date;
}

export class ChatEngine {
  private conversationId: string;
  private stateManager: StateManager;
  private claudeService: ClaudeService;

  constructor(conversationId: string) {
    this.conversationId = conversationId;
    this.stateManager = new StateManager(conversationId);
    this.claudeService = new ClaudeService();
    console.log('🤖 ChatEngine initialized for:', conversationId);
  }

  async processMessage(
    userMessage: string,
    context: ChatContext
  ): Promise<ChatResponse> {
    console.log('💬 Processing message from user');
    console.log('🟢 ChatEngine.processMessage called');
    console.log('userMessage:', userMessage);

    try {
    console.log('🟡 Creating ClaudeService...');
    const claudeService = new ClaudeService(); // Si vous ne l'avez pas dans le constructor
    
    // Ou si c'est déjà dans le constructor :
    console.log('🟡 Using existing ClaudeService...');
      // Ajouter à l'historique
      await this.stateManager.addToHistory('user', userMessage);
      
      // Obtenir l'état actuel
      const currentState = await this.stateManager.getCurrentState();
      console.log('Current state:', currentState.state);
      
      // Construire le contexte pour Claude
      const claudeContext = this.buildClaudeContext(userMessage, context, currentState);
      
      // Obtenir réponse de Claude
      const aiResponse = await this.claudeService.generateResponse(userMessage, claudeContext);
      
      // Ajouter réponse à l'historique
      await this.stateManager.addToHistory('assistant', aiResponse);
      
      // Déterminer prochain état
      const nextState = this.determineNextState(currentState.state, userMessage, context);
      
      // Mettre à jour l'état avec les données
      const updatedData = {
        ...currentState.data,
        ...context.quoteData,
        lastMessage: userMessage,
        lastResponse: aiResponse.substring(0, 200)
      };
      
      await this.stateManager.updateState(nextState, updatedData);
      
      return {
        message: aiResponse,
        nextState: nextState,
        data: updatedData,
        requiresAction: this.shouldRequireAction(nextState),
        actionType: this.getActionType(nextState)
      };
      
    } catch (error) {
      console.error('❌ ChatEngine error:', error);
      return {
        message: "Une erreur s'est produite. Veuillez réessayer ou nous contacter directement.",
        nextState: 'error',
        data: context.quoteData,
        requiresAction: false
      };
    }
  }

  private buildClaudeContext(
    userMessage: string,
    context: ChatContext,
    state: ConversationState
  ): string {
    const history = state.history || [];
    const recentHistory = history.slice(-4);
    
    let contextString = `État de la conversation: ${state.state}\n`;
    
    if (state.data && Object.keys(state.data).length > 0) {
      contextString += `Données collectées: ${JSON.stringify(state.data)}\n`;
    }
    
    if (recentHistory.length > 0) {
      contextString += '\nHistorique récent:\n';
      recentHistory.forEach((entry: HistoryEntry) => { // Typez le paramètre
        contextString += `${entry.role}: ${entry.message}\n`;
      });
    }
    
    if (context.quoteData && Object.keys(context.quoteData).length > 0) {
      contextString += `\nDonnées devis: ${JSON.stringify(context.quoteData)}`;
    }
    
    return contextString;
  }

  private determineNextState(
    currentState: string,
    userMessage: string,
    context: any
  ): string {
    const msg = userMessage.toLowerCase();
    
    // Logique de transition d'état
    switch(currentState) {
      case 'initial':
        return msg.includes('@') ? 'email_collected' : 'initial';
      case 'email_collected':
        if (msg.includes('formation') || msg.includes('devis')) return 'formation_type_inquiry';
        return 'email_collected';
      case 'formation_type_inquiry':
        if (this.containsFormationType(msg)) return 'formation_type_selected';
        if (/\d+/.test(msg)) return 'participant_count_collected';
        return 'formation_type_inquiry';
      case 'formation_type_selected':
        return /\d+/.test(msg) ? 'participant_count_collected' : 'formation_type_selected';
      case 'participant_count_collected':
        return 'ready_for_quote';
      default:
        return currentState;
    }
  }

  private containsFormationType(text: string): boolean {
    const types = ['b0', 'h0', 'bs', 'be', 'bc', 'br', 'hc'];
    return types.some(type => text.toLowerCase().includes(type));
  }

  private shouldRequireAction(state: string): boolean {
    return state === 'ready_for_quote';
  }

  private getActionType(state: string): string | undefined {
    return state === 'ready_for_quote' ? 'generate_quote' : undefined;
  }
}