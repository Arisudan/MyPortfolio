import React from 'react';
import { 
  LayoutGrid, 
  FolderGit, 
  Briefcase, 
  Award, 
  Cpu, 
  FileText, 
  Database, 
  LogOut, 
  ExternalLink 
} from 'lucide-react';

export default function AdminNav({ activeTab, setActiveTab, onSignOut }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
    { id: 'projects', label: 'Projects', icon: FolderGit },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'skills', label: 'Skills', icon: Cpu },
    { id: 'writing', label: 'Writing', icon: FileText },
    { id: 'backup', label: 'Backup', icon: Database }
  ];

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden md:flex flex-col justify-between w-[240px] fixed top-0 bottom-0 left-0 bg-[#0D0D0D] border-r border-[#1F1F1F] z-30 font-body">
        {/* Top Logo */}
        <div>
          <div className="p-6 border-b border-[#1F1F1F]">
            <h2 className="font-display text-xl font-bold tracking-tight text-white flex items-center gap-1.5 select-none">
              <span className="text-[#7C3AED] font-mono">&lt;/&gt;</span>
              Admin
            </h2>
          </div>

          {/* Navigation links */}
          <nav className="mt-6 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-6 py-3 text-sm font-medium transition-all select-none cursor-pointer duration-150 border-l-[3px] ${
                    isActive
                      ? 'bg-[#1A1A1A] text-[#F1F5F9] border-[#7C3AED]'
                      : 'text-[#6B7280] border-transparent hover:bg-[#141414] hover:text-[#F1F5F9]'
                  }`}
                >
                  <Icon size={16} className={isActive ? 'text-[#7C3AED]' : ''} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="p-6 space-y-4 border-t border-[#1F1F1F]">
          <button
            onClick={onSignOut}
            className="w-full flex items-center gap-3 text-sm font-medium text-[#6B7280] hover:text-[#DC2626] transition-colors select-none cursor-pointer text-left"
          >
            <LogOut size={16} />
            Sign Out
          </button>
          
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-sm font-medium text-[#6B7280] hover:text-white transition-colors select-none cursor-pointer"
          >
            <ExternalLink size={16} />
            View Live Site →
          </a>
        </div>
      </aside>

      {/* MOBILE TOP BAR (Screens < 768px) */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-[60px] bg-[#0D0D0D] border-b border-[#1F1F1F] flex items-center justify-between px-4 z-30 font-body">
        {/* Left Side Logo */}
        <div className="flex items-center gap-1.5 select-none">
          <span className="text-[#7C3AED] font-mono text-base font-bold">&lt;/&gt;</span>
          <span className="text-white text-sm font-bold font-display uppercase tracking-wider">Admin</span>
        </div>

        {/* Center: Horizontal Icon Bar */}
        <nav className="flex items-center gap-2.5 overflow-x-auto scrollbar-none max-w-[60%]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                title={item.label}
                className={`p-2 rounded-lg transition-colors select-none cursor-pointer ${
                  isActive 
                    ? 'bg-[#1A1A1A] text-[#7C3AED]' 
                    : 'text-[#6B7280] hover:text-[#F1F5F9] hover:bg-[#141414]'
                }`}
              >
                <Icon size={16} />
              </button>
            );
          })}
        </nav>

        {/* Right side Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onSignOut}
            title="Sign Out"
            className="p-2 text-[#6B7280] hover:text-[#DC2626] transition-colors select-none cursor-pointer"
          >
            <LogOut size={16} />
          </button>
          
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            title="View Live Site"
            className="p-2 text-[#6B7280] hover:text-white transition-colors select-none cursor-pointer"
          >
            <ExternalLink size={16} />
          </a>
        </div>
      </header>
    </>
  );
}
