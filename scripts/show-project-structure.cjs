// scripts/show-project-structure.cjs
const fs = require('fs');
const path = require('path');

function printTree(dir, prefix = '', depth = 0, maxDepth = 4) {
  if (depth > maxDepth) return;
  
  const items = fs.readdirSync(dir);
  const filteredItems = items.filter(item => 
    !item.startsWith('.') && 
    !['node_modules', 'dist', '.git', '.astro', '.vscode'].includes(item)
  );
  
  filteredItems.forEach((item, index) => {
    const isLast = index === filteredItems.length - 1;
    const itemPath = path.join(dir, item);
    const isDir = fs.statSync(itemPath).isDirectory();
    
    console.log(prefix + (isLast ? '└── ' : '├── ') + item + (isDir ? '/' : ''));
    
    if (isDir) {
      const newPrefix = prefix + (isLast ? '    ' : '│   ');
      printTree(itemPath, newPrefix, depth + 1, maxDepth);
    }
  });
}

console.log('🌳 STRUCTURE DU PROJET');
console.log('======================\n');
console.log('.');
printTree(__dirname + '/..', '', 0, 4);

// Afficher spécifiquement la structure de chat-engine
console.log('\n\n🤖 STRUCTURE DÉTAILLÉE CHAT-ENGINE');
console.log('================================\n');

const chatEnginePath = path.join(__dirname, '..', 'src', 'lib', 'chat-engine');
if (fs.existsSync(chatEnginePath)) {
  console.log('src/lib/chat-engine/');
  const engineItems = fs.readdirSync(chatEnginePath);
  
  engineItems.forEach(item => {
    const itemPath = path.join(chatEnginePath, item);
    const isDir = fs.statSync(itemPath).isDirectory();
    console.log(`  ${isDir ? '📁' : '📄'} ${item}`);
    
    if (isDir && item === 'domains') {
      const domains = fs.readdirSync(itemPath);
      domains.forEach(domain => {
        const domainPath = path.join(itemPath, domain);
        if (fs.statSync(domainPath).isDirectory()) {
          console.log(`    📁 ${domain}/`);
          
          // Afficher le contenu de chaque domaine
          const domainItems = fs.readdirSync(domainPath);
          domainItems.forEach(domainItem => {
            const subPath = path.join(domainPath, domainItem);
            const isSubDir = fs.statSync(subPath).isDirectory();
            console.log(`      ${isSubDir ? '📁' : '📄'} ${domainItem}`);
            
            if (isSubDir && domainItem === 'knowledge-base') {
              const kbItems = fs.readdirSync(subPath).filter(f => f.endsWith('.ts'));
              kbItems.forEach(kbItem => {
                console.log(`        📄 ${kbItem}`);
              });
            }
          });
        }
      });
    }
  });
}