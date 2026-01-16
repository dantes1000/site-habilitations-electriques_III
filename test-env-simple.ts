// test-env-simple.mjs
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Charger le .env.local
dotenv.config({ path: resolve(__dirname, '.env.local') });

console.log('🔍 Testing .env.local...');
console.log('ANTHROPIC_API_KEY:', process.env.ANTHROPIC_API_KEY ? '✅' : '❌');

if (process.env.ANTHROPIC_API_KEY) {
  console.log('Key length:', process.env.ANTHROPIC_API_KEY.length);
  console.log('Key starts with:', process.env.ANTHROPIC_API_KEY.substring(0, 10));
  console.log('Key format valid:', process.env.ANTHROPIC_API_KEY.startsWith('sk-ant-'));
}