import React, { useState } from 'react';
import { X } from 'lucide-react';

const BookingModal = ({ tour, user, onClose }) => {
  // AUTO-FILL DATA IF USER IS LOGGED IN
  const [credentials, setCredentials] = useState({
    userId: user?._id || 'guest',
    userEmail: user?.email || '',   // <--- IMPORTANT: Auto-fills email
    fullName: user?.username || '', // <--- IMPORTANT: Auto-fills name
    phone: '',
    guestSize: 1,
    bookAt: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setCredentials(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleClick = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch(`http://localhost:8000/api/v1/booking`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...credentials, tourName: tour.title }),
      });

      const result = await res.json();

      if (!res.ok) return alert(result.message);

      alert("Booking Successful! Check your Profile to see it.");
      onClose();
    } catch (err) {
      alert("Failed to connect to server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const serviceFee = 10;
  const totalAmount = Number(tour.price) * Number(credentials.guestSize) + serviceFee;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
        <div className="bg-blue-600 p-4 flex justify-between items-center text-white">
          <h2 className="text-xl font-bold">Book: {tour.title}</h2>
          <button onClick={onClose}><X className="h-6 w-6" /></button>
        </div>

        <div className="p-6">
          <form className="space-y-4" onSubmit={handleClick}>
            <div>
              <label className="block text-sm font-medium text-gray-700">Full Name</label>
              <input 
                  type="text" 
                  id="fullName" 
                  value={credentials.fullName} // Locked to state
                  required 
                  onChange={handleChange} 
                  className="w-full p-2 border rounded mt-1"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input 
                  type="email" 
                  id="userEmail" 
                  value={credentials.userEmail} // Locked to state
                  readOnly // Prevent editing so it stays linked to account
                  className="w-full p-2 border rounded mt-1 bg-gray-100 text-gray-500 cursor-not-allowed"
              />
            </div>

            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <input type="number" id="phone" required onChange={handleChange} className="w-full p-2 border rounded mt-1"/>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700">Guests</label>
                <input type="number" id="guestSize" min="1" max={tour.maxGroupSize} required onChange={handleChange} className="w-full p-2 border rounded mt-1"/>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Date</label>
              <input type="date" id="bookAt" required onChange={handleChange} className="w-full p-2 border rounded mt-1"/>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg text-sm space-y-2 mt-4">
               <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                 <span>Total</span>
                 <span>₹{credentials.guestSize ? totalAmount : 0}</span>
               </div>
            </div>

            <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400">
              {isSubmitting ? "Processing..." : "Confirm Booking"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;