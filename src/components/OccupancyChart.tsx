import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
const data = [{
  day: 'Mon',
  occupancy: 85
}, {
  day: 'Tue',
  occupancy: 88
}, {
  day: 'Wed',
  occupancy: 92
}, {
  day: 'Thu',
  occupancy: 87
}, {
  day: 'Fri',
  occupancy: 95
}, {
  day: 'Sat',
  occupancy: 98
}, {
  day: 'Sun',
  occupancy: 90
}];
export function OccupancyChart() {
  return <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Occupancy Rate (This Week)
      </h2>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="day" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip />
          <Line type="monotone" dataKey="occupancy" stroke="#2563eb" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>;
}