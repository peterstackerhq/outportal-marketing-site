import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div 
      className={`group w-full border border-black/[0.05] rounded-[24px] overflow-hidden transition-all duration-300 ${isOpen ? 'bg-white shadow-[0_20px_40px_rgba(0,0,0,0.04)]' : 'bg-white/40 hover:bg-white'}`}
    >
      <button 
        onClick={onClick}
        className="w-full px-8 py-7 flex items-center justify-between text-left gap-4"
      >
        <span className="mori-font text-[17px] text-black leading-tight tracking-tight">{question}</span>
        <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center border border-black/[0.05] transition-transform duration-300 ${isOpen ? 'bg-black text-white rotate-180' : 'bg-transparent text-black/40'}`}>
          <ChevronDown className="w-5 h-5" />
        </div>
      </button>
      <div 
        className={`px-8 transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] pb-8 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}
      >
        <p className="mori-font text-[15px] text-black/40 leading-relaxed max-w-2xl">
          {answer}
        </p>
      </div>
    </div>
  );
};

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How does the AI builder actually work?",
      answer: "We’ve spent years in the trenches designing portals for everyone from two-person shops to the Fortune 50. We know what works and, more importantly, what doesn't. We took all that \"manual\" expertise and baked it right into our AI. When you give it your specs, you aren't just getting a layout; you’re getting a professional structure shaped by years of trial and error. It makes the right design decisions for you, so you can get back to your actual work."
    },
    {
      question: "Is my client data secure and encrypted?",
      answer: "Absolutely. We use AES-256 encryption at rest and TLS 1.3 for all data in transit. We are SOC2 Type II compliant and offer private data rooms where each file is isolated and accessible only via granular, role-based access controls."
    },
    {
      question: "Can I connect my own custom domain?",
      answer: "Yes, Professional and Enterprise plans allow you to map any custom domain (e.g., portal.yourfirm.com). We handle SSL certificate generation and renewal automatically so your brand looks premium and stays secure."
    },
    {
      question: "Do I need technical skills to get started?",
      answer: "None at all. If you can send a chat message, you can build a portal. The interface is designed for professional services partners and project managers who want high-end results without writing a single line of code."
    }
  ];

  return (
    <div className="w-full flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-350">
      {/* Header Section */}
      <div className="flex flex-col gap-6 items-center text-center">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.05] shadow-sm">
           <HelpCircle className="w-3.5 h-3.5 text-[#FFB83E]" />
           <span className="mori-font text-[10px] uppercase tracking-widest font-bold text-black/40">Questions & Answers</span>
        </div>
        <h2 className="mori-font text-4xl sm:text-5xl text-black leading-tight tracking-tight max-w-2xl">
          Questions. Answered.
        </h2>
        <p className="mori-font text-[17px] text-black/50 max-w-xl leading-relaxed">
          A heads up on common questions about Outportal
        </p>
      </div>

      {/* Accordion List */}
      <div className="flex flex-col gap-4 max-w-[800px] mx-auto w-full">
        {faqs.map((faq, index) => (
          <FAQItem 
            key={index}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === index}
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
    </div>
  );
};