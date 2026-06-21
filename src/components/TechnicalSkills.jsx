import React, { useState, useEffect, useRef } from 'react';

export default function TechnicalSkills() {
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
        
        {/* Tab 1 — Embedded Software (3-column grid) */}
        {activeTab === 'software' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1200px] mx-auto">
            <div className="bg-[#111111] border border-separator p-6 md:p-8 rounded-xl hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200">
              <span className="font-mono text-accent text-xs font-semibold uppercase tracking-wider block mb-3">
                FIRMWARE
              </span>
              <h3 className="font-display text-xl font-bold text-text mb-3">
                Firmware Development
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed font-body">
                I work primarily with STM32Cube IDE and FreeRTOS for building deterministic firmware. Most of my builds have gone through Arduino IDE as well, and Tera Term for serial validation during development.
              </p>
            </div>

            <div className="bg-[#111111] border border-separator p-6 md:p-8 rounded-xl hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200">
              <span className="font-mono text-accent text-xs font-semibold uppercase tracking-wider block mb-3">
                PROTOCOLS
              </span>
              <h3 className="font-display text-xl font-bold text-text mb-3">
                Communication Protocols
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed font-body">
                I've integrated CAN and LIN protocols into embedded builds for automotive and industrial use — handling arbitration logic, frame filtering, and bus debugging with hardware analyzers.
              </p>
            </div>

            <div className="bg-[#111111] border border-separator p-6 md:p-8 rounded-xl hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200">
              <span className="font-mono text-accent text-xs font-semibold uppercase tracking-wider block mb-3">
                LINUX
              </span>
              <h3 className="font-display text-xl font-bold text-text mb-3">
                Embedded Linux
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed font-body">
                Kernel configuration, driver integration, and system tuning for embedded Linux targets. I've worked on customizing distributions for resource-constrained platforms and SBCs.
              </p>
            </div>
          </div>
        )}

        {/* Tab 2 — Embedded Hardware (3-column grid) */}
        {activeTab === 'hardware' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1200px] mx-auto">
            <div className="bg-[#111111] border border-separator p-6 md:p-8 rounded-xl hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200">
              <span className="font-mono text-accent text-xs font-semibold uppercase tracking-wider block mb-3">
                PROTOTYPING
              </span>
              <h3 className="font-display text-xl font-bold text-text mb-3">
                Board-Level Development
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed font-body">
                I've prototyped systems with Arduino Mega, STM32 dev boards, BeagleBone AI, and Raspberry Pi — covering sensor integration, I/O expansion, and real-time data acquisition pipelines.
              </p>
            </div>

            <div className="bg-[#111111] border border-separator p-6 md:p-8 rounded-xl hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200">
              <span className="font-mono text-accent text-xs font-semibold uppercase tracking-wider block mb-3">
                MCUs
              </span>
              <h3 className="font-display text-xl font-bold text-text mb-3">
                Microcontroller Platforms
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed font-body">
                Worked extensively with MSP430FR6989 and Tiva C Series — ADC/DAC interfacing, peripheral bus configuration, and low-power operating mode tuning.
              </p>
            </div>

            <div className="bg-[#111111] border border-separator p-6 md:p-8 rounded-xl hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200">
              <span className="font-mono text-accent text-xs font-semibold uppercase tracking-wider block mb-3">
                DEBUGGING
              </span>
              <h3 className="font-display text-xl font-bold text-text mb-3">
                Hardware Validation
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed font-body">
                Oscilloscopes, logic analyzers, and simulation tools are part of my regular debugging workflow. I validate signal integrity and timing constraints before final hardware sign-off.
              </p>
            </div>
          </div>
        )}

        {/* Tab 3 — Graphic Designing (2-column grid - wider cards) */}
        {activeTab === 'design' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1200px] mx-auto">
            <div className="bg-[#111111] border border-separator p-6 md:p-8 rounded-xl hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200">
              <span className="font-mono text-accent text-xs font-semibold uppercase tracking-wider block mb-3">
                VISUAL
              </span>
              <h3 className="font-display text-xl font-bold text-text mb-3">
                Canva & Photoshop
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed font-body">
                Quick turnaround design for presentations, social media assets, and organizational branding. Photoshop for compositing, retouching, and print-grade output.
              </p>
            </div>

            <div className="bg-[#111111] border border-separator p-6 md:p-8 rounded-xl hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200">
              <span className="font-mono text-accent text-xs font-semibold uppercase tracking-wider block mb-3">
                UX
              </span>
              <h3 className="font-display text-xl font-bold text-text mb-3">
                Figma
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed font-body">
                Wireframes and interactive prototypes for UI/UX flows. I use Figma for both low-fidelity sketching and component-based design handoffs.
              </p>
            </div>

            <div className="bg-[#111111] border border-separator p-6 md:p-8 rounded-xl hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200">
              <span className="font-mono text-accent text-xs font-semibold uppercase tracking-wider block mb-3">
                VIDEO
              </span>
              <h3 className="font-display text-xl font-bold text-text mb-3">
                Filmora
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed font-body">
                Video editing for professional project presentations and event documentation — cutting, pacing, voiceover integration, and export for multiple delivery formats.
              </p>
            </div>

            <div className="bg-[#111111] border border-separator p-6 md:p-8 rounded-xl hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200">
              <span className="font-mono text-accent text-xs font-semibold uppercase tracking-wider block mb-3">
                WEB
              </span>
              <h3 className="font-display text-xl font-bold text-text mb-3">
                WordPress
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed font-body">
                Custom theme development and plugin configuration for responsive sites — used for organizational pages and personal web presence builds.
              </p>
            </div>
          </div>
        )}

        {/* Tab 4 — Prompt Engineering (Single column grid - wider, narrative) */}
        {activeTab === 'prompt' && (
          <div className="grid grid-cols-1 gap-6 max-w-[800px] mx-auto">
            <div className="bg-[#111111] border border-separator p-8 md:p-10 rounded-xl hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200">
              <span className="font-mono text-accent text-xs font-semibold uppercase tracking-wider block mb-3">
                WORKFLOW
              </span>
              <h3 className="font-display text-2xl font-bold text-text mb-3">
                Prompt Workflow Design
              </h3>
              <p className="text-[#6B7280] text-sm md:text-base leading-relaxed font-body">
                I build structured prompt chains using Flowise and AgentFlows for multi-step automation — email drafting, HR communication workflows, and context-aware manager-level responses. The goal is always predictable, auditable output, not open-ended generation.
              </p>
            </div>

            <div className="bg-[#111111] border border-separator p-8 md:p-10 rounded-xl hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200">
              <span className="font-mono text-accent text-xs font-semibold uppercase tracking-wider block mb-3">
                AUTOMATION
              </span>
              <h3 className="font-display text-2xl font-bold text-text mb-3">
                LLM Task Automation
              </h3>
              <p className="text-[#6B7280] text-sm md:text-base leading-relaxed font-body">
                Task-specific prompt engineering for resume analysis (ResumeIQ), security checks (SecureCheck Pro), and job application tracking (JobVault). I've pushed each of these into production deployments accessible publicly.
              </p>
            </div>

            <div className="bg-[#111111] border border-separator p-8 md:p-10 rounded-xl hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200">
              <span className="font-mono text-accent text-xs font-semibold uppercase tracking-wider block mb-3">
                AGENTIC FLOWS
              </span>
              <h3 className="font-display text-2xl font-bold text-text mb-3">
                Conversational Agents
              </h3>
              <p className="text-[#6B7280] text-sm md:text-base leading-relaxed font-body">
                Designed multi-turn LinkedIn messaging flows for professional networking and outreach, built with context persistence and tone calibration for different seniority levels and domains.
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
