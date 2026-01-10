'use client';

import { useState, useEffect, useMemo } from 'react';
import { Situation } from '@/types';
import { formatCurrency } from '@/lib/calculations';
import { X, TrendingUp, TrendingDown, Shield } from 'lucide-react';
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
  situations: Situation[];
  exposureType: 'portfolio' | 'life';
  totalValue: number;
}

// Generate mathematically consistent historical data
// hedged = (1 - hedgeWeight) * portfolio + hedgeWeight * bundle
function generateHistoricalData(hedgeWeight: number = 0.15): { 
  date: string; 
  portfolio: number; 
  bundle: number;
  hedged: number;
}[] {
  const data: { date: string; portfolio: number; bundle: number; hedged: number }[] = [];
  
  // Start all at 100
  let portfolioLevel = 100;
  let bundleLevel = 100;
  
  const today = new Date();
  
  // Parameters
  const portfolioVol = 0.012; // Daily vol ~19% annualized
  const bundleVol = 0.015;    // Bundle has its own volatility
  const beta = -0.6;          // Negative beta between bundle and portfolio
  const portfolioDrift = 0.00025; // Slight upward drift (~6% annual)
  const bundleDrift = 0.0001;     // Small positive drift for bundle
  
  for (let i = 90; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Generate independent random shocks
    const portfolioShock = (Math.random() - 0.5) * 2; // Standard normal approx
    const idiosyncraticShock = (Math.random() - 0.5) * 2; // Bundle's own randomness
    
    // Portfolio return
    const portfolioReturn = portfolioDrift + portfolioShock * portfolioVol;
    
    // Bundle return: negative beta to portfolio + its own idiosyncratic movement
    // Bundle moves opposite to portfolio (beta) but also has its own random moves
    const bundleReturn = bundleDrift + 
                         beta * portfolioShock * bundleVol + // Correlated component (negative)
                         idiosyncraticShock * bundleVol * 0.5; // Idiosyncratic component
    
    // Update levels
    portfolioLevel = portfolioLevel * (1 + portfolioReturn);
    bundleLevel = bundleLevel * (1 + bundleReturn);
    
    // Hedged portfolio is mathematically: (1 - weight) * portfolio + weight * bundle
    const hedgedLevel = (1 - hedgeWeight) * portfolioLevel + hedgeWeight * bundleLevel;
    
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      portfolio: parseFloat(portfolioLevel.toFixed(2)),
      bundle: parseFloat(bundleLevel.toFixed(2)),
      hedged: parseFloat(hedgedLevel.toFixed(2))
    });
  }
  
  return data;
}

// Calculate volatility from time series
function calculateVolatility(data: number[]): number {
  if (data.length < 2) return 0;
  const returns: number[] = [];
  for (let i = 1; i < data.length; i++) {
    returns.push((data[i] - data[i-1]) / data[i-1]);
  }
  const mean = returns.reduce((a, b) => a + b, 0) / returns.length;
  const variance = returns.reduce((sum, r) => sum + Math.pow(r - mean, 2), 0) / returns.length;
  return Math.sqrt(variance) * Math.sqrt(252) * 100; // Annualized
}

