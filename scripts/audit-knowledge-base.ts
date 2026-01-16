// scripts/audit-knowledge-base.ts
import fs from 'fs';
import path from 'path';
import { URL } from 'url';

// Types basés sur votre structure
interface FAQItem {
  id: string;
  categorie: string;
  question: string;
  reponse: string;
  sources: string[];
  motsClefs: string[];
}

interface Formation {
  id: string;
  nom: string;
  categorie: string;
  niveau: number;
  description: string;
  cadre_reglementaire: {
    obligation: string;
    base_legale: string[];
    entree_vigueur: string;
  };
  duree: {
    formation: string;
    examen_qcm: string;
    total: string;
    details: string;
  };
  validite: {
    attestation_competences: string;
    aipr_delivree_employeur: string;
    cas_caces_r482?: string;
    renouvellement: string;
  };
  [key: string]: any;
}

interface TarifFormation {
  inter: {
    description: string;
    fourchette_marche: string;
    moyenne_observee: string;
    duree: string;
    inclus: string[];
  };
  intra: {
    description: string;
    fourchette_marche: string;
    moyenne_observee: string;
    effectif_max: number;
    duree: string;
  };
  examen_seul?: {
    fourchette_marche: string;
    moyenne_observee: string;
  };
}

interface ReferenceTexte {
  id: string;
  reference: string;
  titre: string;
  organisme: string;
  date_publication?: string;
  entree_vigueur?: string;
  url?: string;
}

interface AuditResult {
  errors: AuditError[];
  warnings: AuditError[];
  stats: {
    formations: number;
    faq: number;
    tarifs: number;
    references: number;
  };
}

interface AuditError {
  type: 'ERROR' | 'WARNING';
  category: 'CONSISTENCY' | 'COMPLETENESS' | 'VALIDITY' | 'FORMAT' | 'BUSINESS_RULE';
  file: string;
  location: string;
  message: string;
  details?: any;
  suggestion?: string;
}

class KnowledgeBaseAuditor {
  private faq: FAQItem[] = [];
  private formations: Record<string, Formation> = {};
  private tarifs: Record<string, any> = {};
  private references: Record<string, any> = {};
  private result: AuditResult = {
    errors: [],
    warnings: [],
    stats: { formations: 0, faq: 0, tarifs: 0, references: 0 }
  };

  constructor(private basePath = './src/knowledge-base') {}
async runFullAudit(): Promise<AuditResult> {
  console.log('🔍 Exécution de l\'audit complet...\n');
  return this.runAudit();
}

async runQuickAudit(): Promise<AuditResult> {
  console.log('⚡ Exécution de l\'audit rapide...\n');
  
  // Ne charger que les données essentielles
  await this.loadData();
  
  // Exécuter seulement les vérifications critiques
  this.checkFileStructure();
  this.checkBasicCompleteness();
  this.auditFormations();
  this.auditTarifs();
  this.crossCheckFormationsTarifs();
  this.checkBusinessRules();
  
  // Générer un rapport simplifié
  this.generateQuickReport();
  return this.result;
}

async runPricesAudit(): Promise<AuditResult> {
  console.log('💰 Exécution de l\'audit des tarifs...\n');
  
  await this.loadData();
  this.resetResults();
  
  // Vérifications spécifiques aux tarifs
  this.auditTarifs();
  this.crossCheckFormationsTarifs();
  this.checkPriceConsistency();
  
  this.generatePricesReport();
  return this.result;
}

async runFaqAudit(): Promise<AuditResult> {
  console.log('❓ Exécution de l\'audit des FAQ...\n');
  
  await this.loadData();
  this.resetResults();
  
  // Vérifications spécifiques aux FAQ
  this.auditFAQ();
  this.crossCheckFAQFormations();
  this.crossCheckReferences();
  
  this.generateFaqReport();
  return this.result;
}

// Ajoutez aussi ces méthodes utilitaires
private resetResults(): void {
  this.result = {
    errors: [],
    warnings: [],
    stats: { formations: 0, faq: 0, tarifs: 0, references: 0 }
  };
}

private generateQuickReport(): void {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const reportPath = path.join(process.cwd(), 'audit-reports', `audit-rapide-${timestamp}`);
  
  const report = this.generateQuickTextReport();
  fs.writeFileSync(`${reportPath}.txt`, report);
  
  console.log('\n⚡ RAPPORT RAPIDE');
  console.log('='.repeat(50));
  console.log(report);
}

private generateQuickTextReport(): string {
  let report = 'AUDIT RAPIDE - POINTS CRITIQUES\n';
  report += '='.repeat(40) + '\n\n';
  
  report += 'ERREURS CRITIQUES:\n';
  report += '-'.repeat(20) + '\n';
  
  const criticalErrors = this.result.errors.filter(e => 
    e.category === 'CONSISTENCY' || e.category === 'COMPLETENESS' || e.category === 'BUSINESS_RULE'
  );
  
  if (criticalErrors.length === 0) {
    report += '✅ Aucune erreur critique trouvée\n';
  } else {
    criticalErrors.forEach((error, index) => {
      report += `${index + 1}. [${error.category}] ${error.file}\n`;
      report += `   ${error.message}\n\n`;
    });
  }
  
  return report;
}

private generatePricesReport(): void {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const reportPath = path.join(process.cwd(), 'audit-reports', `audit-tarifs-${timestamp}`);
  
  const report = this.generatePricesTextReport();
  fs.writeFileSync(`${reportPath}.txt`, report);
  
  console.log('\n💰 RAPPORT DES TARIFS');
  console.log('='.repeat(50));
  console.log(report);
}

private generatePricesTextReport(): string {
  let report = 'AUDIT DES TARIFS AIPR\n';
  report += '='.repeat(40) + '\n\n';
  
  // Analyse des fourchettes de prix
  Object.entries(this.tarifs.formations || {}).forEach(([id, tarif]: [string, any]) => {
    const formation = this.formations[id];
    report += `📊 ${id}\n`;
    
    if (tarif.inter) {
      const interRange = tarif.inter.fourchette_marche;
      const moyenne = tarif.inter.moyenne_observee;
      report += `  Inter-entreprises: ${interRange} (moyenne: ${moyenne})\n`;
    }
    
    if (tarif.intra) {
      const intraRange = tarif.intra.fourchette_marche;
      report += `  Intra-entreprise: ${intraRange}\n`;
    }
    
    report += '\n';
  });
  
  return report;
}

private generateFaqReport(): void {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const reportPath = path.join(process.cwd(), 'audit-reports', `audit-faq-${timestamp}`);
  
  const report = this.generateFaqTextReport();
  fs.writeFileSync(`${reportPath}.txt`, report);
  
  console.log('\n❓ RAPPORT DES FAQ');
  console.log('='.repeat(50));
  console.log(report);
}

private generateFaqTextReport(): string {
  let report = 'AUDIT DES FAQ AIPR\n';
  report += '='.repeat(40) + '\n\n';
  
  // Statistiques par catégorie
  const categories: Record<string, number> = {};
  this.faq.forEach(item => {
    categories[item.categorie] = (categories[item.categorie] || 0) + 1;
  });
  
  report += '📊 RÉPARTITION PAR CATÉGORIE:\n';
  Object.entries(categories).forEach(([categorie, count]) => {
    report += `  ${categorie}: ${count} questions\n`;
  });
  
  report += '\n📈 LONGUEUR MOYENNE DES RÉPONSES:\n';
  const totalLength = this.faq.reduce((sum, item) => sum + item.reponse.length, 0);
  const avgLength = totalLength / this.faq.length;
  report += `  ${Math.round(avgLength)} caractères par réponse\n`;
  
  report += '\n🔍 MOTS-CLÉS LES PLUS FRÉQUENTS:\n';
  const keywords: Record<string, number> = {};
  this.faq.forEach(item => {
    item.motsClefs?.forEach(keyword => {
      keywords[keyword] = (keywords[keyword] || 0) + 1;
    });
  });
  
  const sortedKeywords = Object.entries(keywords)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);
  
