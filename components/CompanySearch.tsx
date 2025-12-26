'use client';

import { useState, useEffect, useRef } from 'react';
import { Company } from '@/types/financial';
import { searchCompanies, formatCompanyDisplay } from '@/lib/corpData';

interface CompanySearchProps {
  onSelectCompany: (company: Company) => void;
  selectedCompany: Company | null;
}

export default function CompanySearch({ onSelectCompany, selectedCompany }: CompanySearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Company[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const searchDebounced = async () => {
      if (query.trim().length < 1) {
        setResults([]);
        setIsOpen(false);
        return;
      }

      setIsLoading(true);
      try {
        const companies = await searchCompanies(query, 10);
        setResults(companies);
        setIsOpen(companies.length > 0);
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    const timeoutId = setTimeout(searchDebounced, 300);
    return () => clearTimeout(timeoutId);
  }, [query]);

  const handleSelectCompany = (company: Company) => {
    onSelectCompany(company);
    setQuery(formatCompanyDisplay(company));
    setIsOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    if (selectedCompany) {
      onSelectCompany(null as any);
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => results.length > 0 && setIsOpen(true)}
          placeholder="회사명 또는 종목코드를 입력하세요 (예: 삼성전자, 005930)"
          className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
        />
        {isLoading && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute z-10 w-full mt-2 bg-white border-2 border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto">
          {results.map((company) => (
            <button
              key={company.corp_code}
              onClick={() => handleSelectCompany(company)}
              className="w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-b-0"
            >
              <div className="font-medium text-gray-900">{company.corp_name}</div>
              <div className="text-sm text-gray-600 mt-1">
                {company.stock_code && <span className="mr-3">종목코드: {company.stock_code}</span>}
                <span className="text-gray-400">고유번호: {company.corp_code}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {selectedCompany && (
        <div className="mt-4 p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-bold text-gray-900">{selectedCompany.corp_name}</h3>
              <div className="mt-2 space-y-1 text-sm text-gray-600">
                {selectedCompany.stock_code && (
                  <div>종목코드: <span className="font-mono">{selectedCompany.stock_code}</span></div>
                )}
                <div>고유번호: <span className="font-mono">{selectedCompany.corp_code}</span></div>
                {selectedCompany.corp_eng_name && (
                  <div className="text-gray-500">{selectedCompany.corp_eng_name}</div>
                )}
              </div>
            </div>
            <button
              onClick={() => {
                onSelectCompany(null as any);
                setQuery('');
              }}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

