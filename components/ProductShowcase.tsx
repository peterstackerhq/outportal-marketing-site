import React, { useState, useEffect, useRef } from 'react';

interface TemplateProps {
  title: string;
  description: string;
  link: string;
}

const TemplateCard: React.FC<TemplateProps> = ({ 
  title,
  description,
  link
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        // Calculate scale factor relative to a 1240px desktop width
        setScale(entry.contentRect.width / 1240);
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative group transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1.5">
      {/* 1. Frosted Glass Outset Layer */}
      <div 
        className="
          absolute -inset-[8px] rounded-[32px] 
          bg-white/40 backdrop-blur-md border border-black/[0.08] z-0
          shadow-[0px_1px_3px_rgba(0,0,0,0.02)]
          transition-all duration-500 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)]
        "
      />

      {/* 2. Main Card Content */}
      <div 
        className="
          relative z-10 flex flex-col bg-white rounded-[24px] border border-black/[0.06]
          shadow-[0px_0px_0px_1px_rgba(40,0,45,0.08),0px_4px_6px_0px_rgba(40,0,45,0.02),0px_8px_12px_0px_rgba(40,0,45,0.03),0px_16px_24px_0px_rgba(40,0,45,0.04),0px_24px_36px_0px_rgba(40,0,45,0.05),0px_32px_48px_0px_rgba(40,0,45,0.06)]
          transition-all duration-500 
          group-hover:shadow-[0px_0px_0px_1px_rgba(40,0,45,0.12),0px_24px_36px_0px_rgba(40,0,45,0.06),0px_36px_54px_0px_rgba(40,0,45,0.08),0px_54px_81px_0px_rgba(40,0,45,0.1)]
        "
      >
        {/* Top Section: Live Product Preview Iframe */}
        <div className="relative border-b border-black/[0.04] bg-[#F9F9F9] p-5 md:p-6 flex items-center justify-center overflow-hidden min-h-[240px] rounded-t-[24px]">
          <div className="w-full h-full relative transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]">
            <div 
              ref={containerRef}
              className="rounded-[12px] overflow-hidden shadow-[0_12px_24px_rgba(0,0,0,0.06)] bg-white border border-black/[0.04] aspect-[16/10] relative"
            >
              <div 
                className="absolute inset-0 origin-top-left"
                style={{ 
                  width: '1240px', 
                  height: '1400px',
                  transform: `scale(${scale})`,
                  pointerEvents: 'none'
                }}
              >
                <iframe 
                  src={`${link}?preview=true`}
                  className="w-full h-full border-0" 
                  scrolling="no" 
                  title={title}
                  loading="lazy" 
                />
              </div>
              
              {/* Overlay to block iframe interactions */}
              <div className="absolute inset-0 z-10 bg-transparent" />
            </div>

          </div>
        </div>

        {/* Bottom Section: Compact Metadata */}
        <div className="relative p-6 md:px-7 md:py-6 flex flex-col gap-1.5">
          {/* FLOATING INSTALL BUTTON - Straddling the border */}
          <div className="absolute right-6 top-0 -translate-y-1/2 z-30 transition-all duration-500 group-hover:scale-105">
            <button 
              className="mori-font px-6 py-2.5 rounded-full bg-white text-black text-[12px] font-bold tracking-tight hover:bg-zinc-50 transition-all active:scale-95 shadow-sm flex items-center gap-2 border border-black/[0.08]"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
              }}
            >
              <span>Install</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </button>
          </div>
          <span className="text-[10px] font-bold text-black/40 uppercase tracking-widest">Template</span>
          <h3 className="mori-font text-[17px] text-black tracking-tight leading-tight">
            {title}
          </h3>
          <p className="mori-font text-[13px] text-black/40 leading-[1.5] max-w-[95%]">
            {description}
          </p>
        </div>
        
        <a href={link} target="_blank" className="absolute inset-0 z-0 cursor-pointer" aria-label={`View ${title} live`} />
      </div>
    </div>
  );
};

export const ProductShowcase: React.FC = () => {
  return (
    <div className="w-full relative py-32 px-4 md:px-0">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-10">
        <TemplateCard 
          title="Insurance Claims Portal"
          description="Manage Insurance Claims with a customer self-service portal"
          link="https://outportal.ai/examples/insurance"
        />

        <TemplateCard 
          title="Recruitment Portal"
          description="Manage hiring from job posting to offer with candidate self-service"
          link="https://outportal.ai/examples/recruitment"
        />

        <TemplateCard 
          title="Solar Installation Tracker"
          description="Manage solar installations from lead to completion with crew scheduling and customer portal"
          link="https://outportal.ai/examples/solar"
        />
      </div>
    </div>
  );
};