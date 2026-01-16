import { ClaudeService } from './claude-service';
import type { SearchEngine } from '../../knowledge/search-engine';

export class EnhancedClaudeService {
  private claudeService: ClaudeService;
  private searchEngine: SearchEngine;
  
  constructor() {
    this.claudeService = new ClaudeService();
    // Note: Vous devrez créer une instance de SearchEngine
    // Pour l'instant, nous utilisons un objet temporaire
    this.searchEngine = {
      search: async () => [],
      addSource: async () => {}
    } as any;
    
    this.initializeKnowledgeBase();
  }
  
  private async initializeKnowledgeBase(): Promise<void> {
    // Chargez automatiquement toutes les connaissances
    await this.loadAllKnowledge();
  }
  
  private async loadAllKnowledge(): Promise<void> {
    // À implémenter: charger toutes les connaissances
    console.log('Loading knowledge base...');
  }
  
  async generateResponseWithContext(
    userMessage: string, 
    systemContext: string,
    domain: string
  ): Promise<string> {
    // 1. Rechercher dans la base de connaissances
    const searchResults = await this.searchEngine.search(userMessage, domain);
    
    // 2. Construire le contexte enrichi
    const enrichedContext = this.buildEnrichedContext(systemContext, searchResults);
    
    // 3. Appeler Claude avec le contexte enrichi
    return this.claudeService.generateResponse(userMessage, enrichedContext);
  }
  
  private buildEnrichedContext(baseContext: string, searchResults: any[]): string {
    if (searchResults.length === 0) {
      return baseContext;
    }
    
    let enrichedContext = `${baseContext}\n\n📚 **SOURCES DE CONNAISSANCES PERTINENTES** :\n`;
    
    searchResults.forEach((result, index) => {
      enrichedContext += `
${index + 1}. **${result.title}** (${result.type.toUpperCase()}) :
${result.content.substring(0, 300)}...`;
    });
    
    enrichedContext += `\n\nUtilisez ces informations pour répondre de manière précise et documentée.`;
    
    return enrichedContext;
  }
}