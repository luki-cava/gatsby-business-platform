'use client';

import { useState, useEffect, useMemo } from 'react';
import { HedgeBundle, Situation } from '@/types';
import { formatCurrency } from '@/lib/calculations';
import { generateBundleHistory } from '@/lib/mockData';
import { X } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  bundle: HedgeBundle;
  situations: Situation[];
  annualRevenue: number;
}

function calculateVolatility(data: number[]): number {
  if (data.length < 2) return 0;
  const returns: number[] = [];
  for (let i = 1; i < data.length; i++) {
    returns.push((data[i] - data[i-1]) / data[i-1]);
  }
  const mean = returns.reduce((a, b) => a + b, 0) / returns.length;
  const variance = returns.reduce((sum, r) => sum + Math.pow(r - mean, 2), 0) / returns.length;
  return Math.sqrt(variance) * Math.sqrt(252) * 100;
}

export default function InsuranceBundle({ 
  isOpen, 
  onClose, 
  bundle,
  situations,
  annualRevenue
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'1M' | '3M'>('3M');
  const [activeTab, setActiveTab] = useState<'comparison' | 'bundle'>('comparison');

  const hedgeWeight = bundle.totalNotional / annualRevenue;

  useEffect(() => {
    setMounted(true);
  }, []);

  const historicalData = useMemo(() => generateBundleHistory(hedgeWeight), [hedgeWeight]);
  
  const displayData = selectedTimeframe === '1M' 
    ? historicalData.slice(-30) 
    : historicalData;

  const current = historicalData[historicalData.length - 1];
  const start = displayData[0];
  
  const businessReturn = ((current?.business - start?.business) / start?.business) * 100;
  const bundleReturn = ((current?.bundle - start?.bundle) / start?.bundle) * 100;
  const hedgedReturn = ((current?.hedged - start?.hedged) / start?.hedged) * 100;

  const businessVol = calculateVolatility(displayData.map(d => d.business));
  const hedgedVol = calculateVolatility(displayData.map(d => d.hedged));

  const calcMaxDD = (values: number[]) => {
    let maxDD = 0;
    let peak = values[0];
    for (const val of values) {
      if (val > peak) peak = val;
      const dd = (val - peak) / peak;
      if (dd < maxDD) maxDD = dd;
    }
    return maxDD * 100;
  };
  
  const businessMaxDD = calcMaxDD(displayData.map(d => d.business));
  const hedgedMaxDD = calcMaxDD(displayData.map(d => d.hedged));

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-black/90"
        onClick={onClose}
      />
      
      <div className="relative bg-zinc-950 border border-zinc-800 rounded-lg w-full max-w-3xl max-h-[85vh] overflow-y-auto m-4">
        {/* Header */}
        <div className="sticky top-0 bg-zinc-950 border-b border-zinc-800 p-4 flex items-center justify-between z-10">
          <div>
            <h2 className="font-mono text-sm text-zinc-100">
              Parametric Insurance Bundle
            </h2>
            <p className="text-[10px] text-zinc-600">
              {bundle.contracts.length} contracts · {formatCurrency(bundle.totalNotional)} notional
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-zinc-800 rounded transition-colors"
          >
            <X className="w-4 h-4 text-zinc-600" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-4 pt-4 border-b border-zinc-800">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('comparison')}
              className={`pb-2 text-xs font-mono border-b-2 -mb-px transition-colors ${
                activeTab === 'comparison'
                  ? 'border-zinc-400 text-zinc-200'
                  : 'border-transparent text-zinc-600 hover:text-zinc-400'
              }`}
            >
              Performance
            </button>
            <button
              onClick={() => setActiveTab('bundle')}
              className={`pb-2 text-xs font-mono border-b-2 -mb-px transition-colors ${
                activeTab === 'bundle'
                  ? 'border-zinc-400 text-zinc-200'
                  : 'border-transparent text-zinc-600 hover:text-zinc-400'
              }`}
            >
              Contracts
            </button>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {activeTab === 'comparison' && (
            <>
              {/* Performance Chart */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-4 text-[10px]">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-px bg-zinc-600" />
                      <span className="text-zinc-500">Unhedged</span>
                      <span className={`font-mono ${businessReturn >= 0 ? 'text-zinc-400' : 'text-zinc-600'}`}>
                        {businessReturn >= 0 ? '+' : ''}{businessReturn.toFixed(2)}%
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-px bg-zinc-500" style={{ borderStyle: 'dashed' }} />
                      <span className="text-zinc-500">Bundle</span>
                      <span className="font-mono text-zinc-500">
                        {bundleReturn >= 0 ? '+' : ''}{bundleReturn.toFixed(2)}%
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-px bg-zinc-300" />
                      <span className="text-zinc-500">Hedged</span>
                      <span className="font-mono text-zinc-300">
                        {hedgedReturn >= 0 ? '+' : ''}{hedgedReturn.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {(['1M', '3M'] as const).map(tf => (
                      <button
                        key={tf}
                        onClick={() => setSelectedTimeframe(tf)}
                        className={`px-2 py-0.5 text-[10px] font-mono rounded transition-colors ${
                          selectedTimeframe === tf
                            ? 'bg-zinc-800 text-zinc-300'
                            : 'text-zinc-600 hover:text-zinc-400'
                        }`}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-48 w-full">
                  {mounted ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={displayData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                        <XAxis 
                          dataKey="date"
                          stroke="#27272a"
                          fontSize={9}
                          tick={{ fill: '#52525b' }}
                          axisLine={false}
                          tickLine={false}
                          interval="preserveStartEnd"
                        />
                        <YAxis 
                          stroke="#27272a"
                          fontSize={9}
                          tick={{ fill: '#52525b' }}
                          axisLine={false}
                          tickLine={false}
                          domain={['dataMin - 2', 'dataMax + 2']}
                          tickFormatter={(v) => v.toFixed(0)}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#09090b',
                            border: '1px solid #27272a',
                            borderRadius: '4px',
                            fontSize: '10px'
                          }}
                          formatter={(value: number, name: string) => {
                            const labels: Record<string, string> = {
                              business: 'Unhedged',
                              bundle: 'Bundle',
                              hedged: 'Hedged'
                            };
                            return [value.toFixed(2), labels[name] || name];
                          }}
                        />
                        <ReferenceLine y={100} stroke="#27272a" strokeDasharray="2 2" />
                        
                        <Line 
                          type="monotone" 
                          dataKey="business" 
                          stroke="#52525b"
                          strokeWidth={1}
                          dot={false}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="bundle" 
                          stroke="#71717a"
                          strokeWidth={1}
                          dot={false}
                          strokeDasharray="3 2"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="hedged" 
                          stroke="#a1a1aa"
                          strokeWidth={1.5}
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="w-full h-full bg-zinc-900 rounded animate-pulse" />
                  )}
                </div>

                <div className="mt-2 text-[10px] text-zinc-600 font-mono text-center">
                  Hedged = {((1 - hedgeWeight) * 100).toFixed(0)}% Business + {(hedgeWeight * 100).toFixed(0)}% Bundle
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-zinc-900/50 border border-zinc-800 rounded p-3">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-2">
                    Unhedged
                  </p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-zinc-600">Volatility</span>
                      <span className="font-mono text-zinc-400">{businessVol.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-600">Max Drawdown</span>
                      <span className="font-mono text-zinc-500">{businessMaxDD.toFixed(2)}%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-zinc-900/50 border border-zinc-700 rounded p-3">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-2">
                    Hedged
                  </p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-zinc-600">Volatility</span>
                      <span className="font-mono text-zinc-300">{hedgedVol.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-600">Max Drawdown</span>
                      <span className="font-mono text-zinc-300">{hedgedMaxDD.toFixed(2)}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded p-3">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="font-mono text-lg text-zinc-300">
                      {((businessVol - hedgedVol) / businessVol * 100).toFixed(0)}%
                    </p>
                    <p className="text-[10px] text-zinc-600">Less Volatility</p>
                  </div>
                  <div>
                    <p className="font-mono text-lg text-zinc-300">
                      {(Math.abs(businessMaxDD) - Math.abs(hedgedMaxDD)).toFixed(1)}%
                    </p>
                    <p className="text-[10px] text-zinc-600">Smaller Drawdown</p>
                  </div>
                  <div>
                    <p className="font-mono text-lg text-zinc-300">
                      {bundle.coverageScore}%
                    </p>
                    <p className="text-[10px] text-zinc-600">Risk Covered</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'bundle' && (
            <>
              {/* Contract Details */}
              <div className="space-y-2">
                {bundle.contracts.map((contract) => {
                  const situation = situations.find(s => s.id === contract.situationId);
                  return (
                    <div 
                      key={contract.id}
                      className="bg-zinc-900/50 border border-zinc-800 rounded p-3"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-[10px] font-mono text-zinc-600 uppercase">
                              {contract.position}
                            </span>
                            <span className="text-sm text-zinc-300">
                              {contract.triggerEvent}
                            </span>
                          </div>
                          <p className="text-[10px] text-zinc-600">
                            {situation?.shortName}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-xs text-zinc-300">
                            {formatCurrency(contract.notional)}
                          </p>
                          <p className="text-[10px] text-zinc-600">
                            Premium {formatCurrency(contract.premium)}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-[10px] text-zinc-600">
                        <span>
                          Price {(contract.currentPrice * 100).toFixed(1)}%
                        </span>
                        <span>
                          Exp {new Date(contract.settlementDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Summary */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-zinc-900/50 border border-zinc-800 rounded p-2">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-0.5">
                    Notional
                  </p>
                  <p className="font-mono text-sm text-zinc-300">
                    {formatCurrency(bundle.totalNotional)}
                  </p>
                </div>
                <div className="bg-zinc-900/50 border border-zinc-800 rounded p-2">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-0.5">
                    Premium
                  </p>
                  <p className="font-mono text-sm text-zinc-300">
                    {formatCurrency(bundle.totalPremium)}
                  </p>
                </div>
                <div className="bg-zinc-900/50 border border-zinc-800 rounded p-2">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-0.5">
                    vs Traditional
                  </p>
                  <p className="font-mono text-sm text-zinc-300">
                    -42%
                  </p>
                </div>
              </div>
            </>
          )}

          {/* Action Button */}
          <button className="w-full py-2.5 bg-zinc-800 text-zinc-200 rounded font-mono text-xs hover:bg-zinc-700 transition-colors border border-zinc-700">
            Execute Bundle
          </button>

          <p className="text-[10px] text-zinc-700 text-center">
            Contracts settle automatically when triggering events occur
          </p>
        </div>
      </div>
    </div>
  );
}
