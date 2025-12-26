import * as fs from 'fs';
import * as path from 'path';
import { parseString } from 'xml2js';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

interface Company {
  corp_code: string;
  corp_name: string;
  corp_eng_name?: string;
  stock_code?: string;
  modify_date?: string;
}

const CORP_XML_PATH = process.argv[2] || path.join(__dirname, '../../corp.xml');
const OUTPUT_PATH = path.join(__dirname, '../public/corp-data.json');

async function parseCorpXml(): Promise<void> {
  try {
    console.log('Reading corp.xml file...');
    const xmlContent = fs.readFileSync(CORP_XML_PATH, 'utf-8');

    console.log('Parsing XML...');
    parseString(xmlContent, (err, result) => {
      if (err) {
        console.error('Error parsing XML:', err);
        process.exit(1);
      }

      const companies: Company[] = [];
      
      if (result.result && result.result.list) {
        result.result.list.forEach((item: any) => {
          const company: Company = {
            corp_code: item.corp_code?.[0] || '',
            corp_name: item.corp_name?.[0] || '',
            corp_eng_name: item.corp_eng_name?.[0] || '',
            stock_code: item.stock_code?.[0] || '',
            modify_date: item.modify_date?.[0] || '',
          };
          
          // Only add if corp_code and corp_name exist
          if (company.corp_code && company.corp_name) {
            companies.push(company);
          }
        });
      }

      console.log(`Parsed ${companies.length} companies`);

      // Write to JSON file
      const outputDir = path.dirname(OUTPUT_PATH);
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      fs.writeFileSync(OUTPUT_PATH, JSON.stringify(companies, null, 2), 'utf-8');
      console.log(`Successfully wrote corp-data.json to ${OUTPUT_PATH}`);
      console.log(`Total companies: ${companies.length}`);
    });
  } catch (error) {
    console.error('Error processing corp.xml:', error);
    process.exit(1);
  }
}

parseCorpXml();

