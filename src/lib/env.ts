// src/lib/env.ts
// Utilitaire pour charger les variables d'environnement de manière fiable

export function getEnvVar(key: string): string {
  // En production Astro (côté serveur), import.meta.env est disponible
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    const value = import.meta.env[key];
    if (value) return value;
  }
  
  // En développement ou build time, process.env peut être disponible
  if (typeof process !== 'undefined' && process.env) {
    const value = process.env[key];
    if (value) return value;
  }
  
  return '';
}

// Variables spécifiques
export const ANTHROPIC_API_KEY = getEnvVar('ANTHROPIC_API_KEY');
export const NODE_ENV = getEnvVar('NODE_ENV') || 'development';

// Vérification
if (typeof process !== 'undefined' && process.env.NODE_ENV !== 'test') {
  console.log('🔧 Env loaded:', {
    ANTHROPIC_API_KEY: ANTHROPIC_API_KEY ? `✅ (${ANTHROPIC_API_KEY.substring(0, 10)}...)` : '❌ missing',
    NODE_ENV
  });
}