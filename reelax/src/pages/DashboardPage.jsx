import React from 'react';
import AnalyticsCards from '../components/dashboard/AnalyticsCards';
import RevenueChart from '../components/dashboard/RevenueChart';
import GenreChart from '../components/dashboard/GenreChart';
import DataTable from '../components/dashboard/DataTable';
import ActivityFeed from '../components/dashboard/ActivityFeed';

export default function DashboardPage() {
  return (
    <div className="space-y-5 max-w-screen-2xl mx-auto">
      {/* Stats row */}
      <AnalyticsCards />

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div className="lg:col-span-1">
          <GenreChart />
        </div>
      </div>

      {/* Table + Activity row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <DataTable />
        </div>
        <div className="xl:col-span-1">
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
