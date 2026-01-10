'use client';

import { ImpactMarket } from '@/types';
import { formatVolume } from '@/lib/calculations';
import { ArrowRight } from 'lucide-react';

interface Props {
  impactMarkets: ImpactMarket[];
  underlyingQuestion: string;
  underlyingProbability: number;
}

export default function ImpactMarketGrid({ 
  impactMarkets, 
  underlyingQuestion,
  underlyingProbability 
}: Props) {
  const yesMarkets = impactMarkets.filter(m => m.condition === 'YES');
  const noMarkets = impactMarkets.filter(m => m.condition === 'NO');

  return (
    <div>
      {/* Underlying Market Info */}
      <div className="mb-4 p-3 bg-zinc-800/30 rounded-lg">
        <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
          Conditional on
        </p>
        <p className="text-sm text-zinc-300 mb-2">
          {underlyingQuestion}
        </p>
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-green-500">
            {(underlyingProbability * 100).toFixed(1)}% YES
          </span>
          <span className="text-zinc-600">|</span>
          <span className="text-zinc-400">
            {((1 - underlyingProbability) * 100).toFixed(1)}% NO
          </span>
        </div>
      </div>

      {/* Impact Markets Grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* YES Scenario */}
        <div>
          <div className="text-xs font-mono text-green-500 mb-2">IF YES</div>
          <div className="space-y-2">
            {yesMarkets.map(market => (
              <div 
                key={market.id}
                className="bg-zinc-800/30 rounded p-3"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-sm text-zinc-300">
                    {market.index}
                  </span>
                  <span className={`font-mono text-xs ${
                    market.impliedChange >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {market.impliedChange >= 0 ? '+' : ''}{market.impliedChange.toFixed(2)}%
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
                  <span>{market.spotPrice.toLocaleString()}</span>
                  <ArrowRight className="w-3 h-3" />
                  <span className="text-zinc-300">
                    {market.currentPrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* NO Scenario */}
        <div>
          <div className="text-xs font-mono text-zinc-500 mb-2">IF NO</div>
          <div className="space-y-2">
            {noMarkets.map(market => (
              <div 
                key={market.id}
                className="bg-zinc-800/30 rounded p-3"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-sm text-zinc-300">
                    {market.index}
                  </span>
                  <span className={`font-mono text-xs ${
                    market.impliedChange >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {market.impliedChange >= 0 ? '+' : ''}{market.impliedChange.toFixed(2)}%
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
                  <span>{market.spotPrice.toLocaleString()}</span>
                  <ArrowRight className="w-3 h-3" />
                  <span className="text-zinc-300">
                    {market.currentPrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs text-zinc-600">
        Impact markets are conditional futures that settle when the underlying resolves.
      </p>
    </div>
  );
}
