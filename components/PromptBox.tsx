
import React, { useRef, useEffect, useState } from 'react';

interface PromptBoxProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
}

const PLACEHOLDERS = [
  "I want a client portal for my law firm",
  "Let's build a partner portal for my digital agency",
  "Please make a investor portal for my startup",
  "Create a student portal for my online course",
  "I want a vendor portal for my manufacturing business",
  "Let's build a member portal for my non-profit",
  "Please make a recruitment portal for my HR firm",
  "Create a patient portal for my dental clinic",
  "I want a tenant portal for my real estate agency",
  "Let's build a project portal for my architecture studio",
  "Please make a community portal for my local club",
  "Create a brand portal for my marketing team",
  "I want a feedback portal for my SaaS product",
  "Let's build a wholesale portal for my fashion brand",
  "Please make a support portal for my tech company"
];

export const PromptBox: React.FC<PromptBoxProps> = ({ value, onChange, onSubmit }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [displayText, setDisplayText] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Handle auto-expanding height
  const adjustHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      const maxHeight = 180; 
      const newHeight = Math.max(44, Math.min(textarea.scrollHeight, maxHeight));
      textarea.style.height = `${newHeight}px`;
    }
  };

  useEffect(() => {
    adjustHeight();
  }, [value, displayText]);

  // Typing logic
  useEffect(() => {
    if (value.length > 0) {
      setDisplayText('');
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;

    const fullText = PLACEHOLDERS[placeholderIndex];

    if (isPaused) {
      timeout = setTimeout(() => {
        setIsPaused(false);
        if (displayText === '') {
          // Finished blank pause
        } else {
          setIsDeleting(true);
        }
      }, displayText === '' ? 3000 : 2500);
    } else if (isDeleting) {
      timeout = setTimeout(() => {
        setDisplayText(fullText.substring(0, displayText.length - 1));
        if (displayText.length === 1) {
          setIsDeleting(false);
          setIsPaused(true);
          setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
        }
      }, 30);
    } else {
      timeout = setTimeout(() => {
        setDisplayText(fullText.substring(0, displayText.length + 1));
        if (displayText.length === fullText.length - 1) {
          setIsPaused(true);
        }
      }, 60);
    }

    return () => clearTimeout(timeout);
  }, [value, displayText, isDeleting, placeholderIndex, isPaused]);

  return (
    <div className="w-full max-w-[650px] bg-[#181818] border border-zinc-800 rounded-[28px] p-2.5 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] animate-in fade-in zoom-in duration-700 delay-200 transition-all focus-within:border-zinc-700 focus-within:ring-1 focus-within:ring-white/5 focus-within:shadow-[0_40px_80px_-16px_rgba(0,0,0,0.6)]">
      <div className="flex flex-col">
        <div className="px-4 py-3 relative min-h-[44px]">
          {/* Typing Placeholder Overlay - Alignment fixed to match textarea exactly */}
          {value === '' && (
            <div className="absolute inset-0 px-4 py-3 pointer-events-none">
              <span 
                className="mori-font text-[15px] leading-relaxed transition-opacity duration-300 inline-block"
                style={{ color: '#fffffa6b' }}
              >
                {displayText}
                <span className="inline-block w-[1.5px] h-[1.1em] bg-[#fffffa6b] ml-1 translate-y-[0.15em] animate-pulse" />
              </span>
            </div>
          )}

          <textarea
            ref={textareaRef}
            rows={1}
            className="mori-font w-full bg-transparent border-none focus:ring-0 text-[15px] text-white resize-none outline-none leading-relaxed min-h-[44px] relative z-10 p-0 m-0 overflow-hidden"
            style={{ color: 'white' }}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                onSubmit();
              }
            }}
          />
        </div>

        <div className="flex items-center justify-end px-2 pb-2">
          <button 
            onClick={onSubmit}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#313131] text-white text-[13px] hover:bg-[#414141] transition-all group/btn shadow-md active:scale-95 border border-white/5"
          >
            <span className="mori-font font-semibold">Create Portal</span>
            <img 
              src="https://webfiles.outportal.ai/portal-arrow-orange.svg" 
              alt="" 
              className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" 
            />
          </button>
        </div>
      </div>
    </div>
  );
};
