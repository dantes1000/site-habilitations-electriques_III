import axios from 'axios';
import cheerio from 'cheerio';
import * as fs from 'fs';
import * as path from 'path';

interface FAQItem {
  question: string;
  answer: string;
}

interface Competitor {
  name: string;
  url: string;
}

async function scrapeCompetitorFAQs(): Promise<void> {
  const competitors: Competitor[] = [
    { name: 'Competitor1', url: 'https://competitor1.com/faq' },
    { name: 'Competitor2', url: 'https://competitor2.com/questions' }
  ];
  
  for (const competitor of competitors) {
    try {
      const response = await axios.get(competitor.url);
      const $ = cheerio.load(response.data);
      
      const faqs: FAQItem[] = [];
      
      // Adaptez le sélecteur selon le site
      $('.faq-item').each((index: number, element: cheerio.Element) => {
        const question = $(element).find('.question').text().trim();
        const answer = $(element).find('.answer').text().trim();
        
        if (question && answer) {
          faqs.push({ question, answer });
        }
      });
      
      // Sauvegardez
      const outputPath = `src/lib/knowledge/sources/web/${competitor.name}.json`;
      fs.mkdirSync(path.dirname(outputPath), { recursive: true });
      fs.writeFileSync(outputPath, JSON.stringify(faqs, null, 2));
      
      console.log(`✅ Scraped ${faqs.length} FAQs from ${competitor.name}`);
    } catch (error) {
      console.error(`❌ Error scraping ${competitor.name}:`, error);
    }
  }
}

// Exécution du script
scrapeCompetitorFAQs().catch(console.error);