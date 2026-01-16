// scripts/audit-correct-structure.cjs
const fs = require('fs');
const path = require('path');

console.log('======================================================================');
console.log('🔍 AUDIT CORRECT DES BASES DE CONNAISSANCES (STRUCTURE RÉELLE)');
console.log('======================================================================');

const baseDir = path.join(__dirname, '..', 'src', 'lib', 'chat-engine', 'domains');
const domains = ['aipr', 'caces', 'echafaudage', 'electrique', 'sst'];

let globalErrors = 0;
let globalWarnings = 0;
const domainReports = [];

domains.forEach(domain => {
  console.log(`\n📁 DOMAINE: ${domain.toUpperCase()}`);
  console.log('----------------------------------------');
  
  const domainPath = path.join(baseDir, domain);
  const kbPath = path.join(domainPath, 'knowledge-base');
  
  if (!fs.existsSync(domainPath)) {
    console.log(`❌ Dossier domaine manquant: ${domainPath}`);
    globalErrors++;
    domainReports.push({ domain: domain.toUpperCase(), errors: 1, warnings: 0 });
    return;
  }
  
  if (!fs.existsSync(kbPath)) {
    console.log(`❌ Dossier knowledge-base manquant: ${kbPath}`);
    globalErrors++;
    domainReports.push({ domain: domain.toUpperCase(), errors: 1, warnings: 0 });
    return;
  }
  
  // Fichiers à vérifier
  const files = ['faq.ts', 'formations.ts', 'tarifs.ts', 'references.ts'];
  let domainErrors = 0;
  let domainWarnings = 0;
  
  files.forEach(file => {
    const filePath = path.join(kbPath, file);
    
    if (!fs.existsSync(filePath)) {
      console.log(`   ❌ ${file} - FICHIER MANQUANT`);
      console.log(`      Cherché à: ${filePath}`);
      domainErrors++;
      return;
    }
    
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      const stats = fs.statSync(filePath);
      console.log(`   ✅ ${file} (${stats.size} octets)`);
      
      // Vérifications spécifiques
      if (file === 'faq.ts') {
        const faqCount = (content.match(/id:\s*['"]faq-/g) || []).length;
        if (faqCount > 0) {
          console.log(`      Questions FAQ: ${faqCount}`);
        } else {
          // Essayez un autre pattern
          const faqCountAlt = (content.match(/id:\s*['"][^'"]*['"]/g) || []).length;
          console.log(`      Entrées FAQ: ${faqCountAlt}`);
          if (faqCountAlt === 0) {
            console.log(`      ⚠️  Aucune entrée FAQ détectée`);
            domainWarnings++;
          }
        }
      }
      
      if (file === 'formations.ts') {
        // Compter les formations
        const formationCount = (content.match(/id:\s*['"][A-Za-z0-9-]+['"]/g) || []).length;
        console.log(`      Formations détectées: ${formationCount}`);
      }
      
      if (file === 'tarifs.ts') {
        // Vérifier les fourchettes de prix
        const priceCount = (content.match(/fourchette_marche/g) || []).length;
        console.log(`      Fourchettes de prix: ${priceCount}`);
        if (priceCount === 0) {
          console.log(`      ⚠️  Aucun tarif trouvé (pas de "fourchette_marche")`);
          domainWarnings++;
        }
      }
      
      // Vérifier l'export
      if (!content.includes('export const')) {
        console.log(`      ⚠️  Pas d'export const détecté`);
        domainWarnings++;
      }
      
    } catch (error) {
      console.log(`   ❌ ${file} - ERREUR DE LECTURE: ${error.message}`);
      domainErrors++;
    }
  });
  
  // Vérifier aussi s'il y a un fichier index.ts
  const indexPath = path.join(kbPath, 'index.ts');
  if (fs.existsSync(indexPath)) {
    const indexContent = fs.readFileSync(indexPath, 'utf-8');
    console.log(`   📑 index.ts (${fs.statSync(indexPath).size} octets)`);
    
    // Vérifier qu'il exporte bien les autres fichiers
    const hasFAQ = indexContent.includes('faq') || indexContent.includes('FAQ');
    const hasFormations = indexContent.includes('formations') || indexContent.includes('FORMATIONS');
    const hasTarifs = indexContent.includes('tarifs') || indexContent.includes('TARIFS');
    const hasReferences = indexContent.includes('references') || indexContent.includes('REFERENCES');
    
    if (!hasFAQ || !hasFormations || !hasTarifs || !hasReferences) {
      console.log(`      ⚠️  index.ts ne semble pas tout exporter`);
      domainWarnings++;
    }
  } else {
    console.log(`   ℹ️  Pas de index.ts trouvé`);
    domainWarnings++;
  }
  
  domainReports.push({ 
    domain: domain.toUpperCase(), 
    errors: domainErrors, 
    warnings: domainWarnings 
  });
  
  globalErrors += domainErrors;
  globalWarnings += domainWarnings;
});

// Rapport global
console.log('\n======================================================================');
console.log('📊 RAPPORT GLOBAL');
console.log('======================================================================');

domainReports.forEach(report => {
  const status = report.errors > 0 ? '❌' : report.warnings > 0 ? '⚠️' : '✅';
  console.log(`${status} ${report.domain}: ${report.errors} erreurs, ${report.warnings} avertissements`);
});

console.log('\n----------------------------------------------------------------------');
console.log(`📈 TOTAL: ${globalErrors} erreurs, ${globalWarnings} avertissements`);
console.log('======================================================================');

// Générer un rapport détaillé
const detailedReport = {
  timestamp: new Date().toISOString(),
  structure: 'src/lib/chat-engine/domains/[domaine]/knowledge-base/',
  domains: domainReports,
  summary: {
    totalErrors: globalErrors,
    totalWarnings: globalWarnings,
    status: globalErrors > 0 ? 'ERREURS' : globalWarnings > 0 ? 'AVERTISSEMENTS' : 'OK'
  }
};

fs.writeFileSync(
  'audit-structure-reelle.json',
  JSON.stringify(detailedReport, null, 2),
  'utf-8'
);

console.log('\n📄 Rapport JSON généré: audit-structure-reelle.json');

if (globalErrors > 0) {
  console.log('\n🚨 Des corrections sont nécessaires !');
  console.log('\n💡 Conseils:');
  console.log('   1. Vérifiez les chemins dans vos imports');
  console.log('   2. Assurez-vous que tous les fichiers existent');
  console.log('   3. Vérifiez la structure de vos exports');
  process.exit(1);
} else {
  console.log('\n✅ Structure vérifiée avec succès !');
  console.log('\n🎯 Prochaines étapes:');
  console.log('   1. Lancez le bot pour tester les réponses');
  console.log('   2. Vérifiez l\'intégration avec le chat-engine');
  console.log('   3. Testez différentes questions par domaine');
}