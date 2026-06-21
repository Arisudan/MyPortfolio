import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export default function SoftSkills() {
  const { portfolioContent } = usePortfolio();
  const { softSkills } = portfolioContent;

  return (
    <section id="soft-skills" className="py-24 bg-[#0A0A0A] relative border-b border-separator">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        {/* Section Header (No Eyebrow, Left-Aligned) */}
        <div className="flex flex-col items-start mb-16">
          <h2 className="font-display text-4xl font-bold tracking-tight text-text">
            Beyond the Code
          </h2>
        </div>

        {/* 2x2 Grid on Mobile/Tablet, 4-column on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {softSkills.map((skill, idx) => {
            const numStr = `0${idx + 1}`;
            return (
              <div
                key={idx}
                className="relative group flex flex-col items-start select-none"
              >
                {/* Large Ghost Number (01, 02, 03, 04) - shifts color on hover */}
                <div 
                  className="font-display text-[4.5rem] font-bold leading-none text-[#1F1F1F] group-hover:text-[rgba(124,58,237,0.12)] transition-colors duration-200 select-none"
                >
                  {numStr}
                </div>

                {/* Title (Space Grotesk bold, sitting over the number) */}
                <h3 className="font-display text-[1.25rem] font-bold text-text relative -mt-8 pl-2 z-10">
                  {skill.title}
                </h3>

                {/* Body Text */}
                <p className="text-[#6B7280] text-sm leading-[1.7] mt-4 pl-2 font-body">
                  {skill.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
