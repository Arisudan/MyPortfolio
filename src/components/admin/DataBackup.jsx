import React, { useState, useRef } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { defaultPortfolioData } from '../../data/portfolioData';
import { Download, Upload, RotateCcw, AlertTriangle, Check, AlertCircle } from 'lucide-react';

export default function DataBackup() {
  const { portfolioContent, updateContent } = usePortfolio();
  
  const [importFile, setImportFile] = useState(null);
  const [importData, setImportData] = useState(null);
  const [importError, setImportError] = useState('');
  const [importSuccess, setImportSuccess] = useState('');
  const [resetConfirm, setResetConfirm] = useState(false);
  const [resetSuccess, setResetSuccess] = useState('');

  const fileInputRef = useRef(null);

  const handleExport = () => {
    const dataStr = JSON.stringify(portfolioContent, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const dateStr = new Date().toISOString().split('T')[0];
    const link = document.createElement('a');
    link.href = url;
    link.download = `portfolio-data-${dateStr}.json`;
    document.body.appendChild(link);
    link.click();
    
    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleFileChange = (e) => {
    setImportError('');
    setImportSuccess('');
    setImportData(null);
    
    const file = e.target.files[0];
    if (!file) {
      setImportFile(null);
      return;
    }

    if (file.type !== 'application/json' && !file.name.endsWith('.json')) {
      setImportError("Invalid file — please select a .json file");
      setImportFile(null);
      return;
    }

    setImportFile(file);

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        
        // Validation check
        const requiredKeys = ['projects', 'experience', 'achievements', 'skills', 'writing'];
        const isValid = requiredKeys.every(key => key in parsed);

        if (isValid) {
          setImportData(parsed);
          setImportError('');
        } else {
          setImportError("Invalid file — this doesn't look like a portfolio backup.");
          setImportData(null);
        }
      } catch (err) {
        setImportError("Invalid file — failed to parse JSON data.");
        setImportData(null);
      }
    };
    reader.readAsText(file);
  };

  const handleImportSubmit = (e) => {
    e.preventDefault();
    if (!importData) return;

    updateContent(importData);
    setImportSuccess('Data imported successfully. Your portfolio has been updated.');
    setImportFile(null);
    setImportData(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    
    setTimeout(() => {
      setImportSuccess('');
    }, 4000);
  };

  const handleReset = () => {
    localStorage.removeItem('portfolio_content');
    updateContent(defaultPortfolioData);
    setResetConfirm(false);
    setResetSuccess('Reset to defaults successfully.');
    setTimeout(() => {
      setResetSuccess('');
    }, 4000);
  };

  return (
    <div className="font-body text-[#F1F5F9] max-w-5xl mx-auto space-y-8">
      
      {/* HEADER */}
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-white">Backup & Restore</h2>
        <p className="text-[#6B7280] text-xs font-mono mt-1">// DATA AUTONOMY OPERATIONS</p>
      </div>

      {/* TWO COLUMN CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        
        {/* EXPORT DATA */}
        <div className="bg-[#111111] border border-[#1F1F1F] rounded-xl p-6 md:p-8 flex flex-col justify-between h-full min-h-[260px]">
          <div>
            <h3 className="font-display text-lg font-bold text-white mb-3">Export Your Data</h3>
            <p className="text-[#6B7280] text-sm leading-relaxed mb-6 font-body">
              Downloads all your portfolio content as a JSON file. Use this to back up your data or transfer it to another browser or device.
            </p>
          </div>
          <div>
            <button
              onClick={handleExport}
              className="w-full flex items-center justify-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white py-3.5 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer select-none"
            >
              <Download size={16} />
              Download portfolio-data.json
            </button>
          </div>
        </div>

        {/* IMPORT DATA */}
        <div className="bg-[#111111] border border-[#1F1F1F] rounded-xl p-6 md:p-8 flex flex-col justify-between h-full min-h-[260px]">
          <div>
            <h3 className="font-display text-lg font-bold text-white mb-3">Import Data</h3>
            <p className="text-[#6B7280] text-sm leading-relaxed mb-3 font-body">
              Upload a previously exported JSON file to restore or transfer your content. This will overwrite all current data.
            </p>
            <p className="text-[#F59E0B] text-xs font-semibold flex items-start gap-1.5 leading-normal mb-5">
              <AlertTriangle size={14} className="shrink-0 mt-0.5" />
              Importing will replace everything currently saved. Export first if you have unsaved changes.
            </p>
          </div>
          <div>
            <form onSubmit={handleImportSubmit} className="space-y-4">
              <div className="relative">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept=".json"
                  onChange={handleFileChange}
                  className="hidden"
                  id="import-file-input"
                />
                <label
                  htmlFor="import-file-input"
                  className="w-full border border-dashed border-[#1F1F1F] hover:border-[#7C3AED] rounded-lg py-4 px-4 flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer text-center bg-[#0A0A0A]"
                >
                  <Upload size={20} className="text-[#6B7280]" />
                  <span className="text-xs font-semibold text-[#6B7280]">
                    {importFile ? importFile.name : 'Select JSON Backup File'}
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={!importData}
                className={`w-full py-3 rounded-lg text-sm font-semibold transition-colors select-none cursor-pointer ${
                  importData 
                    ? 'bg-[#7C3AED] hover:bg-[#6D28D9] text-white' 
                    : 'bg-[#1A1A1A] text-[#6B7280] cursor-not-allowed'
                }`}
              >
                Import
              </button>

              {importError && (
                <p className="text-[#DC2626] font-mono text-xs flex items-center gap-1.5 animate-fade-in">
                  <AlertCircle size={14} />
                  {importError}
                </p>
              )}

              {importSuccess && (
                <p className="text-[#16A34A] font-semibold text-xs flex items-center gap-1.5 animate-fade-in">
                  <Check size={14} />
                  {importSuccess}
                </p>
              )}
            </form>
          </div>
        </div>

      </div>

      {/* RESET SECTION */}
      <div className="pt-8 border-t border-[#1F1F1F]">
        <div className="bg-[#111111] border border-[#1F1F1F] rounded-xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-base font-bold text-[#6B7280] uppercase tracking-wide mb-1">Reset to Default</h3>
              <p className="text-[#6B7280] text-sm font-body">
                Wipes all saved content and restores the original portfolio data.
              </p>
            </div>
            {!resetConfirm ? (
              <button
                onClick={() => setResetConfirm(true)}
                className="border border-[#DC2626] hover:bg-[#DC2626]/10 text-[#DC2626] px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-200 select-none cursor-pointer"
              >
                Reset to Defaults
              </button>
            ) : (
              <div className="bg-[#1C1616] border border-[#3B1E1E] p-4 rounded-lg flex items-center justify-between gap-6 animate-fade-in text-xs w-full max-w-[420px]">
                <span className="text-[#FCA5A5] flex items-center gap-1.5 font-medium">
                  <AlertCircle size={14} className="shrink-0" />
                  This will delete all your changes. Are you sure?
                </span>
                <div className="flex gap-4">
                  <button
                    onClick={handleReset}
                    className="bg-[#DC2626] hover:bg-[#B91C1C] text-white px-3.5 py-1.5 rounded font-semibold cursor-pointer"
                  >
                    Yes, Reset
                  </button>
                  <button
                    onClick={() => setResetConfirm(false)}
                    className="text-[#6B7280] hover:text-[#F1F5F9] cursor-pointer py-1.5"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
          {resetSuccess && (
            <p className="text-[#16A34A] font-semibold text-xs flex items-center gap-1.5 mt-4 animate-fade-in">
              <Check size={14} />
              {resetSuccess}
            </p>
          )}
        </div>
      </div>

    </div>
  );
}
