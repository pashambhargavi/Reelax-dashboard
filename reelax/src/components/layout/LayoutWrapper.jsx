import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { useWindowSize } from '../../hooks/useWindowSize';

export default function LayoutWrapper({ children, activeNav, setActiveNav }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isDesktop } = useWindowSize();

  const pageTitles = {
    dashboard: 'Dashboard',
    movies: 'Movies',
    series: 'TV Series',
    subscribers: 'Subscribers',
    analytics: 'Analytics',
    uploads: 'Uploads',
    settings: 'Settings',
  };

  return (
    <div className="flex h-screen bg-bg-primary overflow-hidden">
      <Sidebar
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        isOpen={sidebarOpen || isDesktop}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
          isSidebarOpen={sidebarOpen}
          pageTitle={pageTitles[activeNav] || 'Dashboard'}
        />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
