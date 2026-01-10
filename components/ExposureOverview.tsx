'use client';

import { Situation } from '@/types';

interface Props {
  situations: Situation[];
  title: string;
}

export default function ExposureOverview({ situations, title }: Props) {
  const sortedSituations = [...situations].sort((a, b) => b.exposureScore - a.exposureScore);
  const avgExposure = situations.reduce((sum, s) => sum + s.exposureScore, 0) / situations.length;

  return (
    <div className="bg-zinc-900/30 border border-zinc-800 rounded-lg p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-mono text-sm font-medium text-zinc-100 uppercase tracking-wider">
          {title}
        </h2>
        <span className="font-mono text-sm text-zinc-400">
          {avgExposure.toFixed(1)}% avg
        </span>
      </div>

      <div className="space-y-3">
        {sortedSituations.map((situation) => (
          <div key={situation.id}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-zinc-300">
                {situation.shortName}
              </span>
              <span className="font-mono text-xs text-zinc-500">
                {situation.exposureScore.toFixed(1)}%
              </span>
            </div>
            
            <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-zinc-500 rounded-full transition-all duration-300"
                style={{ width: `${situation.exposureScore}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
