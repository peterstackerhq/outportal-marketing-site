import React, { useEffect } from 'react';

export const FullWidthCTA: React.FC = () => {
  useEffect(() => {
    // Only initialize if not already done
    const initUnicorn = () => {
      // @ts-ignore
      if (window.UnicornStudio && typeof window.UnicornStudio.init === 'function') {
        // @ts-ignore
        window.UnicornStudio.init();
      }
    };

    if (!(window as any).UnicornStudio) {
      (window as any).UnicornStudio = { isInitialized: false };
      const script = document.createElement('script');
      script.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.0.0/dist/unicornStudio.umd.js";
      script.async = true;
      script.onload = () => {
        if (!(window as any).UnicornStudio.isInitialized) {
          initUnicorn();
          (window as any).UnicornStudio.isInitialized = true;
        }
      };
      document.head.appendChild(script);
    } else {
      initUnicorn();
    }
  }, []);

  return (
    <div className="w-full bg-black min-h-[80vh] flex items-center relative overflow-hidden">
      {/* Unicorn Background Layer for CTA */}
      <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
         <div 
          data-us-project="x1nd9ZjCJzGOlLsLC5Ow" 
          style={{ width: '100%', height: '100%' }}
        ></div>
      </div>

      <div className="max-w-[1440px] mx-auto w-full px-8 md:px-20 relative z-10 py-32">
        <div className="flex flex-col gap-12 lg:gap-16">
          <h2 className="mori-font text-[44px] md:text-[68px] lg:text-[84px] leading-[1.1] tracking-tight text-white max-w-5xl">
            <span className="opacity-60">The world sits outside your building.</span><br />
            <span>Don't meet them in a messy inbox.</span><br />
            <span className="text-[#FF5F2F]">Build a dedicated space for the work that matters.</span>
          </h2>
          
          <div className="flex flex-col md:flex-row items-center gap-10">
            <button className="mori-font px-12 py-5 rounded-full bg-white text-black text-lg font-bold hover:bg-zinc-200 transition-all shadow-2xl active:scale-95 whitespace-nowrap">
              Try it now
            </button>
          </div>
        </div>
      </div>

      {/* Decorative gradient overlay to ensure text contrast on the left side */}
      <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-black via-black/40 to-transparent pointer-events-none z-[1]" />
    </div>
  );
};