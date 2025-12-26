import Fuse from 'fuse.js';
import { Company } from '@/types/financial';

let companiesCache: Company[] | null = null;
let fuseInstance: Fuse<Company> | null = null;

export async function loadCompanies(): Promise<Company[]> {
  if (companiesCache) {
    return companiesCache;
  }

  try {
    const response = await fetch('/corp-data.json');
    if (!response.ok) {
      throw new Error('Failed to load company data');
    }
    const data: Company[] = await response.json();
    companiesCache = data;
    return data;
  } catch (error) {
    console.error('Error loading companies:', error);
    return [];
  }
}

export async function searchCompanies(query: string, limit: number = 10): Promise<Company[]> {
  if (!query || query.trim().length === 0) {
    return [];
  }

  const companies = await loadCompanies();

  if (!fuseInstance) {
    fuseInstance = new Fuse(companies, {
      keys: [
        { name: 'corp_name', weight: 2 },
        { name: 'corp_eng_name', weight: 1 },
        { name: 'stock_code', weight: 1.5 },
      ],
      threshold: 0.3,
      includeScore: true,
      minMatchCharLength: 1,
    });
  }

  const results = fuseInstance.search(query, { limit });
  return results.map(result => result.item);
}

export function formatCompanyDisplay(company: Company): string {
  const parts = [company.corp_name];
  if (company.stock_code) {
    parts.push(`(${company.stock_code})`);
  }
  return parts.join(' ');
}

