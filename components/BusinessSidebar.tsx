'use client';

import { BusinessProfile } from '@/types';
import { formatCurrency } from '@/lib/calculations';

interface Props {
  profile: BusinessProfile;
  activeHedgeValue: number;
  coveragePercent: number;
}

export default function BusinessSidebar({ profile, activeHedgeValue, coveragePercent }: Props) {
  const { business, assets, existingInsurance } = profile;

  const totalInsurancePremium = existingInsurance.reduce((sum, p) => sum + p.premium, 0);

  return (
    <aside className="w-64 fixed left-0 top-12 bottom-0 bg-zinc-950 border-r border-zinc-800 overflow-y-auto">
      <div className="p-4">
        {/* Business Info */}
        <div className="mb-6">
          <p className="font-mono text-sm text-zinc-200 mb-1">
            {business.name}
          </p>
          <div className="space-y-0.5 text-[10px] text-zinc-600">
            <p>{business.headquarters}</p>
            <p>{business.employees} employees · {business.industry}</p>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-2 mb-6">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded p-2">
            <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-0.5">
              Revenue
            </p>
            <p className="font-mono text-sm text-zinc-200">
              {formatCurrency(business.revenue / 1000000, 1)}M
            </p>
          </div>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded p-2">
            <p className="text-[10px] uppercase tracking-wider text-zinc-600 mb-0.5">
              Assets
            </p>
            <p className="font-mono text-sm text-zinc-200">
              {formatCurrency(profile.totalAssetValue / 1000000, 1)}M
            </p>
          </div>
        </div>

        {/* Coverage Status */}
        <div className="mb-6">
          <h3 className="text-[10px] uppercase tracking-wider text-zinc-600 mb-2">
            Coverage
          </h3>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-zinc-500">Active Hedges</span>
              <span className="font-mono text-xs text-zinc-300">
                {formatCurrency(activeHedgeValue)}
              </span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-zinc-500">Coverage</span>
              <span className="font-mono text-xs text-zinc-300">
                {coveragePercent}%
              </span>
            </div>
            <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-zinc-500 rounded-full transition-all duration-300"
                style={{ width: `${coveragePercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Assets */}
        <div className="mb-6">
          <h3 className="text-[10px] uppercase tracking-wider text-zinc-600 mb-2">
            Properties
          </h3>
          <div className="space-y-1">
            {assets.filter(a => a.type === 'property').map(asset => (
              <div 
                key={asset.id}
                className="flex items-center justify-between py-1.5 border-b border-zinc-800/50 last:border-0"
              >
                <div>
                  <span className="text-xs text-zinc-400">{asset.name}</span>
                  {asset.riskZone && (
                    <p className="text-[10px] text-zinc-600">{asset.riskZone}</p>
                  )}
                </div>
                <span className="font-mono text-[10px] text-zinc-500">
                  {formatCurrency(asset.value / 1000000, 1)}M
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Traditional Insurance */}
        <div>
          <h3 className="text-[10px] uppercase tracking-wider text-zinc-600 mb-2">
            Existing Insurance
          </h3>
          <div className="space-y-1">
            {existingInsurance.map(policy => (
              <div 
                key={policy.id}
                className="bg-zinc-900/50 border border-zinc-800 rounded p-2"
              >
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-xs text-zinc-400">{policy.type}</span>
                  <span className="font-mono text-[10px] text-zinc-500">
                    {formatCurrency(policy.premium)}/yr
                  </span>
                </div>
                <p className="text-[10px] text-zinc-600">
                  {policy.provider}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-2 pt-2 border-t border-zinc-800 flex items-center justify-between">
            <span className="text-[10px] text-zinc-600">Total Premiums</span>
            <span className="font-mono text-xs text-zinc-400">
              {formatCurrency(totalInsurancePremium)}/yr
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
