import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Projects() {
  const { portfolioContent } = usePortfolio();
  const { projects } = portfolioContent;
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = ['All', 'Web & AI', 'Embedded', 'Hardware'];

  // Handle Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filter and search logic
  const filteredProjects = projects.filter(project => {
    const matchesFilter = activeFilter === 'All' || project.filter === activeFilter;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="projects" className="py-20 bg-[#0A0A0A] relative border-b border-separator">
      
      {/* Constrained Header Container */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          {/* Eyebrow Label */}
          <span className="font-mono text-accent-2 text-xs font-semibold tracking-widest uppercase">
            // PROJECTS
          </span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-text mt-4">
            Things I've Built
          </h2>
          <p className="text-[#6B7280] text-sm md:text-base mt-2">
            Side projects, embedded builds, and deployed tools — all with public repos.
          </p>
        </div>

        {/* Search Bar & Filters Layout */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          {/* Filter Tab Links with Slash Dividers */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-mono select-none order-2 md:order-1">
            {filters.map((filter, index) => (
              <React.Fragment key={filter}>
                <button
                  onClick={() => setActiveFilter(filter)}
                  className={`transition-colors duration-200 cursor-pointer py-1 font-medium ${
                    activeFilter === filter
                      ? 'text-text underline underline-offset-4 decoration-accent decoration-2 font-bold'
                      : 'text-[#6B7280] hover:text-text'
                  }`}
                >
                  {filter}
                </button>
                {index < filters.length - 1 && <span className="text-[#1F1F1F]">/</span>}
              </React.Fragment>
            ))}
          </div>

          {/* Search Input (full-width on mobile, max-width 360px on desktop, right-aligned) */}
          <div className="w-full md:max-w-[360px] order-1 md:order-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full bg-[#111111] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-2.5 text-sm text-text placeholder-[#6B7280] transition-colors"
            />
          </div>
        </div>

        {/* Masonry-Style Card Grid */}
        <div className="w-full">
          <div 
            className="columns-1 md:columns-2 lg:columns-3 gap-6 transition-all duration-300"
            style={{ columnFill: 'balance' }}
          >
            {filteredProjects.map((project) => {
              const hasLiveSite = project.liveSite && project.liveSite !== 'none';
              
              return (
                <div
                  key={project.id}
                  className="break-inside-avoid mb-6 flex flex-col justify-between overflow-hidden relative group bg-surface border border-separator rounded-2xl hover:border-[#2D2D2D] hover:shadow-glow hover:shadow-accent/20 hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Image Header Area */}
                  <div className="relative h-40 w-full overflow-hidden select-none bg-surface-elevated">
                    {/* Project thumbnail image with desaturation */}
                    <div className="w-full h-full bg-[#111111] flex items-center justify-center text-center">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-all duration-300 filter grayscale-[20%] contrast-[1.05] group-hover:grayscale-0 group-hover:contrast-100"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                      {/* Styled dark fallback text if image fails to load */}
                      <span className="absolute inset-0 flex items-center justify-center p-4 bg-[#141414] text-text-muted/40 font-display text-xs font-semibold uppercase tracking-wider">
                        {project.title}
                      </span>
                    </div>
                    
                    {/* Bottom gradient overlay */}
                    <div 
                      className="absolute inset-0 z-10 pointer-events-none"
                      style={{
                        background: 'linear-gradient(to top, rgba(10,10,10,0.85) 0%, transparent 60%)'
                      }}
                    />

                    {/* Overlapping Category Badge */}
                    <span 
                      className="absolute top-3 left-3 z-20 bg-[#0A0A0A]/80 backdrop-blur-[4px] text-text font-mono text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded border border-[#2D2D2D]/35 uppercase"
                    >
                      {project.category}
                    </span>

                    {/* Overlapping Year Badge */}
                    <span 
                      className="absolute top-3 right-3 z-20 bg-[#0A0A0A]/80 backdrop-blur-[4px] text-text font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-[#2D2D2D]/35"
                    >
                      {project.year}
                    </span>

                    {/* Clickable Card Title (overlaps image bottom) */}
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="absolute bottom-3 left-4 right-4 z-20 text-left font-display text-base md:text-lg font-bold text-text group-hover:text-accent transition-colors leading-snug cursor-pointer focus:outline-none"
                    >
                      {project.title}
                    </button>
                  </div>

                  {/* Card Body - Content & Tag Pills */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <p className="text-[#6B7280] text-sm leading-relaxed mb-5 font-body line-clamp-3">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1.5 select-none mt-auto">
                      {project.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="font-mono text-[10px] uppercase font-bold tracking-wider text-[#6B7280] bg-[#1A1A1A] px-2 py-0.5 rounded"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer (plain text links) */}
                  <div className="border-t border-[#1F1F1F] px-5 py-3 flex items-center justify-between font-mono text-xs select-none">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-[#6B7280] hover:text-[#F1F5F9] transition-colors cursor-pointer"
                    >
                      Details ↗
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#6B7280] hover:text-[#F1F5F9] transition-colors"
                      >
                        GitHub ↗
                      </a>
                      {hasLiveSite && (
                        <>
                          <span className="text-[#2D2D2D]">|</span>
                          <a
                            href={project.liveSite}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#6B7280] hover:text-[#F1F5F9] transition-colors"
                          >
                            Live Site ↗
                          </a>
                        </>
                      )}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* Modal Project Detail Viewer */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 overflow-hidden">
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/75 transition-opacity duration-300"
              onClick={() => setSelectedProject(null)}
            />

            {/* Container */}
            <div className="relative w-full max-w-2xl bg-[#111111] border border-[#1F1F1F] rounded-2xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col animate-tabFade z-10 p-6 md:p-8">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-30 p-1.5 rounded-lg text-[#6B7280] hover:text-[#F1F5F9] transition-colors cursor-pointer"
                aria-label="Close project modal"
              >
                <X size={20} />
              </button>

              <div className="overflow-y-auto flex-1 font-body pr-1">
                <div className="flex items-center gap-3 mb-4 mt-2 flex-wrap">
                  <span className="font-mono text-xs text-[#6B7280] bg-[#1A1A1A] px-2.5 py-1 rounded">
                    {selectedProject.filter}
                  </span>
                  <span className="font-mono text-xs text-[#6B7280] bg-[#1A1A1A] px-2.5 py-1 rounded">
                    Year: {selectedProject.year}
                  </span>
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-bold text-text mb-4 mt-2 leading-snug">
                  {selectedProject.title}
                </h3>

                <p className="text-[#6B7280] text-sm md:text-base leading-relaxed mb-6">
                  {selectedProject.details}
                </p>

                <h4 className="font-mono text-xs font-semibold text-text uppercase tracking-widest mb-3">
                  Technologies
                </h4>

                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedProject.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="font-mono text-xs text-text-muted bg-[#1A1A1A] px-3.5 py-1 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action bar */}
              <div className="pt-6 mt-6 border-t border-[#1F1F1F] flex justify-end gap-3 select-none">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-xs font-bold text-text bg-[#1A1A1A] hover:bg-[#2D2D2D] px-4.5 py-2.5 rounded-lg border border-[#2D2D2D] transition-colors cursor-pointer"
                >
                  View Repository ↗
                </a>
                {selectedProject.liveSite && selectedProject.liveSite !== 'none' && (
                  <a
                    href={selectedProject.liveSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 font-mono text-xs font-bold text-[#0A0A0A] bg-[#F1F5F9] hover:bg-[#E2E8F0] px-4.5 py-2.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
