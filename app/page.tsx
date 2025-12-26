'use client';

import { useState } from 'react';
import CompanySearch from '@/components/CompanySearch';
import FinancialDataForm from '@/components/FinancialDataForm';
import BalanceSheetChart from '@/components/charts/BalanceSheetChart';
import IncomeStatementChart from '@/components/charts/IncomeStatementChart';
import RatioChart from '@/components/charts/RatioChart';
import ComparisonChart from '@/components/charts/ComparisonChart';
import AIAnalysis from '@/components/AIAnalysis';
import AIInvestmentRecommendation from '@/components/AIInvestmentRecommendation';
import AIAdditionalRecommendation from '@/components/AIAdditionalRecommendation';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import ErrorMessage from '@/components/ui/ErrorMessage';
import { Company, FinancialDataItem, FsDiv, REPORT_TYPES } from '@/types/financial';
import { processFinancialData, calculateInvestorMetrics } from '@/lib/chartDataProcessor';
import { getUserFriendlyErrorMessage } from '@/lib/errorHandling';

export default function Home() {
  // Mode selection
  const [comparisonMode, setComparisonMode] = useState(false);

  // Single company mode state
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [financialData, setFinancialData] = useState<FinancialDataItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [currentParams, setCurrentParams] = useState<{
    year: string;
    reportType: string;
    fsDiv: FsDiv;
  } | null>(null);

  // Comparison mode state
  const [companyA, setCompanyA] = useState<Company | null>(null);
  const [financialDataA, setFinancialDataA] = useState<FinancialDataItem[]>([]);
  const [isLoadingA, setIsLoadingA] = useState(false);
  const [errorA, setErrorA] = useState<string>('');
  const [paramsA, setParamsA] = useState<{
    year: string;
    reportType: string;
    fsDiv: FsDiv;
  } | null>(null);

  const [companyB, setCompanyB] = useState<Company | null>(null);
  const [financialDataB, setFinancialDataB] = useState<FinancialDataItem[]>([]);
  const [isLoadingB, setIsLoadingB] = useState(false);
  const [errorB, setErrorB] = useState<string>('');
  const [paramsB, setParamsB] = useState<{
    year: string;
    reportType: string;
    fsDiv: FsDiv;
  } | null>(null);

  const [investmentRecommendation, setInvestmentRecommendation] = useState<string>('');

  const handleFetchData = async (params: {
    corp_code: string;
    bsns_year: string;
    reprt_code: string;
    fs_div: FsDiv;
  }) => {
    setIsLoading(true);
    setError('');
    setFinancialData([]);

    try {
      const response = await fetch(
        `/api/financial-data?corp_code=${params.corp_code}&bsns_year=${params.bsns_year}&reprt_code=${params.reprt_code}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '데이터 조회 실패');
      }

      if (data.status !== '000') {
        throw new Error(data.message || '데이터 조회 실패');
      }

      if (!data.list || data.list.length === 0) {
        throw new Error('조회된 데이터가 없습니다.');
      }

      setFinancialData(data.list);
      setCurrentParams({
        year: params.bsns_year,
        reportType: REPORT_TYPES[params.reprt_code as keyof typeof REPORT_TYPES],
        fsDiv: params.fs_div,
      });
    } catch (err) {
      const errorMessage = getUserFriendlyErrorMessage(err);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFetchDataA = async (params: {
    corp_code: string;
    bsns_year: string;
    reprt_code: string;
    fs_div: FsDiv;
  }) => {
    setIsLoadingA(true);
    setErrorA('');
    setFinancialDataA([]);

    try {
      const response = await fetch(
        `/api/financial-data?corp_code=${params.corp_code}&bsns_year=${params.bsns_year}&reprt_code=${params.reprt_code}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '데이터 조회 실패');
      }

      if (data.status !== '000') {
        throw new Error(data.message || '데이터 조회 실패');
      }

      if (!data.list || data.list.length === 0) {
        throw new Error('조회된 데이터가 없습니다.');
      }

      setFinancialDataA(data.list);
      setParamsA({
        year: params.bsns_year,
        reportType: REPORT_TYPES[params.reprt_code as keyof typeof REPORT_TYPES],
        fsDiv: params.fs_div,
      });
    } catch (err) {
      const errorMessage = getUserFriendlyErrorMessage(err);
      setErrorA(errorMessage);
    } finally {
      setIsLoadingA(false);
    }
  };

  const handleFetchDataB = async (params: {
    corp_code: string;
    bsns_year: string;
    reprt_code: string;
    fs_div: FsDiv;
  }) => {
    setIsLoadingB(true);
    setErrorB('');
    setFinancialDataB([]);

    try {
      const response = await fetch(
        `/api/financial-data?corp_code=${params.corp_code}&bsns_year=${params.bsns_year}&reprt_code=${params.reprt_code}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '데이터 조회 실패');
      }

      if (data.status !== '000') {
        throw new Error(data.message || '데이터 조회 실패');
      }

      if (!data.list || data.list.length === 0) {
        throw new Error('조회된 데이터가 없습니다.');
      }

      setFinancialDataB(data.list);
      setParamsB({
        year: params.bsns_year,
        reportType: REPORT_TYPES[params.reprt_code as keyof typeof REPORT_TYPES],
        fsDiv: params.fs_div,
      });
    } catch (err) {
      const errorMessage = getUserFriendlyErrorMessage(err);
      setErrorB(errorMessage);
    } finally {
      setIsLoadingB(false);
    }
  };

  const processedData = financialData.length > 0 && currentParams
    ? processFinancialData(financialData, currentParams.fsDiv)
    : null;

  const metricsA = financialDataA.length > 0 && paramsA
    ? calculateInvestorMetrics(financialDataA, paramsA.fsDiv)
    : null;

  const metricsB = financialDataB.length > 0 && paramsB
    ? calculateInvestorMetrics(financialDataB, paramsB.fsDiv)
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            📊 재무 데이터 시각화 분석 서비스
          </h1>
          <p className="text-lg text-gray-600">
            누구나 쉽게 이해할 수 있는 기업 재무제표 분석
          </p>

          {/* Mode Toggle */}
          <div className="mt-6 flex justify-center gap-4">
            <button
              onClick={() => setComparisonMode(false)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                !comparisonMode
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              단일 회사 분석
            </button>
            <button
              onClick={() => setComparisonMode(true)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                comparisonMode
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              🆚 두 회사 비교
            </button>
          </div>
        </header>

        {/* Comparison Mode */}
        {comparisonMode ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Company A */}
              <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
                <h3 className="text-xl font-bold text-blue-900 mb-4">회사 A</h3>
                <CompanySearch
                  onSelectCompany={setCompanyA}
                  selectedCompany={companyA}
                />
                {companyA && (
                  <div className="mt-4">
                    <FinancialDataForm
                      company={companyA}
                      onFetchData={handleFetchDataA}
                      isLoading={isLoadingA}
                    />
                  </div>
                )}
                {isLoadingA && (
                  <div className="mt-4">
                    <LoadingSkeleton />
                  </div>
                )}
                {errorA && (
                  <div className="mt-4">
                    <ErrorMessage message={errorA} />
                  </div>
                )}
              </div>

              {/* Company B */}
              <div className="bg-red-50 p-6 rounded-lg border-2 border-red-200">
                <h3 className="text-xl font-bold text-red-900 mb-4">회사 B</h3>
                <CompanySearch
                  onSelectCompany={setCompanyB}
                  selectedCompany={companyB}
                />
                {companyB && (
                  <div className="mt-4">
                    <FinancialDataForm
                      company={companyB}
                      onFetchData={handleFetchDataB}
                      isLoading={isLoadingB}
                    />
                  </div>
                )}
                {isLoadingB && (
                  <div className="mt-4">
                    <LoadingSkeleton />
                  </div>
                )}
                {errorB && (
                  <div className="mt-4">
                    <ErrorMessage message={errorB} />
                  </div>
                )}
              </div>
            </div>

            {/* Comparison Charts */}
            {metricsA && metricsB && companyA && companyB && (
              <>
                <div className="bg-white p-6 rounded-lg shadow-md border-2 border-gray-200">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">비교 분석</h2>
                  <ComparisonChart
                    companyAName={companyA.corp_name}
                    companyBName={companyB.corp_name}
                    metricsA={metricsA}
                    metricsB={metricsB}
                  />
                </div>

                {/* AI Investment Recommendation */}
                {paramsA && paramsB && (
                  <AIInvestmentRecommendation
                    companyA={{
                      company: companyA,
                      financialData: financialDataA,
                      year: paramsA.year,
                      reportType: paramsA.reportType,
                    }}
                    companyB={{
                      company: companyB,
                      financialData: financialDataB,
                      year: paramsB.year,
                      reportType: paramsB.reportType,
                    }}
                    onRecommendationComplete={setInvestmentRecommendation}
                  />
                )}

                {/* AI Additional Recommendation */}
                {investmentRecommendation && (
                  <AIAdditionalRecommendation
                    companyA={{
                      company: companyA,
                      financialData: financialDataA,
                    }}
                    companyB={{
                      company: companyB,
                      financialData: financialDataB,
                    }}
                    analysisResult={investmentRecommendation}
                  />
                )}
              </>
            )}
          </div>
        ) : (
          /* Single Company Mode */
          <div>
            {/* Company Search */}
            <div className="mb-8">
              <CompanySearch
                onSelectCompany={setSelectedCompany}
                selectedCompany={selectedCompany}
              />
            </div>

            {/* Financial Data Form */}
            {selectedCompany && (
              <div className="mb-8">
                <FinancialDataForm
                  company={selectedCompany}
                  onFetchData={handleFetchData}
                  isLoading={isLoading}
                />
              </div>
            )}

            {/* Loading State */}
            {isLoading && (
              <div className="mb-8">
                <LoadingSkeleton />
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="mb-8">
                <ErrorMessage
                  message={error}
                  onRetry={() => {
                    if (selectedCompany && currentParams) {
                      handleFetchData({
                        corp_code: selectedCompany.corp_code,
                        bsns_year: currentParams.year,
                        reprt_code: Object.keys(REPORT_TYPES).find(
                          key => REPORT_TYPES[key as keyof typeof REPORT_TYPES] === currentParams.reportType
                        ) || '11011',
                        fs_div: currentParams.fsDiv,
                      });
                    }
                  }}
                />
              </div>
            )}

            {/* Charts and Analysis */}
            {processedData && !isLoading && (
              <div className="space-y-8">
                {/* Balance Sheet Chart */}
                <div className="bg-white p-6 rounded-lg shadow-md border-2 border-gray-200">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">재무상태표</h2>
                  <p className="text-gray-600 mb-4">자산, 부채, 자본의 변화 추이</p>
                  <BalanceSheetChart
                    assets={processedData.balanceSheet.assets}
                    liabilities={processedData.balanceSheet.liabilities}
                    equity={processedData.balanceSheet.equity}
                  />
                </div>

                {/* Income Statement Chart */}
                <div className="bg-white p-6 rounded-lg shadow-md border-2 border-gray-200">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">손익계산서</h2>
                  <p className="text-gray-600 mb-4">매출액, 영업이익, 당기순이익 추이</p>
                  <IncomeStatementChart
                    revenue={processedData.incomeStatement.revenue}
                    operatingProfit={processedData.incomeStatement.operatingProfit}
                    netIncome={processedData.incomeStatement.netIncome}
                  />
                </div>

                {/* Financial Ratios */}
                <div className="bg-white p-6 rounded-lg shadow-md border-2 border-gray-200">
                  <RatioChart debtRatio={processedData.ratios.debtRatio} />
                </div>

                {/* AI Analysis */}
                {selectedCompany && currentParams && (
                  <AIAnalysis
                    companyName={selectedCompany.corp_name}
                    financialData={financialData}
                    year={currentParams.year}
                    reportType={currentParams.reportType}
                  />
                )}
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-600 text-sm">
          <p>데이터 출처: 금융감독원 전자공시시스템 (DART)</p>
          <p className="mt-1">AI 분석: Google Gemini</p>
          <p className="mt-2 text-xs text-gray-500">
            ⚠️ 본 서비스는 교육 목적이며, 실제 투자 결정은 투자자 본인의 책임입니다.
          </p>
        </footer>
      </div>
    </div>
  );
}
