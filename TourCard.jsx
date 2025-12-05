import React from 'react';
import { MapPin, Star } from 'lucide-react';

const TourCard = ({ tour, onBook }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300 flex flex-col h-full">
    <div className="relative h-48 overflow-hidden">
      <img src={tour.photo || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800"} alt={tour.title} className="w-full h-full object-cover" />
      <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-semibold text-blue-600">
        ₹{tour.price} {/* <--- CHANGED HERE */}
      </div>
    </div>
    <div className="p-6 flex-1 flex flex-col">
      <div className="flex items-center text-gray-500 text-sm mb-2">
        <MapPin className="h-4 w-4 mr-1" /> {tour.city}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{tour.title}</h3>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center text-yellow-500">
          <Star className="h-4 w-4 fill-current" />
          <span className="ml-1 text-sm text-gray-700">4.8</span>
        </div>
        <div className="text-gray-500 text-sm">{tour.distance} km</div>
      </div>
      <button onClick={() => onBook(tour)} className="w-full bg-blue-50 text-blue-600 font-semibold py-2 rounded-lg hover:bg-blue-100 mt-auto">
        View Details
      </button>
    </div>
  </div>
);

export default TourCard;