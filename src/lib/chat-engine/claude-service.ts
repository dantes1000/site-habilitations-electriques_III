export class ClaudeService {
  private apiKey: string;
  private baseUrl = 'https://api.anthropic.com/v1/messages';
  
  constructor() {
    // Utiliser import.meta.env pour Astro
    this.apiKey = import.meta.env.ANTHROPIC_API_KEY || '';
    
    console.log('🔧 ClaudeService initialized');
    console.log('API Key available:', this.apiKey ? '✅ Yes' : '❌ No');
    
    if (!this.apiKey) {
      console.warn('⚠️ ANTHROPIC_API_KEY is not configured.');
    }
  }
  
  async generateResponse(userMessage: string, systemContext: string): Promise<string> {
    console.log('🤖 ClaudeService generating response...');
    console.log('User message:', userMessage.substring(0, 50));
    console.log('System context length:', systemContext.length);
    
    // Si pas de clé API, mode simulation amélioré
    if (!this.apiKey) {
      console.warn('⚠️ Using enhanced mock mode (no API key)');
      return this.getEnhancedMockResponse(userMessage, systemContext);
    }
    
    try {
      console.log('📡 Calling Claude API...');
      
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
      
      console.log('📊 API Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ API Error:', response.status, errorText);
        
        // Fallback au mode simulation en cas d'erreur
        return this.getEnhancedMockResponse(userMessage, systemContext);
      }
      
      const data = await response.json();
      console.log('✅ Claude response received');
      return data.content[0].text;
      
    } catch (error) {
      console.error('❌ Network error:', error);
      return this.getEnhancedMockResponse(userMessage, systemContext);
    }
  }
  
  private getEnhancedMockResponse(userMessage: string, context: string): string {
    console.log('🔄 Using enhanced mock response');
    
    // Logique de simulation améliorée
    const lowerMsg = userMessage.toLowerCase();
    
    if (lowerMsg.includes('@')) {
      return `Merci pour votre email ! 📧

Je vois que vous êtes intéressé par nos formations en habilitations électriques.

**Prochaines étapes pour établir un devis :**

1. **Type de formation** : B0-H0, BS, BE, BC, BR, H0V ?
2. **Nombre de participants** : Combien de personnes à former ?
3. **Lieu** : Dans vos locaux ou dans nos centres ?
4. **Date souhaitée** : Quand souhaitez-vous organiser la formation ?

Pouvez-vous me préciser le type de formation dont vous avez besoin ?`;
    }
    
    if (lowerMsg.includes('b0') || lowerMsg.includes('h0')) {
      return `**Formation B0-H0 - Travaux d'ordre non électrique** ⚡

Cette formation permet au personnel non électricien de travailler à proximité des installations électriques en toute sécurité.

📋 **Contenu :**
- Risques électriques
- Zones de danger
- Mesures de prévention
- Procédures de travail

⏱️ **Durée :** 2 jours (14 heures)
📅 **Validité :** 3 ans (recyclage obligatoire)
👥 **Public :** Personnel non électricien

**Tarification :**
- Session inter-entreprise : 450€ HT/pers
- Session intra-entreprise : Sur devis (à partir de 500€ HT)

Combien de personnes doivent être formées ?`;
    }
    
    if (lowerMsg.includes('formation') || lowerMsg.includes('devis')) {
      return `Je peux vous établir un devis personnalisé pour toutes les formations d'habilitation électrique.

**Formations disponibles :**
⚡ B0-H0 : Travaux d'ordre non électrique
🔌 BS : Travaux sous tension BT
⚡ BE : Travaux d'ordre électrique
🛡️ BC : Chargé de consignation
🚨 BR : Chargé d'intervention
🚜 H0V : Véhicules et engins

**Norme :** NF C18-510
**Validité :** 3 ans maximum

Pour commencer, quel type de formation vous intéresse ?`;
    }
    
    // Réponse par défaut
    return `Bonjour ! Je suis l'assistant Habilitelec Formations.

Je peux vous aider à établir un devis personnalisé pour vos formations en habilitations électriques.

Pour commencer, pourriez-vous me donner votre **adresse email professionnelle** ?`;
  }
}