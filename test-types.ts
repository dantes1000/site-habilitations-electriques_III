import { FORMATIONS } from './src/lib/chat-engine/domains/electrique/knowledge';

console.log('Types des formations:', Object.keys(FORMATIONS).map(key => ({
  key,
  type: typeof FORMATIONS[key as keyof typeof FORMATIONS],
  keys: Object.keys(FORMATIONS[key as keyof typeof FORMATIONS])
})));