'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { InvestorMetrics } from '@/types/financial';

interface ComparisonChartProps {
  companyAName: string;
  companyBName: string;
  metricsA: InvestorMetrics;
  metricsB: InvestorMetrics;
}

export default function ComparisonChart({ companyAName, companyBName, metricsA, metricsB }: ComparisonChartProps) {
  // 수익성 비교 데이터
  const profitabilityData = [
    {
      metric: 'ROE',
      [companyAName]: metricsA.roe,
      [companyBName]: metricsB.roe,
    },
    {
      metric: 'ROA',
      [companyAName]: metricsA.roa,
      [companyBName]: metricsB.roa,
    },
    {
      metric: '영업이익률',
      [companyAName]: metricsA.operatingMargin,
      [companyBName]: metricsB.operatingMargin,
    },
    {
      metric: '순이익률',
      [companyAName]: metricsA.netMargin,
      [companyBName]: metricsB.netMargin,
    },
  ];

  // 성장성 비교 데이터
  const growthData = [
    {
      metric: '매출 성장률',
      [companyAName]: metricsA.revenueGrowth,
      [companyBName]: metricsB.revenueGrowth,
    },
    {
      metric: '영업이익 성장률',
      [companyAName]: metricsA.operatingProfitGrowth,
      [companyBName]: metricsB.operatingProfitGrowth,
    },
    {
      metric: '순이익 성장률',
      [companyAName]: metricsA.netIncomeGrowth,
      [companyBName]: metricsB.netIncomeGrowth,
    },
  ];

  // 레이더 차트용 종합 비교 데이터 (0-100 스케일)
  const radarData = [
    {
      subject: '수익성',
      [companyAName]: Math.min(Math.max((metricsA.roe / 20) * 100, 0), 100),
      [companyBName]: Math.min(Math.max((metricsB.roe / 20) * 100, 0), 100),
    },
    {
      subject: '성장성',
      [companyAName]: Math.min(Math.max(metricsA.revenueGrowth, 0), 100),
      [companyBName]: Math.min(Math.max(metricsB.revenueGrowth, 0), 100),
    },
    {
      subject: '안정성',
      [companyAName]: Math.max(100 - (metricsA.debtRatio / 2), 0),
      [companyBName]: Math.max(100 - (metricsB.debtRatio / 2), 0),
    },
    {
      subject: '효율성',
      [companyAName]: Math.min(Math.max(metricsA.operatingMargin * 5, 0), 100),
      [companyBName]: Math.min(Math.max(metricsB.operatingMargin * 5, 0), 100),
    },
  ];

  return (
    <div className="space-y-8">
      {/* 레이더 차트 - 종합 비교 */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">🎯 종합 비교</h3>
        <p className="text-gray-600 mb-4">네 가지 핵심 지표로 두 회사를 비교합니다</p>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar name={companyAName} dataKey={companyAName} stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
              <Radar name={companyBName} dataKey={companyBName} stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
              <Legend />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 수익성 비교 */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">📊 수익성 지표 비교</h3>
        <p className="text-gray-600 mb-4">투자 수익률과 이익률을 비교합니다</p>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={profitabilityData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="metric" />
              <YAxis label={{ value: '%', angle: -90, position: 'insideLeft' }} />
              <Tooltip
                formatter={(value: number | string | undefined) => {
                  if (value === undefined) return '0%';
                  const num = typeof value === 'number' ? value : parseFloat(String(value));
                  return `${num.toFixed(2)}%`;
                }}
              />
              <Legend />
              <Bar dataKey={companyAName} fill="#3b82f6" />
              <Bar dataKey={companyBName} fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 성장성 비교 */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">🚀 성장성 지표 비교</h3>
        <p className="text-gray-600 mb-4">전년 대비 성장률을 비교합니다</p>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={growthData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="metric" />
              <YAxis label={{ value: '%', angle: -90, position: 'insideLeft' }} />
              <Tooltip
                formatter={(value: number | string | undefined) => {
                  if (value === undefined) return '0%';
                  const num = typeof value === 'number' ? value : parseFloat(String(value));
                  return `${num > 0 ? '+' : ''}${num.toFixed(2)}%`;
                }}
              />
              <Legend />
              <Bar dataKey={companyAName} fill="#3b82f6" />
              <Bar dataKey={companyBName} fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 핵심 지표 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 회사 A */}
        <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
          <h4 className="text-lg font-bold text-blue-900 mb-4">{companyAName}</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-700">ROE (자기자본이익률):</span>
              <span className="font-bold text-blue-900">{metricsA.roe.toFixed(2)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">ROA (총자산이익률):</span>
              <span className="font-bold text-blue-900">{metricsA.roa.toFixed(2)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">영업이익률:</span>
              <span className="font-bold text-blue-900">{metricsA.operatingMargin.toFixed(2)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">부채비율:</span>
              <span className="font-bold text-blue-900">{metricsA.debtRatio.toFixed(2)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">매출 성장률:</span>
              <span className={`font-bold ${metricsA.revenueGrowth >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                {metricsA.revenueGrowth >= 0 ? '+' : ''}{metricsA.revenueGrowth.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>

        {/* 회사 B */}
        <div className="bg-red-50 p-6 rounded-lg border-2 border-red-200">
          <h4 className="text-lg font-bold text-red-900 mb-4">{companyBName}</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-700">ROE (자기자본이익률):</span>
              <span className="font-bold text-red-900">{metricsB.roe.toFixed(2)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">ROA (총자산이익률):</span>
              <span className="font-bold text-red-900">{metricsB.roa.toFixed(2)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">영업이익률:</span>
              <span className="font-bold text-red-900">{metricsB.operatingMargin.toFixed(2)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">부채비율:</span>
              <span className="font-bold text-red-900">{metricsB.debtRatio.toFixed(2)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">매출 성장률:</span>
              <span className={`font-bold ${metricsB.revenueGrowth >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                {metricsB.revenueGrowth >= 0 ? '+' : ''}{metricsB.revenueGrowth.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 해석 가이드 */}
      <div className="bg-gray-50 p-6 rounded-lg border-2 border-gray-200">
        <h4 className="text-lg font-bold text-gray-900 mb-4">📖 지표 해석 가이드</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="font-semibold text-gray-800 mb-2">수익성 지표</div>
            <ul className="space-y-1 text-gray-600">
              <li>• ROE: 15% 이상 우수</li>
              <li>• ROA: 5% 이상 양호</li>
              <li>• 영업이익률: 업종별 차이</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-gray-800 mb-2">안정성 지표</div>
            <ul className="space-y-1 text-gray-600">
              <li>• 부채비율: 100% 미만 양호</li>
              <li>• 자기자본비율: 50% 이상 우수</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

