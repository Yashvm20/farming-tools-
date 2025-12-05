import React from 'react';
import TourCard from './TourCard';

const ToursPage = ({ tours, loading, onBook }) => {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">All Tour Packages</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Browse our complete collection of destinations and find your next adventure.</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            {tours.length === 0 ? (
               <div className="text-center py-12">
                 <p className="text-xl text-gray-600">No tours available right now. Please check back later!</p>
               </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tours.map(tour => (
                  <TourCard key={tour._id} tour={tour} onBook={onBook} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ToursPage;