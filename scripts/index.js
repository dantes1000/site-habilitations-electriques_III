// scripts/index.js
const { execSync } = require('child_process');
const path = require('path');

// Configuration pour ts-node
process.env.TS_NODE_PROJECT = path.join(__dirname, 'tsconfig.json');

// Charger ts-node
require('ts-node').register({
  transpileOnly: true,
  compilerOptions: {
    module: 'CommonJS',
    target: 'ES2020'
  }
});

// Exécuter le script TypeScript principal
require('./run-audit.ts');