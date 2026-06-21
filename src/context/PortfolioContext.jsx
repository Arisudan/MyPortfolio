import React, { createContext, useContext, useState } from 'react';
import { defaultPortfolioData } from '../data/portfolioData';

const PortfolioContext = createContext();

export function PortfolioProvider({ children }) {
  const [portfolioContent, setPortfolioContent] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_content');
      return saved ? JSON.parse(saved) : defaultPortfolioData;
    } catch {
      return defaultPortfolioData;
    }
  });

  const updateContent = (newContent) => {
    setPortfolioContent(newContent);
    localStorage.setItem('portfolio_content', JSON.stringify(newContent));
    localStorage.setItem('portfolio_last_updated', new Date().toISOString());
  };

  return (
    <PortfolioContext.Provider value={{ portfolioContent, updateContent }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export const usePortfolio = () => useContext(PortfolioContext);
