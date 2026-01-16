export interface KnowledgeSource {
  id: string;
  type: 'pdf' | 'web' | 'faq' | 'internal';
  domain: string;
  title: string;
  content: string;
  metadata: Record<string, any>;
  keywords: string[];
  relevance: number;
}

export class SearchEngine {
  private index: Map<string, KnowledgeSource[]> = new Map();
  
  async addSource(source: KnowledgeSource): Promise<void> {
    if (!this.index.has(source.domain)) {
      this.index.set(source.domain, []);
    }
    this.index.get(source.domain)!.push(source);
  }
  
  async search(query: string, domain?: string): Promise<KnowledgeSource[]> {
    let results: KnowledgeSource[] = [];
    const lowerQuery = query.toLowerCase();
    
    // Recherche dans les domaines spécifiés ou tous
    const domains = domain ? [domain] : Array.from(this.index.keys());
    
    for (const dom of domains) {
      const sources = this.index.get(dom) || [];
      
      for (const source of sources) {
        let score = 0;
        
        // Recherche dans le titre
        if (source.title.toLowerCase().includes(lowerQuery)) {
          score += 3;
        }
        
        // Recherche dans le contenu
        if (source.content.toLowerCase().includes(lowerQuery)) {
          score += 1;
        }
        
        // Recherche dans les keywords
        if (source.keywords.some(kw => kw.toLowerCase().includes(lowerQuery))) {
          score += 2;
        }
        
        if (score > 0) {
          results.push({
            ...source,
            relevance: score
          });
        }
      }
    }
    
    // Tri par pertinence
    return results.sort((a, b) => b.relevance - a.relevance).slice(0, 10);
  }
  
  async loadPDFsFromDirectory(path: string, domain: string): Promise<void> {
    // Implémentation à venir
    console.log(`TODO: Load PDFs from ${path} for domain ${domain}`);
  }
  
  async scrapeWebsite(url: string, domain: string): Promise<void> {
    // Implémentation à venir
    console.log(`TODO: Scrape website ${url} for domain ${domain}`);
  }
}