import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  return new Response(
    JSON.stringify({ 
      message: 'Test endpoint is working!',
      timestamp: new Date().toISOString(),
      url: 'http://localhost:4321/api/test-simple'
    }, null, 2),
    { 
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    }
  );
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.text();
    return new Response(
      JSON.stringify({
        success: true,
        message: 'Received POST request',
        body: body ? JSON.parse(body) : null,
        length: body.length
      }, null, 2),
      { status: 200 }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: String(error) }, null, 2),
      { status: 500 }
    );
  }
};