import React, { useState } from 'react';
import { User, Lock } from 'lucide-react';

const Login = ({ setActivePage, setUser }) => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setCredentials(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleClick = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8000/api/v1/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      const result = await res.json();

      if (!res.ok) return alert(result.message);

      // 1. Combine user data with their role
      // (Backend sends them separately, we merge them for easier use)
      const fullUser = { ...result.data, role: result.role };

      // 2. Save user to memory and local storage
      setUser(fullUser);
      localStorage.setItem('user', JSON.stringify(fullUser));
      
      alert("Login Successful!");

      // 3. SMART REDIRECT LOGIC
      if (fullUser.role === 'admin') {
        setActivePage('admin'); // Send Admins to Dashboard
      } else {
        setActivePage('home');  // Send Customers to Homepage
      }

    } catch (err) { alert(err.message); }
  };

  return (
    <div className="pt-32 pb-16 min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Welcome Back</h2>
            <p className="text-gray-500">Login to book your next adventure</p>
        </div>
        
        <form onSubmit={handleClick} className="space-y-6">
          <div className="relative">
            <User className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
            <input type="email" placeholder="Email" id="email" onChange={handleChange} required className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
            <input type="password" placeholder="Password" id="password" onChange={handleChange} required className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition">Login</button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Don't have an account? <button onClick={() => setActivePage('register')} className="text-blue-600 font-bold hover:underline">Register</button>
        </p>
      </div>
    </div>
  );
};

export default Login;