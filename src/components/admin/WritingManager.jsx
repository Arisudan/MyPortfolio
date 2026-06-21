import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Plus, Edit2, Trash2, Check, AlertCircle } from 'lucide-react';

export default function WritingManager() {
  const { portfolioContent, updateContent } = usePortfolio();
  const writing = portfolioContent.writing || [];

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [deleteConfirmIndex, setDeleteConfirmIndex] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  const [formData, setFormData] = useState({
    tag: '',
    title: '',
    excerpt: '',
    date: '',
    link: ''
  });

  const handleOpenAddForm = () => {
    setFormData({
      tag: '',
      title: '',
      excerpt: '',
      date: 'Medium — ' + new Date().getFullYear(),
      link: 'https://medium.com/@Arisudan'
    });
    setEditIndex(null);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (index) => {
    const article = writing[index];
    setFormData({
      tag: article.tag || '',
      title: article.title || '',
      excerpt: article.excerpt || '',
      date: article.date || '',
      link: article.link || ''
    });
    setEditIndex(index);
    setIsFormOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.tag || !formData.title || !formData.excerpt || !formData.date || !formData.link) {
      return;
    }

    const updatedWriting = [...writing];

    const newArticle = {
      tag: formData.tag,
      title: formData.title,
      excerpt: formData.excerpt,
      date: formData.date,
      link: formData.link
    };

    if (editIndex !== null) {
      updatedWriting[editIndex] = newArticle;
    } else {
      updatedWriting.push(newArticle);
    }

    updateContent({
      ...portfolioContent,
      writing: updatedWriting
    });

    setSuccessMsg('Saved successfully');
    setTimeout(() => {
      setSuccessMsg('');
      setIsFormOpen(false);
      setEditIndex(null);
    }, 2000);
  };

  const handleDelete = (index) => {
    const updatedWriting = writing.filter((_, idx) => idx !== index);
    updateContent({
      ...portfolioContent,
      writing: updatedWriting
    });
    setDeleteConfirmIndex(null);
  };

  return (
    <div className="font-body text-[#F1F5F9] max-w-5xl mx-auto">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">Writing</h2>
          <p className="text-[#6B7280] text-xs font-mono mt-1">// MANAGE ARTICLE PREVIEWS</p>
        </div>
        {!isFormOpen && (
          <button
            onClick={handleOpenAddForm}
            className="flex items-center gap-1.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 select-none cursor-pointer"
          >
            <Plus size={16} />
            Add Article
          </button>
        )}
      </div>

      {/* HELPFUL NOTE BLOCK */}
      {!isFormOpen && (
        <div className="bg-[#1A1A1A] border border-[#1F1F1F] rounded-lg p-4 mb-8 text-xs text-[#6B7280] leading-relaxed">
          ℹ These are displayed as article preview cards on the Writing section. When you publish a new Medium article, add it here manually with its direct URL.
        </div>
      )}

      {/* FORM WINDOW */}
      {isFormOpen && (
        <div className="bg-[#111111] border border-[#1F1F1F] rounded-xl p-6 md:p-8 mb-8 animate-fade-in">
          <h3 className="font-display text-lg font-bold text-white mb-6">
            {editIndex !== null ? 'Edit Article Card' : 'Add New Article Card'}
          </h3>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Tag Label */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Tag Category*</label>
                <input
                  type="text"
                  required
                  value={formData.tag}
                  onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                  placeholder="e.g. Embedded Systems, AI & Automation"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Display Date */}
              <div>
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Display Date*</label>
                <input
                  type="text"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  placeholder="e.g. Medium — 2025"
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Article Title */}
              <div className="md:col-span-2">
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Article Title*</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Getting Started with FreeRTOS on STM32..."
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

              {/* Excerpt */}
              <div className="md:col-span-2">
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Excerpt* (Short Summary, 2 lines)</label>
                <textarea
                  required
                  rows={2}
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="e.g. RTOS fundamentals, task scheduling, and your first real-time project on STM32..."
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors resize-none"
                />
              </div>

              {/* Article Link / URL */}
              <div className="md:col-span-2">
                <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">Article Link URL*</label>
                <input
                  type="url"
                  required
                  value={formData.link}
                  onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  placeholder="e.g. https://medium.com/@Arisudan/..."
                  className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-text placeholder-[#6B7280]/40 transition-colors"
                />
              </div>

            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 pt-4 border-t border-[#1F1F1F]">
              <button
                type="submit"
                className="flex items-center gap-1.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer"
              >
                Save Article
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

      {/* ARTICLES TABLE LIST */}
      {!isFormOpen && (
        <div className="bg-[#111111] border border-[#1F1F1F] rounded-xl overflow-hidden">
          
          {/* Header Row */}
          <div className="grid grid-cols-12 bg-[#1A1A1A] border-b border-[#1F1F1F] p-4 text-[10px] font-mono text-[#6B7280] uppercase tracking-wider font-semibold">
            <div className="col-span-3 sm:col-span-2">Tag</div>
            <div className="col-span-5">Article Title</div>
            <div className="col-span-2">Date</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* Content Rows */}
          {writing.length > 0 ? (
            writing.map((article, idx) => (
              <div key={idx} className="flex flex-col border-b border-[#1F1F1F] last:border-0">
                <div className="grid grid-cols-12 items-center p-4 hover:bg-[#141414] transition-colors text-sm">
                  
                  {/* Tag */}
                  <div className="col-span-3 sm:col-span-2">
                    <span className="font-mono text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded bg-[#1A1A1A] text-[#06B6D4] border border-[#1F1F1F]">
                      {article.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="col-span-5 font-semibold text-[#F1F5F9] truncate">
                    {article.title}
                  </div>

                  {/* Date */}
                  <div className="col-span-2 text-[#6B7280] font-mono text-xs">
                    {article.date}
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
                      Delete "{article.title}" card? This cannot be undone.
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
              No articles found.
            </div>
          )}

        </div>
      )}

    </div>
  );
}
