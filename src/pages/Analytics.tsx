import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
const revenueData = [{
  month: 'Jan',
  revenue: 45000
}, {
  month: 'Feb',
  revenue: 52000
}, {
  month: 'Mar',
  revenue: 48000
}, {
  month: 'Apr',
  revenue: 61000
}, {
  month: 'May',
  revenue: 55000
}, {
  month: 'Jun',
  revenue: 67000
}];
const roomTypeData = [{
  name: 'Standard',
  value: 45,
  color: '#3b82f6'
}, {
  name: 'Deluxe',
  value: 30,
  color: '#8b5cf6'
}, {
  name: 'Premium',
  value: 15,
  color: '#ec4899'
}, {
  name: 'Presidential',
  value: 10,
  color: '#f59e0b'
}];
export function Analytics() {
  return <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Analytics & Reports
        </h1>
        <p className="text-gray-600 mt-1">Track performance and insights</p>
      </div>
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">
            Avg. Occupancy Rate
          </p>
          <p className="text-3xl font-bold text-gray-900 mt-2">84.7%</p>
          <p className="text-sm text-green-600 mt-2">+5.2% from last month</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">Avg. Daily Rate</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">$285</p>
          <p className="text-sm text-green-600 mt-2">+8.1% from last month</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">Revenue Per Room</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">$241</p>
          <p className="text-sm text-green-600 mt-2">+12.3% from last month</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">
            Guest Satisfaction
          </p>
          <p className="text-3xl font-bold text-gray-900 mt-2">4.8/5</p>
          <p className="text-sm text-green-600 mt-2">+0.3 from last month</p>
        </div>
      </div>
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Monthly Revenue
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="revenue" fill="#2563eb" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        {/* Room Type Distribution */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Room Type Distribution
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={roomTypeData} cx="50%" cy="50%" labelLine={false} label={({
              name,
              value
            }) => `${name}: ${value}%`} outerRadius={100} fill="#8884d8" dataKey="value">
                {roomTypeData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Performance Metrics Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Performance Metrics
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Metric
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  This Month
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Month
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Change
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  Total Bookings
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  1,247
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  1,156
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">
                  +7.9%
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  Cancellation Rate
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  3.2%
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  4.1%
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">
                  -22.0%
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  Average Length of Stay
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  3.4 days
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  3.1 days
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">
                  +9.7%
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  Repeat Guest Rate
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  42.5%
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  38.9%
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">
                  +9.3%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>;
}