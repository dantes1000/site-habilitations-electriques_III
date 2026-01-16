import type { APIRoute } from 'astro';
import { ANTHROPIC_API_KEY } from '../../lib/env';

export const GET: APIRoute = async () => {
  const result = {
    fromEnvUtil: ANTHROPIC_API_KEY ? `✅ (${ANTHROPIC_API_KEY.substring(0, 10)}...)` : '❌ missing',
    fromProcessEnv: process.env.ANTHROPIC_API_KEY ? `✅ (${process.env.ANTHROPIC_API_KEY.substring(0, 10)}...)` : '❌ missing',
    fromImportMetaEnv: (import.meta.env as any)?.ANTHROPIC_API_KEY ? `✅ (${(import.meta.env as any).ANTHROPIC_API_KEY.substring(0, 10)}...)` : '❌ missing',
    keyLength: ANTHROPIC_API_KEY?.length || 0,
    isValid: ANTHROPIC_API_KEY?.startsWith('sk-ant-') || false,
    allEnvKeys: Object.keys(process.env).filter(k => k.includes('ANTHROPIC') || k.includes('CLAUDE'))
  };
  
  console.log('🔑 API Key Test Result:', JSON.stringify(result, null, 2));
  
  return new Response(JSON.stringify(result, null, 2), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};