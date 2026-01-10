'use client';

import { Portfolio } from '@/types';
import { formatCurrency, formatPercent } from '@/lib/calculations';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface Props {
  portfolio: Portfolio;
  activeView: 'portfolio' | 'life';
  onViewChange: (view: 'portfolio' | 'life') => void;
}

export default function PortfolioSidebar({ portfolio, activeView, onViewChange }: Props) {
  const totalChange = portfolio.assets.reduce((sum, asset) => {
    return sum + (asset.value * asset.change24h / 100);
  }, 0);

  return (
    <aside className="w-72 fixed left-0 top-14 bottom-0 bg-zinc-950 border-r border-zinc-800 overflow-y-auto">
      <div className="p-5">
        {/* View Toggle */}
        <div className="flex gap-1 mb-6 bg-zinc-900 p-1 rounded-lg">
          <button
            onClick={() => onViewChange('portfolio')}
            className={`flex-1 py-2 text-xs font-medium rounded transition-colors ${
              activeView === 'portfolio'
                ? 'bg-zinc-800 text-zinc-100'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Portfolio
          </button>
          <button
            onClick={() => onViewChange('life')}
            className={`flex-1 py-2 text-xs font-medium rounded transition-colors ${
              activeView === 'life'
                ? 'bg-zinc-800 text-zinc-100'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Life Assets
          </button>
        </div>

        {activeView === 'portfolio' ? (
          <>
            {/* Portfolio Value */}
            <div className="mb-6">
              <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
                Portfolio Value
              </p>
              <div className="font-mono text-2xl text-zinc-100">
                {formatCurrency(portfolio.portfolioValue)}
              </div>
              <div className="flex items-center gap-2 mt-1 text-sm">
                {totalChange >= 0 ? (
                  <TrendingUp className="w-3 h-3 text-green-500" />
                ) : (
                  <TrendingDown className="w-3 h-3 text-red-500" />
                )}
                <span className={totalChange >= 0 ? 'text-green-500' : 'text-red-500'}>
                  {formatCurrency(Math.abs(totalChange))}
                </span>
                <span className="text-zinc-600">today</span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-zinc-900 rounded-lg p-3">
                <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-1">
                  Exp. Return
                </p>
                <p className="font-mono text-lg text-green-500">
                  {(portfolio.expectedReturn * 100).toFixed(2)}%
                </p>
              </div>
              <div className="bg-zinc-900 rounded-lg p-3">
                <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-1">
                  Volatility
                </p>
                <p className="font-mono text-lg text-zinc-300">
                  {(portfolio.volatility * 100).toFixed(2)}%
                </p>
              </div>
            </div>

            {/* Holdings */}
            <div>
              <h3 className="text-[10px] uppercase tracking-wider text-zinc-500 mb-3">
                Holdings
              </h3>
              <div className="space-y-1">
                {portfolio.assets.map(asset => (
                  <div 
                    key={asset.id}
                    className="flex items-center justify-between py-2 border-b border-zinc-800/50 last:border-0"
                  >
                    <div>
                      <span className="font-mono text-sm text-zinc-200">
                        {asset.ticker}
                      </span>
                      <span className="text-zinc-600 text-xs ml-2">
                        {asset.type === 'stock' ? 'Stock' : 'Bond'}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-sm text-zinc-300">
                        {formatCurrency(asset.value)}
                      </div>
                      <div className={`font-mono text-xs ${
                        asset.change24h >= 0 ? 'text-green-500' : 'text-red-500'
                      }`}>
                        {formatPercent(asset.change24h)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Life Assets Value */}
            <div className="mb-6">
              <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
                Life Assets
              </p>
              <div className="font-mono text-2xl text-zinc-100">
                {formatCurrency(portfolio.lifeAssetsValue)}
              </div>
            </div>

            {/* Life Assets List */}
            <div className="mb-6">
              <h3 className="text-[10px] uppercase tracking-wider text-zinc-500 mb-3">
                Assets
              </h3>
              <div className="space-y-2">
                {portfolio.lifeAssets.map(asset => (
                  <div 
                    key={asset.id}
                    className="bg-zinc-900 rounded-lg p-3"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-zinc-200">
                        {asset.name}
                      </span>
                      <span className="font-mono text-sm text-zinc-300">
                        {formatCurrency(asset.value)}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600">
                      {asset.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Liabilities */}
            {portfolio.liabilities.length > 0 && (
              <div>
                <h3 className="text-[10px] uppercase tracking-wider text-zinc-500 mb-3">
                  Liabilities
                </h3>
                <div className="space-y-2">
                  {portfolio.liabilities.map(liability => (
                    <div 
                      key={liability.id}
                      className="flex items-center justify-between py-2 border-b border-zinc-800/50 last:border-0"
                    >
                      <span className="text-sm text-zinc-400">
                        {liability.name}
                      </span>
                      <span className="font-mono text-sm text-red-500">
                        -{formatCurrency(liability.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Net Worth */}
        <div className="mt-6 pt-4 border-t border-zinc-800">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider text-zinc-500">
              Net Worth
            </span>
            <span className="font-mono text-lg text-zinc-100">
              {formatCurrency(portfolio.netWorth)}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
