import React from 'react';
import { 
  Briefcase, 
  Star, 
  Search, 
  Bell, 
  Settings, 
  Shield, 
  Filter, 
  Database, 
  Trash2, 
  ChevronDown, 
  Plus, 
  Sparkles, 
  Files, 
  BarChart3,
  Zap,
  Clock,
  Mail,
  CheckCircle2,
  Calendar,
  SendHorizontal,
  ArrowDown,
  Monitor,
  Tablet,
  Smartphone,
  Home,
  Layers,
  LayoutGrid,
  Ruler
} from 'lucide-react';

const BentoCard = ({ 
  title, 
  description, 
  children, 
  className = "" 
}: { 
  title: string, 
  description: string, 
  children: React.ReactNode,
  className?: string
}) => (
  <div className={`bg-white rounded-[24px] overflow-hidden flex flex-col group transition-all duration-300 border border-black/[0.08] shadow-sm hover:shadow-md ${className}`}>
    <div className="flex-1 w-full relative overflow-hidden bg-[#F9F9FB]">
      {children}
    </div>
    <div className="p-8 flex flex-col gap-1.5">
      <h3 className="mori-font text-[17px] text-black tracking-tight leading-tight">{title}</h3>
      <p className="mori-font text-[13px] text-black/40 leading-[1.5] max-w-[90%]">
        {description}
      </p>
    </div>
  </div>
);

