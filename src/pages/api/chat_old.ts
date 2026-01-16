// src/pages/api/chat.ts
import type { APIRoute } from 'astro';
import { ChatEngine } from '../../lib/chat-engine/engine'; // IMPORTANT : ../../ pas ../../../
import { validateRequest } from '../../lib/chat-engine/validation';
import { storeConversation } from '../../lib/chat-engine/storage';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    console.log('🔵 API chat.ts called');
    
    // Validation
    const validation = await validateRequest(request);
    if (!validation.valid) {
      console.log('❌ Validation failed:', validation.error);
      return new Response(
        JSON.stringify({ error: validation.error }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const body = await request.json();
    console.log('📦 Request body:', {
      conversationId: body.conversationId,
      messagesCount: body.messages?.length,
      lastMessage: body.messages?.[body.messages.length - 1]?.content?.substring(0, 100)
    });

    const { messages, conversationId, quoteData } = body;
    
    // Initialiser
    console.log('🤖 Creating ChatEngine for:', conversationId);
    const chatEngine = new ChatEngine(conversationId);
    
    // Traiter
    const lastMessage = messages[messages.length - 1].content;
    console.log('💬 Processing message:', lastMessage.substring(0, 100));
    
    const response = await chatEngine.processMessage(lastMessage, { messages, quoteData });
    
    console.log('✅ Response ready:', {
      messageLength: response.message.length,
      nextState: response.nextState
    });
    
    // Stocker
    await storeConversation(conversationId, {
      lastMessage: lastMessage,
      response: response.message,
      state: response.nextState,
      data: response.data,
      timestamp: new Date().toISOString()
    });

    return new Response(
      JSON.stringify({
        message: response.message,
        nextState: response.nextState,
        data: response.data,
        conversationId,
        requiresAction: response.requiresAction,
        actionType: response.actionType
      }),
      { 
        status: 200, 
        headers: { 'Content-Type': 'application/json' } 
      }
    );
  } catch (error) {
    console.error('🔥 API Error:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Une erreur est survenue',
        details: process.env.NODE_ENV === 'development' ? 
          (error instanceof Error ? error.message : String(error)) : undefined 
      }),
      { 
        status: 500, 
        headers: { 'Content-Type': 'application/json' } 
      }
    );
  }
};