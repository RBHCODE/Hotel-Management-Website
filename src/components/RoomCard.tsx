import React from 'react';
import { BedDoubleIcon, UsersIcon, DollarSignIcon } from 'lucide-react';
interface Room {
  id: string;
  type: string;
  status: string;
  price: number;
  capacity: number;
  floor: number;
}
export function RoomCard({
  room
}: {
  room: Room;
}) {
  const statusColors = {
    Available: 'bg-green-100 text-green-700',
    Occupied: 'bg-red-100 text-red-700',
    Reserved: 'bg-blue-100 text-blue-700',
    Maintenance: 'bg-yellow-100 text-yellow-700'
  };
  return <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="h-40 bg-gradient-to-br from-blue-500 to-blue-600 relative">
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[room.status as keyof typeof statusColors]}`}>
            {room.status}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 text-white">
          <p className="text-3xl font-bold">#{room.id}</p>
          <p className="text-sm opacity-90">Floor {room.floor}</p>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-3">{room.type}</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <UsersIcon className="w-4 h-4" />
            <span>Capacity: {room.capacity} guests</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <DollarSignIcon className="w-4 h-4" />
            <span className="font-semibold text-gray-900">
              ${room.price}/night
            </span>
          </div>
        </div>
        <button className="w-full mt-4 bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition-colors font-medium">
          View Details
        </button>
      </div>
    </div>;
}