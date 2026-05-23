import React from 'react';
import { statsData } from '../../utils/data';
import StatCard from '../common/StatCard';
import {
  DollarSign, Users, Eye, Film,
} from 'lucide-react';

const iconMap = {
  1: DollarSign,
  2: Users,
  3: Eye,
  4: Film,
};

export default function AnalyticsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {statsData.map((stat) => (
        <StatCard key={stat.id} {...stat} icon={iconMap[stat.id]} />
      ))}
    </div>
  );
}
