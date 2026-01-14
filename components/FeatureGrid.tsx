import React from 'react';
import { Zap } from 'lucide-react';

export const FeatureGrid: React.FC = () => {
  return (
    <div className="w-full flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
      {/* Header Section */}
      <div className="flex flex-col gap-6 items-center text-center">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.05] shadow-sm">
           <Zap className="w-3.5 h-3.5 text-[#ff5f2e]" fill="#ff5f2e" />
           <span className="mori-font text-[10px] uppercase tracking-widest font-bold text-black/40">Built to outperform</span>
        </div>
        <h2 className="mori-font text-4xl sm:text-5xl text-black leading-tight tracking-tight max-w-2xl">
          Think outside the inbox.
        </h2>
        <p className="mori-font text-[17px] text-black/50 max-w-xl leading-relaxed">
          Build a smarter, more secure bridge between your business and the rest of the world.
        </p>
      </div>

      {/* Feature cards hidden for now per user request */}
    </div>
  );
};