// À la racine du projet
console.log('Testing env variables...');
console.log('ANTHROPIC_API_KEY exists:', !!process.env.ANTHROPIC_API_KEY);
console.log('First 12 chars:', process.env.ANTHROPIC_API_KEY?.substring(0, 12));