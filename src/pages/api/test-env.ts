// src/pages/api/test-env.ts
import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  const envVars = {
    ANTHROPIC_API_KEY: import.meta.env.ANTHROPIC_API_KEY ? '✓ Loaded' : '✗ Missing',
    NODE_ENV: import.meta.env.NODE_ENV || 'undefined',
    PUBLIC_URL: import.meta.env.PUBLIC_URL || 'undefined'
  };
  
  console.log('Env vars:', envVars);
  
  return new Response(JSON.stringify(envVars), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};