import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Plus, Edit2, Trash2, Search, Check, AlertCircle } from 'lucide-react';

export default function ProjectsManager() {
  const { portfolioContent, updateContent } = usePortfolio();
  const projects = portfolioContent.projects || [];

  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null); // null if adding new
  const [deleteConfirmIndex, setDeleteConfirmIndex] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    category: 'Web & AI',
    year: '',
    description: '',
    tech: '',
    github: '',
    liveSite: '',
    filter: 'All',
    image: '',
    details: ''
  });

  const handleOpenAddForm = () => {
    setFormData({
      title: '',
      category: 'Web & AI',
      year: new Date().getFullYear().toString(),
      description: '',
      tech: '',
      github: '',
      liveSite: '',
      filter: 'All',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=640',
      details: ''
    });
    setEditIndex(null);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (index) => {
    const project = projects[index];
    setFormData({
      title: project.title || '',
      category: project.category || 'Web & AI',
      year: project.year || '',
      description: project.description || '',
      tech: Array.isArray(project.tech) ? project.tech.join(', ') : project.tech || '',
      github: project.github || '',
      liveSite: project.liveSite || '',
      filter: project.filter || 'All',
      image: project.image || '',
      details: project.details || ''
    });
    setEditIndex(index);
    setIsFormOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.category || !formData.year || !formData.description) {
      return;
    }

    const updatedProjects = [...projects];
    
    // Parse tags array
    const parsedTech = formData.tech
      ? formData.tech.split(',').map(t => t.trim()).filter(Boolean)
      : [];

    const newProject = {
      title: formData.title,
      category: formData.category,
      year: formData.year,
      description: formData.description,
      tech: parsedTech,
      github: formData.github || 'none',
      liveSite: formData.liveSite || 'none',
      filter: formData.filter,
      image: formData.image || 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=640',
      details: formData.details || formData.description
    };

    if (editIndex !== null) {
      const original = projects[editIndex];
      newProject.id = original.id || Date.now();
      updatedProjects[editIndex] = newProject;
    } else {
      newProject.id = Date.now();
      updatedProjects.push(newProject);
    }

    updateContent({
      ...portfolioContent,
      projects: updatedProjects
    });

    setSuccessMsg('Saved successfully');
    setTimeout(() => {
      setSuccessMsg('');
      setIsFormOpen(false);
      setEditIndex(null);
    }, 2000);
  };

  const handleDelete = (index) => {
    const updatedProjects = projects.filter((_, idx) => idx !== index);
    updateContent({
      ...portfolioContent,
      projects: updatedProjects
    });
    setDeleteConfirmIndex(null);
  };

  const filteredProjects = projects.filter(project => {
    const titleMatch = (project.title || '').toLowerCase().includes(searchQuery.toLowerCase());
    const descMatch = (project.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    return titleMatch || descMatch;
  });

  return (
    <div className="font-body text-[#F1F5F9] max-w-5xl mx-auto">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">Projects</h2>
          <p className="text-[#6B7280] text-xs font-mono mt-1">// MANAGE DYNAMIC WORK CARDS</p>
        </div>
        {!isFormOpen && (
          <button
            onClick={handleOpenAddForm}
            className="flex items-center gap-1.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 select-none cursor-pointer"
          >
            <Plus size={16} />
            Add New Project
          </button>
        )}
      </div>

      {/* FORM WINDOW */}
      {isFormOpen && (
        <div className="bg-[#111111] border border-[#1F1F1F] rounded-xl p-6 md:p-8 mb-8 animate-fade-in">
          <h3 className="font-display text-lg font-bold text-white mb-6">
            {editIndex !== null ? 'Edit Project' : 'Add New Project'}
          </h3>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Title */}
              <div className="md:col-span-2">
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Project Title*</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. QuickSplit Pro"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Category*</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text transition-colors cursor-pointer"
                >
                  <option value="Web & AI">Web & AI</option>
                  <option value="Embedded">Embedded</option>
                  <option value="Hardware">Hardware</option>
                  <option value="AI & ML">AI & ML</option>
                  <option value="Embedded / Software">Embedded / Software</option>
                </select>
              </div>

              {/* Year */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Year*</label>
                <input
                  type="text"
                  required
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  placeholder="e.g. 2025"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Card Description* (Short)</label>
                <textarea
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief summary showing in the grid card..."
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors resize-none"
                />
              </div>

              {/* Details (Full content in modal) */}
              <div className="md:col-span-2">
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Modal Details (Full Text)</label>
                <textarea
                  rows={4}
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  placeholder="Detailed explanation of architecture, technical implementation..."
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors resize-none"
                />
              </div>

              {/* Tech Tags */}
              <div className="md:col-span-2">
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Tech Tags (comma-separated)</label>
                <input
                  type="text"
                  value={formData.tech}
                  onChange={(e) => setFormData({ ...formData, tech: e.target.value })}
                  placeholder="e.g. React, Tailwind CSS, FreeRTOS"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* GitHub URL */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">GitHub URL</label>
                <input
                  type="text"
                  value={formData.github}
                  onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                  placeholder="e.g. https://github.com/..."
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Live Site URL */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Live Site URL</label>
                <input
                  type="text"
                  value={formData.liveSite}
                  onChange={(e) => setFormData({ ...formData, liveSite: e.target.value })}
                  placeholder="e.g. https://domain.vercel.app/ or none"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Filter Tag */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Filter Tag (Layout Category)*</label>
                <select
                  value={formData.filter}
                  onChange={(e) => setFormData({ ...formData, filter: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text transition-colors cursor-pointer"
                >
                  <option value="All">All</option>
                  <option value="Web & AI">Web & AI</option>
                  <option value="Embedded">Embedded</option>
                  <option value="Hardware">Hardware</option>
                </select>
              </div>

              {/* Image URL */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Image URL</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="e.g. https://images.unsplash.com/..."
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

            </div>

            {/* Bottom Actions */}
            <div className="flex items-center gap-4 pt-4 border-t border-[#1F1F1F]">
              <button
                type="submit"
                className="flex items-center gap-1.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer"
              >
                Save Project
              </button>
              
              <button
                type="button"
                onClick={() => {
                  setIsFormOpen(false);
                  setEditIndex(null);
                }}
                className="text-[#6B7280] hover:text-[#F1F5F9] text-sm transition-colors cursor-pointer py-2"
              >
                Cancel
              </button>

              {successMsg && (
                <span className="flex items-center gap-1.5 text-[#16A34A] text-sm font-semibold ml-auto animate-fade-in">
                  <Check size={16} />
                  {successMsg}
                </span>
              )}
            </div>
          </form>
        </div>
      )}

      {/* SEARCH AND GRID ROWS */}
      {!isFormOpen && (
        <div className="space-y-4">
          
          {/* Search Bar */}
          <div className="relative w-full max-w-[360px]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full bg-[#111111] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg pl-10 pr-4 py-2.5 text-sm text-[#F1F5F9] placeholder-[#6B7280]/40 transition-colors"
            />
            <Search size={16} className="absolute left-3.5 top-3 text-[#6B7280]" />
          </div>

          {/* List Table */}
          <div className="bg-[#111111] border border-[#1F1F1F] rounded-xl overflow-hidden">
            
            {/* Header Row */}
            <div className="grid grid-cols-12 bg-[#1A1A1A] border-b border-[#1F1F1F] p-4 text-[10px] font-mono text-[#6B7280] uppercase tracking-wider font-semibold">
              <div className="col-span-5 sm:col-span-4">Title</div>
              <div className="col-span-3">Category</div>
              <div className="col-span-2">Year</div>
              <div className="col-span-2 hidden sm:block">Filter Tag</div>
              <div className="col-span-2 text-right">Actions</div>
            </div>

            {/* Content Rows */}
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, idx) => {
                const originalIndex = projects.findIndex(p => p.id === project.id);
                return (
                  <div key={project.id || idx} className="flex flex-col border-b border-[#1F1F1F] last:border-0">
                    <div className="grid grid-cols-12 items-center p-4 hover:bg-[#141414] transition-colors text-sm">
                      
                      {/* Title */}
                      <div className="col-span-5 sm:col-span-4 font-semibold text-[#F1F5F9]">
                        {project.title}
                      </div>

                      {/* Category */}
                      <div className="col-span-3 text-[#6B7280] text-xs">
                        {project.category}
                      </div>

                      {/* Year */}
                      <div className="col-span-2 text-[#6B7280] font-mono text-xs">
                        {project.year}
                      </div>

                      {/* Filter Tag */}
                      <div className="col-span-2 text-[#6B7280] text-xs hidden sm:block font-mono">
                        {project.filter}
                      </div>

                      {/* Actions */}
                      <div className="col-span-2 text-right flex items-center justify-end gap-3 text-xs select-none">
                        <button
                          onClick={() => handleOpenEditForm(originalIndex)}
                          title="Edit"
                          className="text-[#7C3AED] hover:text-[#6D28D9] cursor-pointer flex items-center gap-1 font-semibold"
                        >
                          <Edit2 size={12} />
                          <span className="hidden md:inline">Edit</span>
                        </button>
                        
                        <button
                          onClick={() => {
                            setDeleteConfirmIndex(originalIndex);
                          }}
                          title="Delete"
                          className="text-[#DC2626] hover:text-[#B91C1C] cursor-pointer flex items-center gap-1 font-semibold"
                        >
                          <Trash2 size={12} />
                          <span className="hidden md:inline">Delete</span>
                        </button>
                      </div>

                    </div>

                    {/* Inline Delete Confirmation */}
                    {deleteConfirmIndex === originalIndex && (
                      <div className="bg-[#1C1616] border-t border-[#3B1E1E] p-4 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in text-xs">
                        <span className="text-[#FCA5A5] flex items-center gap-1.5 font-medium">
                          <AlertCircle size={14} />
                          Delete "{project.title}"? This cannot be undone.
                        </span>
                        <div className="flex gap-4">
                          <button
                            onClick={() => handleDelete(originalIndex)}
                            className="bg-[#DC2626] hover:bg-[#B91C1C] text-white px-3.5 py-1.5 rounded font-semibold cursor-pointer"
                          >
                            Confirm Delete
                          </button>
                          <button
                            onClick={() => setDeleteConfirmIndex(null)}
                            className="text-[#6B7280] hover:text-[#F1F5F9] cursor-pointer py-1.5"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}

                  </div>
                );
              })
            ) : (
              <div className="p-8 text-center text-[#6B7280] text-sm">
                No projects found.
              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
