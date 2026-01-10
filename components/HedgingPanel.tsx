'use client';

import { useState, useMemo } from 'react';
import { Portfolio, Situation } from '@/types';
import { 
  generateHedgeBundle, 
  formatCurrency,
  calculatePnLDistribution 
} from '@/lib/calculations';
import { Sparkles } from 'lucide-react';
import PnLDistributionChart from './PnLDistributionChart';

interface Props {
  portfolio: Portfolio;
  situations: Situation[];
}

// Calculate optimal hedge level based on portfolio characteristics
function calculateOptimalHedge(portfolio: Portfolio, situations: Situation[]): number {
  // Optimal hedge is based on:
  // 1. Average exposure score (higher = more protection needed)
  // 2. Portfolio volatility (higher = more protection value)
  // 3. Sharpe ratio considerations
  
  const avgExposure = situations.reduce((sum, s) => sum + s.exposureScore, 0) / situations.length;
  const highExposureCount = situations.filter(s => s.exposureScore >= 70).length;
  
  // Base optimal on exposure - ranges from 0.35 to 0.75
  const exposureFactor = (avgExposure / 100) * 0.4 + 0.35;
  
  // Adjust for high exposure situations
  const highExposureBonus = highExposureCount * 0.05;
  
  // Optimal hedge level (capped at 0.85)
  const optimal = Math.min(0.85, exposureFactor + highExposureBonus);
  
  // Round to nearest 0.05 for clean display
  return Math.round(optimal * 20) / 20;
}

export default function HedgingPanel({ portfolio, situations }: Props) {
  const optimalHedge = useMemo(() => 
    calculateOptimalHedge(portfolio, situations), 
    [portfolio, situations]
  );
  
  const [hedgeLevel, setHedgeLevel] = useState(0);

  const hedgeBundle = useMemo(() => 
    generateHedgeBundle(portfolio, situations, hedgeLevel),
    [portfolio, situations, hedgeLevel]
  );

  const baseDistribution = useMemo(() => 
    calculatePnLDistribution(portfolio, 0),
    [portfolio]
  );

  const hedgedDistribution = useMemo(() => 
    calculatePnLDistribution(portfolio, hedgeLevel),
    [portfolio, hedgeLevel]
  );

  const getHedgeLabel = () => {
    if (hedgeLevel === 0) return 'Neutral';
    if (hedgeLevel > 0) return `${(hedgeLevel * 100).toFixed(0)}% Protected`;
    return `${(Math.abs(hedgeLevel) * 100).toFixed(0)}% Leveraged`;
  };

  const handleOptimalClick = () => {
    setHedgeLevel(optimalHedge);
  };

  const isAtOptimal = Math.abs(hedgeLevel - optimalHedge) < 0.01;

  return (
    <div className="bg-zinc-900/30 border border-zinc-800 rounded-lg p-5">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-mono text-sm font-medium text-zinc-100 uppercase tracking-wider">
            Hedge Control
          </h2>
          <p className="text-xs text-zinc-500 mt-1">
            Adjust portfolio risk exposure
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleOptimalClick}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              isAtOptimal
                ? 'bg-green-500/20 text-green-500 border border-green-500/30'
                : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700 border border-zinc-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Optimal ({(optimalHedge * 100).toFixed(0)}%)
          </button>
          <div className="font-mono text-lg text-zinc-200">
            {getHedgeLabel()}
          </div>
        </div>
      </div>

      {/* Hedge Slider */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3 text-xs text-zinc-500">
          <span>Leverage</span>
          <span>Protect</span>
        </div>
        
        <div className="relative">
          <input
            type="range"
            min="-1"
            max="1"
            step="0.05"
            value={hedgeLevel}
            onChange={(e) => setHedgeLevel(parseFloat(e.target.value))}
            className="w-full"
          />
          {/* Optimal marker */}
          <div 
            className="absolute top-0 w-0.5 h-3 bg-green-500 pointer-events-none"
            style={{ 
              left: `${((optimalHedge + 1) / 2) * 100}%`,
              transform: 'translateX(-50%)'
            }}
          />
        </div>
        
        <div className="flex items-center justify-between mt-2 text-[10px] text-zinc-600 font-mono">
          <span>-100%</span>
          <span>0%</span>
          <span>+100%</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-zinc-800/50 rounded p-3">
          <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-1">
            Base Vol
          </p>
          <p className="font-mono text-lg text-zinc-300">
            {(Math.sqrt(hedgeBundle.baselineVariance) * 100).toFixed(2)}%
          </p>
        </div>
        
        <div className="bg-zinc-800/50 rounded p-3">
          <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-1">
            Hedged Vol
          </p>
          <p className={`font-mono text-lg ${
            hedgeBundle.hedgedVariance < hedgeBundle.baselineVariance 
              ? 'text-green-500' 
              : 'text-red-500'
          }`}>
            {(Math.sqrt(hedgeBundle.hedgedVariance) * 100).toFixed(2)}%
          </p>
        </div>
        
        <div className="bg-zinc-800/50 rounded p-3">
          <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-1">
            Var Change
          </p>
          <p className={`font-mono text-lg ${
            hedgeBundle.varianceReductionPercent > 0 
              ? 'text-green-500' 
              : 'text-red-500'
          }`}>
            {hedgeBundle.varianceReductionPercent > 0 ? '-' : '+'}
            {Math.abs(hedgeBundle.varianceReductionPercent).toFixed(1)}%
          </p>
        </div>
      </div>

      {/* PnL Distribution */}
      <div>
        <h3 className="text-[10px] uppercase tracking-wider text-zinc-500 mb-3">
          Return Distribution (1Y)
        </h3>
        <PnLDistributionChart 
          baseDistribution={baseDistribution}
          hedgedDistribution={hedgedDistribution}
          portfolioValue={portfolio.portfolioValue}
        />
      </div>
    </div>
  );
}
