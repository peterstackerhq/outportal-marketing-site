import React from 'react';

export const Footer: React.FC = () => {
  const textColor = { color: '#fffffa99' };

  return (
    <footer className="w-full bg-black py-20 px-8 md:px-12">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
        {/* Top Row: Logo and Primary Links */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center">
            <img 
              src="https://webfiles.outportal.ai/outportal_logo_black.svg" 
              alt="Outportal" 
              className="h-6 w-auto object-contain"
              style={{ filter: 'brightness(0) invert(1)' }}
            />
          </div>
          
          <nav className="flex flex-wrap justify-center gap-x-10 gap-y-4">
            <a href="#features" style={textColor} className="mori-font hover:text-white text-[13px] font-medium transition-colors tracking-tight">Features</a>
            <a href="#faq" style={textColor} className="mori-font hover:text-white text-[13px] font-medium transition-colors tracking-tight">FAQ</a>
            <a href="#pricing" style={textColor} className="mori-font hover:text-white text-[13px] font-medium transition-colors tracking-tight">Pricing</a>
          </nav>
        </div>
        
        {/* Bottom Row: Copyright and Tagline */}
        <div className="w-full pt-10 border-t border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
            <p style={textColor} className="mori-font text-[10px] uppercase tracking-widest font-bold">
              © 2026 Outportal. All rights reserved.
            </p>
            <div className="hidden md:block h-3 w-[1px] bg-white/10" />
            <div className="flex gap-6">
              <a href="#" style={textColor} className="mori-font hover:text-white text-[10px] uppercase tracking-widest font-bold transition-colors">Terms</a>
              <a href="#" style={textColor} className="mori-font hover:text-white text-[10px] uppercase tracking-widest font-bold transition-colors">Privacy</a>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
            <span style={textColor} className="mori-font text-[10px] uppercase tracking-widest font-bold">System Status: Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};