'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import BusinessSidebar from '@/components/BusinessSidebar';
import ExposureOverview from '@/components/ExposureOverview';
import SituationCard from '@/components/SituationCard';
import ActiveHedges from '@/components/ActiveHedges';
import InsuranceBundle from '@/components/InsuranceBundle';
import { 
  businessProfile, 
  exposures, 
  situations, 
  activeHedges,
  recommendedBundle 
} from '@/lib/mockData';

export default function Dashboard() {
  const [showInsuranceModal, setShowInsuranceModal] = useState(false);

  const activeHedgeValue = activeHedges.reduce((sum, h) => sum + h.notional, 0);
  const totalExposure = exposures.reduce((sum, e) => sum + e.potentialLoss, 0);
  const coveragePercent = Math.round((activeHedgeValue / totalExposure) * 100);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Header businessName={businessProfile.business.name} />
      
      <BusinessSidebar 
        profile={businessProfile}
        activeHedgeValue={activeHedgeValue}
        coveragePercent={coveragePercent}
      />

      {/* Main Content */}
      <main className="pl-64 pt-12">
        <div className="max-w-[1000px] mx-auto p-6 space-y-5">
          
          {/* Top Action Bar */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-mono text-sm text-zinc-100 mb-0.5">
                Risk Dashboard
              </h1>
              <p className="text-[10px] text-zinc-600">
                Identify and hedge business exposures with parametric insurance
              </p>
            </div>
            <button
              onClick={() => setShowInsuranceModal(true)}
              className="px-4 py-2 bg-zinc-800 text-zinc-200 rounded font-mono text-xs hover:bg-zinc-700 transition-colors border border-zinc-700"
            >
              Get Protected
            </button>
          </div>

          {/* Exposure Overview */}
          <ExposureOverview exposures={exposures} />

          {/* Active Hedges */}
          <ActiveHedges contracts={activeHedges} />

          {/* Situations */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-mono text-xs font-medium text-zinc-400 uppercase tracking-wider">
                Risk Situations
              </h2>
              <p className="text-[10px] text-zinc-600">
                {situations.length} situations · {situations.reduce((sum, s) => sum + s.markets.length, 0)} markets
              </p>
            </div>
            
            <div className="space-y-3">
              {situations.map((situation, index) => (
                <SituationCard 
                  key={situation.id}
                  situation={situation}
                  index={index}
                  onAddToBundle={(marketId, situationId) => {
                    console.log('Add to bundle:', marketId, situationId);
                  }}
                />
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-300 mb-0.5">
                  Recommended bundle provides {recommendedBundle.coverageScore}% coverage
                </p>
                <p className="text-[10px] text-zinc-600">
                  42% less than traditional insurance quotes
                </p>
              </div>
              <button
                onClick={() => setShowInsuranceModal(true)}
                className="px-4 py-2 bg-zinc-900 text-zinc-400 rounded font-mono text-xs hover:bg-zinc-800 transition-colors border border-zinc-800"
              >
                Build Bundle
              </button>
            </div>
          </div>

        </div>
      </main>

      {/* Insurance Bundle Modal */}
      <InsuranceBundle
        isOpen={showInsuranceModal}
        onClose={() => setShowInsuranceModal(false)}
        bundle={recommendedBundle}
        situations={situations}
        annualRevenue={businessProfile.business.revenue}
      />
    </div>
  );
}
