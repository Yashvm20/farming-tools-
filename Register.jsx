import React, { useState } from 'react';
import { User, Lock, Mail, Shield } from 'lucide-react';

const Register = ({ setActivePage }) => {
  // Added 'role' to initial state
  const [credentials, setCredentials] = useState({ 
    username: '', 
    email: '', 
    password: '', 
    role: 'user' // Default is user
  });

  const handleChange = (e) => {
    setCredentials(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleClick = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8000/api/v1/auth/register', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      const result = await res.json();

      if (!res.ok) return alert(result.message);

      alert(`Registration Successful as ${credentials.role.toUpperCase()}! Please Login.`);
      setActivePage('login');

    } catch (err) { alert(err.message); }
  };

  return (
    <div className="pt-32 pb-16 min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Create Account</h2>
            <p className="text-gray-500">Join us to explore the world</p>
        </div>
        
        <form onSubmit={handleClick} className="space-y-6">
          {/* Username */}
          <div className="relative">
            <User className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
            <input type="text" placeholder="Username" id="username" onChange={handleChange} required className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
            <input type="email" placeholder="Email" id="email" onChange={handleChange} required className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
            <input type="password" placeholder="Password" id="password" onChange={handleChange} required className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>

          {/* NEW: Role Selection */}
          <div className="relative">
            <Shield className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
            <select 
                id="role" 
                onChange={handleChange} 
                className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white text-gray-600"
                value={credentials.role}
            >
                <option value="user">User (Customer)</option>
                <option value="admin">Admin (Manager)</option>
            </select>
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition">Register</button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Already have an account? <button onClick={() => setActivePage('login')} className="text-blue-600 font-bold hover:underline">Login</button>
        </p>
      </div>
    </div>
  );
};

export default Register;