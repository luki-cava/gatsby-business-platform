'use client';

import { Building2 } from 'lucide-react';

interface Props {
  businessName: string;
}

export default function Header({ businessName }: Props) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950 border-b border-zinc-800">
      <div className="max-w-[1800px] mx-auto px-6 h-12 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-medium tracking-tight text-zinc-100">
            gatsby
          </span>
          <span className="text-zinc-700 text-[10px] uppercase tracking-wider">
            parametric insurance
          </span>
        </div>

        {/* Center - Market Status */}
        <div className="hidden md:flex items-center gap-6 text-[10px] font-mono text-zinc-600">
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-zinc-500" />
            <span>Markets Live</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Updated 2m ago</span>
          </div>
        </div>

        {/* Right - Business */}
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <Building2 className="w-3.5 h-3.5" />
          <span>{businessName}</span>
        </div>
      </div>
    </header>
  );
}
