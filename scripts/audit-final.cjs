// scripts/audit-final.cjs
const fs = require('fs');
const path = require('path');

console.log('==================================================================');
console.log('🎯 AUDIT DÉFINITIF - BASES DE CONNAISSANCES PAR DOMAINE');
console.log('==================================================================\n');

// Configuration
const CONFIG = {
  basePath: path.join(__dirname, '..', 'src', 'lib', 'chat-engine', 'domains'),
  domains: ['aipr', 'caces', 'echafaudage', 'electrique', 'sst'],
  requiredFiles: ['faq.ts', 'formations.ts', 'tarifs.ts', 'references.ts', 'index.ts'],
  minSizes: {
    'faq.ts': 1000,
    'formations.ts': 1000,
    'tarifs.ts': 500,
    'references.ts': 500,
    'index.ts': 100
  }
};

// Résultats
const results = {
  total: { domains: 0, files: 0, errors: 0, warnings: 0 },
  domains: {}
};

// Fonction pour analyser un fichier
function analyzeFile(filePath, domain, fileName) {
  const result = {
    exists: false,
    size: 0,
    hasExport: false,
    specificMetrics: {},
    errors: [],
    warnings: []
  };
  
  if (!fs.existsSync(filePath)) {
    result.errors.push(`Fichier manquant`);
    return result;
  }
  
  result.exists = true;
  const stats = fs.statSync(filePath);
  result.size = stats.size;
  
  // Vérifier taille minimale
  const minSize = CONFIG.minSizes[fileName] || 100;
  if (stats.size < minSize) {
    result.warnings.push(`Fichier très petit (${stats.size} octets < ${minSize} octets minimum)`);
  }
  
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    
    // Vérifier export
    result.hasExport = content.includes('export const') || content.includes('export default');
    if (!result.hasExport) {
      result.warnings.push('Pas d\'export détecté');
    }
    
    // Métriques spécifiques
    if (fileName === 'faq.ts') {
      const faqCount = (content.match(/id:\s*['"][^'"]+['"]/g) || []).length;
      result.specificMetrics.faqCount = faqCount;
      if (faqCount < 10) {
        result.warnings.push(`Peu de questions FAQ (${faqCount})`);
      }
    }
    
    if (fileName === 'formations.ts') {
      const formationCount = (content.match(/id:\s*['"][A-Za-z0-9-]+['"]/g) || []).length;
      result.specificMetrics.formationCount = formationCount;
    }
    
    if (fileName === 'tarifs.ts') {
      const priceCount = (content.match(/fourchette_marche/g) || []).length;
      result.specificMetrics.priceCount = priceCount;
      if (priceCount === 0) {
        result.warnings.push('Aucune fourchette de prix trouvée');
      }
    }
    
    if (fileName === 'index.ts') {
      // Vérifier qu'il exporte les autres fichiers
      const hasFAQ = content.includes('faq') || content.includes('FAQ');
      const hasFormations = content.includes('formations') || content.includes('FORMATIONS');
      const hasTarifs = content.includes('tarifs') || content.includes('TARIFS');
      const hasReferences = content.includes('references') || content.includes('REFERENCES');
      
      if (!hasFAQ || !hasFormations || !hasTarifs || !hasReferences) {
        result.warnings.push('Ne semble pas exporter tous les fichiers nécessaires');
      }
    }
    
  } catch (error) {
    result.errors.push(`Erreur de lecture: ${error.message}`);
  }
  
  return result;
}

// Analyser chaque domaine
CONFIG.domains.forEach(domain => {
  console.log(`📁 DOMAINE: ${domain.toUpperCase()}`);
  console.log('─'.repeat(50));
  
  const domainPath = path.join(CONFIG.basePath, domain);
  const kbPath = path.join(domainPath, 'knowledge-base');
  
  results.domains[domain] = {
    path: kbPath,
    exists: fs.existsSync(kbPath),
    files: {},
    errors: 0,
    warnings: 0
  };
  
  if (!results.domains[domain].exists) {
    console.log(`❌ Dossier knowledge-base manquant: ${kbPath}`);
    results.domains[domain].errors++;
    results.total.errors++;
    console.log();
    return;
  }
  
  // Analyser chaque fichier requis
  CONFIG.requiredFiles.forEach(fileName => {
    const filePath = path.join(kbPath, fileName);
    console.log(`📄 ${fileName}:`);
    
    const analysis = analyzeFile(filePath, domain, fileName);
    results.domains[domain].files[fileName] = analysis;
    
    // Afficher résultats
    if (!analysis.exists) {
      console.log(`   ❌ MANQUANT`);
      results.domains[domain].errors++;
      results.total.errors++;
    } else {
      console.log(`   ✅ ${analysis.size} octets`);
      
      // Afficher métriques spécifiques
      if (analysis.specificMetrics.faqCount !== undefined) {
        console.log(`      Questions FAQ: ${analysis.specificMetrics.faqCount}`);
      }
      if (analysis.specificMetrics.formationCount !== undefined) {
        console.log(`      Formations: ${analysis.specificMetrics.formationCount}`);
      }
      if (analysis.specificMetrics.priceCount !== undefined) {
        console.log(`      Fourchettes de prix: ${analysis.specificMetrics.priceCount}`);
      }
      
      // Afficher avertissements
      analysis.warnings.forEach(warning => {
        console.log(`      ⚠️  ${warning}`);
        results.domains[domain].warnings++;
        results.total.warnings++;
      });
      
      // Afficher erreurs
      analysis.errors.forEach(error => {
        console.log(`      ❌ ${error}`);
        results.domains[domain].errors++;
        results.total.errors++;
      });
    }
  });
  
  console.log();
  results.total.domains++;
});

// Rapport final
console.log('==================================================================');
console.log('📊 RAPPORT FINAL');
console.log('==================================================================\n');

console.log('DOMAINES ANALYSÉS:');
CONFIG.domains.forEach(domain => {
  const domainResult = results.domains[domain];
  const status = domainResult.errors > 0 ? '❌' : domainResult.warnings > 0 ? '⚠️' : '✅';
  console.log(`${status} ${domain.toUpperCase()}: ${domainResult.errors} erreurs, ${domainResult.warnings} avertissements`);
});

console.log('\n' + '─'.repeat(50));
console.log(`📈 TOTAL: ${results.total.domains} domaines, ${results.total.errors} erreurs, ${results.total.warnings} avertissements`);
console.log('==================================================================');

// Générer rapport JSON
const report = {
  timestamp: new Date().toISOString(),
  config: CONFIG,
  results: results
};

fs.writeFileSync('audit-final-report.json', JSON.stringify(report, null, 2), 'utf-8');
console.log('\n📄 Rapport détaillé généré: audit-final-report.json');

// Recommandations
if (results.total.errors > 0) {
  console.log('\n🚨 ACTION REQUISE: Des erreurs critiques doivent être corrigées.');
  console.log('   Exécutez: node scripts/fix-issues.cjs');
} else if (results.total.warnings > 0) {
  console.log('\n⚠️  AMÉLIORATIONS POSSIBLES: Des avertissements ont été détectés.');
  console.log('   Consultez le rapport pour plus de détails.');
} else {
  console.log('\n✅ PARFAIT ! Toutes les bases de connaissances sont optimisées.');
}

console.log('\n🎯 Prochaines étapes:');
console.log('   1. Lancez votre bot avec: npm run dev');
console.log('   2. Testez différentes questions par domaine');
console.log('   3. Vérifiez les réponses du bot');