  sortedKeywords.forEach(([keyword, count]) => {
    report += `  ${keyword}: ${count} fois\n`;
  });
  
  return report;
}

  async runAudit(): Promise<AuditResult> {
    console.log('🔍 AUDIT COMPLET DE LA BASE DE CONNAISSANCES AIPR\n');
    console.log('='.repeat(80));

    // 1. Chargement des données
    await this.loadData();

    // 2. Vérifications de base
    this.checkFileStructure();
    this.checkBasicCompleteness();

    // 3. Vérifications spécifiques par type de données
    this.auditFAQ();
    this.auditFormations();
    this.auditTarifs();
    this.auditReferences();

    // 4. Vérifications croisées
    this.crossCheckFormationsTarifs();
    this.crossCheckFAQFormations();
    this.crossCheckReferences();

    // 5. Vérifications métier
    this.checkBusinessRules();
    this.checkPriceConsistency();
    this.checkRegulatoryCompliance();

    // 6. Statistiques
    this.calculateStats();

    // 7. Génération du rapport
    this.generateReports();

    return this.result;
  }

  private async loadData(): Promise<void> {
    try {
      console.log('📁 Chargement des fichiers...');

      // Charger FAQ
      const faqPath = path.join(this.basePath, 'faq.ts');
      const faqContent = fs.readFileSync(faqPath, 'utf-8');
      const faqMatch = faqContent.match(/export const FAQ = (\[.*?\]);/s);
      if (faqMatch) {
        try {
          // Utilisation de Function pour éviter eval
          const getFAQ = new Function(`return ${faqMatch[1]}`);
          this.faq = getFAQ();
          console.log(`  ✅ FAQ: ${this.faq.length} questions`);
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : String(error);
          console.error('❌ Erreur de parsing FAQ:', errorMessage);
          this.addError('FORMAT', 'faq.ts', 'Erreur de parsing FAQ', errorMessage);
        }
      }

      // Charger Formations
      const formationsPath = path.join(this.basePath, 'formations.ts');
      const formationsContent = fs.readFileSync(formationsPath, 'utf-8');
      const formationsMatch = formationsContent.match(/export const FORMATIONS = (\{.*?\});/s);
      if (formationsMatch) {
        try {
          const getFormations = new Function(`return ${formationsMatch[1]}`);
          this.formations = getFormations();
          console.log(`  ✅ Formations: ${Object.keys(this.formations).length} formations`);
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : String(error);
          console.error('❌ Erreur de parsing Formations:', errorMessage);
          this.addError('FORMAT', 'formations.ts', 'Erreur de parsing Formations', errorMessage);
        }
      }

      // Charger Tarifs
      const tarifsPath = path.join(this.basePath, 'tarifs.ts');
      const tarifsContent = fs.readFileSync(tarifsPath, 'utf-8');
      const tarifsMatch = tarifsContent.match(/export const TARIFS = (\{.*?\});/s);
      if (tarifsMatch) {
        try {
          const getTarifs = new Function(`return ${tarifsMatch[1]}`);
          this.tarifs = getTarifs();
          console.log(`  ✅ Tarifs: ${Object.keys(this.tarifs.formations || {}).length} formations tarifées`);
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : String(error);
          console.error('❌ Erreur de parsing Tarifs:', errorMessage);
          this.addError('FORMAT', 'tarifs.ts', 'Erreur de parsing Tarifs', errorMessage);
        }
      }

      // Charger Références
      const referencesPath = path.join(this.basePath, 'references.ts');
      const referencesContent = fs.readFileSync(referencesPath, 'utf-8');
      const referencesMatch = referencesContent.match(/export const REFERENCES = (\{.*?\});/s);
      if (referencesMatch) {
        try {
          const getReferences = new Function(`return ${referencesMatch[1]}`);
          this.references = getReferences();
          console.log(`  ✅ Références: ${this.references.textes_reglementaires?.length || 0} textes`);
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : String(error);
          console.error('❌ Erreur de parsing Références:', errorMessage);
          this.addError('FORMAT', 'references.ts', 'Erreur de parsing Références', errorMessage);
        }
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error('❌ Erreur lors du chargement:', errorMessage);
      this.addError('FORMAT', 'ALL', 'Erreur de chargement des fichiers', errorMessage);
    }
  }

  private checkFileStructure(): void {
    console.log('\n📊 Vérification de la structure...');

    const requiredFiles = ['faq.ts', 'formations.ts', 'tarifs.ts', 'references.ts'];
    requiredFiles.forEach(file => {
      const filePath = path.join(this.basePath, file);
      if (!fs.existsSync(filePath)) {
        this.addError('COMPLETENESS', file, 'Fichier manquant', 'Fichier essentiel absent');
      }
    });
  }

  private checkBasicCompleteness(): void {
    console.log('📝 Vérification de la complétude basique...');

    // Vérifier que chaque formation AIPR existe
    const expectedFormations = ['AIPR-Operateur', 'AIPR-Encadrant', 'AIPR-Concepteur'];
    expectedFormations.forEach(id => {
      if (!this.formations[id]) {
        this.addError('COMPLETENESS', 'formations.ts', `Formation ${id} manquante`, 
          `La formation ${id} est attendue mais non trouvée`);
      }
    });

    // Vérifier que chaque formation a un tarif
    Object.keys(this.formations).forEach(formationId => {
      if (!this.tarifs.formations?.[formationId]) {
        this.addError('COMPLETENESS', 'tarifs.ts', `Tarif manquant pour ${formationId}`,
          `Pas de tarif défini pour la formation ${formationId}`);
      }
    });
  }

  private auditFAQ(): void {
    console.log('❓ Audit des FAQ...');

    if (!Array.isArray(this.faq)) {
      this.addError('FORMAT', 'faq.ts', 'FAQ n\'est pas un tableau', 'La structure FAQ est invalide');
      return;
    }

    // Vérifier les IDs uniques
    const ids = new Set<string>();
    this.faq.forEach((item, index) => {
      if (ids.has(item.id)) {
        this.addError('CONSISTENCY', 'faq.ts', `ID FAQ en double: ${item.id}`,
          `L'ID ${item.id} apparaît plusieurs fois`);
      }
      ids.add(item.id);

      // Vérifier le format de l'ID
      if (!item.id.startsWith('faq-aipr-')) {
        this.addWarning('FORMAT', 'faq.ts', `Format d'ID non standard: ${item.id}`,
          `L'ID devrait commencer par 'faq-aipr-'`, `Modifier en: faq-aipr-${item.id.split('-').pop()}`);
      }

      // Vérifier la complétude
      if (!item.categorie || !item.question || !item.reponse) {
        this.addError('COMPLETENESS', 'faq.ts', `FAQ incomplète: ${item.id}`,
          `Champs manquants dans la FAQ ${item.id}`);
      }

      // Vérifier la longueur de la réponse
      if (item.reponse && item.reponse.length < 50) {
        this.addWarning('COMPLETENESS', 'faq.ts', `Réponse trop courte: ${item.id}`,
          `La réponse ne fait que ${item.reponse.length} caractères`,
          `Enrichir la réponse avec plus de détails`);
      }

      // Vérifier les catégories
      const validCategories = ['Réglementaire', 'Niveaux AIPR', 'Formation et Examen', 
                              'Métiers concernés', 'Réseaux et Travaux', 'Classes de précision',
                              'CACES et AIPR', 'Financement', 'Pratique chantier'];
      if (!validCategories.includes(item.categorie)) {
        this.addWarning('CONSISTENCY', 'faq.ts', `Catégorie non standard: ${item.categorie}`,
          `Catégorie '${item.categorie}' non reconnue`,
          `Utiliser une des catégories standard: ${validCategories.join(', ')}`);
      }

      // Vérifier les mots-clés
      if (!item.motsClefs || !Array.isArray(item.motsClefs) || item.motsClefs.length === 0) {
        this.addWarning('COMPLETENESS', 'faq.ts', `Pas de mots-clés: ${item.id}`,
          `Aucun mot-clé défini pour la recherche`);
      }

      // Vérifier les sources
      if (!item.sources || !Array.isArray(item.sources) || item.sources.length === 0) {
        this.addWarning('COMPLETENESS', 'faq.ts', `Pas de sources: ${item.id}`,
          `Aucune source référencée`);
      }
    });

    console.log(`  ✅ FAQ vérifiées: ${this.faq.length} questions`);
  }

  private auditFormations(): void {
    console.log('🎓 Audit des formations...');

    if (typeof this.formations !== 'object') {
      this.addError('FORMAT', 'formations.ts', 'Formations n\'est pas un objet', 'Structure invalide');
      return;
    }

    Object.entries(this.formations).forEach(([id, formation]) => {
      // Vérifier les champs requis
      const requiredFields = ['id', 'nom', 'categorie', 'niveau', 'description', 
                             'cadre_reglementaire', 'duree', 'validite', 'public'];
      
      requiredFields.forEach(field => {
        if (!formation[field]) {
          this.addError('COMPLETENESS', 'formations.ts', `Champ manquant: ${field} dans ${id}`);
        }
      });

      // Vérifier la cohérence des niveaux
      if (formation.niveau < 1 || formation.niveau > 3) {
        this.addError('BUSINESS_RULE', 'formations.ts', `Niveau invalide: ${id}`,
          `Le niveau ${formation.niveau} n'est pas valide (doit être 1, 2 ou 3)`);
      }

      // Vérifier la durée
      if (!formation.duree?.formation?.includes('jour')) {
        this.addWarning('FORMAT', 'formations.ts', `Format de durée inhabituel: ${id}`,
          `Durée: ${formation.duree?.formation}`);
      }

      // Vérifier la validité
      if (!formation.validite?.attestation_competences?.includes('ans')) {
        this.addWarning('FORMAT', 'formations.ts', `Format de validité inhabituel: ${id}`,
          `Validité: ${formation.validite?.attestation_competences}`);
      }

      // Vérifier les prérequis pour chaque niveau
      if (formation.niveau === 3 && !formation.prerequis?.experience) {
        this.addWarning('COMPLETENESS', 'formations.ts', 
          `Prérequis d'expérience recommandé pour Concepteur`);
      }

      // Vérifier les objectifs pédagogiques
      if (!formation.objectifs_pedagogiques || formation.objectifs_pedagogiques.length < 5) {
        this.addWarning('COMPLETENESS', 'formations.ts', 
          `Objectifs pédagogiques peu détaillés pour ${id}`);
      }

      // Vérifier la cohérence catégorie/niveau
      const expectedCategory = `AIPR ${formation.niveau === 1 ? 'Opérateur' : formation.niveau === 2 ? 'Encadrant' : 'Concepteur'}`;
      if (formation.categorie !== expectedCategory) {
        this.addError('CONSISTENCY', 'formations.ts', `Catégorie incohérente: ${id}`,
          `Catégorie: ${formation.categorie}, attendu: ${expectedCategory}`);
      }
    });

    console.log(`  ✅ Formations vérifiées: ${Object.keys(this.formations).length}`);
  }

  private auditTarifs(): void {
    console.log('💰 Audit des tarifs...');

    if (!this.tarifs.formations || typeof this.tarifs.formations !== 'object') {
      this.addError('FORMAT', 'tarifs.ts', 'Structure tarifs.formations invalide');
      return;
    }

    Object.entries(this.tarifs.formations).forEach(([id, tarif]: [string, any]) => {
      // Vérifier que la formation existe
      if (!this.formations[id]) {
        this.addError('CONSISTENCY', 'tarifs.ts', `Tarif sans formation: ${id}`,
          `Tarif défini pour une formation inexistante`);
        return;
      }

      // Vérifier la structure des tarifs
      if (!tarif.inter || !tarif.intra) {
        this.addError('COMPLETENESS', 'tarifs.ts', `Structure tarifaire incomplète: ${id}`);
        return;
      }

      // Analyser les fourchettes de prix
      const interRange = tarif.inter.fourchette_marche;
      const intraRange = tarif.intra.fourchette_marche;

      const interPrices = this.extractPricesFromRange(interRange);
      const intraPrices = this.extractPricesFromRange(intraRange);

      if (interPrices) {
        if (interPrices.min >= interPrices.max) {
          this.addError('VALIDITY', 'tarifs.ts', `Fourchette de prix invalide (inter): ${id}`,
            `Min (${interPrices.min}) >= Max (${interPrices.max})`);
        }

        // Vérifier la cohérence avec la moyenne
        const moyenne = this.extractPrice(tarif.inter.moyenne_observee);
        if (moyenne && (moyenne < interPrices.min || moyenne > interPrices.max)) {
          this.addWarning('CONSISTENCY', 'tarifs.ts', 
            `Moyenne hors fourchette (inter): ${id}`,
            `Moyenne: ${moyenne}€, Fourchette: ${interPrices.min}-${interPrices.max}€`);
        }
      }

      if (intraPrices) {
        if (intraPrices.min >= intraPrices.max) {
          this.addError('VALIDITY', 'tarifs.ts', `Fourchette de prix invalide (intra): ${id}`);
        }
      }

      // Vérifier les inclusions
      if (!tarif.inter.inclus || tarif.inter.inclus.length === 0) {
        this.addWarning('COMPLETENESS', 'tarifs.ts', 
          `Pas de détails d'inclusions (inter): ${id}`);
      }
    });

    // Vérifier les conditions commerciales
    if (!this.tarifs.conditions?.annulation) {
      this.addWarning('COMPLETENESS', 'tarifs.ts', 'Conditions d\'annulation non définies');
    }

    // Vérifier le financement
    if (!this.tarifs.financement?.opco) {
      this.addWarning('COMPLETENESS', 'tarifs.ts', 'Informations de financement incomplètes');
    }

    console.log(`  ✅ Tarifs vérifiés: ${Object.keys(this.tarifs.formations || {}).length}`);
  }

  private auditReferences(): void {
    console.log('📚 Audit des références...');

    // Vérifier les textes réglementaires
    if (Array.isArray(this.references.textes_reglementaires)) {
      this.references.textes_reglementaires.forEach((ref: ReferenceTexte, index: number) => {
        if (!ref.id || !ref.reference || !ref.titre) {
          this.addError('COMPLETENESS', 'references.ts', 
            `Référence incomplète à l'index ${index}`);
        }

        // Vérifier les URLs
        if (ref.url) {
          try {
            new URL(ref.url);
          } catch {
            this.addWarning('VALIDITY', 'references.ts', 
              `URL invalide: ${ref.url}`, `Dans la référence: ${ref.reference}`);
          }
        }

        // Vérifier les dates
        if (ref.date_publication && !this.isValidDate(ref.date_publication)) {
          this.addWarning('FORMAT', 'references.ts', 
            `Format de date invalide: ${ref.date_publication}`);
        }
      });
    }

    // Vérifier les guides techniques
    if (Array.isArray(this.references.guides_techniques)) {
      this.references.guides_techniques.forEach((guide: any, index: number) => {
        if (!guide.titre || !guide.url) {
          this.addWarning('COMPLETENESS', 'references.ts', 
            `Guide technique incomplet à l'index ${index}`);
        }
      });
    }

    // Vérifier les organismes de formation
    if (Array.isArray(this.references.organismes_formation)) {
      this.references.organismes_formation.forEach((org: any, index: number) => {
        if (!org.nom || !org.url) {
          this.addError('COMPLETENESS', 'references.ts', 
            `Organisme de formation incomplet à l'index ${index}`);
        }

        if (org.taux_reussite && (org.taux_reussite < 0 || org.taux_reussite > 100)) {
          this.addError('VALIDITY', 'references.ts', 
            `Taux de réussite invalide: ${org.taux_reussite}%`);
        }
      });
    }

    console.log(`  ✅ Références vérifiées: ${this.references.textes_reglementaires?.length || 0} textes`);
  }

  private crossCheckFormationsTarifs(): void {
    console.log('🔄 Vérification croisée Formations/Tarifs...');

    // Vérifier que toutes les formations ont un tarif
    Object.keys(this.formations).forEach(formationId => {
      if (!this.tarifs.formations?.[formationId]) {
        this.addError('CONSISTENCY', 'ALL', 
          `Formation sans tarif: ${formationId}`,
          `La formation ${formationId} n'a pas de tarif associé`);
      }
    });

    // Vérifier que tous les tarifs ont une formation
    Object.keys(this.tarifs.formations || {}).forEach(tarifId => {
      if (!this.formations[tarifId]) {
        this.addError('CONSISTENCY', 'ALL', 
          `Tarif sans formation: ${tarifId}`,
          `Le tarif ${tarifId} n'a pas de formation associée`);
      }
    });

    // Vérifier la cohérence des durées
    Object.entries(this.formations).forEach(([id, formation]) => {
      const tarif = this.tarifs.formations?.[id];
      if (tarif && formation.duree) {
        const formationHours = this.extractHours(formation.duree.formation);
        const tarifHours = this.extractHours(tarif.inter?.duree || '');

        if (formationHours && tarifHours && Math.abs(formationHours - tarifHours) > 2) {
          this.addWarning('CONSISTENCY', 'ALL', 
            `Incohérence de durée: ${id}`,
            `Formation: ${formation.duree.formation}, Tarif: ${tarif.inter?.duree}`);
        }
      }
    });
  }

  private crossCheckFAQFormations(): void {
    console.log('🔄 Vérification croisée FAQ/Formations...');

    if (!Array.isArray(this.faq)) return;

    // Vérifier que les FAQ font référence à des formations existantes
    this.faq.forEach(faq => {
      // Rechercher des références à des formations dans les questions/réponses
      const faqText = `${faq.question} ${faq.reponse}`.toLowerCase();
      
      ['opérateur', 'encadrant', 'concepteur'].forEach(niveau => {
        if (faqText.includes(niveau) && !faqText.includes(`aipr ${niveau}`)) {
          this.addWarning('CONSISTENCY', 'faq.ts',
            `Référence implicite à AIPR ${niveau}: ${faq.id}`,
            `La FAQ ${faq.id} mentionne '${niveau}' sans préciser 'AIPR'`,
            `Ajouter 'AIPR' devant '${niveau}' pour plus de clarté`);
        }
      });
    });
  }

  private crossCheckReferences(): void {
    console.log('🔄 Vérification croisée des références...');

    // Vérifier que les sources des FAQ existent dans les références
    const allReferences = [
      ...(Array.isArray(this.references.textes_reglementaires) ? 
        this.references.textes_reglementaires.map((r: any) => r.reference) : []),
      ...(Array.isArray(this.references.guides_techniques) ? 
        this.references.guides_techniques.map((g: any) => g.titre) : []),
      ...(Array.isArray(this.references.liens_officiels) ? 
        this.references.liens_officiels.map((l: any) => l.nom) : [])
    ];

    if (!Array.isArray(this.faq)) return;

    this.faq.forEach(faq => {
      if (Array.isArray(faq.sources)) {
        faq.sources.forEach(source => {
          const found = allReferences.some(ref => 
            ref.toLowerCase().includes(source.toLowerCase().substring(0, 20)) ||
            source.toLowerCase().includes(ref.toLowerCase().substring(0, 20))
          );

          if (!found) {
            this.addWarning('CONSISTENCY', 'faq.ts',
              `Source non référencée: ${source}`,
              `La source '${source}' de la FAQ ${faq.id} n'est pas dans les références`,
              `Ajouter cette source aux références`);
          }
        });
      }
    });
  }

  private checkBusinessRules(): void {
    console.log('⚖️  Vérification des règles métier...');

    // Règle 1: La durée de validité doit être cohérente
    Object.values(this.formations).forEach(formation => {
      const validite = formation.validite?.attestation_competences;
      if (validite && !validite.includes('5') && !validite.includes('10')) {
        this.addError('BUSINESS_RULE', 'formations.ts',
          `Validité non standard: ${formation.id}`,
          `La validité doit être de 5 ans (10 ans pour CACES R482)`);
      }
    });

    // Règle 2: Le prix doit augmenter avec le niveau
    const formationsByLevel = Object.values(this.formations)
      .sort((a, b) => a.niveau - b.niveau);

    for (let i = 1; i < formationsByLevel.length; i++) {
      const prev = formationsByLevel[i-1];
      const current = formationsByLevel[i];
      
      const prevPrice = this.getAveragePrice(prev.id);
      const currentPrice = this.getAveragePrice(current.id);

      if (prevPrice && currentPrice && currentPrice <= prevPrice) {
        this.addError('BUSINESS_RULE', 'ALL',
          `Incohérence de tarification par niveau`,
          `Le niveau ${current.niveau} (${current.id}: ${currentPrice}€) devrait être plus cher que le niveau ${prev.niveau} (${prev.id}: ${prevPrice}€)`);
      }
    }

    // Règle 3: Les prérequis doivent être cohérents avec le niveau
    Object.values(this.formations).forEach(formation => {
      if (formation.niveau === 1 && formation.prerequis?.experience) {
        this.addWarning('BUSINESS_RULE', 'formations.ts',
          `Prérequis trop exigeants pour Opérateur`,
          `Le niveau Opérateur ne devrait pas nécessiter d'expérience préalable`);
      }
    });
  }

  private checkPriceConsistency(): void {
    console.log('📈 Vérification de la cohérence des prix...');

    const formationIds = Object.keys(this.formations);
    
    // Calculer la fourchette moyenne
    let totalMin = 0;
    let totalMax = 0;
    let count = 0;

    formationIds.forEach(id => {
      const tarif = this.tarifs.formations?.[id]?.inter;
      if (tarif?.fourchette_marche) {
        const prices = this.extractPricesFromRange(tarif.fourchette_marche);
        if (prices) {
          totalMin += prices.min;
          totalMax += prices.max;
          count++;
        }
      }
    });

    if (count > 0) {
      const avgMin = totalMin / count;
      const avgMax = totalMax / count;

      // Vérifier chaque formation par rapport à la moyenne
      formationIds.forEach(id => {
        const tarif = this.tarifs.formations?.[id]?.inter;
        if (tarif?.fourchette_marche) {
          const prices = this.extractPricesFromRange(tarif.fourchette_marche);
          if (prices) {
            const deviationMin = Math.abs((prices.min - avgMin) / avgMin);
            const deviationMax = Math.abs((prices.max - avgMax) / avgMax);

            if (deviationMin > 0.5 || deviationMax > 0.5) {
              this.addWarning('VALIDITY', 'tarifs.ts',
                `Tarif anormal pour ${id}`,
                `Fourchette: ${prices.min}-${prices.max}€ vs moyenne: ${avgMin.toFixed(0)}-${avgMax.toFixed(0)}€`,
                `Vérifier la cohérence avec le marché`);
            }
          }
        }
      });
    }
  }

  private checkRegulatoryCompliance(): void {
    console.log('⚖️  Vérification de la conformité réglementaire...');

    // Vérifier que les textes réglementaires obligatoires sont présents
    const mandatoryReferences = [
      'Arrêté du 22 décembre 2015',
      'Arrêté du 15 février 2012',
      'Code de l\'environnement L.554-1 à L.554-11'
    ];

    mandatoryReferences.forEach(ref => {
      const exists = this.references.textes_reglementaires?.some(
        (r: ReferenceTexte) => r.reference.includes(ref)
      );

      if (!exists) {
        this.addError('COMPLETENESS', 'references.ts',
          `Référence réglementaire manquante: ${ref}`,
          `Ce texte est obligatoire pour les formations AIPR`);
      }
    });

    // Vérifier les dates d'entrée en vigueur
    Object.values(this.formations).forEach(formation => {
      if (formation.cadre_reglementaire?.entree_vigueur !== '1er janvier 2018') {
        this.addError('VALIDITY', 'formations.ts',
          `Date d'entrée en vigueur incorrecte: ${formation.id}`,
          `L'AIPR est obligatoire depuis le 1er janvier 2018, pas ${formation.cadre_reglementaire?.entree_vigueur}`);
      }
    });
  }

  private calculateStats(): void {
    this.result.stats = {
      formations: Object.keys(this.formations).length,
      faq: this.faq.length,
      tarifs: Object.keys(this.tarifs.formations || {}).length,
      references: this.references.textes_reglementaires?.length || 0
    };
  }

  private generateReports(): void {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const reportDir = path.join(process.cwd(), 'audit-reports');
    
    // Créer le dossier si nécessaire
    if (!fs.existsSync(reportDir)) {
      fs.mkdirSync(reportDir, { recursive: true });
    }

    const reportPath = path.join(reportDir, `audit-${timestamp}`);

    // Rapport détaillé (TXT)
    const detailedReport = this.generateDetailedReport();
    fs.writeFileSync(`${reportPath}.txt`, detailedReport);

    // Rapport synthétique (CSV)
    const csvReport = this.generateCSVReport();
    fs.writeFileSync(`${reportPath}.csv`, csvReport);

    // Rapport d'actions (Markdown)
    const actionReport = this.generateActionReport();
    fs.writeFileSync(`${reportPath}.md`, actionReport);

    // Afficher le résumé
    console.log('\n' + '='.repeat(80));
    console.log('📊 RAPPORT D\'AUDIT');
    console.log('='.repeat(80));
    console.log(detailedReport);
    console.log(`\n📁 Rapports sauvegardés dans: ${reportPath}.{txt,csv,md}`);
  }

  private generateDetailedReport(): string {
    let report = `AUDIT DE LA BASE DE CONNAISSANCES AIPR\n`;
    report += `Date: ${new Date().toLocaleString('fr-FR')}\n`;
    report += '='.repeat(80) + '\n\n';

    // Statistiques
    report += `STATISTIQUES:\n`;
    report += `- Formations: ${this.result.stats.formations}\n`;
    report += `- FAQ: ${this.result.stats.faq}\n`;
    report += `- Tarifs: ${this.result.stats.tarifs}\n`;
    report += `- Références: ${this.result.stats.references}\n\n`;

    // Erreurs
    report += `ERREURS CRITIQUES (${this.result.errors.filter(e => e.type === 'ERROR').length}):\n`;
    report += '-'.repeat(40) + '\n';
    
    this.result.errors.filter(e => e.type === 'ERROR').forEach((error, index) => {
      report += `${index + 1}. [${error.category}] ${error.file} - ${error.location}\n`;
      report += `   ${error.message}\n`;
      if (error.details) report += `   Détails: ${error.details}\n`;
      if (error.suggestion) report += `   Suggestion: ${error.suggestion}\n`;
      report += '\n';
    });

    // Avertissements
    report += `AVERTISSEMENTS (${this.result.warnings.length}):\n`;
    report += '-'.repeat(40) + '\n';
    
    if (this.result.warnings.length === 0) {
      report += 'Aucun avertissement ✓\n\n';
    } else {
      this.result.warnings.forEach((warning, index) => {
        report += `${index + 1}. [${warning.category}] ${warning.file} - ${warning.location}\n`;
        report += `   ${warning.message}\n`;
        if (warning.details) report += `   Détails: ${warning.details}\n`;
        if (warning.suggestion) report += `   Suggestion: ${warning.suggestion}\n`;
        report += '\n';
      });
    }

    // Score
    const totalIssues = this.result.errors.length + this.result.warnings.length;
    const maxExpectedIssues = 50; // Seuil arbitraire
    const score = Math.max(0, 100 - (totalIssues * 100 / maxExpectedIssues));
    
    report += '='.repeat(80) + '\n';
    report += `SCORE DE QUALITÉ: ${score.toFixed(1)}/100\n`;
    
    if (score >= 90) report += '✅ EXCELLENT - Base de connaissances de haute qualité\n';
    else if (score >= 70) report += '⚠️  BON - Quelques améliorations possibles\n';
    else if (score >= 50) report += '⚠️  MOYEN - Des corrections sont nécessaires\n';
    else report += '❌ INSUFFISANT - Des travaux importants sont requis\n';

    return report;
  }

  private generateCSVReport(): string {
    let csv = 'Type,Priorité,Fichier,Localisation,Message,Détails,Suggestion\n';
    
    this.result.errors.forEach(error => {
      csv += `Erreur,Critique,${error.file},${error.location},"${error.message}","${error.details || ''}","${error.suggestion || ''}"\n`;
    });
    
    this.result.warnings.forEach(warning => {
      csv += `Avertissement,Moyenne,${warning.file},${warning.location},"${warning.message}","${warning.details || ''}","${warning.suggestion || ''}"\n`;
    });
    
    return csv;
  }

  private generateActionReport(): string {
    let md = `# Plan d'Action - Audit Base de Connaissances AIPR\n\n`;
    md += `**Date:** ${new Date().toLocaleString('fr-FR')}\n`;
    md += `**Statut:** ${this.result.errors.length > 0 ? '❌ Actions requises' : '✅ Validé'}\n\n`;

    // Priorité 1: Erreurs critiques
    const criticalErrors = this.result.errors.filter(e => e.type === 'ERROR');
    if (criticalErrors.length > 0) {
      md += `## 🚨 Actions Critiques (${criticalErrors.length})\n\n`;
      md += `| Fichier | Localisation | Action | Responsable | Échéance |\n`;
      md += `|---------|-------------|--------|-------------|----------|\n`;
      
      criticalErrors.forEach(error => {
        md += `| ${error.file} | ${error.location} | Corriger: ${error.message} | | 48h |\n`;
      });
      md += '\n';
    }

    // Priorité 2: Avertissements
    if (this.result.warnings.length > 0) {
      md += `## ⚠️  Améliorations Recommandées (${this.result.warnings.length})\n\n`;
      md += `| Fichier | Localisation | Action | Priorité |\n`;
      md += `|---------|-------------|--------|----------|\n`;
      
      this.result.warnings.forEach(warning => {
        const priority = warning.category === 'BUSINESS_RULE' ? 'Haute' : 'Moyenne';
        md += `| ${warning.file} | ${warning.location} | ${warning.message} | ${priority} |\n`;
      });
      md += '\n';
    }

    // Résumé des actions
    md += `## 📊 Résumé des Actions\n\n`;
    md += `- **Actions critiques:** ${criticalErrors.length}\n`;
    md += `- **Améliorations:** ${this.result.warnings.length}\n`;
    md += `- **Score qualité:** ${Math.max(0, 100 - ((criticalErrors.length + this.result.warnings.length) * 2))}/100\n\n`;

    md += `## 📋 Checklist de Validation\n\n`;
    md += `- [ ] Toutes les erreurs critiques corrigées\n`;
    md += `- [ ] Avertissements prioritaires traités\n`;
    md += `- [ ] Base de connaissances mise à jour\n`;
    md += `- [ ] Tests de vérification exécutés\n`;
    md += `- [ ] Documentation mise à jour\n`;

    return md;
  }

  // Méthodes utilitaires
  private addError(category: AuditError['category'], file: string, message: string, details?: string, suggestion?: string): void {
    this.result.errors.push({
      type: 'ERROR',
      category,
      file,
      location: this.getLocationFromMessage(message),
      message,
      details,
      suggestion
    });
  }

  private addWarning(category: AuditError['category'], file: string, message: string, details?: string, suggestion?: string): void {
    this.result.warnings.push({
      type: 'WARNING',
      category,
      file,
      location: this.getLocationFromMessage(message),
      message,
      details,
      suggestion
    });
  }

  private getLocationFromMessage(message: string): string {
    // Extraire un ID ou une référence de la message
    const idMatch = message.match(/(?:pour|dans|:)\s*([A-Za-z0-9-]+)/);
    return idMatch ? idMatch[1] : 'Général';
  }

  private extractPricesFromRange(range: string): { min: number; max: number } | null {
    if (typeof range !== 'string') return null;
    const match = range.match(/(\d+)\s*à\s*(\d+)/);
    if (match) {
      return { min: parseInt(match[1]), max: parseInt(match[2]) };
    }
    return null;
  }

  private extractPrice(priceStr: string): number | null {
    if (typeof priceStr !== 'string') return null;
    const match = priceStr.match(/(\d+)/);
    return match ? parseInt(match[1]) : null;
  }

  private extractHours(duration: string): number | null {
    if (typeof duration !== 'string') return null;
    const match = duration.match(/(\d+)\s*(?:heures?|h)/i);
    return match ? parseInt(match[1]) : null;
  }

  private getAveragePrice(formationId: string): number | null {
    const tarif = this.tarifs.formations?.[formationId]?.inter;
    if (tarif?.moyenne_observee) {
      return this.extractPrice(tarif.moyenne_observee);
    }
    return null;
  }

  private isValidDate(dateStr: string): boolean {
    if (typeof dateStr !== 'string') return false;
    return /^\d{1,2}\s+\w+\s+\d{4}$/.test(dateStr) || 
           /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
  }
}

