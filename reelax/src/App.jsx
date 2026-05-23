import React, { useState } from 'react';
import LayoutWrapper from './components/layout/LayoutWrapper';
import DashboardPage from './pages/DashboardPage';
import PlaceholderPage from './pages/PlaceholderPage';

const pageTitles = {
  dashboard: 'Dashboard',
  movies: 'Movies',
  series: 'TV Series',
  subscribers: 'Subscribers',
  analytics: 'Analytics',
  uploads: 'Uploads',
  settings: 'Settings',
};

export default function App() {
  const [activeNav, setActiveNav] = useState('dashboard');

  const renderPage = () => {
    if (activeNav === 'dashboard') return <DashboardPage />;
    return <PlaceholderPage title={pageTitles[activeNav] || 'Page'} />;
  };

  return (
    <LayoutWrapper activeNav={activeNav} setActiveNav={setActiveNav}>
      {renderPage()}
    </LayoutWrapper>
  );
}
