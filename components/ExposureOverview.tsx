'use client';

import { Exposure } from '@/types';
import { formatCurrency } from '@/lib/calculations';

interface Props {
  exposures: Exposure[];
}

const severityColors = {
  critical: 'bg-zinc-100',
  high: 'bg-zinc-300',
  medium: 'bg-zinc-500',
  low: 'bg-zinc-600'
};

const severityTextColors = {
  critical: 'text-zinc-100',
  high: 'text-zinc-300',
  medium: 'text-zinc-400',
  low: 'text-zinc-500'
};

export default function ExposureOverview({ exposures }: Props) {
  const sortedExposures = [...exposures].sort((a, b) => b.severityScore - a.severityScore);
  const totalPotentialLoss = exposures.reduce((sum, e) => sum + e.potentialLoss, 0);

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-mono text-xs font-medium text-zinc-400 uppercase tracking-wider">
          Risk Exposures
        </h2>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-wider text-zinc-600">Total Exposure</p>
          <p className="font-mono text-sm text-zinc-200">{formatCurrency(totalPotentialLoss)}</p>
        </div>
      </div>

      <div className="space-y-2">
        {sortedExposures.map((exposure) => {
          const barColor = severityColors[exposure.severity];
          const textColor = severityTextColors[exposure.severity];
          
          return (
            <div 
              key={exposure.id}
              className="bg-zinc-800/30 rounded p-3"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-center w-8">
                    <span className={`font-mono text-xs ${textColor}`}>
                      {exposure.severityScore}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm text-zinc-200">
                      {exposure.name}
                    </span>
                    <span className="ml-2 text-[10px] uppercase text-zinc-600">
                      {exposure.category}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono text-sm text-zinc-300">
                    {formatCurrency(exposure.potentialLoss)}
                  </span>
                </div>
              </div>
              
              <p className="text-xs text-zinc-600 mb-2 ml-11">
                {exposure.description}
              </p>
              
              <div className="ml-11">
                <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${barColor}`}
                    style={{ width: `${exposure.severityScore}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
