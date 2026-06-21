import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Plus, Edit2, Trash2, Check, AlertCircle } from 'lucide-react';

export default function ExperienceManager() {
  const { portfolioContent, updateContent } = usePortfolio();
  const experience = portfolioContent.experience || [];

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [deleteConfirmIndex, setDeleteConfirmIndex] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  const [formData, setFormData] = useState({
    role: '',
    company: '',
    duration: '',
    type: '',
    bullets: '',
    tech: ''
  });

  const handleOpenAddForm = () => {
    setFormData({
      role: '',
      company: '',
      duration: '',
      type: 'Internship',
      bullets: '',
      tech: ''
    });
    setEditIndex(null);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (index) => {
    const entry = experience[index];
    setFormData({
      role: entry.role || '',
      company: entry.company || '',
      duration: entry.duration || '',
      type: entry.type || 'Full-Time',
      bullets: Array.isArray(entry.bullets) ? entry.bullets.join('\n') : entry.bullets || '',
      tech: Array.isArray(entry.tech) ? entry.tech.join(', ') : entry.tech || ''
    });
    setEditIndex(index);
    setIsFormOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.role || !formData.company || !formData.duration) {
      return;
    }

    const updatedExperience = [...experience];
    const parsedBullets = formData.bullets
      ? formData.bullets.split('\n').map(b => b.trim()).filter(Boolean)
      : [];
    const parsedTech = formData.tech
      ? formData.tech.split(',').map(t => t.trim()).filter(Boolean)
      : [];

    const newEntry = {
      role: formData.role,
      company: formData.company,
      duration: formData.duration,
      type: formData.type || 'Internship',
      bullets: parsedBullets,
      tech: parsedTech
    };

    if (editIndex !== null) {
      updatedExperience[editIndex] = newEntry;
    } else {
      updatedExperience.push(newEntry);
    }

    updateContent({
      ...portfolioContent,
      experience: updatedExperience
    });

    setSuccessMsg('Saved successfully');
    setTimeout(() => {
      setSuccessMsg('');
      setIsFormOpen(false);
      setEditIndex(null);
    }, 2000);
  };

  const handleDelete = (index) => {
    const updatedExperience = experience.filter((_, idx) => idx !== index);
    updateContent({
      ...portfolioContent,
      experience: updatedExperience
    });
    setDeleteConfirmIndex(null);
  };

  return (
    <div className="font-body text-[#F1F5F9] max-w-5xl mx-auto">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">Experience</h2>
          <p className="text-[#6B7280] text-xs font-mono mt-1">// MANAGE WORK HISTORY ENTRIES</p>
        </div>
        {!isFormOpen && (
          <button
            onClick={handleOpenAddForm}
            className="flex items-center gap-1.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 select-none cursor-pointer"
          >
            <Plus size={16} />
            Add Entry
          </button>
        )}
      </div>

      {/* FORM WINDOW */}
      {isFormOpen && (
        <div className="bg-[#111111] border border-[#1F1F1F] rounded-xl p-6 md:p-8 mb-8 animate-fade-in">
          <h3 className="font-display text-lg font-bold text-white mb-6">
            {editIndex !== null ? 'Edit Experience Entry' : 'Add Experience Entry'}
          </h3>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Role Title */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Role Title*</label>
                <input
                  type="text"
                  required
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  placeholder="e.g. AI & Prompt Engineering Intern"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Company */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Company / Institution*</label>
                <input
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="e.g. PSG College of Technology"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Date Range */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Date Range*</label>
                <input
                  type="text"
                  required
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  placeholder="e.g. Jan 2025 – Jun 2025"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Type Badge */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Type Badge</label>
                <input
                  type="text"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  placeholder="e.g. Internship, Full-Time, Part-Time"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Bullet Points */}
              <div className="md:col-span-2">
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Bullet Points (one per line)*</label>
                <textarea
                  required
                  rows={4}
                  value={formData.bullets}
                  onChange={(e) => setFormData({ ...formData, bullets: e.target.value })}
                  placeholder="Describe your achievements/responsibilities..."
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors resize-none"
                />
              </div>

              {/* Tech Tags */}
              <div className="md:col-span-2">
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Technologies Used (comma-separated)</label>
                <input
                  type="text"
                  value={formData.tech}
                  onChange={(e) => setFormData({ ...formData, tech: e.target.value })}
                  placeholder="e.g. Flowise AI, Python, Prompt Engineering"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

            </div>

            {/* Form actions */}
            <div className="flex items-center gap-4 pt-4 border-t border-[#1F1F1F]">
              <button
                type="submit"
                className="flex items-center gap-1.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer"
              >
                Save Entry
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

      {/* EXPERIENCE ROWS */}
      {!isFormOpen && (
        <div className="bg-[#111111] border border-[#1F1F1F] rounded-xl overflow-hidden">
          
          {/* Header Row */}
          <div className="grid grid-cols-12 bg-[#1A1A1A] border-b border-[#1F1F1F] p-4 text-[10px] font-mono text-[#6B7280] uppercase tracking-wider font-semibold">
            <div className="col-span-5 sm:col-span-4">Role</div>
            <div className="col-span-3">Company</div>
            <div className="col-span-2">Date Range</div>
            <div className="col-span-2 hidden sm:block font-mono">Type</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* Content Rows */}
          {experience.length > 0 ? (
            experience.map((entry, idx) => (
              <div key={idx} className="flex flex-col border-b border-[#1F1F1F] last:border-0">
                <div className="grid grid-cols-12 items-center p-4 hover:bg-[#141414] transition-colors text-sm">
                  
                  {/* Role */}
                  <div className="col-span-5 sm:col-span-4 font-semibold text-[#F1F5F9]">
                    {entry.role}
                  </div>

                  {/* Company */}
                  <div className="col-span-3 text-[#6B7280]">
                    {entry.company}
                  </div>

                  {/* Duration */}
                  <div className="col-span-2 text-[#6B7280] font-mono text-xs">
                    {entry.duration}
                  </div>

                  {/* Type */}
                  <div className="col-span-2 text-[#6B7280] text-xs font-mono hidden sm:block">
                    {entry.type}
                  </div>

                  {/* Actions */}
                  <div className="col-span-2 text-right flex items-center justify-end gap-3 text-xs select-none">
                    <button
                      onClick={() => handleOpenEditForm(idx)}
                      className="text-[#7C3AED] hover:text-[#6D28D9] cursor-pointer flex items-center gap-1 font-semibold"
                    >
                      <Edit2 size={12} />
                      <span className="hidden md:inline">Edit</span>
                    </button>
                    
                    <button
                      onClick={() => setDeleteConfirmIndex(idx)}
                      className="text-[#DC2626] hover:text-[#B91C1C] cursor-pointer flex items-center gap-1 font-semibold"
                    >
                      <Trash2 size={12} />
                      <span className="hidden md:inline">Delete</span>
                    </button>
                  </div>

                </div>

                {/* Inline Confirmation */}
                {deleteConfirmIndex === idx && (
                  <div className="bg-[#1C1616] border-t border-[#3B1E1E] p-4 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in text-xs">
                    <span className="text-[#FCA5A5] flex items-center gap-1.5 font-medium">
                      <AlertCircle size={14} />
                      Delete "{entry.role} at {entry.company}"? This cannot be undone.
                    </span>
                    <div className="flex gap-4">
                      <button
                        onClick={() => handleDelete(idx)}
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
            ))
          ) : (
            <div className="p-8 text-center text-[#6B7280] text-sm">
              No experience entries found.
            </div>
          )}

        </div>
      )}

    </div>
  );
}
