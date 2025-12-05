import React from 'react';
import { MapPin, Calendar } from 'lucide-react';

const SearchBar = () => (
  <div className="max-w-4xl mx-auto -mt-8 relative z-20 px-4">
    <div className="bg-white rounded-lg shadow-xl p-6 flex flex-col md:flex-row gap-4">
      <div className="flex-1">
        <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
        <div className="relative">
          <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <input type="text" placeholder="Where to?" className="pl-10 w-full p-2 border rounded-md" />
        </div>
      </div>
      <div className="flex-1">
        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
        <div className="relative">
          <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <input type="date" className="pl-10 w-full p-2 border rounded-md" />
        </div>
      </div>
      <button className="bg-blue-600 text-white px-8 rounded-md hover:bg-blue-700 self-end py-2">Search</button>
    </div>
  </div>
);

export default SearchBar;