import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  try {
    const { message } = await request.json();
    
    console.log('🔧 Testing Claude API directly...');
    const apiKey = (import.meta.env as any).ANTHROPIC_API_KEY;
    console.log('API Key from import.meta.env:', apiKey ? '✅' : '❌');
    
    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'No API key' }), { status: 500 });
    }
    
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307',
        max_tokens: 100,
        messages: [{ role: 'user', content: 'Réponds simplement "Bonjour de Claude"' }]
      })
    });
    
    const data = await response.json();
    return new Response(JSON.stringify({ 
      success: true, 
      status: response.status,
      response: data.content[0].text 
    }), { status: 200 });
    
  } catch (error) {
    console.error('Test error:', error);
    return new Response(JSON.stringify({ error: String(error) }), { status: 500 });
  }
};