'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TimeSeriesData } from '@/types/financial';
import { mergeTimeSeriesData } from '@/lib/chartDataProcessor';

interface IncomeStatementChartProps {
  revenue: TimeSeriesData[];
  operatingProfit: TimeSeriesData[];
  netIncome: TimeSeriesData[];
}

export default function IncomeStatementChart({ revenue, operatingProfit, netIncome }: IncomeStatementChartProps) {
  const data = mergeTimeSeriesData([revenue, operatingProfit, netIncome]);

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        데이터가 없습니다
      </div>
    );
  }

  return (
    <div className="w-full h-96">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="period" />
          <YAxis label={{ value: '억원', angle: -90, position: 'insideLeft' }} />
          <Tooltip
            formatter={(value: number | string | undefined) => {
              if (value === undefined) return '0억원';
              const num = typeof value === 'number' ? value : parseFloat(String(value));
              return `${num.toLocaleString()}억원`;
            }}
            contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', border: '1px solid #ccc' }}
          />
          <Legend />
          <Line type="monotone" dataKey="매출액" stroke="#3b82f6" strokeWidth={2} name="매출액" />
          <Line type="monotone" dataKey="영업이익" stroke="#10b981" strokeWidth={2} name="영업이익" />
          <Line type="monotone" dataKey="당기순이익" stroke="#f59e0b" strokeWidth={2} name="당기순이익" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

