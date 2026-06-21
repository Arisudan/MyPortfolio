import React, { useState, useEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export default function TechnicalSkills() {
  const { portfolioContent } = usePortfolio();
  const { skills } = portfolioContent;
  const [activeTab, setActiveTab] = useState('software');
  const [sliderStyle, setSliderStyle] = useState({ left: 0, width: 0 });
  
  const tabsContainerRef = useRef(null);
  const tabRefs = useRef({});

  const tabs = [
    { id: 'software', label: 'Embedded Software' },
    { id: 'hardware', label: 'Embedded Hardware' },
    { id: 'design', label: 'Graphic Designing' },
    { id: 'prompt', label: 'Prompt Engineering' },
  ];

  // Dynamic sliding underline tracker
  useEffect(() => {
    const activeTabEl = tabRefs.current[activeTab];
    if (activeTabEl) {
      setSliderStyle({
        left: activeTabEl.offsetLeft,
        width: activeTabEl.offsetWidth
      });
    }
  }, [activeTab]);

  // Get grid wrapper class depending on tab
  const getGridClass = (tabId) => {
    if (tabId === 'software' || tabId === 'hardware') {
      return "grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1200px] mx-auto";
    } else if (tabId === 'design') {
      return "grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1200px] mx-auto";
    } else { // prompt
      return "grid grid-cols-1 gap-6 max-w-[800px] mx-auto";
    }
  };

  // Get card padding & text size depending on tab
  const getCardClass = (tabId) => {
    if (tabId === 'prompt') {
      return "bg-[#111111] border border-separator p-8 md:p-10 rounded-xl hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200";
    }
    return "bg-[#111111] border border-separator p-6 md:p-8 rounded-xl hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200";
  };

  const getTitleClass = (tabId) => {
    if (tabId === 'prompt') {
      return "font-display text-2xl font-bold text-text mb-3";
    }
    return "font-display text-xl font-bold text-text mb-3";
  };

  const getDescriptionClass = (tabId) => {
    if (tabId === 'prompt') {
      return "text-[#6B7280] text-sm md:text-base leading-relaxed font-body";
    }
    return "text-[#6B7280] text-sm leading-relaxed font-body";
  };

  return (
    <section id="skills" className="py-20 bg-[#0A0A0A] relative border-b border-separator">
      {/* Constrained Header Container */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 mb-12">
        {/* Eyebrow Label */}
        <span className="font-mono text-accent-2 text-xs font-semibold tracking-widest uppercase">
          // TECHNICAL SKILLS
        </span>
        <h2 className="font-display text-4xl font-bold tracking-tight text-text mt-4">
          What I Work With
        </h2>
      </div>

      {/* Tab Switcher */}
      <div className="w-full px-4 md:px-8">
        <div className="relative border-b border-[#1F1F1F] mb-12 flex max-w-[1200px] mx-auto">
          <div ref={tabsContainerRef} className="flex gap-4 md:gap-8 pb-2.5 overflow-x-auto scrollbar-none w-full relative">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                ref={(el) => (tabRefs.current[tab.id] = el)}
                onClick={() => setActiveTab(tab.id)}
                className={`px-2 py-3 font-display font-medium text-sm md:text-base transition-colors duration-200 select-none cursor-pointer shrink-0 z-10 ${
                  activeTab === tab.id
                    ? 'text-[#F1F5F9] font-semibold'
                    : 'text-[#6B7280] hover:text-[#F1F5F9]'
                }`}
              >
                {tab.label}
              </button>
            ))}
            
            {/* Sliding Underline Indicator */}
            <div
              className="absolute bottom-0 h-[2px] bg-accent transition-all duration-300 pointer-events-none"
              style={{
                left: `${sliderStyle.left}px`,
                width: `${sliderStyle.width}px`
              }}
            />
          </div>
        </div>
      </div>

      {/* Card Grid Content Area */}
      <div className="w-full px-4 md:px-12 tab-content-fade min-h-[300px]">
        <div className={getGridClass(activeTab)}>
          {(skills[activeTab] || []).map((card, idx) => (
            <div
              key={idx}
              className={getCardClass(activeTab)}
            >
              <span className="font-mono text-accent text-xs font-semibold uppercase tracking-wider block mb-3">
                {card.category}
              </span>
              <h3 className={getTitleClass(activeTab)}>
                {card.title}
              </h3>
              <p className={getDescriptionClass(activeTab)}>
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
