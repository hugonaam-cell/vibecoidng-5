'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TimeSeriesData } from '@/types/financial';
import { mergeTimeSeriesData } from '@/lib/chartDataProcessor';

interface BalanceSheetChartProps {
  assets: TimeSeriesData[];
  liabilities: TimeSeriesData[];
  equity: TimeSeriesData[];
}

export default function BalanceSheetChart({ assets, liabilities, equity }: BalanceSheetChartProps) {
  const data = mergeTimeSeriesData([assets, liabilities, equity]);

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
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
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
          <Bar dataKey="자산총계" fill="#3b82f6" name="자산총계" />
          <Bar dataKey="부채총계" fill="#ef4444" name="부채총계" />
          <Bar dataKey="자본총계" fill="#10b981" name="자본총계" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

