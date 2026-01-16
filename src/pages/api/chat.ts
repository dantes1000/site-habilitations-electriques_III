import type { APIRoute } from 'astro';
import { ChatEngine } from '../../lib/chat-engine/engine';
import { storeConversation } from '../../lib/chat-engine/core/storage';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  console.log('🔵 API chat.ts called at:', new Date().toISOString());
  
  // Vérifier si la requête est valide
  console.log('Request method:', request.method);
  console.log('Request headers:', Object.fromEntries(request.headers.entries()));
  
  // Lire le corps
  let requestBody;
  try {
    // Créer une copie pour ne pas consommer le corps original
    const requestClone = request.clone();
    const text = await requestClone.text();
    console.log('📝 Raw request body (first 500 chars):', text.substring(0, 500));
    
    if (!text.trim()) {
      console.error('❌ Empty request body');
      return new Response(
        JSON.stringify({ error: 'Request body is empty' }),
        { status: 400 }
      );
    }
    
    requestBody = JSON.parse(text);
    console.log('📦 Parsed request body:', JSON.stringify(requestBody, null, 2));
    
  } catch (error) {
    console.error('❌ Error parsing JSON:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Invalid JSON format',
        details: error instanceof Error ? error.message : String(error)
      }),
      { 
        status: 400, 
        headers: { 'Content-Type': 'application/json' } 
      }
    );
  }

  // Validation
  if (!requestBody.messages) {
    console.error('❌ Missing messages field');
    return new Response(
      JSON.stringify({ error: 'messages field is required' }),
      { status: 400 }
    );
  }
  
  if (!Array.isArray(requestBody.messages)) {
    console.error('❌ messages is not an array:', typeof requestBody.messages);
    return new Response(
      JSON.stringify({ error: 'messages must be an array' }),
      { status: 400 }
    );
  }
  
  if (!requestBody.conversationId) {
    console.error('❌ Missing conversationId');
    return new Response(
      JSON.stringify({ error: 'conversationId is required' }),
      { status: 400 }
    );
  }

  const { messages, conversationId, quoteData = {} } = requestBody;
  
  if (messages.length === 0) {
    console.error('❌ messages array is empty');
    return new Response(
      JSON.stringify({ error: 'messages array must contain at least one message' }),
      { status: 400 }
    );
  }
  
  const lastMessage = messages[messages.length - 1];
  if (!lastMessage || !lastMessage.content) {
    console.error('❌ Last message is invalid:', lastMessage);
    return new Response(
      JSON.stringify({ error: 'Last message must have content' }),
      { status: 400 }
    );
  }

  console.log('✅ Request validated:', {
    conversationId,
    messagesCount: messages.length,
    lastMessage: lastMessage.content.substring(0, 100)
  });

  try {
    // Import dynamique pour éviter les problèmes de cycle
    const { ChatEngine } = await import('../../lib/chat-engine/engine');
    const chatEngine = new ChatEngine(conversationId);
    
    // Construire le contexte
    const context = {
      messages,
      quoteData
    };
    
    const response = await chatEngine.processMessage(lastMessage.content, context);
    
    console.log('✅ Response generated');
    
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
        headers: { 
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*', // Pour les tests
          'Cache-Control': 'no-cache, no-store, must-revalidate'
        } 
      }
    );
  } catch (error) {
    console.error('🔥 Error in chat processing:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error',
        details: import.meta.env.DEV ? 
          (error instanceof Error ? error.stack : String(error)) : undefined
      }),
      { 
        status: 500, 
        headers: { 'Content-Type': 'application/json' } 
      }
    );
  }
};