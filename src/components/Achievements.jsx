import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Achievements() {
  const { portfolioContent } = usePortfolio();
  const { achievements } = portfolioContent;
  const [openIndex, setOpenIndex] = useState(0); // Open the first item by default

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section id="achievements" className="py-24 bg-[#0A0A0A] relative border-b border-separator">
      <div className="max-w-[800px] mx-auto px-4 md:px-8">
        
        {/* Section Header (No Eyebrow, Left-Aligned) */}
        <div className="flex flex-col items-start mb-12">
          <h2 className="font-display text-4xl font-bold tracking-tight text-text">
            Milestones
          </h2>
        </div>

        {/* Accordion Wrapper */}
        <div className="flex flex-col divide-y divide-[#1F1F1F] border-t border-b border-[#1F1F1F]">
          {[...achievements]
            .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
            .map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="transition-all duration-300 overflow-hidden"
              >
                
                {/* Accordion Row Header */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className={`w-full flex items-center justify-between p-5 md:p-6 text-left transition-colors duration-200 focus:outline-none select-none cursor-pointer ${
                    isOpen ? 'bg-[#141414]' : 'bg-[#0A0A0A] hover:bg-[#141414]/30'
                  }`}
                  aria-expanded={isOpen}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    {/* Badge (Clean and mono) */}
                    <span className="inline-flex font-mono text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded bg-[#1A1A1A] text-[#6B7280] border border-[#1F1F1F] self-start sm:self-center">
                      {item.category}
                    </span>
                    
                    {/* Title (White when open, muted when closed) */}
                    <span className={`font-display text-base md:text-lg font-bold transition-colors duration-200 ${
                      isOpen ? 'text-[#F1F5F9]' : 'text-[#6B7280]'
                    }`}>
                      {item.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 ml-4 shrink-0">
                    <span className="hidden sm:inline font-mono text-xs text-[#6B7280]">{item.date}</span>
                    
                    {/* Simple +/- character toggle */}
                    <span className="font-mono text-lg text-[#6B7280] w-4 text-center select-none">
                      {isOpen ? '−' : '+'}
                    </span>
                  </div>
                </button>

                {/* Collapsible panel */}
                <div
                  className="transition-all ease-in-out duration-300"
                  style={{
                    maxHeight: isOpen ? '400px' : '0px',
                    opacity: isOpen ? 1 : 0
                  }}
                >
                  <div className="p-6 md:p-8 bg-[#141414] pl-6 md:pl-12 border-t border-[#1F1F1F]/40">
                    <div className="sm:hidden flex items-center gap-2 mb-3">
                      <span className="font-mono text-xs text-[#6B7280]">Date:</span>
                      <span className="font-mono text-xs text-text font-bold">{item.date}</span>
                    </div>

                    <ul className="space-y-3 font-body text-[#94A3B8] text-[0.9rem]">
                      {(Array.isArray(item.details)
                        ? item.details
                        : (item.details ? item.details.split('\n').map(line => line.replace(/^—\s*/, '').trim()).filter(Boolean) : [])
                      ).map((detail, dIdx) => (
                        <li key={dIdx} className="leading-relaxed flex items-start gap-2.5">
                          <span className="text-[#6B7280] select-none">—</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
