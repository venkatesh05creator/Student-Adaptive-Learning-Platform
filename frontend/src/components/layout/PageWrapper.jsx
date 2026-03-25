import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useLocation } from 'react-router-dom';

const PageWrapper = ({ children }) => {
  const location = useLocation();
  
  const getPageTitle = (path) => {
    switch(path) {
      case '/': return 'Dashboard';
      case '/quiz': return 'Practice Quiz';
      case '/learn': return 'Learn Topic';
      case '/plan': return 'Study Plan';
      case '/roadmap': return 'Learning Path';
      case '/profile': return 'Profile Settings';
      default: return 'AlphaLearn';
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar />
      <main className="flex-1 ml-[240px] flex flex-col h-full overflow-hidden">
        <Topbar title={getPageTitle(location.pathname)} />
        <div className="flex-1 overflow-y-auto w-full p-8">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PageWrapper;
