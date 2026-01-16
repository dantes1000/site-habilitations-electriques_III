const conversations = new Map<string, any>();

export async function storeConversation(conversationId: string, data: any): Promise<void> {
  conversations.set(conversationId, {
    ...data,
    timestamp: new Date().toISOString()
  });
}

export async function getConversation(conversationId: string): Promise<any> {
  return conversations.get(conversationId);
}