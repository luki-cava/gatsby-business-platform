'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import PortfolioSidebar from '@/components/PortfolioSidebar';
import PortfolioChart from '@/components/PortfolioChart';
import ExposureOverview from '@/components/ExposureOverview';
import SituationCard from '@/components/SituationCard';
import HedgingPanel from '@/components/HedgingPanel';
import InsuranceBundle from '@/components/InsuranceBundle';
import { alexPortfolio, portfolioSituations, lifeSituations } from '@/lib/mockData';
import { Shield } from 'lucide-react';

export default function Dashboard() {
  const [activeView, setActiveView] = useState<'portfolio' | 'life'>('portfolio');
  const [showInsurance, setShowInsurance] = useState(false);

  const situations = activeView === 'portfolio' ? portfolioSituations : lifeSituations;
  const totalValue = activeView === 'portfolio' ? alexPortfolio.portfolioValue : alexPortfolio.lifeAssetsValue;

  return (
    <div className="min-h-screen bg-zinc-950">
      <Header />
      <PortfolioSidebar 
        portfolio={alexPortfolio} 
        activeView={activeView}
        onViewChange={setActiveView}
      />
      
      {/* Main Content */}
      <main className="ml-72 pt-14">
        <div className="max-w-[1200px] mx-auto p-6">
          {/* Page Header with Insure Me Button */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="font-mono text-xl text-zinc-100 mb-1">
                {activeView === 'portfolio' ? 'Portfolio Exposures' : 'Life Exposures'}
              </h1>
              <p className="text-sm text-zinc-500">
                {activeView === 'portfolio' 
                  ? 'Monitor prediction markets affecting your financial assets'
                  : 'Track events that impact your non-financial assets and liabilities'
                }
              </p>
            </div>
            <button
              onClick={() => setShowInsurance(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-zinc-100 text-zinc-900 rounded-lg font-medium text-sm hover:bg-zinc-200 transition-colors"
            >
              <Shield className="w-4 h-4" />
              Insure Me
            </button>
          </div>

          {/* Overview Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            {activeView === 'portfolio' && (
              <PortfolioChart portfolio={alexPortfolio} />
            )}
            <div className={activeView === 'portfolio' ? 'lg:col-span-2' : 'lg:col-span-3'}>
              <ExposureOverview 
                situations={situations} 
                title={activeView === 'portfolio' ? 'Risk Exposure' : 'Life Exposure'}
              />
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-3 mb-6">
            <div className="bg-zinc-900/30 border border-zinc-800 rounded-lg p-4">
              <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-1">
                Situations
              </p>
              <p className="font-mono text-xl text-zinc-200">
                {situations.length}
              </p>
            </div>
            <div className="bg-zinc-900/30 border border-zinc-800 rounded-lg p-4">
              <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-1">
                Markets
              </p>
              <p className="font-mono text-xl text-zinc-200">
                {situations.reduce((sum, s) => sum + s.markets.length, 0)}
              </p>
            </div>
            <div className="bg-zinc-900/30 border border-zinc-800 rounded-lg p-4">
              <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-1">
                High Exposure
              </p>
              <p className="font-mono text-xl text-zinc-200">
                {situations.filter(s => s.exposureScore >= 70).length}
              </p>
            </div>
            <div className="bg-zinc-900/30 border border-zinc-800 rounded-lg p-4">
              <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-1">
                Hedge Potential
              </p>
              <p className="font-mono text-xl text-green-500">
                70%
              </p>
            </div>
          </div>

          {/* Hedging Panel - Only show for portfolio */}
          {activeView === 'portfolio' && (
            <div className="mb-6">
              <HedgingPanel 
                portfolio={alexPortfolio} 
                situations={portfolioSituations} 
              />
            </div>
          )}

          {/* Situations */}
          <div className="mb-6">
            <h2 className="font-mono text-sm font-medium text-zinc-100 uppercase tracking-wider mb-4">
              {activeView === 'portfolio' ? 'Market Situations' : 'Life Situations'}
            </h2>
            <div className="space-y-3">
              {situations
                .sort((a, b) => b.exposureScore - a.exposureScore)
                .map((situation, index) => (
                  <SituationCard 
                    key={situation.id} 
                    situation={situation}
                    index={index}
                  />
                ))}
            </div>
          </div>
        </div>
      </main>

      {/* Insurance Bundle Modal */}
      <InsuranceBundle
        isOpen={showInsurance}
        onClose={() => setShowInsurance(false)}
        situations={situations}
        exposureType={activeView}
        totalValue={totalValue}
      />
    </div>
  );
}
