export class ClaudeService {
  private apiKey: string;
  private baseUrl = 'https://api.anthropic.com/v1/messages';
  
  constructor() {
    this.apiKey = import.meta.env.ANTHROPIC_API_KEY || '';
    
    if (!this.apiKey) {
      console.warn('⚠️ ANTHROPIC_API_KEY is not configured.');
    } else {
      console.log('✅ Claude API Key loaded');
    }
  }
  
  async generateResponse(userMessage: string, systemContext: string): Promise<string> {
    if (!this.apiKey) {
      return this.getMockResponse(userMessage);
    }
    
    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': this.apiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-haiku-20240307',
          max_tokens: 1000,
          system: systemContext,
          messages: [
            {
              role: 'user',
              content: userMessage
            }
          ]
        })
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Claude API Error:', response.status, errorText);
        return `Erreur API (${response.status}). Veuillez réessayer.`;
      }
      
      const data = await response.json();
      return data.content[0].text;
      
    } catch (error) {
      console.error('Network error:', error);
      return `Erreur de connexion. Veuillez réessayer.`;
    }
  }
  
  private getMockResponse(userMessage: string): string {
    return `Mode démonstration. Message reçu: "${userMessage.substring(0, 100)}..."`;
  }
}