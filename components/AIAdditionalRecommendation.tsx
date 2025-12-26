'use client';

import { useState } from 'react';
import { Company, FinancialDataItem } from '@/types/financial';

interface AIAdditionalRecommendationProps {
  companyA: {
    company: Company;
    financialData: FinancialDataItem[];
  };
  companyB: {
    company: Company;
    financialData: FinancialDataItem[];
  };
  analysisResult: string;
}

export default function AIAdditionalRecommendation({ companyA, companyB, analysisResult }: AIAdditionalRecommendationProps) {
  const [recommendation, setRecommendation] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleGetAdditionalRecommendation = async () => {
    setIsLoading(true);
    setError('');
    setRecommendation('');

    try {
      const response = await fetch('/api/additional-recommendation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          companyA: {
            name: companyA.company.corp_name,
            financialData: companyA.financialData,
          },
          companyB: {
            name: companyB.company.corp_name,
            financialData: companyB.financialData,
          },
          analysisResult,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '추가 추천 요청 실패');
      }

      setRecommendation(data.recommendation);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '추가 추천 중 오류가 발생했습니다.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-teal-50 p-6 rounded-lg shadow-md border-2 border-green-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 flex items-center">
            <span className="text-2xl mr-2">➕</span>
            AI 추가 추천
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            포트폴리오 다각화를 위한 제3의 회사 추천
          </p>
        </div>
        <button
          onClick={handleGetAdditionalRecommendation}
          disabled={isLoading}
          className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-medium py-3 px-6 rounded-lg transition-all flex items-center shadow-lg"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              찾는 중...
            </>
          ) : (
            <>
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              다른 회사도 추천받기
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border-2 border-red-200 rounded-lg">
          <div className="flex items-start">
            <svg className="w-5 h-5 text-red-500 mt-0.5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <div className="text-red-700">{error}</div>
          </div>
        </div>
      )}

      {recommendation && (
        <div className="prose prose-sm max-w-none">
          <div 
            className="p-6 bg-white rounded-lg border-2 border-green-200 shadow-inner"
            dangerouslySetInnerHTML={{ 
              __html: recommendation
                .replace(/\*\*(.*?)\*\*/g, '<strong class="text-green-900">$1</strong>')
                .replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold mt-4 mb-2 text-green-900">$1</h3>')
                .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mt-6 mb-3 text-green-900">$1</h2>')
                .replace(/^- (.*$)/gim, '<li class="ml-4 text-gray-700">$1</li>')
                .replace(/\n\n/g, '</p><p class="mt-2 text-gray-800">')
                .replace(/^(?!<[h|l])/gm, '<p class="text-gray-800">')
                .replace(/(?<![>])$/gm, '</p>')
            }}
          />
        </div>
      )}

      {!recommendation && !isLoading && !error && (
        <div className="text-center py-12 text-gray-500">
          <svg className="w-20 h-20 mx-auto mb-4 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <p className="text-lg font-medium">포트폴리오 다각화를 위한 추가 추천을 받아보세요</p>
          <p className="text-sm mt-2">AI가 두 회사와 시너지를 낼 수 있는 다른 회사를 추천합니다</p>
        </div>
      )}
    </div>
  );
}

