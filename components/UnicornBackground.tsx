
import React, { useEffect, useRef } from 'react';

export const UnicornBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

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
    <div 
      className="w-full h-full opacity-100"
      ref={containerRef}
    >
      <div 
        data-us-project="130Sm5VeWly2B6PrgviX" 
        style={{ width: '100%', height: '100%' }}
      ></div>
    </div>
  );
};