// Exécution du script
async function main() {
  console.log('🚀 Démarrage de l\'audit de la base de connaissances AIPR\n');
  
  const auditor = new KnowledgeBaseAuditor();
  const result = await auditor.runAudit();

  // Résumé final
  const totalIssues = result.errors.length + result.warnings.length;
  
  if (totalIssues === 0) {
    console.log('\n🎉 FÉLICITATIONS !');
    console.log('La base de connaissances est parfaitement cohérente.');
  } else {
    console.log(`\n📋 Résumé final:`);
    console.log(`   - ${result.errors.length} erreur(s) critique(s)`);
    console.log(`   - ${result.warnings.length} avertissement(s)`);
    console.log(`   - Score qualité: ${Math.max(0, 100 - (totalIssues * 2))}/100`);
    
    if (result.errors.length > 0) {
      console.log('\n🚨 Des corrections sont nécessaires avant la mise en production.');
    } else {
      console.log('\n✅ La base est fonctionnelle mais pourrait être améliorée.');
    }
  }

  process.exit(result.errors.length > 0 ? 1 : 0);
}

// Gestion des erreurs non capturées
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Erreur non gérée:', reason);
  process.exit(1);
});

// Gestion des erreurs de TypeScript
process.on('uncaughtException', (error) => {
  const errorMessage = error instanceof Error ? error.message : String(error);
  console.error('❌ Exception non capturée:', errorMessage);
  process.exit(1);
});

// Exécuter le script
if (require.main === module) {
  main().catch((error) => {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('❌ Erreur lors de l\'exécution:', errorMessage);
    process.exit(1);
  });
}

export { KnowledgeBaseAuditor };