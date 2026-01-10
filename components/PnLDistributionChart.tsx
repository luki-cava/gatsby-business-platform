'use client';

import { useState, useEffect } from 'react';
import { Distribution } from '@/types';
import { formatCurrency } from '@/lib/calculations';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

interface Props {
  baseDistribution: Distribution;
  hedgedDistribution: Distribution;
  portfolioValue: number;
}

export default function PnLDistributionChart({ 
  baseDistribution, 
  hedgedDistribution,
  portfolioValue 
}: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const combinedData = baseDistribution.points?.map((point, i) => {
    const hedgedPoint = hedgedDistribution.points?.[i];
    const returnMultiplier = 0.7 + (i / (baseDistribution.points?.length || 100)) * 0.6;
    const returnPercent = (returnMultiplier - 1) * 100;
    
    return {
      x: returnPercent,
      baseline: point.y * 100,
      hedged: (hedgedPoint?.y || 0) * 100,
    };
  }) || [];

  const baselineStdDev = baseDistribution.stdDev * 100;
  const hedgedStdDev = hedgedDistribution.stdDev * 100;
  const baseMean = (baseDistribution.mean - 1) * 100;
  const hedgedMean = (hedgedDistribution.mean - 1) * 100;

  if (!mounted) {
    return (
      <div>
        <div className="h-48 w-full bg-zinc-800/30 rounded animate-pulse" />
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="bg-zinc-800/30 rounded p-3 h-20 animate-pulse" />
          <div className="bg-zinc-800/30 rounded p-3 h-20 animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={combinedData}
            margin={{ top: 5, right: 5, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="baseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#52525b" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#52525b" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="hedgeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>
            
            <XAxis 
              dataKey="x"
              stroke="#3f3f46"
              fontSize={10}
              tickFormatter={(v) => `${v >= 0 ? '+' : ''}${Number(v).toFixed(1)}%`}
              tick={{ fill: '#71717a' }}
              axisLine={false}
              tickLine={false}
            />
            
            <YAxis hide />

            <Tooltip
              contentStyle={{
                backgroundColor: '#18181b',
                border: '1px solid #27272a',
                borderRadius: '6px',
                fontSize: '11px'
              }}
              formatter={(value: number, name: string) => [
                `${value.toFixed(1)}`,
                name === 'baseline' ? 'Base' : 'Hedged'
              ]}
              labelFormatter={(label) => `Return: ${label >= 0 ? '+' : ''}${Number(label).toFixed(1)}%`}
            />

            <ReferenceLine x={0} stroke="#3f3f46" strokeDasharray="2 2" />

            <Area
              type="monotone"
              dataKey="baseline"
              stroke="#52525b"
              strokeWidth={1.5}
              fill="url(#baseGrad)"
              name="baseline"
            />
            
            <Area
              type="monotone"
              dataKey="hedged"
              stroke="#22c55e"
              strokeWidth={1.5}
              fill="url(#hedgeGrad)"
              name="hedged"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="bg-zinc-800/30 rounded p-3">
          <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-2">
            Without Hedge
          </p>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-zinc-500">Return</span>
              <span className="font-mono text-zinc-300">
                {baseMean >= 0 ? '+' : ''}{baseMean.toFixed(2)}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">95% VaR</span>
              <span className="font-mono text-red-500">
                {formatCurrency(portfolioValue * baseMean / 100 - portfolioValue * 1.65 * baselineStdDev / 100)}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-zinc-800/30 rounded p-3 border border-zinc-700/50">
          <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-2">
            With Hedge
          </p>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-zinc-500">Return</span>
              <span className="font-mono text-zinc-300">
                {hedgedMean >= 0 ? '+' : ''}{hedgedMean.toFixed(2)}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">95% VaR</span>
              <span className={`font-mono ${
                hedgedStdDev < baselineStdDev ? 'text-green-500' : 'text-red-500'
              }`}>
                {formatCurrency(portfolioValue * hedgedMean / 100 - portfolioValue * 1.65 * hedgedStdDev / 100)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
