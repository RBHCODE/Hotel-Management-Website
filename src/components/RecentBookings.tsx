import React from 'react';
const recentBookings = [{
  id: 'BK001',
  guest: 'John Smith',
  room: 'Deluxe Suite 301',
  checkIn: '2024-01-15',
  status: 'Confirmed'
}, {
  id: 'BK002',
  guest: 'Emma Wilson',
  room: 'Standard Room 105',
  checkIn: '2024-01-16',
  status: 'Pending'
}, {
  id: 'BK003',
  guest: 'Michael Brown',
  room: 'Premium Suite 401',
  checkIn: '2024-01-17',
  status: 'Confirmed'
}, {
  id: 'BK004',
  guest: 'Sarah Davis',
  room: 'Standard Room 202',
  checkIn: '2024-01-18',
  status: 'Confirmed'
}, {
  id: 'BK005',
  guest: 'James Taylor',
  room: 'Deluxe Suite 305',
  checkIn: '2024-01-19',
  status: 'Pending'
}];
export function RecentBookings() {
  return <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Recent Bookings
      </h2>
      <div className="space-y-4">
        {recentBookings.map(booking => <div key={booking.id} className="flex items-center justify-between pb-4 border-b border-gray-100 last:border-0">
            <div>
              <p className="font-medium text-gray-900">{booking.guest}</p>
              <p className="text-sm text-gray-600">{booking.room}</p>
              <p className="text-xs text-gray-500 mt-1">
                Check-in: {booking.checkIn}
              </p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
              {booking.status}
            </span>
          </div>)}
      </div>
    </div>;
}