export const UseCases: React.FC = () => {
  return (
    <div className="w-full flex flex-col items-center gap-16 px-6 max-w-[1400px] mx-auto">
      <div className="w-full grid grid-cols-1 md:grid-cols-6 gap-6 lg:gap-8">
        
        {/* Row 1, Card 1: Your Brand */}
        <BentoCard 
          title="Total Brand Control"
          description="Your logo, your colors, your style. Provide a seamless experience that keeps your firm front and center."
          className="md:col-span-3 h-[520px]"
        >
          <div className="absolute inset-0 flex items-center justify-center bg-[#F9F9FB] overflow-hidden">
            <div className="absolute top-12 left-12 w-[120%] h-[120%] bg-white rounded-[12px] shadow-[0_40px_100px_rgba(0,0,0,0.1)] border border-black/10 overflow-hidden flex flex-col transition-transform duration-700 group-hover:translate-x-[-20px] group-hover:translate-y-[-20px]">
              
              {/* macOS-style browser toolbar */}
              <div className="h-11 w-full bg-[#F6F6F6] border-b border-zinc-200/80 flex items-center px-4 gap-4">
                {/* Stoplight buttons */}
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                  <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                  <div className="w-3 h-3 rounded-full bg-[#28C840]" />
                </div>
                {/* URL bar */}
                <div className="flex-1 max-w-md bg-white border border-zinc-200 h-7 rounded-md px-3 flex items-center justify-center">
                  <div className="text-[11px] text-zinc-500 font-medium">talentmatch.com/alex/dashboard</div>
                </div>
              </div>

              <div className="px-8 py-6 flex items-center justify-between bg-white border-b border-zinc-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#7C3AED] rounded-xl flex items-center justify-center text-white shadow-lg shadow-purple-200/50">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-zinc-900 tracking-tight text-[17px]">TalentMatch</span>
                </div>
                <div className="flex items-center gap-6">
                  <div className="hidden sm:flex items-center gap-6 text-[14px] font-medium text-zinc-500">
                    <span className="text-[#7C3AED]">Dashboard</span>
                    <span>Jobs</span>
                    <span>Messages</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-zinc-400" />
                    <Settings className="w-5 h-5 text-zinc-400" />
                    <div className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200" />
                  </div>
                </div>
              </div>

              <div className="bg-[#7C3AED] p-12 flex flex-col gap-3 text-white relative h-[300px]">
                <div className="opacity-10 absolute inset-0" style={{ 
                  backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', 
                  backgroundSize: '40px 40px' 
                }} />
                
                <div className="relative z-10 flex flex-col gap-1">
                  <span className="text-white/70 text-[15px] font-medium">Welcome back, Alex</span>
                  <h4 className="mori-font text-[48px] font-bold tracking-tight leading-none">Your Job Search</h4>
                  <span className="text-white/70 text-[18px] font-medium">3 active applications</span>
                </div>

                <div className="absolute top-[180px] left-12 w-[400px] bg-white rounded-[24px] shadow-[0_24px_48px_rgba(0,0,0,0.12)] border border-zinc-100 p-6 flex items-center gap-5 transition-transform duration-500 group-hover:-translate-y-3">
                  <div className="w-14 h-14 bg-[#7C3AED] rounded-full flex items-center justify-center text-white shrink-0 shadow-lg shadow-purple-100">
                    <Star className="w-7 h-7" fill="white" />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-bold text-zinc-900 text-[18px]">You have an offer! 🥳</span>
                    <p className="text-zinc-500 text-[14px] font-medium leading-tight">
                      Product Designer at DesignHub — <span className="text-[#7C3AED] font-bold">$145,000</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </BentoCard>

        {/* Row 1, Card 2: Build with words, not code */}
        <BentoCard 
          title="Build with words, not code"
          description="No complex builders or tutorials. Just tell us what you want to create."
          className="md:col-span-3 h-[520px]"
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F9F9FB] p-8 overflow-hidden">
            <div className="relative z-30 w-full max-w-[380px] bg-[#18181B] rounded-[24px] p-6 shadow-2xl mb-12 translate-y-4 group-hover:translate-y-0 transition-all duration-700">
               <p className="text-white text-[16px] leading-relaxed font-medium">
                "Build me a portal for my architectural firm to share blueprints and track project milestones with clients."
               </p>
               <div className="mt-5 pt-4 border-t border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#ff5f2e] animate-pulse" />
                    <span className="text-zinc-500 text-[12px] font-medium">Outportal at work...</span>
                  </div>
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-[#ff5f2e] rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-1.5 h-1.5 bg-[#ff5f2e] rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-1.5 h-1.5 bg-[#ff5f2e] rounded-full animate-bounce" />
                  </div>
               </div>
            </div>

            <div className="absolute bottom-[-20px] left-[-20px] right-[-20px] h-[300px] flex items-center justify-center">
               <div className="absolute left-[15%] bottom-[40px] w-[240px] bg-white rounded-2xl shadow-xl border border-zinc-100 p-5 rotate-[-4deg] transition-all duration-700 delay-100 group-hover:translate-y-[-20px] group-hover:rotate-[-2deg] z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                      <BarChart3 className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-zinc-900 text-sm">Project Phase</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-[11px] font-bold text-zinc-400">
                      <span>BLUEPRINT APPROVAL</span>
                      <span className="text-zinc-900">75%</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                      <div className="h-full w-[75%] bg-zinc-900" />
                    </div>
                  </div>
               </div>

               <div className="absolute right-[12%] bottom-[60px] w-[260px] bg-white rounded-2xl shadow-2xl border border-zinc-100 p-5 rotate-[6deg] transition-all duration-700 delay-200 group-hover:translate-y-[-40px] group-hover:rotate-[3deg] z-20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-zinc-50 rounded-lg flex items-center justify-center text-zinc-900">
                      <Files className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-zinc-900 text-sm">Blueprints (4)</span>
                  </div>
                  <div className="space-y-2">
                    {[
                      { name: "Ground_Floor_v2.pdf", size: "4.2 MB" },
                      { name: "Facade_North_Final.dwg", size: "12.8 MB" }
                    ].map((file, i) => (
                      <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-zinc-50 border border-zinc-100">
                        <span className="text-[11px] font-medium text-zinc-600 truncate max-w-[120px]">{file.name}</span>
                        <span className="text-[9px] text-zinc-400">{file.size}</span>
                      </div>
                    ))}
                  </div>
               </div>
               <div className="absolute bottom-[-100px] w-[600px] h-[600px] bg-gradient-to-t from-purple-50/50 to-transparent rounded-full blur-3xl -z-10" />
            </div>
          </div>
        </BentoCard>

        {/* Row 2, Card 1: Secure your data */}
        <BentoCard 
          title="Securely share data"
          description="Automatically restrict data so users only see what's relevant to them."
          className="md:col-span-2 h-[480px]"
        >
          <div className="absolute inset-0 flex flex-col p-6 pt-10 bg-[#FAFAFB]">
             <div className="w-full bg-white rounded-2xl border border-zinc-200 shadow-[0_12px_24px_-8px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col group/inner transition-all duration-500 group-hover:scale-[1.02]">
                <div className="px-6 py-5 flex flex-col gap-1.5 border-b border-zinc-100">
                  <div className="flex items-center gap-2.5">
                    <Filter className="w-4 h-4 text-zinc-900" />
                    <span className="font-bold text-zinc-900 text-[15px]">Data Permissions</span>
                  </div>
                </div>

                <div className="p-4 flex flex-col gap-3">
                   <div className="bg-zinc-50/50 rounded-xl border border-zinc-200 p-3.5 flex flex-col gap-3.5">
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-2.5">
                            <Database className="w-4 h-4 text-zinc-400" />
                            <span className="font-bold text-zinc-800 text-[13px]">Claim</span>
                            <span className="px-2 py-0.5 bg-white border border-zinc-200 rounded-full text-[10px] text-zinc-500 font-medium">1 filter</span>
                         </div>
                         <ChevronDown className="w-4 h-4 text-zinc-400" />
                      </div>

                      <div className="bg-white rounded-lg border border-zinc-200 p-3 flex items-center justify-between shadow-sm">
                         <div className="flex items-center gap-3">
                            <Shield className="w-4 h-4 text-zinc-400" />
                            <p className="text-[12px] text-zinc-600 leading-tight">
                               Users can only see <span className="font-bold text-zinc-900">Claim</span> where <span className="px-1.5 py-0.5 bg-zinc-100 rounded border border-zinc-200 font-mono text-[11px] text-zinc-800">policyholder</span> matches their record
                            </p>
                         </div>
                         <Trash2 className="w-3.5 h-3.5 text-zinc-300 hover:text-red-400 cursor-pointer transition-colors" />
                      </div>

                      <div className="px-3 py-2 bg-white/50 border border-dashed border-zinc-200 rounded-lg flex items-center justify-between">
                         <div className="flex items-center gap-2 text-zinc-400">
                            <Plus className="w-3.5 h-3.5" />
                            <span className="text-[12px] font-medium">Add filter by...</span>
                         </div>
                         <ChevronDown className="w-3.5 h-3.5 text-zinc-300" />
                      </div>
                   </div>

                   <div className="bg-zinc-50/50 rounded-xl border border-zinc-200 p-3.5 flex items-center justify-between opacity-50">
                      <div className="flex items-center gap-2.5">
                         <Database className="w-4 h-4 text-zinc-400" />
                         <span className="font-bold text-zinc-800 text-[13px]">Policy</span>
                         <span className="px-2 py-0.5 bg-white border border-zinc-200 rounded-full text-[10px] text-zinc-500 font-medium">1 filter</span>
                      </div>
                      <ChevronDown className="w-4 h-4 text-zinc-400" />
                   </div>
                </div>
             </div>
          </div>
        </BentoCard>

        {/* Row 2, Card 2: Work smarter - Redesigned Zapier-style Automation */}
        <BentoCard 
          title="Operational Autopilot"
          description="Design intelligent workflows once and let our AI handle the repetitive tasks and reminders."
          className="md:col-span-2 h-[480px]"
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FAFAFB] p-6 overflow-hidden">
             <div className="w-full max-w-[280px] flex flex-col items-center gap-4">
                
                {/* Automation Step 1: Trigger */}
                <div className="w-full bg-white rounded-2xl border border-zinc-200 shadow-sm p-4 flex items-center gap-4 transition-all duration-500 group-hover:translate-y-[-2px]">
                   <div className="w-10 h-10 rounded-xl bg-[#FFD700] flex items-center justify-center text-zinc-900 shadow-lg shadow-yellow-100/50 border border-yellow-200/50 shrink-0">
                      <Clock className="w-5 h-5" />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Trigger</span>
                      <span className="mori-font text-[14px] text-black font-semibold">Every Monday at 9am</span>
                   </div>
                </div>

                {/* Connector 1 */}
                <div className="flex flex-col items-center gap-1.5 opacity-40">
                   <div className="w-[2px] h-3 bg-zinc-300" />
                   <div className="w-6 h-6 rounded-full border border-zinc-300 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-zinc-400" />
                   </div>
                   <div className="w-[2px] h-3 bg-zinc-300" />
                </div>

                {/* Automation Step 2: Action 1 */}
                <div className="w-full bg-white rounded-2xl border border-zinc-200 shadow-sm p-4 flex items-center gap-4 transition-all duration-500 group-hover:translate-y-[-2px] delay-75">
                   <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-white shrink-0">
                      <Database className="w-5 h-5" />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Action</span>
                      <span className="mori-font text-[14px] text-black font-semibold">Find Outstanding Tasks</span>
                   </div>
                </div>

                {/* Connector 2 */}
                <div className="flex flex-col items-center gap-1.5 opacity-40">
                   <div className="w-[2px] h-3 bg-zinc-300" />
                   <div className="w-6 h-6 rounded-full border border-zinc-300 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-zinc-400" />
                   </div>
                   <div className="w-[2px] h-3 bg-zinc-300" />
                </div>

                {/* Automation Step 3: Action 2 */}
                <div className="w-full bg-white rounded-2xl border border-zinc-200 shadow-sm p-4 flex items-center gap-4 transition-all duration-500 group-hover:translate-y-[-2px] delay-150">
                   <div className="w-10 h-10 rounded-xl bg-[#ff5f2e] flex items-center justify-center text-white shrink-0 shadow-lg shadow-orange-100/50">
                      <Mail className="w-5 h-5" />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Action</span>
                      <span className="mori-font text-[14px] text-black font-semibold">Send Reminder Email</span>
                   </div>
                </div>

                {/* Success Label */}
                <div className="mt-4 flex items-center gap-2 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full border border-emerald-100 animate-in fade-in slide-in-from-bottom-2 duration-700 delay-500">
                   <CheckCircle2 className="w-3.5 h-3.5" />
                   <span className="text-[10px] font-bold uppercase tracking-widest">Workflow Ready</span>
                </div>
             </div>
          </div>
        </BentoCard>

        {/* Row 2, Card 3: Imagine. Done. (Calculator Widget) */}
        <BentoCard 
          title="Limitless Flexibility"
          description="From custom calculators to complex trackers. If you can imagine it, you can build it."
          className="md:col-span-2 h-[480px]"
        >
          <div className="absolute inset-0 flex items-center justify-center bg-[#FAFAFB] p-6 overflow-hidden">
             <div className="w-full max-w-[320px] bg-white rounded-2xl border border-zinc-200 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)] flex flex-col overflow-hidden transition-all duration-700 group-hover:translate-y-[-4px] group-hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)]">
                
                {/* Widget Header */}
                <div className="px-6 py-5 border-b border-zinc-100 flex items-center justify-between">
                   <div className="flex flex-col gap-0.5">
                      <span className="mori-font text-[16px] text-black leading-tight">System Configurator</span>
                      <span className="text-[11px] font-medium text-zinc-400">Step 1 of 5</span>
                   </div>
                   <div className="flex flex-col items-end">
                      <span className="mori-font text-[22px] text-[#7C3AED] leading-none">$37,100</span>
                      <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-tighter">ESTIMATED NET COST</span>
                   </div>
                </div>

                {/* Progress Bar Area */}
                <div className="px-6 py-4 flex flex-col gap-4">
                   <div className="w-full h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                      <div className="w-1/4 h-full bg-black rounded-full" />
                   </div>
                   
                   <div className="flex items-center justify-between text-[10px] font-bold text-zinc-300 uppercase tracking-widest">
                      <span className="text-[#7C3AED]">Property</span>
                      <span>Usage</span>
                      <span>System</span>
                      <span>Options</span>
                      <span>Review</span>
                   </div>
                </div>

                {/* Content Body */}
                <div className="px-6 pb-6 flex flex-col gap-5">
                   <div className="flex flex-col gap-1">
                      <h4 className="mori-font text-[14px] text-black">What type of roof do you have?</h4>
                      <p className="text-[11px] text-zinc-400 font-medium">This helps us determine the best mounting system.</p>
                   </div>

                   {/* Selection Grid */}
                   <div className="grid grid-cols-2 gap-3">
                      {/* Selected Item */}
                      <div className="relative p-3 rounded-xl border-2 border-[#7C3AED] bg-[#7C3AED]/[0.02] flex flex-col gap-2">
                         <div className="absolute -top-2 -right-1 bg-[#7C3AED] text-white text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-tight">Popular</div>
                         <Home className="w-4 h-4 text-[#7C3AED]" />
                         <span className="text-[11px] font-bold text-black leading-tight">Composite Shingle</span>
                      </div>
                      
                      {/* Regular Items */}
                      <div className="p-3 rounded-xl border border-zinc-100 bg-white flex flex-col gap-2 opacity-60">
                         <Building className="w-4 h-4 text-zinc-400" />
                         <span className="text-[11px] font-bold text-zinc-500 leading-tight">Clay Tile</span>
                      </div>
                      <div className="p-3 rounded-xl border border-zinc-100 bg-white flex flex-col gap-2 opacity-60">
                         <Layers className="w-4 h-4 text-zinc-400" />
                         <span className="text-[11px] font-bold text-zinc-500 leading-tight">Metal Roof</span>
                      </div>
                      <div className="p-3 rounded-xl border border-zinc-100 bg-white flex flex-col gap-2 opacity-60">
                         <Ruler className="w-4 h-4 text-zinc-400" />
                         <span className="text-[11px] font-bold text-zinc-500 leading-tight">Flat Slope</span>
                      </div>
                   </div>

                   {/* Secondary Section */}
                   <div className="flex flex-col gap-3">
                      <h4 className="mori-font text-[12px] text-black">Roof orientation</h4>
                      <div className="flex flex-wrap gap-2">
                         <div className="px-3 py-1.5 rounded-full bg-[#7C3AED] text-white text-[10px] font-bold flex items-center gap-1.5">
                            South <Star className="w-2.5 h-2.5 fill-white" />
                         </div>
                         <div className="px-3 py-1.5 rounded-full bg-zinc-50 border border-zinc-100 text-zinc-500 text-[10px] font-bold">Southwest</div>
                         <div className="px-3 py-1.5 rounded-full bg-zinc-50 border border-zinc-100 text-zinc-500 text-[10px] font-bold">West</div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </BentoCard>

      </div>
    </div>
  );
};

// Helper for building icon that wasn't imported
const Building = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
    <path d="M9 22v-4h6v4" />
    <path d="M8 6h.01" />
    <path d="M16 6h.01" />
    <path d="M12 6h.01" />
    <path d="M12 10h.01" />
    <path d="M12 14h.01" />
    <path d="M16 10h.01" />
    <path d="M16 14h.01" />
    <path d="M8 10h.01" />
    <path d="M8 14h.01" />
  </svg>
);
