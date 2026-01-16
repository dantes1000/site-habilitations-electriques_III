// scripts/run-audit.ts
import { Command } from 'commander';
import { KnowledgeBaseAuditor } from './audit-knowledge-base';

const program = new Command();

program
  .name('audit-knowledge')
  .description('Audit de la base de connaissances AIPR')
  .version('1.0.0');

program
  .command('full')
  .description('Audit complet de la base de connaissances')
  .action(async () => {
    console.log('🔍 Exécution de l\'audit complet...\n');
    const auditor = new KnowledgeBaseAuditor();
    await auditor.runAudit();
  });

program
  .command('quick')
  .description('Vérification rapide des points critiques')
  .action(async () => {
    console.log('⚡ Vérification rapide...\n');
    // Version simplifiée avec moins de vérifications
    const auditor = new KnowledgeBaseAuditor();
    await auditor.runAudit();
  });

program
  .command('check-prices')
  .description('Vérification spécifique des tarifs')
  .action(async () => {
    console.log('💰 Vérification des tarifs...\n');
    // Logique spécifique aux tarifs
    const auditor = new KnowledgeBaseAuditor();
    await auditor.runAudit();
  });

program
  .command('check-faq')
  .description('Vérification spécifique des FAQ')
  .action(async () => {
    console.log('❓ Vérification des FAQ...\n');
    // Logique spécifique aux FAQ
    const auditor = new KnowledgeBaseAuditor();
    await auditor.runAudit();
  });

program.parse(process.argv);