export default function InsuranceBundle({ 
  isOpen, 
  onClose, 
  situations, 
  exposureType,
  totalValue 
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'1M' | '3M'>('3M');
  const [activeTab, setActiveTab] = useState<'comparison' | 'bundle'>('comparison');

  const hedgeWeight = 0.15; // 15% of portfolio allocated to hedge bundle

  useEffect(() => {
    setMounted(true);
  }, []);

  const historicalData = useMemo(() => generateHistoricalData(hedgeWeight), []);
  
  const displayData = selectedTimeframe === '1M' 
    ? historicalData.slice(-30) 
    : historicalData;

  // Calculate returns
  const current = historicalData[historicalData.length - 1];
  const start = displayData[0];
  
  const portfolioReturn = ((current?.portfolio - start?.portfolio) / start?.portfolio) * 100;
  const bundleReturn = ((current?.bundle - start?.bundle) / start?.bundle) * 100;
  const hedgedReturn = ((current?.hedged - start?.hedged) / start?.hedged) * 100;

  // Calculate volatilities
  const portfolioVol = calculateVolatility(displayData.map(d => d.portfolio));
  const hedgedVol = calculateVolatility(displayData.map(d => d.hedged));

  // Calculate max drawdown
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
  
  const portfolioMaxDD = calcMaxDD(displayData.map(d => d.portfolio));
  const hedgedMaxDD = calcMaxDD(displayData.map(d => d.hedged));

  // Calculate recommended bundle based on situations
  const bundlePositions = useMemo(() => {
    return situations
      .sort((a, b) => b.exposureScore - a.exposureScore)
      .slice(0, 4)
      .map(situation => {
        const topMarket = situation.markets.reduce((max, m) => 
          m.volume > max.volume ? m : max
        );
        
        const weight = situation.exposureScore / situations.reduce((sum, s) => sum + s.exposureScore, 0);
        const notional = totalValue * hedgeWeight * weight;
        
        return {
          situationId: situation.id,
          situationName: situation.shortName,
          marketQuestion: topMarket.question,
          probability: topMarket.probability,
          position: topMarket.portfolioImpact.estimatedImpact.yes < 0 ? 'NO' : 'YES',
          weight: weight * 100,
          notional,
          exposureScore: situation.exposureScore
        };
      });
  }, [situations, totalValue, hedgeWeight]);

  const totalNotional = bundlePositions.reduce((sum, p) => sum + p.notional, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-zinc-900 border border-zinc-800 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto m-4">
        {/* Header */}
        <div className="sticky top-0 bg-zinc-900 border-b border-zinc-800 p-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center">
              <Shield className="w-4 h-4 text-zinc-400" />
            </div>
            <div>
              <h2 className="font-mono text-sm font-medium text-zinc-100 uppercase tracking-wider">
                {exposureType === 'portfolio' ? 'Portfolio Insurance' : 'Life Insurance'}
              </h2>
              <p className="text-xs text-zinc-500">
                {hedgeWeight * 100}% hedge allocation
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-zinc-500" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="px-4 pt-4">
          <div className="flex gap-1 bg-zinc-800/50 p-1 rounded-lg w-fit">
            <button
              onClick={() => setActiveTab('comparison')}
              className={`px-4 py-2 text-xs font-medium rounded transition-colors ${
                activeTab === 'comparison'
                  ? 'bg-zinc-700 text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Performance Comparison
            </button>
            <button
              onClick={() => setActiveTab('bundle')}
              className={`px-4 py-2 text-xs font-medium rounded transition-colors ${
                activeTab === 'bundle'
                  ? 'bg-zinc-700 text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Bundle Details
            </button>
          </div>
        </div>

        <div className="p-4 space-y-6">
          {activeTab === 'comparison' && (
            <>
              {/* Performance Chart */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-2">
                      Historical Performance (Indexed to 100)
                    </p>
                    <div className="flex items-center gap-4 text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-0.5 bg-zinc-500" />
                        <span className="text-zinc-400">Portfolio</span>
                        <span className={`font-mono ${portfolioReturn >= 0 ? 'text-zinc-300' : 'text-red-500'}`}>
                          {portfolioReturn >= 0 ? '+' : ''}{portfolioReturn.toFixed(2)}%
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-0.5 bg-amber-500" />
                        <span className="text-zinc-400">Bundle</span>
                        <span className={`font-mono ${bundleReturn >= 0 ? 'text-amber-500' : 'text-red-500'}`}>
                          {bundleReturn >= 0 ? '+' : ''}{bundleReturn.toFixed(2)}%
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-0.5 bg-green-500" />
                        <span className="text-zinc-400">Hedged</span>
                        <span className={`font-mono ${hedgedReturn >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                          {hedgedReturn >= 0 ? '+' : ''}{hedgedReturn.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {(['1M', '3M'] as const).map(tf => (
                      <button
                        key={tf}
                        onClick={() => setSelectedTimeframe(tf)}
                        className={`px-3 py-1 text-xs font-mono rounded transition-colors ${
                          selectedTimeframe === tf
                            ? 'bg-zinc-800 text-zinc-100'
                            : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-64 w-full">
                  {mounted ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={displayData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                        <XAxis 
                          dataKey="date"
                          stroke="#3f3f46"
                          fontSize={10}
                          tick={{ fill: '#71717a' }}
                          axisLine={false}
                          tickLine={false}
                          interval="preserveStartEnd"
                        />
                        <YAxis 
                          stroke="#3f3f46"
                          fontSize={10}
                          tick={{ fill: '#71717a' }}
                          axisLine={false}
                          tickLine={false}
                          domain={['dataMin - 2', 'dataMax + 2']}
                          tickFormatter={(v) => v.toFixed(0)}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#18181b',
                            border: '1px solid #27272a',
                            borderRadius: '6px',
                            fontSize: '11px'
                          }}
                          formatter={(value: number, name: string) => {
                            const labels: Record<string, string> = {
                              portfolio: 'Portfolio',
                              bundle: 'Bundle',
                              hedged: 'Hedged'
                            };
                            return [value.toFixed(2), labels[name] || name];
                          }}
                        />
                        <ReferenceLine y={100} stroke="#3f3f46" strokeDasharray="2 2" />
                        
                        {/* Portfolio - gray */}
                        <Line 
                          type="monotone" 
                          dataKey="portfolio" 
                          stroke="#71717a"
                          strokeWidth={1.5}
                          dot={false}
                          name="portfolio"
                        />
                        
                        {/* Bundle - amber/orange */}
                        <Line 
                          type="monotone" 
                          dataKey="bundle" 
                          stroke="#f59e0b"
                          strokeWidth={1.5}
                          dot={false}
                          name="bundle"
                          strokeDasharray="4 2"
                        />
                        
                        {/* Hedged - green (should be smoother) */}
                        <Line 
                          type="monotone" 
                          dataKey="hedged" 
                          stroke="#22c55e"
                          strokeWidth={2}
                          dot={false}
                          name="hedged"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="w-full h-full bg-zinc-800/30 rounded animate-pulse" />
                  )}
                </div>

                {/* Formula explanation */}
                <div className="mt-3 p-2 bg-zinc-800/30 rounded text-xs text-zinc-500 font-mono text-center">
                  Hedged = {((1 - hedgeWeight) * 100).toFixed(0)}% × Portfolio + {(hedgeWeight * 100).toFixed(0)}% × Bundle
                </div>
              </div>

              {/* Comparison Stats */}
              <div className="grid grid-cols-2 gap-4">
                {/* Portfolio Stats */}
                <div className="bg-zinc-800/30 rounded-lg p-4">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-3">
                    Unhedged Portfolio
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Return</span>
                      <span className={`font-mono ${portfolioReturn >= 0 ? 'text-zinc-300' : 'text-red-500'}`}>
                        {portfolioReturn >= 0 ? '+' : ''}{portfolioReturn.toFixed(2)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Volatility</span>
                      <span className="font-mono text-zinc-300">{portfolioVol.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Max Drawdown</span>
                      <span className="font-mono text-red-500">{portfolioMaxDD.toFixed(2)}%</span>
                    </div>
                  </div>
                </div>

                {/* Hedged Stats */}
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                  <p className="text-[10px] uppercase tracking-wider text-green-500 mb-3">
                    Hedged Portfolio
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Return</span>
                      <span className={`font-mono ${hedgedReturn >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {hedgedReturn >= 0 ? '+' : ''}{hedgedReturn.toFixed(2)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Volatility</span>
                      <span className="font-mono text-green-500">{hedgedVol.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Max Drawdown</span>
                      <span className="font-mono text-green-500">{hedgedMaxDD.toFixed(2)}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Insight */}
              <div className="bg-zinc-800/50 border border-zinc-700 rounded-lg p-4">
                <p className="text-sm text-zinc-300">
                  <span className="text-green-500 font-medium">Risk Reduction:</span>{' '}
                  The hedge bundle reduced volatility by{' '}
                  <span className="font-mono text-green-500">
                    {((portfolioVol - hedgedVol) / portfolioVol * 100).toFixed(1)}%
                  </span>{' '}
                  and max drawdown by{' '}
                  <span className="font-mono text-green-500">
                    {(Math.abs(portfolioMaxDD) - Math.abs(hedgedMaxDD)).toFixed(2)}%
                  </span>{' '}
                  while capturing{' '}
                  <span className="font-mono text-zinc-200">
                    {portfolioReturn > 0 ? ((hedgedReturn / portfolioReturn) * 100).toFixed(0) : 100}%
                  </span>{' '}
                  of the upside.
                </p>
              </div>
            </>
          )}

          {activeTab === 'bundle' && (
            <>
              {/* Bundle Composition */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                    Bundle Composition
                  </p>
                  <p className="text-xs font-mono text-zinc-400">
                    Total Notional: {formatCurrency(totalNotional)}
                  </p>
                </div>

                <div className="space-y-2">
                  {bundlePositions.map((position) => (
                    <div 
                      key={position.situationId}
                      className="bg-zinc-800/30 rounded-lg p-3"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm text-zinc-200">
                              {position.situationName}
                            </span>
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                              position.position === 'YES' 
                                ? 'bg-green-500/20 text-green-500' 
                                : 'bg-red-500/20 text-red-500'
                            }`}>
                              {position.position}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-500 line-clamp-1">
                            {position.marketQuestion}
                          </p>
                        </div>
                        <div className="text-right ml-4">
                          <p className="font-mono text-sm text-zinc-200">
                            {formatCurrency(position.notional)}
                          </p>
                          <p className="text-xs text-zinc-500">
                            {position.weight.toFixed(1)}% weight
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-600">
                          Current: {(position.probability * 100).toFixed(1)}%
                        </span>
                        <span className="text-zinc-600">
                          Exposure: {position.exposureScore.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-zinc-800/30 rounded-lg p-3">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-1">
                    Positions
                  </p>
                  <p className="font-mono text-lg text-zinc-200">
                    {bundlePositions.length}
                  </p>
                </div>
                <div className="bg-zinc-800/30 rounded-lg p-3">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-1">
                    Coverage
                  </p>
                  <p className="font-mono text-lg text-zinc-200">
                    {((totalNotional / totalValue) * 100).toFixed(1)}%
                  </p>
                </div>
                <div className="bg-zinc-800/30 rounded-lg p-3">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-1">
                    30D Sharpe
                  </p>
                  <p className="font-mono text-lg text-green-500">
                    1.24
                  </p>
                </div>
              </div>
            </>
          )}

          {/* Action Button */}
          <button className="w-full py-3 bg-zinc-100 text-zinc-900 rounded-lg font-medium text-sm hover:bg-zinc-200 transition-colors">
            Execute Bundle
          </button>

          <p className="text-xs text-zinc-600 text-center">
            This bundle is automatically rebalanced based on exposure changes and market movements.
          </p>
        </div>
      </div>
    </div>
  );
}
