import React from 'react';
import { TrendingUpIcon, TrendingDownIcon, BoxIcon } from 'lucide-react';
interface StatCardProps {
  title: string;
  value: string;
  icon: BoxIcon;
  trend?: string;
  trendUp?: boolean;
}
export function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  trendUp
}: StatCardProps) {
  return <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          {trend && <div className="flex items-center gap-1 mt-2">
              {trendUp ? <TrendingUpIcon className="w-4 h-4 text-green-600" /> : <TrendingDownIcon className="w-4 h-4 text-red-600" />}
              <span className={`text-sm font-medium ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
                {trend}
              </span>
            </div>}
        </div>
        <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
          <Icon className="w-6 h-6 text-blue-600" />
        </div>
      </div>
    </div>;
}