// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import { loadEnv } from 'vite';

// Chargez les variables d'environnement
const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');

export default defineConfig({
  integrations: [tailwind(), react()],
  server: {
    host: true
  },
  vite: {
    server: {
      allowedHosts: ['sclerotomic-unwidowed-corey.ngrok-free.dev']
    },
    // Exposez explicitement les variables d'environnement
    define: {
      'import.meta.env.ANTHROPIC_API_KEY': JSON.stringify(env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY || ''),
      'import.meta.env.PUBLIC_URL': JSON.stringify(env.PUBLIC_URL || process.env.PUBLIC_URL || '')
    }
  },
  output: 'server'
});