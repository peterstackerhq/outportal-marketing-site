import React from 'react';
import { X, Check } from 'lucide-react';

// Tool icons as simple components for the "Before" side
const ToolIcon = ({ bg, children }: { bg: string; children: React.ReactNode }) => (
  <div 
    className="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm"
    style={{ backgroundColor: bg }}
  >
    {children}
  </div>
);

// Simple icon representations
const GmailIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path fill="#EA4335" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
  </svg>
);

const AsanaIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <circle fill="#F06A6A" cx="12" cy="6" r="4.5"/>
    <circle fill="#F06A6A" cx="5" cy="16" r="4.5"/>
    <circle fill="#F06A6A" cx="19" cy="16" r="4.5"/>
  </svg>
);

const MondayIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <circle fill="#FF3D57" cx="5" cy="12" r="3"/>
    <circle fill="#FFCB00" cx="12" cy="12" r="3"/>
    <circle fill="#00D647" cx="19" cy="12" r="3"/>
  </svg>
);

const NotionIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path fill="#000000" d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 2.47c-.42-.326-.98-.7-2.055-.607l-12.8.933c-.466.046-.559.28-.373.466zm.793 3.08v13.845c0 .746.373 1.026 1.213.98l14.523-.84c.84-.046.933-.56.933-1.166V6.451c0-.606-.233-.932-.746-.886l-15.177.886c-.56.047-.746.327-.746.84zm14.337.606c.093.42 0 .84-.42.886l-.7.14v10.264c-.606.327-1.166.513-1.633.513-.746 0-.933-.234-1.493-.934l-4.573-7.18v6.953l1.446.327s0 .84-1.166.84l-3.22.186c-.093-.186 0-.653.327-.746l.84-.233V9.856L7.37 9.67c-.093-.42.14-1.026.793-1.073l3.453-.233 4.76 7.273V9.063l-1.213-.14c-.093-.513.28-.886.746-.932z"/>
  </svg>
);

const SlackIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path fill="#E01E5A" d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52z"/>
    <path fill="#E01E5A" d="M6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z"/>
    <path fill="#36C5F0" d="M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834z"/>
    <path fill="#36C5F0" d="M8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z"/>
    <path fill="#2EB67D" d="M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834z"/>
    <path fill="#2EB67D" d="M17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312z"/>
    <path fill="#ECB22E" d="M15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52z"/>
    <path fill="#ECB22E" d="M15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"/>
  </svg>
);

const DropboxIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path fill="#0061FF" d="M6 2L0 6l6 4-6 4 6 4 6-4-6-4 6-4-6-4zM18 2l-6 4 6 4-6 4 6 4 6-4-6-4 6-4-6-4z"/>
  </svg>
);

// Outportal logo icon
const OutportalIcon = () => (
  <div className="w-16 h-16 bg-[#FFD700] rounded-2xl flex items-center justify-center shadow-lg">
    <svg viewBox="0 0 40 40" className="w-10 h-10">
      <circle cx="20" cy="20" r="3" fill="#1a1a1a" strokeWidth="0"/>
      <circle cx="20" cy="20" r="7" fill="none" stroke="#1a1a1a" strokeWidth="2"/>
      <circle cx="20" cy="20" r="11" fill="none" stroke="#1a1a1a" strokeWidth="2"/>
      <circle cx="20" cy="20" r="15" fill="none" stroke="#1a1a1a" strokeWidth="2"/>
    </svg>
  </div>
);

const PlusIcon = () => (
  <div className="w-10 h-10 rounded-xl border-2 border-dashed border-zinc-300 flex items-center justify-center text-zinc-400">
    <span className="text-xl leading-none">+</span>
  </div>
);

const beforePoints = [
  "Constant tab switching",
  "Scattered files across tools",
  "No visibility into progress",
  "Security risks with shared logins",
  "Endless email threads"
];

const afterPoints = [
  "One place for all collaboration",
  "Centralized file sharing",
  "Real-time progress tracking",
  "Secure, role-based access",
  "Organized conversations in context"
];

export const Comparison: React.FC = () => {
  return (
    <div className="w-full flex flex-col items-center gap-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Header Section */}
      <div className="flex flex-col gap-4 items-center text-center max-w-2xl">
        <h2 className="mori-font text-4xl sm:text-5xl text-black leading-tight tracking-tight">
          Quit context switching
        </h2>
        <p className="mori-font text-[17px] text-black/50 leading-relaxed">
          Working with external stakeholders shouldn't mean juggling a dozen tools—let's simplify it.
        </p>
      </div>

      {/* Comparison Cards */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        
        {/* Before Card */}
        <div className="bg-[#F5F5F7] rounded-[32px] overflow-hidden flex flex-col">
          {/* Visual Area */}
          <div className="flex-1 w-full min-h-[240px] flex items-center justify-center p-8 relative">
            <div className="flex items-center gap-3 flex-wrap justify-center">
              <ToolIcon bg="#ffffff">
                <GmailIcon />
              </ToolIcon>
              <ToolIcon bg="#ffffff">
                <AsanaIcon />
              </ToolIcon>
              <ToolIcon bg="#ffffff">
                <MondayIcon />
              </ToolIcon>
              <ToolIcon bg="#ffffff">
                <NotionIcon />
              </ToolIcon>
              <ToolIcon bg="#ffffff">
                <SlackIcon />
              </ToolIcon>
              <ToolIcon bg="#ffffff">
                <DropboxIcon />
              </ToolIcon>
              <PlusIcon />
            </div>
          </div>
          
          {/* Label */}
          <div className="flex justify-center pb-6">
            <span className="mori-font px-4 py-1.5 bg-zinc-800 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
              Before
            </span>
          </div>
        </div>

        {/* After Card */}
        <div className="bg-[#F5F5F7] rounded-[32px] overflow-hidden flex flex-col">
          {/* Visual Area */}
          <div className="flex-1 w-full min-h-[240px] flex items-center justify-center p-8 relative">
            <OutportalIcon />
          </div>
          
          {/* Label */}
          <div className="flex justify-center pb-6">
            <span className="mori-font px-4 py-1.5 bg-zinc-800 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
              After
            </span>
          </div>
        </div>
      </div>

      {/* Bullet Points */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
        
        {/* Before Points */}
        <div className="flex flex-col gap-4">
          {beforePoints.map((point, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                <X className="w-3 h-3 text-red-500" strokeWidth={3} />
              </div>
              <span className="mori-font text-[13px] text-black/40 leading-relaxed">
                <span className="underline decoration-black/20 underline-offset-2">{point.split(' ')[0]}</span>{' '}
                {point.split(' ').slice(1).join(' ')}
              </span>
            </div>
          ))}
        </div>

        {/* After Points */}
        <div className="flex flex-col gap-4">
          {afterPoints.map((point, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3 text-emerald-600" strokeWidth={3} />
              </div>
              <span className="mori-font text-[13px] text-black/40 leading-relaxed">
                <span className="underline decoration-black/20 underline-offset-2">{point.split(' ')[0]}</span>{' '}
                {point.split(' ').slice(1).join(' ')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
