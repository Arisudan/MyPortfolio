import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PortfolioProvider } from './context/PortfolioContext';
import App from './App.jsx';
import AdminPanel from './pages/AdminPanel.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PortfolioProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/admin/*" element={<AdminPanel />} />
        </Routes>
      </BrowserRouter>
    </PortfolioProvider>
  </StrictMode>
);

