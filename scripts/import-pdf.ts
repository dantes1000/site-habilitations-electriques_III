import * as fs from 'fs';
import * as path from 'path';

// Utilisez require pour pdf-parse car c'est un module CommonJS
const pdfParse = require('pdf-parse');

async function extractTextFromPDF(filePath: string): Promise<string> {
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdfParse(dataBuffer);
  return data.text;
}

interface StructuredPDFData {
  source: string;
  domain: string;
  content: string;
  metadata: {
    pages: number;
    size: number;
    extractedAt: string;
  };
}

async function processPDFDirectory(pdfDir: string, outputDir: string): Promise<void> {
  const files = fs.readdirSync(pdfDir);
  
  for (const file of files) {
    if (file.endsWith('.pdf')) {
      const filePath = path.join(pdfDir, file);
      
      try {
        const text = await extractTextFromPDF(filePath);
        
        // Structurez le texte extrait
        const structuredData: StructuredPDFData = {
          source: file,
          domain: path.basename(pdfDir),
          content: text,
          metadata: {
            pages: text.split('\f').length,
            size: fs.statSync(filePath).size,
            extractedAt: new Date().toISOString()
          }
        };
        
        // Sauvegardez dans processed/
        fs.mkdirSync(outputDir, { recursive: true });
        const outputFile = path.join(outputDir, `${file.replace('.pdf', '.json')}`);
        fs.writeFileSync(outputFile, JSON.stringify(structuredData, null, 2));
        
        console.log(`✅ Processed: ${file}`);
      } catch (error) {
        console.error(`❌ Error processing ${file}:`, error);
      }
    }
  }
}

// Exemple d'utilisation
// processPDFDirectory('src/lib/knowledge/sources/pdf/electrique', 'src/lib/knowledge/processed/electrique')
//   .then(() => console.log('PDF processing complete'))
//   .catch(console.error);