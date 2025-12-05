import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Map, Users, Calendar, Settings, LogOut, 
  Plus, Trash2, Edit2, Search, TrendingUp, DollarSign, UserCheck 
} from 'lucide-react';

const AdminPanel = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  
  // Data State
  const [stats, setStats] = useState({ revenue: 0, totalBookings: 0, totalTours: 0, totalUsers: 0 });
  const [bookings, setBookings] = useState([]);
  const [tours, setTours] = useState([]);
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Edit/Create State
  const [isEditing, setIsEditing] = useState(false);
  const [currentTourId, setCurrentTourId] = useState(null);
  const [tourForm, setTourForm] = useState({
    title: '', city: '', address: '', price: '', maxGroupSize: '', 
    desc: '', photo: '', distance: '', featured: false
  });

  // --- INITIAL DATA FETCH ---
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      // 1. Fetch Tours
      const tourRes = await fetch('http://localhost:8000/api/v1/tours');
      const tourData = await tourRes.json();
      if(tourData.success) setTours(tourData.data);

      // 2. Fetch Bookings
      const bookRes = await fetch('http://localhost:8000/api/v1/booking');
      const bookData = await bookRes.json();
      if(bookData.success) setBookings(bookData.data);

      // 3. Fetch Users
      const userRes = await fetch('http://localhost:8000/api/v1/users');
      const userData = await userRes.json();
      if(userData.success) setUsers(userData.data);

      // 4. Calculate Stats
      if(bookData.success && tourData.success && userData.success) {
        // Calculate total revenue from bookings (Assuming simple logic: tour price * guests)
        // Note: Real apps calculate this on backend. We estimate here.
        const revenue = bookData.data.length * 15000; // Placeholder average if price not in booking
        setStats({
          revenue: revenue,
          totalBookings: bookData.data.length,
          totalTours: tourData.data.length,
          totalUsers: userData.data.length
        });
      }
    } catch (err) { console.error("Admin fetch error", err); }
  };

  // --- TOUR MANAGEMENT ---
  const handleSubmitTour = async (e) => {
    e.preventDefault();
    const url = isEditing 
      ? `http://localhost:8000/api/v1/tours/${currentTourId}`
      : 'http://localhost:8000/api/v1/tours';
    
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(tourForm)
      });
      const result = await res.json();
      if(result.success) {
        alert(isEditing ? "Tour Updated!" : "Tour Created!");
        resetForm();
        fetchAllData();
      }
    } catch (err) { alert("Operation failed"); }
  };

  const handleEditClick = (tour) => {
    setTourForm(tour);
    setIsEditing(true);
    setCurrentTourId(tour._id);
    setActiveView('tours-form');
  };

  const handleDeleteTour = async (id) => {
    if(!window.confirm("Delete this tour permanently?")) return;
    await fetch(`http://localhost:8000/api/v1/tours/${id}`, { method: 'DELETE' });
    fetchAllData();
  };

  const resetForm = () => {
    setTourForm({ title: '', city: '', address: '', price: '', maxGroupSize: '', desc: '', photo: '', distance: '', featured: false });
    setIsEditing(false);
    setCurrentTourId(null);
    setActiveView('tours');
  };

  // --- USER MANAGEMENT ---
  const handlePromoteUser = async (user) => {
    const newRole = user.role === 'admin' ? 'user' : 'admin';
    await fetch(`http://localhost:8000/api/v1/users/${user._id}`, { 
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ role: newRole })
    });
    fetchAllData();
  };

  const handleDeleteUser = async (id) => {
    if(!window.confirm("Delete this user?")) return;
    await fetch(`http://localhost:8000/api/v1/users/${id}`, { method: 'DELETE' });
    fetchAllData();
  };


  // --- COMPONENTS ---

  const SidebarItem = ({ id, icon: Icon, label }) => (
    <button 
      onClick={() => setActiveView(id)}
      className={`w-full flex items-center space-x-3 px-6 py-4 transition-colors duration-200 ${activeView === id || (id === 'tours' && activeView === 'tours-form') ? 'bg-blue-700 border-r-4 border-white' : 'hover:bg-blue-800'}`}
    >
      <Icon className="h-5 w-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  const StatCard = ({ label, value, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
      <div>
        <p className="text-gray-500 text-sm mb-1">{label}</p>
        <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
      </div>
      <div className={`p-3 rounded-full ${color} text-white`}>
        <Icon className="h-6 w-6" />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 flex pt-16">
      
      {/* SIDEBAR */}
      <aside className={`bg-blue-900 text-white w-64 flex-shrink-0 fixed h-full z-10 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-64'} lg:translate-x-0 lg:static`}>
        <div className="p-6">
          <h2 className="text-2xl font-bold tracking-wider">ADMIN<span className="text-blue-400">PANEL</span></h2>
        </div>
        <nav className="mt-6">
          <SidebarItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <SidebarItem id="bookings" icon={Calendar} label="Bookings" />
          <SidebarItem id="tours" icon={Map} label="Manage Tours" />
          <SidebarItem id="users" icon={Users} label="Users" />
        </nav>
      </aside>

      {/* MAIN CONTENT Area */}
      <main className="flex-1 p-8 overflow-y-auto w-full">
        
        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800 capitalize">{activeView.replace('-', ' ')}</h1>
          <div className="text-sm text-gray-500">Welcome back, Admin</div>
        </div>

        {/* --- DASHBOARD VIEW --- */}
        {activeView === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* UPDATED: Currency Symbol */}
              <StatCard label="Total Revenue (Est)" value={`₹${stats.revenue}`} icon={DollarSign} color="bg-green-500" />
              <StatCard label="Total Bookings" value={stats.totalBookings} icon={Calendar} color="bg-blue-500" />
              <StatCard label="Active Tours" value={stats.totalTours} icon={Map} color="bg-purple-500" />
              <StatCard label="Total Users" value={stats.totalUsers} icon={Users} color="bg-orange-500" />
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-bold mb-4">Recent Bookings</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-600 font-medium border-b">
                    <tr>
                      <th className="p-4">Tour</th>
                      <th className="p-4">User</th>
                      <th className="p-4">Date</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.slice(0, 5).map(b => (
                      <tr key={b._id} className="border-b last:border-0 hover:bg-gray-50">
                        <td className="p-4 font-medium text-blue-600">{b.tourName}</td>
                        <td className="p-4">{b.fullName}</td>
                        <td className="p-4">{new Date(b.bookAt).toLocaleDateString()}</td>
                        <td className="p-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold">Paid</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* --- TOURS VIEW --- */}
        {activeView === 'tours' && (
          <div>
            <div className="flex justify-between mb-6">
               <div className="relative w-64">
                 <Search className="absolute left-3 top-3 text-gray-400 h-4 w-4" />
                 <input type="text" placeholder="Search tours..." className="w-full pl-10 p-2 border rounded-lg focus:outline-blue-500" onChange={e => setSearchTerm(e.target.value)} />
               </div>
               <button onClick={() => { resetForm(); setActiveView('tours-form'); }} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700">
                 <Plus className="h-4 w-4 mr-2" /> Add New Tour
               </button>
            </div>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
               <table className="w-full text-left">
                 <thead className="bg-gray-50 border-b">
                   <tr>
                     <th className="p-4">Image</th>
                     <th className="p-4">Title</th>
                     <th className="p-4">Location</th>
                     <th className="p-4">Price</th>
                     <th className="p-4 text-right">Actions</th>
                   </tr>
                 </thead>
                 <tbody>
                   {tours.filter(t => t.title.toLowerCase().includes(searchTerm.toLowerCase())).map(tour => (
                     <tr key={tour._id} className="border-b hover:bg-gray-50">
                       <td className="p-4"><img src={tour.photo} alt="" className="w-12 h-12 rounded object-cover" /></td>
                       <td className="p-4 font-bold">{tour.title}</td>
                       <td className="p-4 text-gray-500">{tour.city}</td>
                       {/* UPDATED: Currency Symbol */}
                       <td className="p-4">₹{tour.price}</td>
                       <td className="p-4 text-right space-x-2">
                         <button onClick={() => handleEditClick(tour)} className="p-2 text-blue-600 hover:bg-blue-50 rounded"><Edit2 className="h-5 w-5"/></button>
                         <button onClick={() => handleDeleteTour(tour._id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 className="h-5 w-5"/></button>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
            </div>
          </div>
        )}

        {/* --- TOUR FORM (CREATE / EDIT) --- */}
        {activeView === 'tours-form' && (
          <div className="max-w-2xl bg-white p-8 rounded-xl shadow-sm mx-auto">
             <h2 className="text-xl font-bold mb-6">{isEditing ? `Edit Tour` : 'Create New Tour'}</h2>
             <form onSubmit={handleSubmitTour} className="space-y-4">
                <input required name="title" value={tourForm.title} onChange={e => setTourForm({...tourForm, title: e.target.value})} placeholder="Tour Title" className="w-full p-3 border rounded-lg" />
                <div className="grid grid-cols-2 gap-4">
                  <input required name="city" value={tourForm.city} onChange={e => setTourForm({...tourForm, city: e.target.value})} placeholder="City" className="w-full p-3 border rounded-lg" />
                  <input required name="address" value={tourForm.address} onChange={e => setTourForm({...tourForm, address: e.target.value})} placeholder="Address" className="w-full p-3 border rounded-lg" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {/* UPDATED: Placeholder */}
                  <input required type="number" name="price" value={tourForm.price} onChange={e => setTourForm({...tourForm, price: e.target.value})} placeholder="Price (₹)" className="w-full p-3 border rounded-lg" />
                  <input required type="number" name="distance" value={tourForm.distance} onChange={e => setTourForm({...tourForm, distance: e.target.value})} placeholder="Distance (km)" className="w-full p-3 border rounded-lg" />
                </div>
                <input required type="number" name="maxGroupSize" value={tourForm.maxGroupSize} onChange={e => setTourForm({...tourForm, maxGroupSize: e.target.value})} placeholder="Max Group Size" className="w-full p-3 border rounded-lg" />
                <input required name="photo" value={tourForm.photo} onChange={e => setTourForm({...tourForm, photo: e.target.value})} placeholder="Photo URL" className="w-full p-3 border rounded-lg" />
                <textarea required name="desc" value={tourForm.desc} onChange={e => setTourForm({...tourForm, desc: e.target.value})} placeholder="Description" rows="4" className="w-full p-3 border rounded-lg"></textarea>
                
                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setActiveView('tours')} className="flex-1 py-3 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200">Cancel</button>
                  <button type="submit" className="flex-1 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700">{isEditing ? 'Update Tour' : 'Create Tour'}</button>
                </div>
             </form>
          </div>
        )}

        {/* --- BOOKINGS VIEW --- */}
        {activeView === 'bookings' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
             <table className="w-full text-left">
               <thead className="bg-gray-50 border-b">
                 <tr>
                   <th className="p-4">Tour Name</th>
                   <th className="p-4">User</th>
                   <th className="p-4">Guests</th>
                   <th className="p-4">Booked At</th>
                 </tr>
               </thead>
               <tbody>
                 {bookings.map(b => (
                   <tr key={b._id} className="border-b hover:bg-gray-50">
                     <td className="p-4 font-bold text-blue-600">{b.tourName}</td>
                     <td className="p-4">
                        <div>{b.fullName}</div>
                        <div className="text-sm text-gray-400">{b.userEmail}</div>
                     </td>
                     <td className="p-4">{b.guestSize}</td>
                     <td className="p-4">{new Date(b.bookAt).toLocaleDateString()}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        )}

        {/* --- USERS VIEW --- */}
        {activeView === 'users' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
             <table className="w-full text-left">
               <thead className="bg-gray-50 border-b">
                 <tr>
                   <th className="p-4">Username</th>
                   <th className="p-4">Email</th>
                   <th className="p-4">Role</th>
                   <th className="p-4 text-right">Actions</th>
                 </tr>
               </thead>
               <tbody>
                 {users.map(u => (
                   <tr key={u._id} className="border-b hover:bg-gray-50">
                     <td className="p-4 font-bold">{u.username}</td>
                     <td className="p-4 text-gray-500">{u.email}</td>
                     <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${u.role === 'admin' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600'}`}>
                          {u.role.toUpperCase()}
                        </span>
                     </td>
                     <td className="p-4 text-right space-x-2">
                       <button onClick={() => handlePromoteUser(u)} className="text-sm text-blue-600 hover:underline">
                         {u.role === 'admin' ? 'Demote' : 'Make Admin'}
                       </button>
                       <button onClick={() => handleDeleteUser(u._id)} className="p-2 text-red-500 hover:bg-red-50 rounded"><Trash2 className="h-5 w-5"/></button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        )}

      </main>
    </div>
  );
};

export default AdminPanel;