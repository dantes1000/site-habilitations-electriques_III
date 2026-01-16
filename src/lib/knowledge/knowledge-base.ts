// src/lib/knowledge/knowledge-base.ts
import formationsData from '../../../data/formations-config.ts';
import faqData from '../../../data/faq-techniques.txt?raw';
import pdfContents from '../../../data/pdf-contents.json';
export interface Formation {
  id: string;
  name: string;
  fullName: string;
  level: string;
  duration: string;
  durationDays: number;
  price: number;
  recyclingPrice: number;
  description: string;
  target: string;
  prerequisites: string[];
}
export interface FAQ {
  question: string;
  answer: string;
  keywords: string[];
}
export class KnowledgeBase {
  private formations: Formation[];
  private faqs: FAQ[];
  private pdfs: any[];
  constructor() {
    // Charger les données
    this.formations = Object.values(formationsData.FORMATIONS);
    this.faqs = this.parseFAQs(faqData);
    this.pdfs = pdfContents || [];
  }
  private parseFAQs(faqText: string): FAQ[] {
    const lines = faqText.split('\n');
    const faqs: FAQ[] = [];
    let currentQ = '';
    let currentA = '';
    let inAnswer = false;
    for (const line of lines) {
      if (line.startsWith('Q:')) {
        if (currentQ && currentA) {
          faqs.push({
            question: currentQ.replace('Q:', '').trim(),
            answer: currentA.trim(),
            keywords: this.extractKeywords(currentQ + currentA)
          });
        }
        currentQ = line;
        currentA = '';
        inAnswer = false;
      } else if (line.startsWith('R:')) {
        currentA = line.replace('R:', '').trim();
        inAnswer = true;
      } else if (inAnswer && line.trim()) {
        currentA += ' ' + line.trim();
      }
    }
    // Ajouter le dernier
    if (currentQ && currentA) {
      faqs.push({
        question: currentQ.replace('Q:', '').trim(),
        answer: currentA.trim(),
        keywords: this.extractKeywords(currentQ + currentA)
      });
    }
    return faqs;
  }
  private extractKeywords(text: string): string[] {
    const keywords = new Set<string>();
    const commonKeywords = [
      'B0', 'H0V', 'BS', 'BE', 'B1', 'B2', 'BR', 'BC', 'H1', 'H2', 'HC',
      'habilitation', 'électrique', 'formation', 'sécurité', 'norme',
      'NF C18-510', 'durée', 'validité', 'recyclage', 'prix', 'tarif',
      'non électricien', 'personnel', 'travaux', 'BT', 'HT'
    ];
    const lowerText = text.toLowerCase();
    commonKeywords.forEach(keyword => {
      if (lowerText.includes(keyword.toLowerCase())) {
        keywords.add(keyword);
      }
    });
    return Array.from(keywords);
  }
  async getRelevantContext(question: string): Promise<string> {
    const lowerQuestion = question.toLowerCase();
    let context = '';
    // 1. Chercher dans les FAQ
    const relevantFAQs = this.faqs.filter(faq => {
      const questionText = faq.question.toLowerCase();
      const answerText = faq.answer.toLowerCase();
      return questionText.includes(lowerQuestion) || 
             answerText.includes(lowerQuestion) ||
             faq.keywords.some(kw => lowerQuestion.includes(kw.toLowerCase()));
    });
    if (relevantFAQs.length > 0) {
      context += 'FAQ PERTINENTES :\n';
      relevantFAQs.forEach(faq => {
        context += `Q: ${faq.question}\nR: ${faq.answer}\n\n`;
      });
    }
    // 2. Chercher dans les formations
    const relevantFormations = this.formations.filter(formation => {
      const searchText = `${formation.name} ${formation.fullName} ${formation.description} ${formation.target}`.toLowerCase();
      return searchText.includes(lowerQuestion) ||
             formation.id.toLowerCase().includes(lowerQuestion);
    });
    if (relevantFormations.length > 0) {
      context += 'FORMATIONS PERTINENTES :\n';
      relevantFormations.forEach(formation => {
        context += `${formation.fullName} (${formation.id})
Niveau : ${formation.level}
Durée : ${formation.duration}
Public : ${formation.target}
Description : ${formation.description}
Prérequis : ${formation.prerequisites.join(', ')}
Tarif : ${formation.price}€ HT (recyclage : ${formation.recyclingPrice}€ HT)
`;
      });
    }
    // 3. Chercher dans les PDFs (simplifié)
    const relevantPDFs = this.pdfs.filter(pdf => {
      const content = pdf.content.toLowerCase();
      return content.includes(lowerQuestion);
    }).slice(0, 2); // Limiter à 2 PDFs
    if (relevantPDFs.length > 0) {
      context += 'DOCUMENTS TECHNIQUES :\n';
      relevantPDFs.forEach(pdf => {
        const snippet = pdf.content.substring(0, 500) + '...';
        context += `Document : ${pdf.fileName}\nExtrait : ${snippet}\n\n`;
      });
    }
    return context || 'Aucune information spécifique trouvée dans la base de connaissances.';
  }
  async getAllFormations(): Promise<Formation[]> {
    return this.formations;
  }
  async getFormationById(id: string): Promise<Formation | undefined> {
    return this.formations.find(f => f.id === id);
  }
  async searchFormations(query: string): Promise<Formation[]> {
    const lowerQuery = query.toLowerCase();
    return this.formations.filter(formation => {
      const searchable = `
        ${formation.id}
        ${formation.name}
        ${formation.fullName}
        ${formation.level}
        ${formation.description}
        ${formation.target}
      `.toLowerCase();
      return searchable.includes(lowerQuery);
    });
  }
}
