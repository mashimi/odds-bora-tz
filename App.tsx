
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import HomeView from './views/HomeView';
import MatchDetailsView from './views/MatchDetailsView';
import ExpertProfileView from './views/ExpertProfileView';
import TipsFeedView from './views/TipsFeedView';
import SettingsView from './views/SettingsView';
import NewsView from './views/NewsView';
import ProfitCalculatorView from './views/ProfitCalculatorView';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: 'home', label: 'Nyumbani', path: '/' },
    { icon: 'newspaper', label: 'Habari', path: '/news' },
    { icon: 'groups', label: 'Ushauri', path: '/tips' },
    { icon: 'analytics', label: 'Uchambuzi', path: '/calculator' },
    { icon: 'account_circle', label: 'Akaunti', path: '/settings' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-xl border-t border-slate-200 dark:border-white/5 flex items-center justify-around px-6 pb-6 z-50 transition-colors">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center gap-1 transition-all ${isActive ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
          >
            <span className={`material-symbols-outlined ${isActive ? 'fill-icon' : ''}`}>{item.icon}</span>
            <span className="text-[10px] font-bold">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-white pb-20 overflow-x-hidden font-display transition-colors">
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/match/:id" element={<MatchDetailsView />} />
          <Route path="/profile/:id" element={<ExpertProfileView />} />
          <Route path="/tips" element={<TipsFeedView />} />
          <Route path="/news" element={<NewsView />} />
          <Route path="/settings" element={<SettingsView />} />
          <Route path="/calculator" element={<ProfitCalculatorView />} />
        </Routes>
        <BottomNav />
      </div>
    </Router>
  );
};

export default App;
