
import React from 'react';
import { Check, Coins } from 'lucide-react';

const PricingTier = ({ 
  name, 
  price, 
  description, 
  features, 
  cta, 
  highlight = false 
}: { 
  name: string; 
  price: string; 
  description: string; 
  features: string[]; 
  cta: string; 
  highlight?: boolean;
}) => (
  <div className={`flex flex-col p-8 md:p-10 gap-8 rounded-[32px] border border-black/[0.05] transition-all duration-500 relative group h-full
    ${highlight 
      ? 'bg-white shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.02] z-10 scale-[1.02]' 
      : 'bg-white/60 shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:bg-white hover:shadow-[0_20px_50px_rgba(0,0,0,0.04)] hover:-translate-y-1'
    }`}
  >
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className={`mori-font text-[10px] uppercase tracking-widest font-bold ${highlight ? 'text-[#70A5FF]' : 'text-black/40'}`}>
          {name}
        </span>
        {highlight && (
          <span className="mori-font text-[10px] font-bold text-white bg-[#70A5FF] px-2.5 py-1 rounded-full uppercase tracking-tight shadow-lg shadow-[#70A5FF]/20">
            Most Popular
          </span>
        )}
      </div>
      <div className="flex items-baseline gap-1 mt-3">
        <span className="mori-font text-4xl text-black tracking-tight">{price}</span>
        {price !== "Custom" && <span className="mori-font text-black/40 text-base">/mo</span>}
      </div>
      <p className="mori-font text-[13px] text-black/40 mt-2 leading-[1.5] min-h-[40px]">
        {description}
      </p>
    </div>

    <div className="flex flex-col gap-5 flex-1">
      <div className="h-[1px] w-full bg-black/[0.03]" />
      <ul className="flex flex-col gap-4">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 mori-font text-[13px] text-black/40 group-hover:text-black/60 transition-colors">
            <div className={`mt-0.5 shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${highlight ? 'bg-[#70A5FF]/10' : 'bg-black/5'}`}>
              <Check className={`w-2.5 h-2.5 ${highlight ? 'text-[#70A5FF]' : 'text-black/40'}`} strokeWidth={4} />
            </div>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>

    <button className={`mori-font w-full py-4 rounded-full text-sm font-semibold transition-all active:scale-95 shadow-lg mt-4
      ${highlight 
        ? 'bg-black text-white hover:bg-zinc-800 shadow-black/10' 
        : 'bg-white border border-black/[0.05] text-black hover:bg-black/[0.02] shadow-black/5'
      }`}
    >
      {cta}
    </button>
  </div>
);

export const Pricing: React.FC = () => {
  return (
    <div className="w-full relative animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-400 py-20">
      <div className="relative z-10">
        {/* Header */}
        <div className="flex flex-col gap-6 items-center text-center mb-16">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.05] shadow-sm">
            <Coins className="w-3.5 h-3.5 text-[#70A5FF]" />
            <span className="mori-font text-[10px] uppercase tracking-widest font-bold text-black/40">Simple Pricing</span>
          </div>
          <h2 className="mori-font text-4xl sm:text-5xl text-black leading-tight tracking-tight max-w-2xl">
            Find the plan that fits
          </h2>
          <p className="mori-font text-[17px] text-black/50 max-w-2xl leading-relaxed">
            Choose a plan that fits your growth. Start for free and upgrade as you scale your client experiences.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          <PricingTier 
            name="Personal"
            price="$9"
            description="Best For: Individuals who only need a single user."
            cta="Start for free"
            features={[
              "1 Portal",
              "1 Internal User",
              "5 Tables",
              "1k Records"
            ]}
          />
          <PricingTier 
            name="Starter"
            price="$69"
            description="Best For: Small teams just getting started."
            cta="Start for free"
            features={[
              "1 Portal",
              "5 Internal Users",
              "30 External Users",
              "10 Tables",
              "10k Records"
            ]}
          />
          <PricingTier 
            highlight
            name="Plus"
            price="$149"
            description="Best For: Growing businesses with more data needs."
            cta="Start for free"
            features={[
              "5 Portals",
              "10 Internal Users",
              "Unlimited External Users",
              "30 Tables per Portal",
              "3 Roles per Portal",
              "100K Records",
              "Workflows",
              "Whitelabel (no branding)"
            ]}
          />
          <PricingTier 
            name="Business"
            price="Custom"
            description="Best For: Organizations requiring dedicated support and security."
            cta="Contact sales"
            features={[
              "External Data Connections",
              "SSO Integration",
              "Dedicated Customer Success",
              "Priority Support",
              "Custom SLAs",
              "On-premise Deployment"
            ]}
          />
        </div>
      </div>
    </div>
  );
};
