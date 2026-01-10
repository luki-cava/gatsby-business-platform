'use client';

import { Activity } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/90 backdrop-blur border-b border-zinc-800">
      <div className="max-w-[1800px] mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-lg font-medium tracking-tight">
            gatsby
          </span>
          <span className="text-zinc-600 text-xs">
            risk layer
          </span>
        </div>

        {/* Center - Market Status */}
        <div className="hidden md:flex items-center gap-6 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-2">
            <span>SPX</span>
            <span className="text-zinc-300">5,847.23</span>
            <span className="text-green-500">+0.42%</span>
          </div>
          <div className="flex items-center gap-2">
            <span>NDQ</span>
            <span className="text-zinc-300">20,532.18</span>
            <span className="text-green-500">+0.58%</span>
          </div>
          <div className="flex items-center gap-2">
            <span>RUT</span>
            <span className="text-zinc-300">2,287.45</span>
            <span className="text-red-500">-0.21%</span>
          </div>
        </div>

        {/* Right - User */}
        <div className="flex items-center gap-2 text-sm text-zinc-400">
          <Activity className="w-4 h-4" />
          <span>Alex Michael</span>
        </div>
      </div>
    </header>
  );
}
