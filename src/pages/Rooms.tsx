import React, { useState } from 'react';
import { PlusIcon, SearchIcon } from 'lucide-react';
import { RoomCard } from '../components/RoomCard';
const roomsData = [{
  id: '101',
  type: 'Standard Room',
  status: 'Available',
  price: 120,
  capacity: 2,
  floor: 1
}, {
  id: '102',
  type: 'Standard Room',
  status: 'Occupied',
  price: 120,
  capacity: 2,
  floor: 1
}, {
  id: '201',
  type: 'Deluxe Suite',
  status: 'Available',
  price: 250,
  capacity: 4,
  floor: 2
}, {
  id: '202',
  type: 'Deluxe Suite',
  status: 'Maintenance',
  price: 250,
  capacity: 4,
  floor: 2
}, {
  id: '301',
  type: 'Premium Suite',
  status: 'Available',
  price: 400,
  capacity: 6,
  floor: 3
}, {
  id: '302',
  type: 'Premium Suite',
  status: 'Occupied',
  price: 400,
  capacity: 6,
  floor: 3
}, {
  id: '401',
  type: 'Presidential Suite',
  status: 'Available',
  price: 800,
  capacity: 8,
  floor: 4
}, {
  id: '402',
  type: 'Presidential Suite',
  status: 'Reserved',
  price: 800,
  capacity: 8,
  floor: 4
}];
export function Rooms() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const filteredRooms = roomsData.filter(room => {
    const matchesSearch = room.id.includes(searchTerm) || room.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || room.status === filterStatus;
    return matchesSearch && matchesFilter;
  });
  return <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Room Management</h1>
          <p className="text-gray-600 mt-1">
            Manage and monitor all hotel rooms
          </p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <PlusIcon className="w-5 h-5" />
          Add Room
        </button>
      </div>
      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" placeholder="Search by room number or type..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option>All</option>
            <option>Available</option>
            <option>Occupied</option>
            <option>Reserved</option>
            <option>Maintenance</option>
          </select>
        </div>
      </div>
      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredRooms.map(room => <RoomCard key={room.id} room={room} />)}
      </div>
    </div>;
}