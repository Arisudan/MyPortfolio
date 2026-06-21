import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import AdminLogin from '../components/admin/AdminLogin';
import AdminNav from '../components/admin/AdminNav';
import ProjectsManager from '../components/admin/ProjectsManager';
import ExperienceManager from '../components/admin/ExperienceManager';
import AchievementsManager from '../components/admin/AchievementsManager';
import SkillsManager from '../components/admin/SkillsManager';
import WritingManager from '../components/admin/WritingManager';
import DataBackup from '../components/admin/DataBackup';

export default function AdminPanel() {
  const { portfolioContent } = usePortfolio();
  
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('admin_authenticated') === 'true';
  });
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleSignOut = () => {
    sessionStorage.removeItem('admin_authenticated');
    setIsAuthenticated(false);
    setActiveTab('dashboard');
  };

  const renderTab = () => {
    switch (activeTab) {
      case 'projects':
        return <ProjectsManager />;
      case 'experience':
        return <ExperienceManager />;
      case 'achievements':
        return <AchievementsManager />;
      case 'skills':
        return <SkillsManager />;
      case 'writing':
        return <WritingManager />;
      case 'backup':
        return <DataBackup />;
      case 'dashboard':
      default:
        return renderDashboard();
    }
  };

  const renderDashboard = () => {
    const lastUpdated = localStorage.getItem('portfolio_last_updated');
    
    let formattedDate = 'Not updated yet';
    if (lastUpdated) {
      try {
        formattedDate = new Date(lastUpdated).toLocaleString();
      } catch (e) {
        formattedDate = 'Recently updated';
      }
    }

    const stats = [
      { label: 'Total Projects', value: (portfolioContent.projects || []).length },
      { label: 'Experience Entries', value: (portfolioContent.experience || []).length },
      { label: 'Achievements', value: (portfolioContent.achievements || []).length },
      { label: 'Skill Tabs', value: 4 },
      { label: 'Writing Cards', value: (portfolioContent.writing || []).length },
      { label: 'Last Updated', value: formattedDate, isTimestamp: true }
    ];

    return (
      <div className="space-y-8 animate-fade-in max-w-5xl mx-auto font-body">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">Dashboard Overview</h2>
          <p className="text-[#6B7280] text-xs font-mono mt-1">// GENERAL CMS STATISTICS</p>
        </div>

        {/* 3x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="bg-[#111111] border border-[#1F1F1F] rounded-xl p-6 flex flex-col justify-between min-h-[120px] hover:border-[#2D2D2D] transition-colors"
            >
              <span className="font-mono text-[10px] text-[#6B7280] uppercase tracking-wider block mb-2 select-none">
                {stat.label}
              </span>
              <span 
                className={`font-display font-bold text-[#7C3AED] ${
                  stat.isTimestamp 
                    ? 'text-xs md:text-sm font-mono truncate max-w-full block text-white' 
                    : 'text-3xl md:text-4xl'
                }`}
              >
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        {/* Info Notice Block */}
        <div className="bg-[#1A1A1A] border border-[#1F1F1F] rounded-xl p-6 flex items-start gap-4 text-xs md:text-sm text-[#6B7280] leading-relaxed">
          <span className="text-[#7C3AED] text-lg select-none">ℹ</span>
          <p>
            Changes you make here save to your browser's local storage and appear on the live site immediately. Use the Backup section to export your data as a JSON file and import it when switching devices or browsers.
          </p>
        </div>
      </div>
    );
  };

  if (!isAuthenticated) {
    return <AdminLogin onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col md:flex-row text-[#F1F5F9] font-body">
      <AdminNav 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onSignOut={handleSignOut} 
      />
      <main className="flex-1 md:pl-[240px] pt-[80px] md:pt-8 p-6 md:p-10 bg-[#0A0A0A] min-h-screen overflow-y-auto">
        {renderTab()}
      </main>
    </div>
  );
}
