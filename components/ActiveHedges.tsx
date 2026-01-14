'use client';

import { ParametricContract } from '@/types';
import { formatCurrency } from '@/lib/calculations';

interface Props {
  contracts: ParametricContract[];
}

export default function ActiveHedges({ contracts }: Props) {
  const totalNotional = contracts.reduce((sum, c) => sum + c.notional, 0);
  const totalPnL = contracts.reduce((sum, c) => sum + c.pnl, 0);

  if (contracts.length === 0) {
    return (
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-5">
        <h2 className="font-mono text-xs font-medium text-zinc-400 uppercase tracking-wider mb-4">
          Active Hedges
        </h2>
        <div className="text-center py-6 text-zinc-600 text-xs">
          No active positions
        </div>
      </div>
    );
  }

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-mono text-xs font-medium text-zinc-400 uppercase tracking-wider">
          Active Hedges
        </h2>
        <div className="flex items-center gap-4 text-[10px]">
          <div>
            <span className="text-zinc-600">Notional </span>
            <span className="font-mono text-zinc-400">{formatCurrency(totalNotional)}</span>
          </div>
          <div>
            <span className="text-zinc-600">P&L </span>
            <span className={`font-mono ${totalPnL >= 0 ? 'text-zinc-300' : 'text-zinc-500'}`}>
              {totalPnL >= 0 ? '+' : ''}{formatCurrency(totalPnL)}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {contracts.map(contract => (
          <div 
            key={contract.id}
            className="bg-zinc-800/30 rounded p-3 border border-zinc-800/50"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">
                    {contract.position}
                  </span>
                  <span className="text-sm text-zinc-300">
                    {contract.triggerEvent}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-xs text-zinc-300">
                  {formatCurrency(contract.notional)}
                </p>
                <p className={`font-mono text-[10px] ${
                  contract.pnl >= 0 ? 'text-zinc-400' : 'text-zinc-600'
                }`}>
                  {contract.pnl >= 0 ? '+' : ''}{formatCurrency(contract.pnl)}
                </p>
              </div>
            </div>
            
            <div className="flex items-center justify-between text-[10px] text-zinc-600">
              <span>Entry {(contract.entryPrice * 100).toFixed(1)}% · Current {(contract.currentPrice * 100).toFixed(1)}%</span>
              <span>
                {contract.status === 'active' ? 'Exp ' : 'Settled '}
                {new Date(contract.settlementDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
