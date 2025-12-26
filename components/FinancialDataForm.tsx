'use client';

import { useState } from 'react';
import { Company, REPORT_TYPES, ReportCode, FS_TYPES, FsDiv } from '@/types/financial';

interface FinancialDataFormProps {
  company: Company;
  onFetchData: (params: {
    corp_code: string;
    bsns_year: string;
    reprt_code: string;
    fs_div: FsDiv;
  }) => void;
  isLoading: boolean;
}

export default function FinancialDataForm({ company, onFetchData, isLoading }: FinancialDataFormProps) {
  const currentYear = new Date().getFullYear();
  const [bsnsYear, setBsnsYear] = useState(String(currentYear - 1));
  const [reprtCode, setReprtCode] = useState<ReportCode>('11011');
  const [fsDiv, setFsDiv] = useState<FsDiv>('CFS');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFetchData({
      corp_code: company.corp_code,
      bsns_year: bsnsYear,
      reprt_code: reprtCode,
      fs_div: fsDiv,
    });
  };

  // Generate year options from 2015 to current year
  const yearOptions = Array.from(
    { length: currentYear - 2015 + 1 },
    (_, i) => 2015 + i
  ).reverse();

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md border-2 border-gray-200">
      <h2 className="text-xl font-bold text-gray-900 mb-4">재무제표 조회</h2>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-2">
            사업연도
          </label>
          <select
            id="year"
            value={bsnsYear}
            onChange={(e) => setBsnsYear(e.target.value)}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
          >
            {yearOptions.map((year) => (
              <option key={year} value={year}>
                {year}년
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="report" className="block text-sm font-medium text-gray-700 mb-2">
            보고서 유형
          </label>
          <select
            id="report"
            value={reprtCode}
            onChange={(e) => setReprtCode(e.target.value as ReportCode)}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
          >
            {Object.entries(REPORT_TYPES).map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="fstype" className="block text-sm font-medium text-gray-700 mb-2">
            재무제표 구분
          </label>
          <select
            id="fstype"
            value={fsDiv}
            onChange={(e) => setFsDiv(e.target.value as FsDiv)}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
          >
            {Object.entries(FS_TYPES).map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              데이터 조회 중...
            </>
          ) : (
            '재무 데이터 조회'
          )}
        </button>
      </div>
    </form>
  );
}

