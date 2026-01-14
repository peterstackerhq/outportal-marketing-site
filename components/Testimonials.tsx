import React, { useEffect, useRef, useState } from 'react';
import { Sun, Mail, Lock, ArrowRight, CheckCircle2, ShieldCheck, Globe, Clock, Database, Star, Home, Layers, Ruler, MapPin, Tablet, Smartphone, Monitor, User, Calculator, FileText, MessageSquare, CreditCard, ChevronRight, Settings2 } from 'lucide-react';

interface StepContent {
  overline: string;
  title: string;
  description: string;
  accent: string;
  illustration: React.ReactNode;
}

const PRIMARY_GREEN = '#5CD1A4';
const DEEP_GREEN = '#065F46';
const LIGHT_GREEN = '#F0FDF4';

const HeliosDashboardView = () => (
  <div className="w-full max-w-[640px] bg-[#F9FAFB] rounded-[32px] border border-zinc-200 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col font-sans">
    {/* Navigation */}
    <div className="h-14 bg-white border-b border-zinc-100 px-6 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-[#5CD1A4] rounded-lg flex items-center justify-center text-white shadow-sm">
          <Sun className="w-4 h-4" fill="currentColor" />
        </div>
        <span className="mori-font text-[14px] text-zinc-900">Helios Solar</span>
      </div>
      <div className="flex items-center gap-4">
        {/* Profile Picture Placeholder aligned with Slide 2 styling */}
        <div className="w-8 h-8 bg-[#5CD1A4]/10 rounded-full border-2 border-white shadow-sm" />
      </div>
    </div>

    {/* Dashboard Grid */}
    <div className="p-6 grid grid-cols-12 gap-5">
      
      {/* Left Column: Checklist & Actions */}
      <div className="col-span-12 lg:col-span-7 flex flex-col gap-5">
        
        {/* Before Installation Checklist */}
        <div className="bg-white rounded-2xl p-5 border border-zinc-100 shadow-sm">
          <h6 className="text-[13px] font-bold text-zinc-900 mb-4">Before Your Installation</h6>
          <div className="space-y-3">
            {[
              { text: "Clear access to your electrical panel", done: true },
              { text: "Move vehicles from the driveway", done: true },
              { text: "Ensure someone 18+ is available on-site", done: false },
              { text: "Secure pets inside during installation", done: false }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div 
                  className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors duration-300 ${item.done ? 'bg-[#5CD1A4] text-white' : 'border-2 border-zinc-100'}`}
                >
                  {item.done && <CheckCircle2 className="w-3.5 h-3.5" />}
                </div>
                <span className={`text-[12px] ${item.done ? 'text-zinc-400 line-through' : 'text-zinc-600 font-medium'}`}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Right Column: Team & Finance */}
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-5">
        
        {/* Your Team */}
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-zinc-50">
            <h6 className="text-[13px] font-bold text-zinc-900">Your Team</h6>
          </div>
          <div className="p-4 space-y-4">
            {[
              { name: "Sarah Mitchell", role: "Project Manager", initials: "SM", color: "bg-[#5CD1A4]/10 text-[#065F46]" },
              { name: "Marcus Rodriguez", role: "Lead Installer", initials: "MR", color: "bg-[#5CD1A4]/10 text-[#065F46]" }
            ].map((member, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold ${member.color}`}>
                    {member.initials}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[12px] font-bold text-zinc-900">{member.name}</span>
                    <span className="text-[10px] text-zinc-400 font-medium">{member.role}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#5CD1A4]" />
                </div>
              </div>
            ))}
            <button className="w-full mt-2 py-2.5 rounded-xl border border-[#5CD1A4]/20 text-[#065F46] text-[11px] font-bold flex items-center justify-center gap-2 hover:bg-[#5CD1A4]/5 transition-colors">
              <MessageSquare className="w-3.5 h-3.5" />
              Send a Message
            </button>
          </div>
        </div>

      </div>
    </div>
  </div>
);

