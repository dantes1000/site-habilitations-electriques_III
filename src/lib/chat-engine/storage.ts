// src/lib/chat-engine/storage.ts
export interface ConversationData {
  lastMessage: string;
  response: string;
  state: string;
  data: any;
  timestamp: string;
  metadata?: {
    email?: string;
    formationType?: string;
    participantCount?: number;
    totalPrice?: number;
  };
}

// Stockage en mémoire (pour le développement)
// En production, vous devriez utiliser une base de données
const conversations = new Map<string, ConversationData>();

export async function storeConversation(
  conversationId: string, 
  data: ConversationData
): Promise<void> {
  try {
    // Ajouter des métadonnées si disponibles dans data.data
    if (data.data) {
      data.metadata = {
        email: data.data.email,
        formationType: data.data.formationType,
        participantCount: data.data.participantCount,
        totalPrice: data.data.totalPrice
      };
    }

    // Stocker en mémoire
    conversations.set(conversationId, data);
    
    // Optionnel: Sauvegarder dans localStorage pour persistance côté client
    if (typeof window !== 'undefined') {
      const recentConversations = JSON.parse(
        localStorage.getItem('habilitations_conversations') || '[]'
      );
      
      recentConversations.unshift({
        id: conversationId,
        timestamp: data.timestamp,
        summary: data.lastMessage.substring(0, 50) + '...'
      });
      
      // Garder seulement les 10 dernières conversations
      localStorage.setItem(
        'habilitations_conversations', 
        JSON.stringify(recentConversations.slice(0, 10))
      );
    }
    
    console.log(`Conversation stockée: ${conversationId}`);
  } catch (error) {
    console.error('Erreur lors du stockage de la conversation:', error);
    throw error;
  }
}

export async function getConversation(
  conversationId: string
): Promise<ConversationData | undefined> {
  return conversations.get(conversationId);
}

export async function updateConversationMetadata(
  conversationId: string,
  metadata: Partial<ConversationData['metadata']>
): Promise<void> {
  const conversation = conversations.get(conversationId);
  if (conversation) {
    conversation.metadata = { ...conversation.metadata, ...metadata };
    conversations.set(conversationId, conversation);
  }
}

export async function getRecentConversations(): Promise<
  Array<{ id: string; timestamp: string; summary: string }>
> {
  if (typeof window !== 'undefined') {
    return JSON.parse(
      localStorage.getItem('habilitations_conversations') || '[]'
    );
  }
  return [];
}