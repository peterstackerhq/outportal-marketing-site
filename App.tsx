import React, { useState, useEffect, useRef } from 'react';
import { Zap, Lightbulb } from 'lucide-react';
import { UnicornBackground } from './components/UnicornBackground';
import { PromptBox } from './components/PromptBox';
import { Navbar } from './components/Navbar';
import { ProductShowcase } from './components/ProductShowcase';
import { UseCases } from './components/UseCases';
import { FeatureGrid } from './components/FeatureGrid';
import { FAQ } from './components/FAQ';
import { Pricing } from './components/Pricing';
import { FullWidthCTA } from './components/FullWidthCTA';
import { Footer } from './components/Footer';
import { Testimonials } from './components/Testimonials';

// Interpolate between two hex colors
const interpolateColor = (color1: string, color2: string, factor: number): string => {
  const hex = (c: string) => parseInt(c, 16);
  const r1 = hex(color1.slice(1, 3));
  const g1 = hex(color1.slice(3, 5));
  const b1 = hex(color1.slice(5, 7));
  const r2 = hex(color2.slice(1, 3));
  const g2 = hex(color2.slice(3, 5));
  const b2 = hex(color2.slice(5, 7));
  
  const r = Math.round(r1 + (r2 - r1) * factor);
  const g = Math.round(g1 + (g2 - g1) * factor);
  const b = Math.round(b1 + (b2 - b1) * factor);
  
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
};

// Easing function for smoother transition
const easeInOutCubic = (t: number): number => {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

const App: React.FC = () => {
  const [promptValue, setPromptValue] = useState('');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const useCasesRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!useCasesRef.current || !faqRef.current) return;
      
      const useCasesTop = useCasesRef.current.offsetTop;
      const faqTop = faqRef.current.offsetTop;
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Phase 1: White to gray (hero to UseCases)
      const transitionStart = windowHeight * 0.5;
      const transitionEnd = useCasesTop - windowHeight * 0.5;
      
      // Phase 2: Gray back to white (approaching FAQ)
      const fadeBackStart = faqTop - windowHeight * 1.2;
      const fadeBackEnd = faqTop - windowHeight * 0.3;
      
      let newColor = '#FFFFFF';
      
      if (scrollY <= transitionStart) {
        // Before first transition - white
        newColor = '#FFFFFF';
      } else if (scrollY < transitionEnd) {
        // During first transition - fading to gray
        const progress = (scrollY - transitionStart) / (transitionEnd - transitionStart);
        const easedProgress = easeInOutCubic(progress);
        newColor = interpolateColor('#FFFFFF', '#FBFAFB', easedProgress);
      } else if (scrollY < fadeBackStart) {
        // Between transitions - stay gray
        newColor = '#FBFAFB';
      } else if (scrollY < fadeBackEnd) {
        // During second transition - fading back to white
        const progress = (scrollY - fadeBackStart) / (fadeBackEnd - fadeBackStart);
        const easedProgress = easeInOutCubic(progress);
        newColor = interpolateColor('#FBFAFB', '#FFFFFF', easedProgress);
      } else {
        // After FAQ reached - white
        newColor = '#FFFFFF';
      }
      
      setBgColor(newColor);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = () => {
    if (promptValue.trim()) {
      console.log('Generating portal for:', promptValue);
    }
  };

  return (
    <div 
      className="relative min-h-screen w-full flex flex-col items-center selection:bg-black/10 transition-colors duration-100"
      style={{ backgroundColor: bgColor }}
    >
      {/* Navigation - Positioned at top, floating above the frame */}
      <Navbar />

      {/* Main Content Area */}
      <main className="relative z-10 w-full flex flex-col items-center">
        
        {/* Hero Section with Rounded Rectangle Frame */}
        <div className="w-full px-4 pt-4 md:px-6 md:pt-6 h-screen flex flex-col items-center">
          <div className="w-full h-full relative overflow-hidden flex flex-col items-center justify-center bg-white rounded-[32px] md:rounded-[48px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)]">
            
            {/* Background Layer - Contained within the rounded frame */}
            <div className="absolute inset-0 z-0 bg-white">
              <UnicornBackground />
            </div>

            {/* Hero Content - Centered */}
            <div className="relative z-10 w-full px-6 flex flex-col items-center gap-10">
              <div className="flex flex-col items-center gap-4">
                <h1 
                  className="mori-font text-[2.75rem] sm:text-[3.75rem] text-center leading-[0.95] animate-in fade-in slide-in-from-bottom-4 duration-1000"
                  style={{ 
                    color: 'rgba(26, 26, 26, 0.85)',
                    letterSpacing: '-2.4px'
                  }}
                >
                  Portals to get work done.
                </h1>
                <p 
                  className="mori-font text-[18px] sm:text-[20px] text-center leading-[1.3] animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-150 max-w-lg"
                  style={{ 
                    color: 'rgba(102, 102, 102, 0.8)',
                    letterSpacing: '-0.4px'
                  }}
                >
                  One place for your clients, partners, or whoever else you’re working with today.
                </p>
              </div>
              
              <PromptBox 
                value={promptValue} 
                onChange={(v) => setPromptValue(v)} 
                onSubmit={handleSubmit}
              />
            </div>
          </div>
        </div>

        {/* Product Showcase Section */}
        <div className="w-full max-w-[1400px] px-6 mt-[-22vh] md:mt-[-28vh] relative z-20">
          <ProductShowcase />
        </div>

        {/* Testimonials Header */}
        <div className="w-full max-w-[1200px] px-6 mt-16 mb-8 relative z-10">
          <div className="flex flex-col gap-6 items-center text-center">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.05] shadow-sm">
              <Lightbulb className="w-3.5 h-3.5 text-[#5CD1A4]" />
              <span className="mori-font text-[10px] uppercase tracking-widest font-bold text-black/40">Explained Briefly</span>
            </div>
            <h2 className="mori-font text-4xl sm:text-5xl text-black leading-tight tracking-tight max-w-2xl">
              How a Portal Works
            </h2>
            <p className="mori-font text-[17px] text-black/50 max-w-xl leading-relaxed">
              A simple, secure space where you and anyone can share files, messages, and updates—all in one place.
            </p>
          </div>
        </div>

        {/* Testimonials Section - Scrolling Stack Effect */}
        <div className="w-full relative z-10">
          <Testimonials />
        </div>

        {/* Feature Header Section */}
        <div id="features" className="w-full max-w-[1200px] px-6 -mt-[20vh] mb-16 scroll-mt-24 relative z-10">
          <FeatureGrid />
        </div>

        {/* Use Cases Section - Bento Grid */}
        <div ref={useCasesRef} className="w-full relative z-10 pb-20">
          <UseCases />
        </div>

        {/* FAQ Section */}
        <div ref={faqRef} id="faq" className="w-full max-w-[1200px] px-6 mt-20 mb-20 scroll-mt-24 relative z-20">
          <FAQ />
        </div>

        {/* Pricing Section */}
        <div id="pricing" className="w-full max-w-[1200px] px-6 mb-40 scroll-mt-24">
          <Pricing />
        </div>

        {/* Full Width CTA Section */}
        <FullWidthCTA />

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
};

export default App;