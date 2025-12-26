'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface RatioChartProps {
  debtRatio: number;
}

export default function RatioChart({ debtRatio }: RatioChartProps) {
  const data = [
    { name: '부채비율', value: Math.min(debtRatio, 100) },
    { name: '자본비율', value: Math.max(100 - Math.min(debtRatio, 100), 0) },
  ];

  const COLORS = ['#ef4444', '#10b981'];

  return (
    <div className="w-full">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">재무 비율</h3>
        <div className="mt-2 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">부채비율:</span>
            <span className="font-bold text-gray-900">{debtRatio.toFixed(2)}%</span>
          </div>
          <div className="text-sm text-gray-500">
            {debtRatio < 100 
              ? '✓ 양호한 재무구조 (부채 < 자본)' 
              : debtRatio < 200 
              ? '⚠ 주의 필요 (부채가 자본보다 많음)' 
              : '⚠ 높은 부채비율 (재무 위험 증가)'}
          </div>
        </div>
      </div>

      {debtRatio <= 200 && (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

