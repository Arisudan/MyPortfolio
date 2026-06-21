import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Plus, Edit2, Trash2, Check, AlertCircle } from 'lucide-react';

export default function SkillsManager() {
  const { portfolioContent, updateContent } = usePortfolio();
  const skills = portfolioContent.skills || { software: [], hardware: [], design: [], prompt: [] };

  const [activeTab, setActiveTab] = useState('software');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [deleteConfirmIndex, setDeleteConfirmIndex] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  const [formData, setFormData] = useState({
    category: '',
    title: '',
    body: ''
  });

  const tabs = [
    { id: 'software', label: 'Embedded Software' },
    { id: 'hardware', label: 'Embedded Hardware' },
    { id: 'design', label: 'Graphic Designing' },
    { id: 'prompt', label: 'Prompt Engineering' }
  ];

  const handleOpenAddForm = () => {
    setFormData({
      category: '',
      title: '',
      body: ''
    });
    setEditIndex(null);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (index) => {
    const card = (skills[activeTab] || [])[index];
    setFormData({
      category: card.category || '',
      title: card.title || '',
      body: card.body || ''
    });
    setEditIndex(index);
    setIsFormOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.category || !formData.title || !formData.body) {
      return;
    }

    const updatedSkills = { ...skills };
    const tabCards = [...(updatedSkills[activeTab] || [])];

    const newCard = {
      category: formData.category,
      title: formData.title,
      body: formData.body
    };

    if (editIndex !== null) {
      tabCards[editIndex] = newCard;
    } else {
      tabCards.push(newCard);
    }

    updatedSkills[activeTab] = tabCards;

    updateContent({
      ...portfolioContent,
      skills: updatedSkills
    });

    setSuccessMsg('Saved successfully');
    setTimeout(() => {
      setSuccessMsg('');
      setIsFormOpen(false);
      setEditIndex(null);
    }, 2000);
  };

  const handleDelete = (index) => {
    const updatedSkills = { ...skills };
    const tabCards = (updatedSkills[activeTab] || []).filter((_, idx) => idx !== index);
    updatedSkills[activeTab] = tabCards;

    updateContent({
      ...portfolioContent,
      skills: updatedSkills
    });
    setDeleteConfirmIndex(null);
  };

  const activeCards = skills[activeTab] || [];

  return (
    <div className="font-body text-[#F1F5F9] max-w-5xl mx-auto">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">Skills</h2>
          <p className="text-[#6B7280] text-xs font-mono mt-1">// MANAGE SUB-TAB SKILL CARDS</p>
        </div>
        {!isFormOpen && (
          <button
            onClick={handleOpenAddForm}
            className="flex items-center gap-1.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 select-none cursor-pointer"
          >
            <Plus size={16} />
            Add Card
          </button>
        )}
      </div>

      {/* TAB SELECTOR LIST */}
      {!isFormOpen && (
        <div className="flex border-b border-[#1F1F1F] gap-6 mb-8 overflow-x-auto scrollbar-none select-none">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setDeleteConfirmIndex(null);
              }}
              className={`pb-3 font-display font-medium text-sm transition-colors cursor-pointer border-b-2 shrink-0 ${
                activeTab === tab.id
                  ? 'text-[#F1F5F9] border-[#7C3AED]'
                  : 'text-[#6B7280] border-transparent hover:text-[#F1F5F9]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* CARD EDIT/ADD FORM */}
      {isFormOpen && (
        <div className="bg-[#111111] border border-[#1F1F1F] rounded-xl p-6 md:p-8 mb-8 animate-fade-in">
          <h3 className="font-display text-lg font-bold text-white mb-6">
            {editIndex !== null ? `Edit Skill Card — ${tabs.find(t => t.id === activeTab)?.label}` : `Add Skill Card — ${tabs.find(t => t.id === activeTab)?.label}`}
          </h3>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="space-y-4">
              
              {/* Category Label */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Category Label*</label>
                <input
                  type="text"
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g. FIRMWARE, PROTOCOLS, VISUAL"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Title */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Card Title*</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Firmware Development"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Body Text */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Body Text* (3 lines max)</label>
                <textarea
                  required
                  rows={3}
                  value={formData.body}
                  onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                  placeholder="e.g. I work primarily with STM32Cube IDE and FreeRTOS for building deterministic firmware..."
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors resize-none"
                />
              </div>

            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 pt-4 border-t border-[#1F1F1F]">
              <button
                type="submit"
                className="flex items-center gap-1.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer"
              >
                Save Card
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

      {/* CARDS LIST TABLE */}
      {!isFormOpen && (
        <div className="bg-[#111111] border border-[#1F1F1F] rounded-xl overflow-hidden">
          
          {/* Header Row */}
          <div className="grid grid-cols-12 bg-[#1A1A1A] border-b border-[#1F1F1F] p-4 text-[10px] font-mono text-[#6B7280] uppercase tracking-wider font-semibold">
            <div className="col-span-3 sm:col-span-2">Label</div>
            <div className="col-span-4 sm:col-span-3">Card Title</div>
            <div className="col-span-3 sm:col-span-5">Body Snippet</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* Content Rows */}
          {activeCards.length > 0 ? (
            activeCards.map((card, idx) => (
              <div key={idx} className="flex flex-col border-b border-[#1F1F1F] last:border-0">
                <div className="grid grid-cols-12 items-center p-4 hover:bg-[#141414] transition-colors text-sm">
                  
                  {/* Label */}
                  <div className="col-span-3 sm:col-span-2">
                    <span className="font-mono text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#1A1A1A] text-[#6B7280] border border-[#1F1F1F]">
                      {card.category}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="col-span-4 sm:col-span-3 font-semibold text-[#F1F5F9] truncate">
                    {card.title}
                  </div>

                  {/* Body Snippet */}
                  <div className="col-span-3 sm:col-span-5 text-[#6B7280] text-xs truncate">
                    {card.body}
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
                      Delete "{card.title}" card? This cannot be undone.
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
              No skill cards on this tab yet.
            </div>
          )}

        </div>
      )}

    </div>
  );
}
