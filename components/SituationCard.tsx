'use client';

import { useState } from 'react';
import { Situation } from '@/types';
import { formatCurrency } from '@/lib/calculations';
import { 
  ChevronDown, 
  ChevronUp, 
  ExternalLink,
  Plus
} from 'lucide-react';
import NewsFeed from './NewsFeed';

interface Props {
  situation: Situation;
  index: number;
  onAddToBundle?: (marketId: string, situationId: string) => void;
}

function formatVolume(value: number): string {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
  return `$${value}`;
}

export default function SituationCard({ situation, index, onAddToBundle }: Props) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<'markets' | 'news'>('markets');

  return (
    <div 
      className="bg-zinc-900/50 border border-zinc-800 rounded-lg"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Header */}
      <div 
        className="p-4 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="font-mono text-sm text-zinc-100">
                {situation.shortName}
              </h3>
              <span className="text-[10px] uppercase text-zinc-600">
                {situation.category}
              </span>
            </div>
            <p className="text-xs text-zinc-600">
              {situation.description}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="font-mono text-sm text-zinc-400">
                {situation.exposureScore}
              </span>
              <p className="text-[10px] text-zinc-600">score</p>
            </div>
            <button className="p-1 hover:bg-zinc-800 rounded transition-colors">
              {isExpanded ? (
                <ChevronUp className="w-4 h-4 text-zinc-600" />
              ) : (
                <ChevronDown className="w-4 h-4 text-zinc-600" />
              )}
            </button>
          </div>
        </div>

        {/* Preview Markets */}
        <div className="flex gap-2 flex-wrap">
          {situation.markets.slice(0, 2).map(market => (
            <div 
              key={market.id}
              className="bg-zinc-800/50 rounded px-3 py-1.5 flex items-center gap-3"
            >
              <span className="text-xs text-zinc-500 max-w-[200px] truncate">
                {market.question}
              </span>
              <span className="font-mono text-xs text-zinc-300">
                {(market.probability * 100).toFixed(1)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-4 pb-4 border-t border-zinc-800/50 pt-4 animate-fadeIn">
          {/* Business Impact */}
          <div className="mb-4 p-3 bg-zinc-800/20 rounded border-l-2 border-zinc-700">
            <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-1">
              Business Impact
            </p>
            <p className="text-sm text-zinc-400">
              {situation.businessImpact}
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-4 border-b border-zinc-800">
            {[
              { id: 'markets', label: 'Markets' },
              { id: 'news', label: 'News' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`pb-2 text-xs font-mono transition-colors border-b-2 -mb-px ${
                  activeTab === tab.id
                    ? 'border-zinc-400 text-zinc-200'
                    : 'border-transparent text-zinc-600 hover:text-zinc-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Markets Tab */}
          {activeTab === 'markets' && (
            <div className="space-y-3">
              {situation.markets.map(market => (
                <div 
                  key={market.id}
                  className="bg-zinc-800/20 rounded p-4 border border-zinc-800/50"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 pr-4">
                      <p className="text-sm text-zinc-300 mb-1">
                        {market.question}
                      </p>
                      <p className="text-xs text-zinc-600">
                        {market.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <a 
                        href={market.polymarketUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 hover:bg-zinc-700 rounded transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-600" />
                      </a>
                      {onAddToBundle && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddToBundle(market.id, situation.id);
                          }}
                          className="p-1.5 hover:bg-zinc-700 rounded transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5 text-zinc-500" />
                        </button>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1 bg-zinc-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-zinc-500 rounded-full"
                            style={{ width: `${market.probability * 100}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs text-zinc-400">
                          {(market.probability * 100).toFixed(1)}%
                        </span>
                      </div>
                      <span className="text-[10px] text-zinc-600 font-mono">
                        {formatVolume(market.volume)} vol
                      </span>
                    </div>
                    <span className="text-[10px] text-zinc-600">
                      {new Date(market.endDate).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric'
                      })}
                    </span>
                  </div>

                  {/* Business Impact */}
                  <div className="border-t border-zinc-800/50 pt-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] uppercase tracking-wider text-zinc-600">
                        Estimated Loss if YES
                      </span>
                      <span className="font-mono text-xs text-zinc-400">
                        {formatCurrency(market.businessImpact.estimatedLoss.yes)}
                      </span>
                    </div>
                    
                    <p className="text-xs text-zinc-600 leading-relaxed mb-2">
                      {market.businessImpact.explanation}
                    </p>

                    <div className="flex flex-wrap gap-1">
                      {market.businessImpact.affectedOperations.map(op => (
                        <span 
                          key={op}
                          className="px-1.5 py-0.5 bg-zinc-800/50 rounded text-[10px] text-zinc-500"
                        >
                          {op}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* News Tab */}
          {activeTab === 'news' && (
            <NewsFeed news={situation.relatedNews} />
          )}
        </div>
      )}
    </div>
  );
}
