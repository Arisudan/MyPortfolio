import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Plus, Edit2, Trash2, Check, AlertCircle } from 'lucide-react';

export default function AchievementsManager() {
  const { portfolioContent, updateContent } = usePortfolio();
  const achievements = portfolioContent.achievements || [];

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [deleteConfirmIndex, setDeleteConfirmIndex] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  const [formData, setFormData] = useState({
    category: '',
    title: '',
    date: '',
    details: '',
    displayOrder: 0
  });

  const handleOpenAddForm = () => {
    setFormData({
      category: '',
      title: '',
      date: '',
      details: '',
      displayOrder: achievements.length
    });
    setEditIndex(null);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (index) => {
    const item = achievements[index];
    setFormData({
      category: item.category || '',
      title: item.title || '',
      date: item.date || '',
      details: Array.isArray(item.details) 
        ? item.details.join('\n') 
        : item.details || '',
      displayOrder: item.displayOrder !== undefined ? item.displayOrder : index
    });
    setEditIndex(index);
    setIsFormOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.category || !formData.title || !formData.date || !formData.details) {
      return;
    }

    const updatedAchievements = [...achievements];
    const parsedDetails = formData.details
      ? formData.details.split('\n').map(d => d.trim()).filter(Boolean)
      : [];

    const newAchievement = {
      category: formData.category,
      title: formData.title,
      date: formData.date,
      details: parsedDetails,
      displayOrder: parseInt(formData.displayOrder) || 0
    };

    if (editIndex !== null) {
      updatedAchievements[editIndex] = newAchievement;
    } else {
      updatedAchievements.push(newAchievement);
    }

    // Sort by display order automatically before saving
    updatedAchievements.sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

    updateContent({
      ...portfolioContent,
      achievements: updatedAchievements
    });

    setSuccessMsg('Saved successfully');
    setTimeout(() => {
      setSuccessMsg('');
      setIsFormOpen(false);
      setEditIndex(null);
    }, 2000);
  };

  const handleDelete = (index) => {
    const updatedAchievements = achievements.filter((_, idx) => idx !== index);
    updateContent({
      ...portfolioContent,
      achievements: updatedAchievements
    });
    setDeleteConfirmIndex(null);
  };

  return (
    <div className="font-body text-[#F1F5F9] max-w-5xl mx-auto">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">Achievements</h2>
          <p className="text-[#6B7280] text-xs font-mono mt-1">// MANAGE PORTFOLIO MILESTONES</p>
        </div>
        {!isFormOpen && (
          <button
            onClick={handleOpenAddForm}
            className="flex items-center gap-1.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 select-none cursor-pointer"
          >
            <Plus size={16} />
            Add Milestone
          </button>
        )}
      </div>

      {/* FORM WINDOW */}
      {isFormOpen && (
        <div className="bg-[#111111] border border-[#1F1F1F] rounded-xl p-6 md:p-8 mb-8 animate-fade-in">
          <h3 className="font-display text-lg font-bold text-white mb-6">
            {editIndex !== null ? 'Edit Milestone' : 'Add Milestone'}
          </h3>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Badge Label */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Badge Label*</label>
                <input
                  type="text"
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g. IEEE, Certification, NVIDIA"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Date */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Date Label*</label>
                <input
                  type="text"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  placeholder="e.g. June 2025, 2023 – 2024"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Title */}
              <div className="md:col-span-2">
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Milestone Title*</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. IEEE Contributions & Leadership"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Content / Details */}
              <div className="md:col-span-2">
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Content Details (one bullet per line)*</label>
                <textarea
                  required
                  rows={4}
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  placeholder="e.g. Best Volunteer Award — IEEE Madras Section (2023)..."
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors resize-none"
                />
              </div>

              {/* Display Order */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Display Order (Ascending)</label>
                <input
                  type="number"
                  value={formData.displayOrder}
                  onChange={(e) => setFormData({ ...formData, displayOrder: e.target.value })}
                  placeholder="e.g. 0, 1, 2"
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
                Save Milestone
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

      {/* LIST TABLE */}
      {!isFormOpen && (
        <div className="bg-[#111111] border border-[#1F1F1F] rounded-xl overflow-hidden">
          
          {/* Header Row */}
          <div className="grid grid-cols-12 bg-[#1A1A1A] border-b border-[#1F1F1F] p-4 text-[10px] font-mono text-[#6B7280] uppercase tracking-wider font-semibold">
            <div className="col-span-3 sm:col-span-2">Badge</div>
            <div className="col-span-5">Milestone Title</div>
            <div className="col-span-2">Date</div>
            <div className="col-span-1 text-center hidden sm:block">Order</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* Content Rows */}
          {achievements.length > 0 ? (
            achievements.map((item, idx) => (
              <div key={idx} className="flex flex-col border-b border-[#1F1F1F] last:border-0">
                <div className="grid grid-cols-12 items-center p-4 hover:bg-[#141414] transition-colors text-sm">
                  
                  {/* Badge */}
                  <div className="col-span-3 sm:col-span-2">
                    <span className="font-mono text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#1A1A1A] text-[#6B7280] border border-[#1F1F1F]">
                      {item.category}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="col-span-5 font-semibold text-[#F1F5F9] truncate">
                    {item.title}
                  </div>

                  {/* Date */}
                  <div className="col-span-2 text-[#6B7280] font-mono text-xs">
                    {item.date}
                  </div>

                  {/* Order */}
                  <div className="col-span-1 text-center font-mono text-xs text-[#6B7280] hidden sm:block">
                    {item.displayOrder !== undefined ? item.displayOrder : idx}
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
                      Delete "{item.title}"? This cannot be undone.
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
              No milestones found.
            </div>
          )}

        </div>
      )}

    </div>
  );
}
