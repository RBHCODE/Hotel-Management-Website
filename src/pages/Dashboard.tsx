import React from 'react';
import { BedDoubleIcon, CalendarIcon, UsersIcon, DollarSignIcon, TrendingUpIcon } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { RecentBookings } from '../components/RecentBookings';
import { OccupancyChart } from '../components/OccupancyChart';
export function Dashboard() {
  return <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Welcome back! Here is your hotel overview.
        </p>
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Rooms" value="150" icon={BedDoubleIcon} trend="+5%" trendUp={true} />
        <StatCard title="Occupied Rooms" value="127" icon={CalendarIcon} trend="+12%" trendUp={true} />
        <StatCard title="Total Guests" value="243" icon={UsersIcon} trend="+8%" trendUp={true} />
        <StatCard title="Revenue (Today)" value="$12,450" icon={DollarSignIcon} trend="+15%" trendUp={true} />
      </div>
      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <OccupancyChart />
        <RecentBookings />
      </div>
    </div>;
}