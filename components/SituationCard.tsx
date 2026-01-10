'use client';

import { useState } from 'react';
import { Situation } from '@/types';
import { formatPercent, formatVolume } from '@/lib/calculations';
import { getMostLiquidMarket, generateImpactMarkets } from '@/lib/mockData';
import { 
  ChevronDown, 
  ChevronUp, 
  ExternalLink, 
  TrendingUp, 
  TrendingDown,
  Clock
} from 'lucide-react';
import ImpactMarketGrid from './ImpactMarketGrid';
import NewsFeed from './NewsFeed';

interface Props {
  situation: Situation;
  index: number;
}

export default function SituationCard({ situation, index }: Props) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<'markets' | 'impact' | 'news'>('markets');
  
  const liquidMarket = getMostLiquidMarket(situation);
  const impactMarkets = generateImpactMarkets(liquidMarket, situation.id);

  return (
    <div 
      className="bg-zinc-900/30 border border-zinc-800 rounded-lg"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Header */}
      <div 
        className="p-4 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="font-mono text-sm font-medium text-zinc-100">
                {situation.shortName}
              </h3>
              <span className="font-mono text-xs text-zinc-500">
                {situation.exposureScore.toFixed(1)}% exposure
              </span>
            </div>
            <p className="text-xs text-zinc-500">
              {situation.description}
            </p>
          </div>
          <button className="p-1.5 hover:bg-zinc-800 rounded transition-colors">
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 text-zinc-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-zinc-500" />
            )}
          </button>
        </div>

        {/* Preview Markets */}
        <div className="flex gap-2 flex-wrap">
          {situation.markets.slice(0, 3).map(market => (
            <div 
              key={market.id}
              className="bg-zinc-800/50 rounded px-3 py-2 flex items-center gap-3"
            >
              <span className="text-xs text-zinc-400 max-w-[180px] truncate">
                {market.question}
              </span>
              <span className={`font-mono text-sm ${
                market.probability >= 0.5 ? 'text-green-500' : 'text-zinc-400'
              }`}>
                {(market.probability * 100).toFixed(1)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-4 pb-4 border-t border-zinc-800/50 pt-4 animate-fadeIn">
          {/* Exposure Explanation */}
          <div className="mb-4 text-sm text-zinc-400 leading-relaxed">
            {situation.exposureExplanation}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-4">
            {[
              { id: 'markets', label: 'Markets' },
              ...(situation.exposureType === 'portfolio' ? [{ id: 'impact', label: 'Impact' }] : []),
              { id: 'news', label: 'News' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${
                  activeTab === tab.id
                    ? 'bg-zinc-800 text-zinc-100'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'markets' && (
            <div className="space-y-3">
              {situation.markets.map(market => (
                <div 
                  key={market.id}
                  className="bg-zinc-800/30 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 pr-4">
                      <p className="text-sm text-zinc-200 mb-1">
                        {market.question}
                      </p>
                      <p className="text-xs text-zinc-600">
                        {market.description}
                      </p>
                    </div>
                    <a 
                      href={market.polymarketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 hover:bg-zinc-700 rounded transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                    </a>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1 bg-zinc-700 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-zinc-400 rounded-full"
                            style={{ width: `${market.probability * 100}%` }}
                          />
                        </div>
                        <span className="font-mono text-sm text-zinc-300">
                          {(market.probability * 100).toFixed(1)}%
                        </span>
                      </div>
                      <span className="text-xs text-zinc-600 font-mono">
                        {formatVolume(market.volume)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-zinc-600">
                      <Clock className="w-3 h-3" />
                      {new Date(market.endDate).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric'
                      })}
                    </div>
                  </div>

                  {/* Portfolio Impact */}
                  <div className="border-t border-zinc-700/50 pt-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] uppercase tracking-wider text-zinc-500">
                        Portfolio Impact
                      </span>
                      <span className={`text-xs font-mono ${
                        market.portfolioImpact.direction === 'positive' 
                          ? 'text-green-500'
                          : market.portfolioImpact.direction === 'negative'
                          ? 'text-red-500'
                          : 'text-zinc-400'
                      }`}>
                        {market.portfolioImpact.magnitude}
                      </span>
                    </div>
                    
                    <p className="text-xs text-zinc-500 leading-relaxed mb-3">
                      {market.portfolioImpact.explanation}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {market.portfolioImpact.affectedHoldings.map(holding => (
                          <span 
                            key={holding}
                            className="px-1.5 py-0.5 bg-zinc-800 rounded text-[10px] font-mono text-zinc-400"
                          >
                            {holding}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-3 text-xs font-mono">
                        <span className={market.portfolioImpact.estimatedImpact.yes >= 0 
                          ? 'text-green-500' 
                          : 'text-red-500'
                        }>
                          YES: {market.portfolioImpact.estimatedImpact.yes >= 0 ? '+' : ''}
                          {market.portfolioImpact.estimatedImpact.yes.toFixed(2)}%
                        </span>
                        <span className={market.portfolioImpact.estimatedImpact.no >= 0 
                          ? 'text-green-500' 
                          : 'text-red-500'
                        }>
                          NO: {market.portfolioImpact.estimatedImpact.no >= 0 ? '+' : ''}
                          {market.portfolioImpact.estimatedImpact.no.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'impact' && situation.exposureType === 'portfolio' && (
            <ImpactMarketGrid 
              impactMarkets={impactMarkets}
              underlyingQuestion={liquidMarket.question}
              underlyingProbability={liquidMarket.probability}
            />
          )}

          {activeTab === 'news' && (
            <NewsFeed news={situation.relatedNews} />
          )}
        </div>
      )}
    </div>
  );
}
