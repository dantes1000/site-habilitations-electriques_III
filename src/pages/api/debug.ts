import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  return new Response(
    JSON.stringify({ 
      status: 'API is running',
      timestamp: new Date().toISOString(),
      env: {
        ANTHROPIC_API_KEY: import.meta.env.ANTHROPIC_API_KEY ? '✅ Set' : '❌ Missing'
      }
    }, null, 2),
    { 
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    }
  );
};

export const POST: APIRoute = async ({ request }) => {
  try {
    // Essayer de lire le corps sans le consommer
    const clonedRequest = request.clone();
    const text = await clonedRequest.text();
    
    let parsedBody;
    try {
      parsedBody = text ? JSON.parse(text) : {};
    } catch {
      parsedBody = { rawText: text };
    }
    
    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Debug endpoint working',
        receivedBody: parsedBody,
        headers: Object.fromEntries(request.headers.entries())
      }, null, 2),
      { status: 200 }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error instanceof Error ? error.message : String(error)
      }, null, 2),
      { status: 500 }
    );
  }
};