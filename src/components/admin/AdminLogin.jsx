import React, { useState } from 'react';

export default function AdminLogin({ onLoginSuccess }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const validPasswords = ['Arisudan12345', 'Arisudan@2025'];
    
    if (validPasswords.includes(password)) {
      sessionStorage.setItem('admin_authenticated', 'true');
      setError('');
      onLoginSuccess();
    } else {
      setError('Incorrect password');
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0A0A0A] px-4 font-body">
      <div className="w-full max-w-[400px] bg-[#111111] border border-[#1F1F1F] rounded-2xl p-10 flex flex-col items-stretch">
        
        {/* Title / Logo */}
        <div className="text-center mb-8">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white flex items-center justify-center gap-2">
            <span className="text-[#7C3AED] font-mono">&lt;/&gt;</span>
            Admin Panel
          </h1>
          <p className="text-[#6B7280] text-xs font-mono mt-1">CMS PORTFOLIO MANAGER</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-mono text-[10px] text-[#6B7280] uppercase tracking-wider mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              required
              placeholder="••••••••••••"
              className="w-full bg-[#0A0A0A] border border-[#1F1F1F] focus:border-[#7C3AED] focus:outline-none focus:ring-0 rounded-lg px-4 py-3 text-sm text-[#F1F5F9] placeholder-[#6B7280]/30 transition-all duration-200"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-6 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold text-sm transition-colors duration-200 cursor-pointer select-none"
          >
            Enter Panel
          </button>

          {error && (
            <p className="text-[#DC2626] font-mono text-xs text-center mt-2 animate-pulse">
              {error}
            </p>
          )}
        </form>

      </div>
    </div>
  );
}
