'use client';

import { useState, useEffect } from 'react';
import { Portfolio } from '@/types';
import { formatCurrency } from '@/lib/calculations';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

interface Props {
  portfolio: Portfolio;
}

export default function PortfolioChart({ portfolio }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stockValue = portfolio.assets.filter(a => a.type === 'stock').reduce((sum, a) => sum + a.value, 0);
  const bondValue = portfolio.assets.filter(a => a.type === 'bond').reduce((sum, a) => sum + a.value, 0);

  const data = [
    { name: 'Stocks', value: stockValue, color: '#71717a' },
    { name: 'Bonds', value: bondValue, color: '#3f3f46' },
  ];

  return (
    <div className="bg-zinc-900/30 border border-zinc-800 rounded-lg p-5">
      <h2 className="font-mono text-sm font-medium text-zinc-100 uppercase tracking-wider mb-4">
        Allocation
      </h2>
      
      <div className="h-40 flex items-center justify-center">
        {!mounted ? (
          <div className="w-32 h-32 bg-zinc-800/30 rounded-full animate-pulse" />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={65}
                paddingAngle={2}
                dataKey="value"
                stroke="#09090b"
                strokeWidth={2}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#18181b',
                  border: '1px solid #27272a',
                  borderRadius: '6px',
                  fontSize: '11px'
                }}
                formatter={(value: number) => formatCurrency(value)}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="flex justify-center gap-6 mt-2">
        {data.map(item => (
          <div key={item.name} className="flex items-center gap-2">
            <div 
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs text-zinc-400">{item.name}</span>
            <span className="text-xs font-mono text-zinc-500">
              {((item.value / portfolio.portfolioValue) * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
