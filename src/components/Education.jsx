import React, { useState, useEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Education() {
  const { portfolioContent } = usePortfolio();
  const { education } = portfolioContent;
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(el);
      }
    }, { threshold: 0.1 });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="education" 
      ref={sectionRef} 
      className="py-20 bg-[#0A0A0A] relative border-b border-separator"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <h2 className="font-display text-4xl font-bold tracking-tight text-text">
            Education
          </h2>
        </div>

        {/* Table-like Layout Container */}
        <div className="border-t border-[#1F1F1F] flex flex-col w-full">
          {education.map((edu, idx) => {
            const isME = idx === 0;
            const dotColor = isME ? 'bg-[#7C3AED]' : 'bg-[#06B6D4]';

            return (
              <div
                key={idx}
                className={`flex flex-col md:flex-row md:items-start justify-between py-6 px-4 md:px-6 border-b border-[#1F1F1F] transition-all duration-500 hover:bg-[#141414] ${
                  isVisible 
                    ? 'opacity-100 translate-x-0' 
                    : isME 
                      ? 'opacity-0 -translate-x-10' 
                      : 'opacity-0 translate-x-10'
                }`}
                style={{ 
                  transitionDelay: isVisible && !isME ? '100ms' : '0ms'
                }}
              >
                {/* COL 1 (15%): Duration in JetBrains Mono */}
                <div className="hidden md:block md:w-[15%] font-mono text-sm text-[#6B7280] mt-1 select-none">
                  {edu.duration}
                </div>

                {/* COL 2 (5%): Small colored dot */}
                <div className="hidden md:flex md:w-[5%] justify-center items-start mt-2.5">
                  <div className={`w-2 h-2 rounded-full ${dotColor}`} />
                </div>

                {/* COL 3 (45%): Degree & School details */}
                <div className="w-full md:w-[45%] flex flex-col items-start">
                  <span className="md:hidden font-mono text-xs text-[#6B7280] mb-1 select-none">
                    {edu.duration}
                  </span>
                  <h3 className="font-display font-medium text-text text-base md:text-lg leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="font-body text-[#6B7280] text-sm mt-1">
                    {edu.institution}
                  </p>
                  <p className="font-body text-[#6B7280]/80 text-xs mt-2 leading-relaxed">
                    {edu.description}
                  </p>
                </div>

                {/* COL 4 (35%): Tag pills and CGPA */}
                <div className="w-full md:w-[35%] flex flex-col items-start md:items-end justify-between gap-3 mt-4 md:mt-0 select-none">
                  <div className="flex flex-wrap md:justify-end gap-1.5">
                    {edu.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="font-mono text-[10px] uppercase font-semibold tracking-wider text-[#6B7280] bg-[#1A1A1A] px-2.5 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <span className="font-mono text-xs text-[#6B7280] mt-1 block">
                    CGPA: <strong className="text-text font-semibold">{edu.cgpa}</strong>
                  </span>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
