import React from 'react';

const articles = [
  {
    tag: 'Embedded Systems',
    title: 'Getting Started with FreeRTOS on STM32 — A Practical Guide',
    excerpt: 'RTOS fundamentals, task scheduling, and your first real-time project on STM32 without the usual toolchain pain.',
    date: 'Medium — 2025',
    link: 'https://medium.com/@Arisudan'
  },
  {
    tag: 'AI & Automation',
    title: 'How I Built an AI Resume Analyzer with ATS Scoring',
    excerpt: 'The architecture behind ResumeIQ — from prompt engineering to DOCX export, and what I learned about ATS systems along the way.',
    date: 'Medium — 2025',
    link: 'https://medium.com/@Arisudan'
  },
  {
    tag: 'Prompt Engineering',
    title: 'Designing Multi-Step Prompt Flows with Flowise',
    excerpt: 'Moving beyond single-prompt ChatGPT use to building structured, auditable automation workflows with Flowise and AgentFlows.',
    date: 'Medium — 2025',
    link: 'https://medium.com/@Arisudan'
  }
];

export default function Writing() {
  return (
    <section id="writing" className="py-20 bg-[#0A0A0A] relative border-b border-separator">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <h2 className="font-display text-4xl font-bold tracking-tight text-text">
            Writing
          </h2>
          <p className="text-[#6B7280] text-sm md:text-base mt-2">
            I write about embedded systems, AI workflows, and engineering on Medium. These are my recent articles.
          </p>
        </div>

        {/* Articles Grid (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {articles.map((article, idx) => (
            <div
              key={idx}
              className="bg-[#111111] border border-separator rounded-xl p-6 flex flex-col justify-between hover:bg-[#161616] hover:border-[#2D2D2D] transition-colors duration-200"
            >
              <div>
                {/* Tag */}
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#06B6D4] block mb-3">
                  {article.tag}
                </span>

                {/* Title */}
                <h3 className="font-display text-[1.05rem] font-bold text-text leading-snug mb-3">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-[#6B7280] text-sm leading-relaxed mb-6 font-body">
                  {article.excerpt}
                </p>
              </div>

              <div>
                {/* Date */}
                <span className="font-mono text-[10px] text-[#6B7280] block mb-4">
                  {article.date}
                </span>

                {/* Plain underlined violet link */}
                <a
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs font-semibold text-[#7C3AED] underline hover:text-[#6D28D9] transition-colors"
                >
                  Read on Medium →
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* View All Articles Center Link */}
        <div className="text-center select-none">
          <a
            href="https://medium.com/@Arisudan"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-[#7C3AED] hover:underline cursor-pointer"
          >
            View all articles on Medium →
          </a>
        </div>

      </div>
    </section>
  );
}
