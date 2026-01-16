// scripts/check-knowledge.js
const fs = require('fs');
const path = require('path');

console.log('='.repeat(60));
console.log('🔍 VÉRIFICATION DE LA BASE DE CONNAISSANCES AIPR');
console.log('='.repeat(60));

const checkFile = (filePath, requiredPatterns = []) => {
  try {
    if (!fs.existsSync(filePath)) {
      return { exists: false, errors: [`Fichier manquant: ${filePath}`] };
    }
    
    const content = fs.readFileSync(filePath, 'utf-8');
    const stats = fs.statSync(filePath);
    const errors = [];
    const warnings = [];
    
    console.log(`\n📄 ${path.basename(filePath)} (${stats.size} octets)`);
    
    // Vérifier la taille
    if (stats.size < 1000) {
      warnings.push('Fichier très petit - vérifier le contenu');
    }
    
    // Vérifier les patterns requis
    requiredPatterns.forEach(pattern => {
      if (!content.includes(pattern)) {
        errors.push(`Pattern manquant: "${pattern}"`);
      }
    });
    
    // Vérifications spécifiques
    if (filePath.includes('faq.ts')) {
      const faqCount = (content.match(/id:\s*['"]faq-/g) || []).length;
      console.log(`   Questions FAQ: ${faqCount}`);
    }
    
    if (filePath.includes('tarifs.ts')) {
      const priceCount = (content.match(/fourchette_marche/g) || []).length;
      console.log(`   Entrées de tarifs: ${priceCount}`);
    }
    
    return { exists: true, errors, warnings, size: stats.size };
  } catch (error) {
    return { exists: false, errors: [`Erreur: ${error.message}`] };
  }
};

// Fichiers à vérifier
const baseDir = path.join(__dirname, '..', 'src', 'knowledge-base');
const files = [
  { 
    name: 'faq.ts', 
    patterns: ['export const FAQ', 'id:', 'question:', 'reponse:'] 
  },
  { 
    name: 'formations.ts', 
    patterns: ['export const FORMATIONS', 'AIPR-Operateur', 'AIPR-Encadrant', 'AIPR-Concepteur'] 
  },
  { 
    name: 'tarifs.ts', 
    patterns: ['export const TARIFS', 'fourchette_marche', 'moyenne_observee'] 
  },
  { 
    name: 'references.ts', 
    patterns: ['export const REFERENCES', 'textes_reglementaires'] 
  }
];

let totalErrors = 0;
let totalWarnings = 0;

files.forEach(file => {
  const result = checkFile(
    path.join(baseDir, file.name),
    file.patterns
  );
  
  if (result.errors && result.errors.length > 0) {
    totalErrors += result.errors.length;
    result.errors.forEach(err => console.log(`   ❌ ${err}`));
  }
  
  if (result.warnings && result.warnings.length > 0) {
    totalWarnings += result.warnings.length;
    result.warnings.forEach(warn => console.log(`   ⚠️  ${warn}`));
  }
});

console.log('\n' + '='.repeat(60));
console.log('📊 RÉCAPITULATIF:');
console.log(`   Erreurs: ${totalErrors}`);
console.log(`   Avertissements: ${totalWarnings}`);
console.log('='.repeat(60));

// Générer un rapport CSV simple
const report = files.map(f => {
  const filePath = path.join(baseDir, f.name);
  const exists = fs.existsSync(filePath);
  return {
    fichier: f.name,
    existe: exists ? 'OUI' : 'NON',
    taille: exists ? `${fs.statSync(filePath).size} octets` : 'N/A'
  };
});

const csvContent = [
  'Fichier,Existe,Taille',
  ...report.map(r => `${r.fichier},${r.existe},${r.taille}`)
].join('\n');

fs.writeFileSync('audit-knowledge.csv', csvContent, 'utf-8');
console.log(`\n📄 Rapport CSV généré: audit-knowledge.csv`);

if (totalErrors > 0) {
  console.log('\n🚨 Des corrections sont nécessaires !');
  process.exit(1);
} else {
  console.log('\n✅ Toutes les vérifications sont passées !');
}