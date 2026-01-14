
import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollThreshold = 50;
      if (window.scrollY > scrollThreshold) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Branding colors with transparency for background bleed-through
  const brandColor = 'rgba(26, 26, 26, 0.85)';
  const linkColor = 'rgba(0, 0, 0, 0.5)'; 
  
  const brandLogoFilter = 'brightness(0) opacity(0.85)';

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] flex justify-center transition-all duration-500 ease-in-out pointer-events-none ${isScrolled ? 'pt-4' : 'pt-6 md:pt-10'}`}>
        <div 
          className={`
            flex items-center justify-between transition-all duration-500 ease-in-out pointer-events-auto
            ${isScrolled 
              ? 'w-[92%] max-w-[850px] px-5 md:px-6 py-3.5 rounded-full bg-white/80 backdrop-blur-xl border border-black/[0.08] shadow-[0_24px_48px_rgba(0,0,0,0.12)]' 
              : 'w-[92%] max-w-[1440px] px-6 md:px-10 py-6 bg-transparent border-transparent'
            }
          `}
        >
          {/* Logo Section */}
          <div className="flex items-center pl-2">
            <img 
              src="https://webfiles.outportal.ai/outportal_logo_black.svg" 
              alt="Outportal Logo" 
              className="transition-all duration-500 object-contain h-[24px] md:h-[28px]"
              style={{ 
                filter: 'brightness(0)',
                opacity: isScrolled ? 1 : 0.85 
              }} 
            />
          </div>

          {/* Desktop Links Section */}
          <div className="hidden md:flex items-center gap-10 mori-font text-[13px] font-medium">
            <a 
              href="#features" 
              style={{ color: isScrolled ? 'rgba(0,0,0,0.6)' : linkColor }} 
              className="hover:opacity-100 transition-colors"
            >
              Features
            </a>
            <a 
              href="#faq" 
              style={{ color: isScrolled ? 'rgba(0,0,0,0.6)' : linkColor }} 
              className="hover:opacity-100 transition-colors"
            >
              FAQ
            </a>
            <a 
              href="#pricing" 
              style={{ color: isScrolled ? 'rgba(0,0,0,0.6)' : linkColor }} 
              className="hover:opacity-100 transition-colors"
            >
              Pricing
            </a>
          </div>

          {/* CTA & Mobile Toggle Section */}
          <div className="flex items-center gap-2 md:gap-6 pr-1 md:pr-2">
            <button 
              className="hidden md:block mori-font font-semibold hover:opacity-70 transition-all active:scale-95 whitespace-nowrap text-[13px]"
              style={{ color: isScrolled ? 'black' : brandColor }}
            >
              Sign In
            </button>
            <button 
              className="mori-font rounded-full text-white font-semibold hover:brightness-110 transition-all shadow-lg active:scale-95 whitespace-nowrap px-5 md:px-6 py-2 md:py-2.5 text-[12px] md:text-[13px]"
              style={{ 
                backgroundColor: isScrolled ? 'black' : brandColor, 
                boxShadow: isScrolled ? '0 12px 24px -6px rgba(0,0,0,0.3)' : '0 16px 32px -8px rgba(26, 26, 26, 0.3)' 
              }}
            >
              Get Started
            </button>

            {/* Two Lines Hamburger Button */}
            <button 
              onClick={toggleMenu}
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 transition-all active:scale-90"
              aria-label="Toggle menu"
            >
              <span 
                className={`h-0.5 w-6 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1' : ''}`}
                style={{ backgroundColor: isScrolled || isMenuOpen ? 'black' : brandColor }}
              />
              <span 
                className={`h-0.5 w-6 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1' : ''}`}
                style={{ backgroundColor: isScrolled || isMenuOpen ? 'black' : brandColor }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-[110] bg-white/95 backdrop-blur-2xl transition-all duration-500 ease-in-out md:hidden ${
          isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full px-8 gap-8">
          <nav className="flex flex-col items-center gap-8">
            <a 
              href="#features" 
              onClick={toggleMenu}
              className="mori-font text-[32px] text-black hover:opacity-50 transition-opacity tracking-tight"
            >
              Features
            </a>
            <a 
              href="#faq" 
              onClick={toggleMenu}
              className="mori-font text-[32px] text-black hover:opacity-50 transition-opacity tracking-tight"
            >
              FAQ
            </a>
            <a 
              href="#pricing" 
              onClick={toggleMenu}
              className="mori-font text-[32px] text-black hover:opacity-50 transition-opacity tracking-tight"
            >
              Pricing
            </a>
          </nav>

          <div className="w-full h-[1px] bg-black/5 max-w-[200px]" />

          <div className="flex flex-col items-center gap-6">
            <button className="mori-font text-[17px] font-semibold text-black">
              Sign In
            </button>
            <button 
              className="mori-font px-10 py-4 rounded-full bg-black text-white text-[15px] font-bold shadow-2xl active:scale-95"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
