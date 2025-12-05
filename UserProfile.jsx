import React, { useState, useEffect } from 'react';
import { User, Calendar, Clock, Package } from 'lucide-react';

const UserProfile = ({ user }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyBookings = async () => {
      // Safety check
      if (!user || !user.email) return;

      try {
        const res = await fetch(`http://localhost:8000/api/v1/booking/user/${user.email}`);
        const result = await res.json();
        if (result.success) {
          setBookings(result.data);
        }
      } catch (err) {
        console.error("Failed to fetch bookings");
      } finally {
        setLoading(false);
      }
    };

    fetchMyBookings();
  }, [user]);

  return (
    <div className="pt-24 pb-12 min-h-screen bg-gray-50 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Hello, {user.username}!</h1>
        
        <h2 className="text-xl font-bold mb-4 flex items-center text-gray-700">
            <Package className="mr-2"/> My Bookings
        </h2>

        {loading ? <p>Loading...</p> : bookings.length === 0 ? (
            <div className="bg-white p-8 rounded shadow text-center text-gray-500">
                No bookings found. Book a tour to see it here!
            </div>
        ) : (
            <div className="space-y-4">
              {bookings.map(booking => (
                <div key={booking._id} className="bg-white p-6 rounded-xl shadow-sm flex flex-col md:flex-row justify-between items-center">
                   <div>
                      <h3 className="text-xl font-bold text-blue-600">{booking.tourName}</h3>
                      <p className="text-gray-500 text-sm mt-1">
                        Guests: {booking.guestSize} • Phone: {booking.phone}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">Booking ID: {booking._id}</p>
                   </div>
                   <div className="mt-4 md:mt-0 text-right">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase">Confirmed</span>
                      <div className="text-sm text-gray-500 mt-2 flex items-center justify-end">
                        <Calendar className="h-4 w-4 mr-1"/> {new Date(booking.bookAt).toLocaleDateString()}
                      </div>
                   </div>
                </div>
              ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;