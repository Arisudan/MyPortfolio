import React, { useState, useEffect, useRef } from 'react';
import { Calendar, Briefcase } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function WorkExperience() {
  const { portfolioContent } = usePortfolio();
  const { experience } = portfolioContent;
  const [lineDrawn, setLineDrawn] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLineDrawn(true);
        observer.unobserve(el);
      }
    }, { threshold: 0.1 });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-24 bg-[#0A0A0A] relative border-b border-separator">
      
      <div className="max-w-[800px] mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <h2 className="font-display text-4xl font-bold tracking-tight text-text">
            Experience
          </h2>
        </div>

        {/* Timeline Outer Wrapper */}
        <div className="relative pl-6 md:pl-8 ml-4 space-y-12">
          
          {/* Base timeline line background (2px solid #1F1F1F) */}
          <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#1F1F1F]" />

          {/* Drawing timeline line (Grows 0 to 100% height over 0.8s) - Plain #2D2D2D */}
          <div
            className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#2D2D2D] origin-top transition-transform ease-out"
            style={{
              transform: lineDrawn ? 'scaleY(1)' : 'scaleY(0)',
              transitionDuration: '800ms'
            }}
          />

          {experience.map((exp, idx) => (
            <div key={idx} className="relative">
              
              {/* Static 8px solid violet dot node */}
              <div
                className="absolute -left-[28px] md:-left-[36px] top-3.5 h-2 w-2 rounded-full bg-[#7C3AED] z-10"
              />

              {/* Work Experience Card */}
              <div
                className={`bg-[#0F0F0F] border border-[#1F1F1F] p-6 md:p-8 rounded-2xl transition-all duration-300 hover:bg-[#131313] ${
                  lineDrawn ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                }`}
                style={{
                  transitionDelay: `${idx * 150}ms`,
                  transitionDuration: '700ms'
                }}
              >
                {/* Header details */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <div>
                    {/* Role Title in electric violet */}
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[#7C3AED] leading-snug">
                      {exp.role}
                    </h3>
                    <div className="text-text font-semibold mt-0.5 font-body">
                      {exp.company}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-2 select-none">
                    <span className="inline-flex items-center gap-1 font-mono text-[9px] font-bold text-[#6B7280] bg-[#1A1A1A] px-2.5 py-1 rounded-md">
                      <Briefcase size={10} />
                      {exp.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[9px] text-[#6B7280] bg-[#1A1A1A] px-2.5 py-1 rounded-md">
                      <Calendar size={10} />
                      {exp.duration}
                    </span>
                  </div>
                </div>

                <div className="h-[1px] w-full bg-[#1F1F1F] my-4" />

                {/* Bullets - standard bullets, Inter, #94A3B8, line-height 1.7 */}
                <ul className="space-y-3 mb-6 font-body text-[#94A3B8]">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="text-sm leading-[1.7] flex items-start gap-2.5">
                      <span className="text-[#94A3B8] text-sm select-none">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags - borderless, comma-separated on one line, no pills */}
                <div className="font-mono text-[0.8rem] text-[#6B7280] select-none">
                  {exp.tech.join(', ')}
                </div>

              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
