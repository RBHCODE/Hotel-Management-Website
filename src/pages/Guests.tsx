import React, { useState } from 'react';
import { PlusIcon, SearchIcon, MailIcon, PhoneIcon } from 'lucide-react';
const guestsData = [{
  id: 'G001',
  name: 'John Smith',
  email: 'john@example.com',
  phone: '+1 234-567-8901',
  visits: 5,
  totalSpent: 6250,
  lastVisit: '2024-01-15'
}, {
  id: 'G002',
  name: 'Emma Wilson',
  email: 'emma@example.com',
  phone: '+1 234-567-8902',
  visits: 2,
  totalSpent: 480,
  lastVisit: '2024-01-16'
}, {
  id: 'G003',
  name: 'Michael Brown',
  email: 'michael@example.com',
  phone: '+1 234-567-8903',
  visits: 8,
  totalSpent: 16000,
  lastVisit: '2024-01-17'
}, {
  id: 'G004',
  name: 'Sarah Davis',
  email: 'sarah@example.com',
  phone: '+1 234-567-8904',
  visits: 3,
  totalSpent: 2250,
  lastVisit: '2024-01-18'
}, {
  id: 'G005',
  name: 'James Taylor',
  email: 'james@example.com',
  phone: '+1 234-567-8905',
  visits: 6,
  totalSpent: 6000,
  lastVisit: '2024-01-19'
}];
export function Guests() {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredGuests = guestsData.filter(guest => guest.name.toLowerCase().includes(searchTerm.toLowerCase()) || guest.email.toLowerCase().includes(searchTerm.toLowerCase()) || guest.id.toLowerCase().includes(searchTerm.toLowerCase()));
  return <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Guest Management</h1>
          <p className="text-gray-600 mt-1">
            View and manage guest information
          </p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <PlusIcon className="w-5 h-5" />
          Add Guest
        </button>
      </div>
      {/* Search Bar */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input type="text" placeholder="Search by name, email, or guest ID..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>
      </div>
      {/* Guests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGuests.map(guest => <div key={guest.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-blue-600">
                  {guest.name.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{guest.name}</h3>
                <p className="text-sm text-gray-500">{guest.id}</p>
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MailIcon className="w-4 h-4" />
                <span>{guest.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <PhoneIcon className="w-4 h-4" />
                <span>{guest.phone}</span>
              </div>
            </div>
            <div className="border-t border-gray-200 pt-4 grid grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-gray-500">Visits</p>
                <p className="text-lg font-semibold text-gray-900">
                  {guest.visits}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Total Spent</p>
                <p className="text-lg font-semibold text-gray-900">
                  ${guest.totalSpent}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Last Visit</p>
                <p className="text-sm font-medium text-gray-900">
                  {guest.lastVisit}
                </p>
              </div>
            </div>
            <button className="w-full mt-4 bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition-colors font-medium">
              View Profile
            </button>
          </div>)}
      </div>
    </div>;
}