const HeliosAppIllustration = ({ scale = 1, showShadow = true }: { scale?: number, showShadow?: boolean }) => (
  <div 
    className={`w-full max-w-[520px] bg-white rounded-[32px] border border-zinc-200 overflow-hidden flex flex-col origin-center transition-transform duration-500`}
    style={{ 
      transform: `scale(${scale})`,
      boxShadow: showShadow ? '0 32px 64px -12px rgba(0,0,0,0.12)' : 'none'
    }}
  >
    <div className="h-14 md:h-16 bg-white border-b border-zinc-100 px-4 md:px-6 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 md:w-8 md:h-8 bg-[#5CD1A4] rounded-lg flex items-center justify-center text-white shadow-sm">
          <Sun className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" />
        </div>
        <span className="mori-font text-[14px] md:text-[16px] text-zinc-900 tracking-tight">Helios Solar</span>
      </div>
      <div className="hidden sm:flex items-center gap-4 md:gap-6">
        <span className="text-[10px] md:text-[12px] font-bold text-[#065F46] bg-[#5CD1A4]/10 px-3 py-1.5 rounded-xl">My Project</span>
        <span className="text-[10px] md:text-[12px] font-bold text-zinc-400">Documents</span>
      </div>
      <div className="w-7 h-7 md:w-8 md:h-8 bg-[#5CD1A4]/10 rounded-full border-2 border-white shadow-sm" />
    </div>
    <div className="relative h-36 md:h-44 overflow-hidden">
      <img src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="Solar panels" />
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end gap-1">
        <span className="text-[8px] md:text-[10px] font-bold text-white/60 tracking-widest uppercase">Project #PRJ-1006</span>
        <h4 className="mori-font text-[22px] md:text-[28px] text-white leading-tight">Welcome back</h4>
        <div className="flex items-center gap-1.5 text-white/80 mb-4 md:mb-6">
          <MapPin className="w-3 h-3" />
          <span className="text-[10px] md:text-[11px] font-medium truncate">4821 Redbonnet Lane, Austin, TX</span>
        </div>
      </div>
    </div>
    <div className="px-4 md:px-6 -mt-6 md:-mt-8 relative z-10 pb-8 md:pb-10">
      <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-zinc-100 p-6 md:p-8 flex flex-col gap-6 md:gap-10">
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-1.5 items-start">
            <span className="inline-flex w-fit items-center gap-1.5 px-2 py-1 bg-[#5CD1A4]/10 text-[#065F46] text-[9px] md:text-[10px] font-bold rounded-full uppercase tracking-wider">
              <div className="w-1.5 h-1.5 bg-[#5CD1A4] rounded-full" />
              Project Active
            </span>
            <h5 className="mori-font text-[18px] md:text-[22px] text-zinc-900">Coastal House</h5>
            <p className="text-[10px] md:text-[12px] text-zinc-400 font-medium">Scheduled installation: May 14, 2026</p>
          </div>
          <div className="text-right">
             <span className="mori-font text-[28px] md:text-[32px] text-[#5CD1A4] leading-none">100%</span>
             <p className="text-[9px] md:text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Complete</p>
          </div>
        </div>
        <div className="relative mt-2">
          <div className="absolute top-[18px] md:top-[20px] left-[15px] right-[15px] h-[2px] bg-[#5CD1A4]/30 z-0" />
          <div className="flex justify-between relative z-10">
            {[ "Consultation", "Design", "Installation", "Activation" ].map((label, i) => (
              <div key={i} className="flex flex-col items-center gap-2 md:gap-3">
                <div className="w-9 h-9 md:w-10 md:h-10 bg-[#5CD1A4] rounded-full flex items-center justify-center text-white shadow-lg ring-[4px] md:ring-[6px] ring-white">
                  <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <span className="text-[9px] md:text-[10px] font-bold text-zinc-600 whitespace-nowrap">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

const steps: StepContent[] = [
  {
    overline: "HOW IT WORKS",
    title: "Every portal user gets their own unique login",
    description: "Security first. Give each client, partner, or teammate a dedicated account. Control exactly what they see and when they see it with granular authentication tailored to your brand.",
    accent: PRIMARY_GREEN,
    illustration: (
      <div className="w-full max-w-[400px] bg-white rounded-[32px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.12)] border border-zinc-100 overflow-hidden flex flex-col">
        <div className="p-8 pb-4 flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 bg-[#5CD1A4] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#5CD1A4]/20">
              <Sun className="w-8 h-8" fill="currentColor" />
            </div>
            <span className="mori-font text-[22px] text-zinc-900 tracking-tight">Helios Solar</span>
          </div>
          <div className="text-center">
            <h4 className="text-[20px] font-bold text-zinc-900 tracking-tight">Welcome back</h4>
            <p className="text-zinc-400 text-sm mt-1">Enter your details to access your portal</p>
          </div>
        </div>
        <div className="p-8 pt-4 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest pl-1">Email</label>
            <div className="w-full h-12 bg-zinc-50 border border-zinc-200 rounded-xl px-4 flex items-center gap-3">
              <Mail className="w-4 h-4 text-zinc-300" />
              <div className="w-24 h-2 bg-zinc-200 rounded-full" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest pl-1">Password</label>
            <div className="w-full h-12 bg-zinc-50 border border-zinc-200 rounded-xl px-4 flex items-center gap-3">
              <Lock className="w-4 h-4 text-zinc-300" />
              <div className="flex gap-1.5">
                {[1,2,3,4,5,6].map(i => <div key={i} className="w-1.5 h-1.5 bg-zinc-200 rounded-full" />)}
              </div>
            </div>
          </div>
          <button className="w-full h-12 bg-[#18181B] text-white rounded-xl font-bold text-sm mt-4 flex items-center justify-center gap-2 hover:bg-black transition-colors active:scale-95">
            Sign In
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="h-2 w-full bg-[#5CD1A4]" />
      </div>
    )
  },
  {
    overline: "HOW IT WORKS",
    title: "You decide exactly what files, tasks, and data they can see",
    description: "Design personalized interfaces that strictly follow your business logic. Whether it’s a solar installation tracker or a legal vault, your users only access the data and tools meant for them.",
    accent: PRIMARY_GREEN,
    illustration: (
      <div className="w-full px-4 flex items-center justify-center">
        <HeliosAppIllustration scale={1} />
      </div>
    )
  },
  {
    overline: "HOW IT WORKS",
    title: "They log in anytime to find answers, share updates, and move projects forward",
    description: "Your portal is always ready, whether your users are at their desk or on the move. Provide a seamless experience that adapts beautifully to phones, tablets, and desktops.",
    accent: PRIMARY_GREEN,
    illustration: (
      <div className="relative w-full h-full flex items-center justify-center px-4">
        <div className="transform transition-all duration-700 hover:scale-[1.02]">
           <HeliosDashboardView />
        </div>
      </div>
    )
  }
];

export const Testimonials: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalHeight = rect.height;
      const progress = Math.max(0, Math.min(1, -rect.top / (totalHeight - windowHeight)));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: '240vh' }}>
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden px-6">
        <div className="relative w-full max-w-[1400px] h-[75vh] md:h-[80vh]">
          {steps.map((data, index) => {
            const stepRange = 1 / steps.length;
            const startVisible = index * stepRange;
            const endVisible = (index + 1) * stepRange;
            
            let opacity = 1;
            let scale = 1;
            let translateY = 0;
            let rotate = 0;
            let zIndex = steps.length - index;

            const stackOffset = 32; 
            const stackScaleReduction = 0.04;

            if (scrollProgress < startVisible) {
              const currentStep = Math.floor(scrollProgress / stepRange);
              const depth = index - currentStep;
              const topCardProgress = (scrollProgress % stepRange) / stepRange;
              const threshold = 0.6;
              let stackTransition = 0;
              if (topCardProgress > threshold) {
                stackTransition = (topCardProgress - threshold) / (1 - threshold);
              }
              const effectiveDepth = depth - stackTransition;
              scale = 1 - (effectiveDepth * stackScaleReduction);
              translateY = effectiveDepth * stackOffset;
              opacity = 1;
            } else if (scrollProgress >= startVisible && scrollProgress < endVisible) {
              const localProgress = (scrollProgress - startVisible) / stepRange;
              const flickThreshold = 0.65;
              if (localProgress < flickThreshold) {
                translateY = -localProgress * 15; 
                opacity = 1;
                scale = 1;
                rotate = 0;
              } else {
                const normalizedFlick = (localProgress - flickThreshold) / (1 - flickThreshold);
                const easeInFlick = Math.pow(normalizedFlick, 3);
                translateY = -15 - (easeInFlick * 900);
                rotate = easeInFlick * -12;
                opacity = 1 - Math.pow(normalizedFlick, 2);
                scale = 1 + (easeInFlick * 0.12);
              }
            } else {
              opacity = 0;
              translateY = -1500;
              scale = 1.3;
              rotate = -20;
            }

            return (
              <div 
                key={index}
                className="absolute inset-0 flex items-center justify-center transition-all duration-75 ease-out"
                style={{ 
                  opacity, 
                  transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotate}deg)`,
                  zIndex,
                  pointerEvents: opacity < 0.1 ? 'none' : 'auto'
                }}
              >
                <div className="bg-white rounded-[48px] overflow-hidden border border-black/[0.06] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.12)] w-full h-full flex flex-col md:flex-row">
                  <div className="flex-1 p-10 md:p-20 flex flex-col justify-center h-full relative">
                    <div className="flex flex-col gap-8 max-w-[600px]">
                       <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.05] shadow-sm w-fit">
                         <Settings2 className="w-3.5 h-3.5" style={{ color: data.accent }} />
                         <span className="mori-font text-[10px] uppercase tracking-widest font-bold text-black/40">{data.overline}</span>
                       </div>
                       <h3 className="mori-font text-[28px] md:text-[44px] text-black leading-[1.1] tracking-tight">
                         {data.title}
                       </h3>
                       <p className="mori-font text-[15px] md:text-[17px] text-black/40 leading-relaxed">
                         {data.description}
                       </p>
                    </div>
                  </div>
                  <div className="flex-1 bg-[#F9F9FB] border-l border-zinc-100 flex items-center justify-center p-6 md:p-12 overflow-hidden relative">
                     <div className="relative z-10 w-full h-full flex items-center justify-center">
                        {data.illustration}
                     </div>
                     <div 
                        className="absolute -bottom-20 -right-20 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20"
                        style={{ backgroundColor: data.accent }}
                      />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
